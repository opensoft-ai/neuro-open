import { DateTime } from 'luxon'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { apiError } from '#api/public/errors'
import { nextCode } from '#api/public/sequences'
import { formatCpf, patientValidator } from '#api/public/validators'

const CONSENT_VERSION = '1.0'

export default class PatientsController {
  async store({ apiClient, request, response }: HttpContext) {
    const [error, input] = await patientValidator.tryValidate(request.body())
    if (error) return apiError(response, 422, error.messages)

    const birthDate = input.birthDate.toISODate()!
    const minor = DateTime.now().diff(input.birthDate, 'years').years < 18
    if (minor && !input.guardian) {
      return apiError(response, 422, [
        { field: 'guardian', rule: 'required', message: 'Patients under 18 need a legal guardian' },
      ])
    }

    const cpf = input.cpf ? formatCpf(input.cpf) : null
    const result = await db.transaction(async (trx) => {
      const mrn = await nextCode(trx, 'patient', apiClient.clinicId)
      if (cpf) {
        const existing = await trx
          .from('patients')
          .where('clinic_id', apiClient.clinicId)
          .whereNull('deleted_at')
          .whereRaw("regexp_replace(cpf, '\\D', '', 'g') = ?", [cpf.replace(/\D/g, '')])
          .select('mrn')
          .first()
        if (existing) return { conflict: existing.mrn as string }
      }
      const guardian = minor ? input.guardian! : null
      const [row] = await trx
        .table('patients')
        .insert({
          clinic_id: apiClient.clinicId,
          mrn,
          name: input.name.replace(/\s+/g, ' '),
          birth_date: birthDate,
          sex: input.sex,
          cpf,
          phone: input.phone ?? null,
          guardian,
          consent: JSON.stringify({
            accepted: true,
            at: Date.now(),
            version: CONSENT_VERSION,
            channel: input.consent.channel,
            signedBy: guardian ?? input.name,
            research: input.consent.research ?? false,
          }),
          data: '{}',
        })
        .returning(['mrn', 'name', 'sex', 'created_at'])
      return { row }
    })

    if ('conflict' in result) {
      return response.conflict({
        errors: [
          { field: 'cpf', rule: 'unique', message: 'A patient with this CPF already exists' },
        ],
        patient: { mrn: result.conflict },
      })
    }

    const { row } = result
    return response.created({
      patient: {
        mrn: row.mrn,
        name: row.name,
        birthDate,
        sex: row.sex,
        createdAt: new Date(row.created_at).toISOString(),
      },
    })
  }
}
