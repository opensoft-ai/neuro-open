import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'
import env from '#start/env'
import db from '@adonisjs/lucid/services/db'
import type { TransactionClientContract } from '@adonisjs/lucid/types/database'
import type { ApiClient } from '#api/public/token_middleware'
import { apiError } from '#api/public/errors'
import { nextCode } from '#api/public/sequences'
import { formatDuration, readEdfHeader } from '#api/public/edf'
import { examValidator } from '#api/public/validators'

type Row = Record<string, any>

const iso = (value: Date | string | number | null | undefined) =>
  value === null || value === undefined ? null : new Date(value).toISOString()

const EMPTY_ORDER = {
  requester: { name: '', crm: '' },
  cid: { code: '', label: '' },
  insurance: { name: '', plan: '', card: '' },
  tuss: { code: '', label: '' },
  authorization: '',
  indication: '',
}

function log(
  client: ApiClient,
  examId: string,
  action: string,
  detail = '',
  trx: TransactionClientContract | typeof db = db
) {
  return trx.table('exam_log').insert({
    exam_id: examId,
    actor_id: null,
    actor_name: `API · ${client.name}`,
    actor_role: 'api',
    action,
    detail,
  })
}

function findExam(clinicId: string, code: string) {
  return db
    .from('exams as e')
    .leftJoin('patients as p', 'p.id', 'e.patient_id')
    .leftJoin('reports as r', 'r.exam_id', 'e.id')
    .where({ 'e.clinic_id': clinicId, 'e.code': code })
    .whereNull('e.deleted_at')
    .select('e.*', 'p.mrn', 'r.version', 'r.signed_at', 'r.first_signed_at')
    .first()
}

function present(exam: Row) {
  return {
    code: exam.code,
    status: exam.status,
    type: exam.type,
    priority: exam.priority,
    patientMrn: exam.mrn,
    createdAt: iso(exam.created_at),
    file: exam.edf_path
      ? { channels: exam.data.channels, durationSec: exam.data.durationSec }
      : null,
    report: exam.signed_at
      ? {
          version: exam.version,
          firstSignedAt: iso(exam.first_signed_at),
          signedAt: iso(exam.signed_at),
        }
      : null,
  }
}

export default class ExamsController {
  async store({ apiClient, request, response }: HttpContext) {
    const [error, input] = await examValidator.tryValidate(request.body())
    if (error) return apiError(response, 422, error.messages)

    const patient = await db
      .from('patients')
      .where({ clinic_id: apiClient.clinicId, mrn: input.patientMrn })
      .whereNull('deleted_at')
      .first()
    if (!patient) {
      return apiError(response, 422, [
        { field: 'patientMrn', rule: 'exists', message: 'Patient not found' },
      ])
    }

    const order = {
      requester: { ...EMPTY_ORDER.requester, ...input.order?.requester },
      cid: { ...EMPTY_ORDER.cid, ...input.order?.cid },
      insurance: { ...EMPTY_ORDER.insurance, ...input.order?.insurance },
      tuss: { ...EMPTY_ORDER.tuss, ...input.order?.tuss },
      authorization: input.order?.authorization ?? '',
      indication: input.order?.indication ?? '',
    }
    order.cid.code = order.cid.code.toUpperCase()

    const exam = await db.transaction(async (trx) => {
      const code = await nextCode(trx, 'exam', apiClient.clinicId)
      const [row] = await trx
        .table('exams')
        .insert({
          clinic_id: apiClient.clinicId,
          code,
          patient_id: patient.id,
          type: input.type,
          priority: input.priority ?? 'routine',
          status: 'pending',
          data: JSON.stringify({
            device: input.device ?? '—',
            questionnaire: false,
            anamnesis: null,
            order,
          }),
        })
        .returning('*')
      await log(apiClient, row.id, 'created', `${patient.name} · ${patient.mrn}`, trx)
      return row
    })

    return response.created({ exam: present({ ...exam, mrn: patient.mrn }) })
  }

  async show({ apiClient, params, response }: HttpContext) {
    const exam = await findExam(apiClient.clinicId, params.code)
    if (!exam) return apiError(response, 404, 'Exam not found')
    return { exam: present(exam) }
  }

  async upload({ apiClient, params, request, response }: HttpContext) {
    const exam = await findExam(apiClient.clinicId, params.code)
    if (!exam) return apiError(response, 404, 'Exam not found')
    if (exam.edf_path) return apiError(response, 409, 'The exam already has an EDF file')

    const file = request.file('file', { extnames: ['edf', 'EDF'], size: '1gb' })
    if (!file) {
      return apiError(response, 422, [
        { field: 'file', rule: 'required', message: 'The file field must be defined' },
      ])
    }
    if (!file.isValid) {
      return apiError(
        response,
        422,
        file.errors.map((e) => ({ field: 'file', rule: e.type, message: e.message }))
      )
    }

    const info = await readEdfHeader(file.tmpPath!)
    if (!info) {
      return apiError(response, 422, [
        { field: 'file', rule: 'edf', message: 'The file is not a valid EDF or EDF+ recording' },
      ])
    }

    const dir = `edf/${apiClient.clinicId}/${exam.code}`
    const name = `${exam.code}.edf`
    const duration = formatDuration(info.durationSec)
    const data = { ...exam.data, channels: info.channels, durationSec: info.durationSec, duration }
    const claimed = await db
      .from('exams')
      .where('id', exam.id)
      .whereNull('edf_path')
      .update({ edf_path: `${dir}/${name}`, data: JSON.stringify(data) })
      .returning('id')
    if (!claimed.length) return apiError(response, 409, 'The exam already has an EDF file')

    try {
      await file.move(app.makePath('storage', dir), { name, overwrite: true })
    } catch (moveError) {
      await db
        .from('exams')
        .where('id', exam.id)
        .update({ edf_path: null, data: JSON.stringify(exam.data) })
      throw moveError
    }
    await log(
      apiClient,
      exam.id,
      'file_uploaded',
      `${info.channels} ch · ${duration} · ${exam.data.device ?? '—'}`
    )

    return response.created({ exam: present({ ...exam, edf_path: name, data }) })
  }

  async report({ apiClient, params, response }: HttpContext) {
    const exam = await findExam(apiClient.clinicId, params.code)
    if (!exam) return apiError(response, 404, 'Exam not found')
    const report = await db.from('reports').where('exam_id', exam.id).first()
    if (!report) return apiError(response, 404, 'The report has not been released yet')

    const record = report.data
    const code = report.hash.slice(0, 8).toUpperCase()
    await log(apiClient, exam.id, 'report_retrieved', `v${report.version}`)

    return {
      report: {
        examCode: exam.code,
        format: 'json',
        version: report.version,
        firstSignedAt: iso(report.first_signed_at),
        signedAt: iso(report.signed_at),
        signedBy: { name: record.signedBy ?? null, crm: record.crm ?? null },
        conclusion: record.report?.conclusion ?? null,
        html: record.report?.html ?? '',
        addenda: (record.addenda ?? []).map((a: Row) => ({
          text: a.text,
          reason: a.reason,
          signedBy: a.signedBy,
          signedAt: iso(a.signedAt),
        })),
        verification: {
          code: `${code.slice(0, 4)}-${code.slice(4)}`,
          url: `${env.get('APP_URL')}/verify?c=${code}`,
          hash: report.hash,
        },
      },
    }
  }
}
