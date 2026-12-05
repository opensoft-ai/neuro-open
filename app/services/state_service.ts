import db from '@adonisjs/lucid/services/db'
import { Exception } from '@adonisjs/core/exceptions'
import hash from '@adonisjs/core/services/hash'
import string from '@adonisjs/core/helpers/string'
import type { TransactionClientContract } from '@adonisjs/lucid/types/database'
import type User from '#models/user'
import { can, roleOf, type Permission } from '#abilities/roles'
import { peekCode } from '#api/public/sequences'

type Json = any
type Row = Record<string, any>

const RECENT_DAYS = 3

const EXAM_DATA_KEYS: Record<string, string> = {
  'ai': 'ai',
  'report-draft': 'draft',
  'hypnogram': 'hypnogram',
  'clip': 'clip',
  'chview': 'channels',
}

const USER_SETTING_KEYS: Record<string, string> = {
  'neuroopen-montages': 'montages',
  'neuroopen-dictation-vocab': 'dictation',
  'neuroopen-assistant': 'assistant',
  'neuroopen-assistant-chats': 'assistant_chats',
  'neuroopen-notif-read': 'notif_read',
}

const WRITE_PERMISSION: Record<string, Permission | 'any' | 'doctor'> = {
  'neuroopen-exams-extra': 'registerExams',
  'neuroopen-exams-deleted': 'any',
  'neuroopen-patients-extra': 'registerPatients',
  'neuroopen-consents': 'registerPatients',
  'neuroopen-assignments': 'writeReports',
  'neuroopen-reports': 'writeReports',
  'neuroopen-reviews': 'writeReports',
  'neuroopen-opinions': 'writeReports',
  'neuroopen-critical': 'writeReports',
  'neuroopen-comments': 'openTrace',
  'neuroopen-templates': 'manageTemplates',
  'neuroopen-phrases': 'manageTemplates',
  'neuroopen-users': 'manageUsers',
  'neuroopen-clinic': 'editClinic',
  'neuroopen-sla': 'setDeadlines',
  'neuroopen-catalogs': 'registerExams',
  'neuroopen-doctors': 'doctor',
  'annotations': 'markEvents',
  'exam-data': 'openTrace',
  'user-setting': 'any',
}

const CATALOGS = ['devices', 'insurances'] as const

export class StateError extends Exception {
  constructor(message: string, status: number) {
    super(message, { status })
  }
}

// trava otimista: quem salva informa a revisão que leu; se outra pessoa salvou antes, 409
function checkRev(stored: Json, sent: Json) {
  const rev = Number(stored?.rev ?? 0)
  if (stored && Number(sent?.rev ?? 0) !== rev) throw new StateError('Conflict', 409)
  return stored ? rev + 1 : 1
}

// só o registro de eventos (download, impressão) mudou: não há conflito, os eventos se somam
const contentOf = (r: Json) => JSON.stringify([r?.version, r?.hash, r?.addenda?.length ?? 0])
const sameContent = (stored: Json, sent: Json) => !!stored && contentOf(stored) === contentOf(sent)
function mergeEvents(stored: Json, sent: Json) {
  const all = [...(stored.events ?? []), ...(sent.events ?? [])]
  return [...new Map(all.map((e: Json) => [JSON.stringify(e), e])).values()]
}

const ms = (value: Date | string | null | undefined) => (value ? new Date(value).getTime() : null)
const date = (value: number | string | null | undefined) =>
  value === null || value === undefined || value === '' ? null : new Date(value)
const yearsBetween = (birth: Date | string | null, at: Date) => {
  if (!birth) return null
  const b = new Date(birth)
  let years = at.getFullYear() - b.getFullYear()
  if (
    at.getMonth() < b.getMonth() ||
    (at.getMonth() === b.getMonth() && at.getDate() < b.getDate())
  )
    years--
  return years
}
const isoDay = (value: Date | string | null) =>
  value ? new Date(value).toISOString().slice(0, 10) : ''

export function examDataKeyOf(key: string) {
  const match = /^neuroopen-(ai|report-draft|hypnogram|clip|chview)-(.+)$/.exec(key)
  return match ? { kind: EXAM_DATA_KEYS[match[1]], code: match[2] } : null
}

export function annotationsKeyOf(key: string) {
  const match = /^neuroopen-annotations-(.+)$/.exec(key)
  return match ? match[1] : null
}

export function permissionFor(key: string) {
  if (WRITE_PERMISSION[key]) return WRITE_PERMISSION[key]
  if (annotationsKeyOf(key)) return WRITE_PERMISSION['annotations']
  if (examDataKeyOf(key)) return WRITE_PERMISSION['exam-data']
  if (USER_SETTING_KEYS[key]) return WRITE_PERMISSION['user-setting']
  return null
}

export function canWrite(user: User, key: string) {
  const permission = permissionFor(key)
  if (!permission) return false
  if (permission === 'any') return true
  const role = roleOf(user)
  if (permission === 'doctor') return ['doctor', 'resident', 'coordinator'].includes(role)
  return can(role, permission) !== false
}

export function clientUser(user: User, users: Row[] = []) {
  const supervisor = users.find((u) => u.id === user.supervisorId)
  return {
    id: user.id,
    name: user.fullName,
    email: user.email,
    profile: user.role === 'reception' ? 'clinic' : user.role === 'resident' ? 'doctor' : user.role,
    resident: user.role === 'resident',
    coordinator: user.isCoordinator,
    supervisor: supervisor?.full_name ?? null,
    crm: user.profile?.crmNumber ? `CRM-${user.profile.crmUf} ${user.profile.crmNumber}` : '',
  }
}

export default class StateService {
  constructor(private user: User) {}

  private get clinicId() {
    return this.user.clinicId
  }

  private async usersOf(client: TransactionClientContract | typeof db = db) {
    const rows: Row[] = await client.from('users').where('clinic_id', this.clinicId)
    const byName = new Map(rows.map((u) => [u.full_name, u.id]))
    const byId = new Map(rows.map((u) => [u.id, u.full_name]))
    return {
      rows,
      idOf: (name: string | null | undefined) => (name ? (byName.get(name) ?? null) : null),
      nameOf: (id: string | null | undefined) => (id ? (byId.get(id) ?? null) : null),
    }
  }

  private async examIdsOf(codes: string[], client: TransactionClientContract | typeof db = db) {
    if (!codes.length) return new Map<string, string>()
    const rows: Row[] = await client
      .from('exams')
      .where('clinic_id', this.clinicId)
      .whereIn('code', codes)
      .select('id', 'code')
    return new Map(rows.map((r) => [r.code, r.id]))
  }

  private visibleExams(client: TransactionClientContract | typeof db, extraCodes: string[]) {
    const since = new Date(Date.now() - RECENT_DAYS * 86400000)
    return client
      .from('exams as e')
      .leftJoin('reports as r', 'r.exam_id', 'e.id')
      .where('e.clinic_id', this.clinicId)
      .where((q) => {
        q.where('e.status', '<>', 'reported')
          .orWhere('r.first_signed_at', '>=', since)
          .orWhereIn('e.code', extraCodes)
      })
  }

  async load(extraCodes: string[] = []) {
    const users = await this.usersOf()
    const clinic: Row = await db.from('clinics').where('id', this.clinicId).firstOrFail()

    const examRows: Row[] = await this.visibleExams(db, extraCodes)
      .leftJoin('patients as p', 'p.id', 'e.patient_id')
      .select(
        'e.*',
        'p.name as p_name',
        'p.sex as p_sex',
        'p.mrn as p_mrn',
        'p.birth_date as p_birth'
      )
      .orderBy('e.created_at', 'desc')

    const examIds = examRows.map((e) => e.id)
    const codeOf = new Map(examRows.map((e) => [e.id, e.code]))

    const exams = examRows.map((e) => ({
      ...e.data,
      id: e.code,
      patient: e.p_name ?? e.data.patient,
      sex: e.p_sex ?? e.data.sex,
      mrn: e.p_mrn ?? e.data.mrn,
      age: e.data.age ?? yearsBetween(e.p_birth, e.created_at) ?? 0,
      type: e.type,
      priority: e.priority,
      status: e.status === 'reported' ? 'reported' : e.status,
      doctor: users.nameOf(e.doctor_id),
      receivedAt: ms(e.created_at),
      ...(e.edf_path ? { edf: `/exams/${e.code}/files/${e.edf_path.split('/').pop()}` } : {}),
      ...(e.data.edfAnnotations
        ? { edfAnnotations: `/exams/${e.code}/files/${e.data.edfAnnotations.split('/').pop()}` }
        : {}),
      ...(e.data.video ? { video: `/exams/${e.code}/files/${e.data.video.split('/').pop()}` } : {}),
    }))

    const deleted = Object.fromEntries(
      examRows
        .filter((e) => e.deleted_at)
        .map((e) => [e.code, { at: ms(e.deleted_at), ...e.data.deleted }])
    )

    const patients: Row[] = await db
      .from('patients')
      .where('clinic_id', this.clinicId)
      .whereNull('deleted_at')
      .orderBy('created_at', 'desc')

    const byExam = async (table: string) =>
      examIds.length ? ((await db.from(table).whereIn('exam_id', examIds)) as Row[]) : []

    const [reportRows, reviewRows, criticalRows] = await Promise.all([
      byExam('reports'),
      byExam('reviews'),
      byExam('critical_results'),
    ])
    const reports = Object.fromEntries(reportRows.map((r) => [codeOf.get(r.exam_id), r.data]))
    const reviews = Object.fromEntries(
      reviewRows.map((r) => [
        codeOf.get(r.exam_id),
        {
          ...r.data,
          author: users.nameOf(r.author_id),
          reviewer: users.nameOf(r.reviewer_id),
          status: r.status,
        },
      ])
    )
    const opinions: Record<string, Json[]> = {}
    for (const o of await byExam('second_opinions')) {
      ;(opinions[codeOf.get(o.exam_id)!] ??= []).push({
        ...o.data,
        id: o.id,
        from: users.nameOf(o.from_id),
        to: users.nameOf(o.to_id),
        question: o.question,
        at: ms(o.created_at),
        answer: o.answer ?? '',
        answeredAt: ms(o.answered_at),
      })
    }
    Object.values(opinions).forEach((list) => list.sort((a, b) => a.at - b.at))

    const critical = Object.fromEntries(criticalRows.map((c) => [codeOf.get(c.exam_id), c.data]))

    const logs: Record<string, Json[]> = {}
    const logRows: Row[] = examIds.length
      ? await db.from('exam_log').whereIn('exam_id', examIds).orderBy('id')
      : []
    for (const l of logRows) {
      ;(logs[codeOf.get(l.exam_id)!] ??= []).push({
        at: ms(l.at),
        user: l.actor_name,
        role: l.actor_role,
        action: l.action,
        detail: l.detail,
      })
    }

    const comments: Record<string, Json[]> = {}
    const threads: Row[] = examIds.length
      ? await db.from('comment_threads').whereIn('exam_id', examIds).orderBy('position')
      : []
    const messages: Row[] = threads.length
      ? await db
          .from('comments')
          .whereIn(
            'thread_id',
            threads.map((t) => t.id)
          )
          .orderBy('created_at')
      : []
    for (const t of threads) {
      ;(comments[codeOf.get(t.exam_id)!] ??= []).push({
        id: t.id,
        anchor: t.anchor,
        resolved: t.resolved_at ? { by: users.nameOf(t.resolved_by), at: ms(t.resolved_at) } : null,
        msgs: messages
          .filter((m) => m.thread_id === t.id)
          .map((m) => ({
            id: m.id,
            by: users.nameOf(m.author_id),
            at: ms(m.created_at),
            text: m.body,
            mentions: (m.mentions ?? []).map((id: string) => users.nameOf(id)).filter(Boolean),
          })),
      })
    }

    const state: Record<string, Json> = {
      'neuroopen-next-code': await peekCode('exam', this.clinicId),
      'neuroopen-next-mrn': await peekCode('patient', this.clinicId),
      'neuroopen-exams-extra': exams,
      'neuroopen-exams-deleted': deleted,
      'neuroopen-patients-extra': patients.map((p) => ({
        ...p.data,
        name: p.name,
        birth: isoDay(p.birth_date),
        sex: p.sex,
        mrn: p.mrn,
        doc: p.cpf ?? '',
        phone: p.phone ?? '',
        ...(p.guardian ? { guardian: p.guardian } : {}),
        ...(p.consent ? { consent: p.consent } : {}),
        ...(p.consent_file ? { consentFile: true } : {}),
      })),
      'neuroopen-consents': {},
      'neuroopen-assignments': {},
      'neuroopen-reports': reports,
      'neuroopen-reviews': reviews,
      'neuroopen-opinions': opinions,
      'neuroopen-critical': critical,
      'neuroopen-exam-logs': logs,
      'neuroopen-comments': comments,
      'neuroopen-clinic': { ...clinic.settings, name: clinic.name },
      'neuroopen-sla': clinic.sla,
      'neuroopen-catalogs': clinic.catalogs,
      'neuroopen-users': users.rows.map((u) => ({
        id: u.id,
        name: u.full_name,
        email: u.email,
        role: u.role === 'resident' ? 'doctor' : u.role,
        ...(u.role === 'resident'
          ? { resident: true, supervisor: users.nameOf(u.supervisor_id) }
          : {}),
        coordinator: u.is_coordinator,
        active: u.is_active,
        lastAccess: ms(u.last_access_at),
      })),
      'neuroopen-doctors': Object.fromEntries(
        users.rows
          .filter((u) => u.role === 'doctor' || u.role === 'resident')
          .map((u) => [u.full_name, { ...u.profile, name: u.full_name }])
      ),
    }

    const templates: Row[] = await db
      .from('report_templates')
      .where('clinic_id', this.clinicId)
      .orderBy('position')
    if (templates.length) {
      state['neuroopen-templates'] = templates
        .filter((t) => !t.deleted_at)
        .map((t) => ({
          id: t.id,
          name: t.name,
          type: t.exam_type ?? '',
          html: t.html,
          builtin: t.builtin,
          updatedAt: ms(t.updated_at),
        }))
    }
    const phrases: Row[] = await db
      .from('phrase_templates')
      .where('clinic_id', this.clinicId)
      .orderBy('position')
    if (phrases.length) {
      state['neuroopen-phrases'] = phrases
        .filter((p) => !p.deleted_at)
        .map((p) => ({ id: p.id, group: p.grp, text: p.body }))
    }

    for (const a of await byExam('annotations')) {
      ;(state[`neuroopen-annotations-${codeOf.get(a.exam_id)}`] ??= []).push({
        id: a.id,
        t: a.t,
        label: a.label,
        by: 'doctor',
        ...(a.source === 'ai' ? { src: 'ai', score: a.ai_score } : {}),
        ...(a.duration ? { d: a.duration } : {}),
      })
    }
    const reverse = Object.fromEntries(Object.entries(EXAM_DATA_KEYS).map(([k, v]) => [v, k]))
    for (const d of await byExam('exam_data')) {
      state[`neuroopen-${reverse[d.key]}-${codeOf.get(d.exam_id)}`] = d.data
    }

    for (const s of await db.from('user_settings').where('user_id', this.user.id)) {
      const key = Object.entries(USER_SETTING_KEYS).find(([, v]) => v === s.key)?.[0]
      if (key) state[key] = s.data
    }

    return state
  }

  async log(code: string, action: string, detail = '') {
    const ids = await this.examIdsOf([code])
    const examId = ids.get(code)
    if (!examId) throw new StateError(`Unknown exam ${code}`, 404)
    const entry = {
      at: new Date(),
      user: this.user.fullName,
      role: this.user.role,
      action,
      detail: String(detail ?? ''),
    }
    await db.table('exam_log').insert({
      exam_id: examId,
      actor_id: this.user.id,
      actor_name: entry.user,
      actor_role: entry.role,
      action,
      detail: entry.detail,
      at: entry.at,
    })
    return { ...entry, at: entry.at.getTime() }
  }

  async attachFile(
    code: string,
    path: string,
    field: 'edf' | 'edfAnnotations' | 'video',
    extra: Record<string, unknown> = {}
  ) {
    const exam: Row | null = await db
      .from('exams')
      .where({ clinic_id: this.clinicId, code })
      .first()
    if (!exam) throw new StateError(`Unknown exam ${code}`, 404)
    const update =
      field === 'edf'
        ? { edf_path: path, data: JSON.stringify({ ...exam.data, ...extra }) }
        : { data: JSON.stringify({ ...exam.data, [field]: path }) }
    await db.from('exams').where('id', exam.id).update(update)
    return exam.id as string
  }

  async history(days = 30) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const rows: Row[] = await db
      .from('exams as e')
      .join('reports as r', 'r.exam_id', 'e.id')
      .where('e.clinic_id', this.clinicId)
      .whereNull('e.deleted_at')
      .where('e.created_at', '>=', new Date(today.getTime() - days * 86400000))
      .where('e.created_at', '<', today)
      .select('e.type', 'e.priority', 'e.created_at', 'r.first_signed_at', 'r.data')
    return rows.map((r) => {
      const first = r.data?.history?.[0] ?? r.data
      return {
        receivedAt: ms(r.created_at),
        type: r.type,
        priority: r.priority,
        doctor: first?.signedBy ?? null,
        tatMin: Math.round((ms(r.first_signed_at)! - ms(r.created_at)!) / 60000),
      }
    })
  }

  async pastExams(mrns?: string[]) {
    const users = await this.usersOf()
    const rows: Row[] = await db
      .from('exams as e')
      .join('patients as p', 'p.id', 'e.patient_id')
      .join('reports as r', 'r.exam_id', 'e.id')
      .where('e.clinic_id', this.clinicId)
      .whereNull('e.deleted_at')
      .if(mrns, (q) => q.whereIn('p.mrn', mrns!))
      .select(
        'e.code',
        'e.type',
        'e.created_at',
        'e.doctor_id',
        'p.mrn',
        'r.first_signed_at',
        db.raw("r.data->'report'->>'conclusion' as conclusion"),
        db.raw("coalesce(r.data->'report'->>'html', '') ~ '<strong>(Anormal|Abnormal)' as abnormal")
      )
      .orderBy('e.created_at', 'desc')
    const now = Date.now()
    const out: Record<string, Json[]> = {}
    for (const r of rows) {
      ;(out[r.mrn] ??= []).push({
        id: r.code,
        type: r.type,
        status: 'reported',
        doctor: users.nameOf(r.doctor_id),
        conclusion: r.conclusion ?? (r.abnormal ? 'abnormal' : 'normal'),
        receivedMin: Math.round((now - ms(r.created_at)!) / 60000),
        reportedMin: Math.round((now - ms(r.first_signed_at)!) / 60000),
      })
    }
    return out
  }

  async save(key: string, value: Json) {
    if (!canWrite(this.user, key)) {
      throw new StateError(
        permissionFor(key) ? 'Forbidden' : 'Unknown key',
        permissionFor(key) ? 403 : 422
      )
    }
    return db.transaction(async (trx) => {
      const users = await this.usersOf(trx)
      const annotationsCode = annotationsKeyOf(key)
      const examData = examDataKeyOf(key)

      if (examData) return this.saveExamData(trx, examData.code, examData.kind, value)
      if (key === 'neuroopen-reports') return this.saveReports(trx, value, users)
      if (annotationsCode) await this.saveAnnotations(trx, annotationsCode, value)
      else if (USER_SETTING_KEYS[key])
        await this.saveUserSetting(trx, USER_SETTING_KEYS[key], value)
      else await this.saveOther(trx, key, value, users)
    })
  }

  private async saveOther(
    trx: TransactionClientContract,
    key: string,
    value: Json,
    users: Awaited<ReturnType<StateService['usersOf']>>
  ) {
    switch (key) {
      case 'neuroopen-exams-extra':
        return this.saveExams(trx, value, users)
      case 'neuroopen-exams-deleted':
        return this.saveDeleted(trx, value)
      case 'neuroopen-patients-extra':
        return this.savePatients(trx, value)
      case 'neuroopen-consents':
        return this.saveConsents(trx, value)
      case 'neuroopen-assignments':
        return this.saveAssignments(trx, value, users)
      case 'neuroopen-reviews':
        return this.saveReviews(trx, value, users)
      case 'neuroopen-opinions':
        return this.saveOpinions(trx, value, users)
      case 'neuroopen-critical':
        return this.saveCritical(trx, value, users)
      case 'neuroopen-comments':
        return this.saveComments(trx, value, users)
      case 'neuroopen-templates':
        return this.saveTemplates(trx, value)
      case 'neuroopen-phrases':
        return this.savePhrases(trx, value)
      case 'neuroopen-users':
        return this.saveUsers(trx, value, users)
      case 'neuroopen-clinic':
        return trx
          .from('clinics')
          .where('id', this.clinicId)
          .update({ name: value.name, settings: JSON.stringify(value) })
      case 'neuroopen-sla':
        return trx
          .from('clinics')
          .where('id', this.clinicId)
          .update({ sla: JSON.stringify(value) })
      case 'neuroopen-doctors':
        return this.saveDoctors(trx, value, users)
      case 'neuroopen-catalogs':
        return this.saveCatalogs(trx, value)
    }
  }

  async remove(key: string) {
    const examData = examDataKeyOf(key)
    if (examData) {
      if (!canWrite(this.user, key)) throw new StateError('Forbidden', 403)
      const ids = await this.examIdsOf([examData.code])
      await db
        .from('exam_data')
        .where({ exam_id: ids.get(examData.code), key: examData.kind })
        .delete()
      return
    }
    if (USER_SETTING_KEYS[key]) {
      await db
        .from('user_settings')
        .where({ user_id: this.user.id, key: USER_SETTING_KEYS[key] })
        .delete()
      return
    }
    throw new StateError('Unknown key', 422)
  }

  private async examId(trx: TransactionClientContract, code: string) {
    const ids = await this.examIdsOf([code], trx)
    const id = ids.get(code)
    if (!id) throw new StateError(`Unknown exam ${code}`, 422)
    return id
  }

  private async saveExams(
    trx: TransactionClientContract,
    list: Json[],
    users: Awaited<ReturnType<StateService['usersOf']>>
  ) {
    const ids = await this.examIdsOf(
      list.map((e) => e.id),
      trx
    )
    for (const exam of list) {
      if (ids.has(exam.id)) continue
      const patient: Row | null = exam.mrn
        ? await trx
            .from('patients')
            .where({ clinic_id: this.clinicId, mrn: exam.mrn })
            .whereNull('deleted_at')
            .first()
        : null
      const {
        id,
        patient: patientName,
        sex,
        mrn,
        receivedAt,
        receivedMin,
        status,
        doctor,
        type,
        priority,
        edf,
        ...data
      } = exam
      await trx.table('exams').insert({
        clinic_id: this.clinicId,
        code: id,
        patient_id: patient?.id ?? null,
        type,
        priority: priority === 'urgent' ? 'urgent' : 'routine',
        status: 'pending',
        doctor_id: users.idOf(doctor),
        data: JSON.stringify(patient ? data : { ...data, patient: patientName, sex, mrn }),
        created_at: date(receivedAt) ?? new Date(),
      })
    }
  }

  private async saveDeleted(trx: TransactionClientContract, map: Record<string, Json>) {
    const rows: Row[] = await trx
      .from('exams')
      .where('clinic_id', this.clinicId)
      .whereIn('code', Object.keys(map))
      .select('id', 'code', 'deleted_at', 'data')
    for (const row of rows) {
      const entry = map[row.code]
      if (entry && !row.deleted_at) {
        await trx
          .from('exams')
          .where('id', row.id)
          .update({
            deleted_at: date(entry.at) ?? new Date(),
            data: JSON.stringify({ ...row.data, deleted: entry }),
          })
      } else if (!entry && row.deleted_at) {
        const data = { ...row.data }
        delete data.deleted
        await trx
          .from('exams')
          .where('id', row.id)
          .update({ deleted_at: null, data: JSON.stringify(data) })
      }
    }
  }

  private async savePatients(trx: TransactionClientContract, list: Json[]) {
    for (const p of list) {
      const { name, birth, sex, mrn, doc, phone, guardian, consent, ...data } = p
      delete data.consentFile
      const row = {
        name,
        birth_date: birth || null,
        sex: sex === 'F' || sex === 'M' ? sex : null,
        cpf: doc || null,
        phone: phone || null,
        guardian: guardian || null,
        consent: consent ? JSON.stringify(consent) : null,
        data: JSON.stringify(data),
      }
      const existing = await trx.from('patients').where({ clinic_id: this.clinicId, mrn }).first()
      if (existing?.deleted_at) continue
      if (existing) await trx.from('patients').where('id', existing.id).update(row)
      else await trx.table('patients').insert({ ...row, clinic_id: this.clinicId, mrn })
    }
  }

  private async saveCatalogs(trx: TransactionClientContract, value: Json) {
    const clinic = await trx.from('clinics').where('id', this.clinicId).forUpdate().firstOrFail()
    const catalogs: Record<string, Json[]> = {}
    for (const kind of CATALOGS) {
      const items: Json[] = (Array.isArray(value?.[kind]) ? value[kind] : [])
        .filter(
          (i: Json) =>
            /^[\w-]{1,40}$/.test(String(i?.id)) && typeof i.name === 'string' && i.name.trim()
        )
        .map((i: Json) => ({
          id: i.id,
          name: i.name.trim().replace(/\s+/g, ' ').slice(0, 80),
          ...(i.deletedAt ? { deletedAt: Number(i.deletedAt) || Date.now() } : {}),
        }))
      const sent = new Map(items.map((i) => [i.id, i]))
      const old: Json[] = clinic.catalogs?.[kind] ?? []
      catalogs[kind] = [
        ...old.map((i) => sent.get(i.id) ?? i),
        ...items.filter((i) => !old.some((o) => o.id === i.id)),
      ]
    }
    await trx
      .from('clinics')
      .where('id', this.clinicId)
      .update({ catalogs: JSON.stringify(catalogs) })
  }

  private async saveConsents(trx: TransactionClientContract, map: Record<string, Json>) {
    for (const [mrn, consent] of Object.entries(map)) {
      await trx
        .from('patients')
        .where({ clinic_id: this.clinicId, mrn })
        .whereNull('deleted_at')
        .update({ consent: consent ? JSON.stringify(consent) : null })
    }
  }

  private async saveAssignments(
    trx: TransactionClientContract,
    map: Record<string, string>,
    users: Awaited<ReturnType<StateService['usersOf']>>
  ) {
    for (const [code, doctor] of Object.entries(map)) {
      if (doctor === null) continue
      await trx
        .from('exams')
        .where({ clinic_id: this.clinicId, code })
        .whereNot('status', 'reported')
        .update({ doctor_id: users.idOf(doctor), status: doctor ? 'in_progress' : 'pending' })
    }
  }

  private async saveReports(
    trx: TransactionClientContract,
    map: Record<string, Json>,
    users: Awaited<ReturnType<StateService['usersOf']>>
  ) {
    const revs: Record<string, number> = {}
    for (const [code, sent] of Object.entries(map)) {
      if (!sent) continue
      const examId = await this.examId(trx, code)
      const existing = await trx.from('reports').where('exam_id', examId).forUpdate().first()
      const record = sameContent(existing?.data, sent)
        ? {
            ...sent,
            rev: Number(existing.data.rev ?? 0) + 1,
            events: mergeEvents(existing.data, sent),
          }
        : { ...sent, rev: checkRev(existing?.data, sent) }
      revs[code] = record.rev
      const first = record.history?.[0] ?? record
      const row = {
        version: record.version ?? 1,
        hash: record.hash,
        signed_by: users.idOf(record.signedBy),
        signed_at: date(record.signedAt),
        first_signed_at: date(first.signedAt),
        data: JSON.stringify(record),
      }
      if (existing) await trx.from('reports').where('exam_id', examId).update(row)
      else await trx.table('reports').insert({ ...row, exam_id: examId })
      await trx
        .from('exams')
        .where('id', examId)
        .update({ status: 'reported', doctor_id: users.idOf(first.signedBy) })
    }
    return { revs }
  }

  private async replaceByExam(
    trx: TransactionClientContract,
    table: string,
    map: Record<string, Json>,
    build: (examId: string, value: Json) => Row[] | Row
  ) {
    const ids = await this.examIdsOf(Object.keys(map), trx)
    for (const [code, value] of Object.entries(map)) {
      const examId = ids.get(code)
      if (!examId) continue
      await trx.from(table).where('exam_id', examId).delete()
      if (value === null) continue
      const built = build(examId, value)
      const list = Array.isArray(built) ? built : [built]
      if (list.length) await trx.table(table).insert(list)
    }
  }

  private saveReviews(
    trx: TransactionClientContract,
    map: Record<string, Json>,
    users: Awaited<ReturnType<StateService['usersOf']>>
  ) {
    return this.replaceByExam(trx, 'reviews', map, (examId, review) => {
      const { author, reviewer, status, ...data } = review
      const authorId = users.idOf(author)
      const reviewerId = users.idOf(reviewer)
      if (!authorId || !reviewerId) throw new StateError('Unknown reviewer', 422)
      return {
        exam_id: examId,
        author_id: authorId,
        reviewer_id: reviewerId,
        status,
        data: JSON.stringify(data),
      }
    })
  }

  private saveOpinions(
    trx: TransactionClientContract,
    map: Record<string, Json[]>,
    users: Awaited<ReturnType<StateService['usersOf']>>
  ) {
    return this.replaceByExam(trx, 'second_opinions', map, (examId, list: Json[]) =>
      list.map(({ id, from, to, question, at, answer, answeredAt, ...data }) => {
        const fromId = users.idOf(from)
        const toId = users.idOf(to)
        if (!fromId || !toId) throw new StateError('Unknown doctor', 422)
        return {
          id: String(id),
          exam_id: examId,
          from_id: fromId,
          to_id: toId,
          question,
          answer: answer || null,
          answered_at: date(answeredAt),
          created_at: date(at) ?? new Date(),
          data: JSON.stringify(data),
        }
      })
    )
  }

  private saveCritical(
    trx: TransactionClientContract,
    map: Record<string, Json>,
    users: Awaited<ReturnType<StateService['usersOf']>>
  ) {
    return this.replaceByExam(trx, 'critical_results', map, (examId, c) => ({
      exam_id: examId,
      marked_by: users.idOf(c.markedBy),
      marked_at: date(c.markedAt) ?? new Date(),
      acked_at: date(c.ack?.at),
      data: JSON.stringify(c),
    }))
  }

  private async saveComments(
    trx: TransactionClientContract,
    map: Record<string, Json[]>,
    users: Awaited<ReturnType<StateService['usersOf']>>
  ) {
    const ids = await this.examIdsOf(Object.keys(map), trx)
    for (const [code, threads] of Object.entries(map)) {
      const examId = ids.get(code)
      if (!examId) continue
      await trx.from('comment_threads').where('exam_id', examId).delete()
      if (!threads) continue
      for (const [position, t] of threads.entries()) {
        await trx.table('comment_threads').insert({
          id: String(t.id),
          exam_id: examId,
          anchor: t.anchor ? JSON.stringify(t.anchor) : null,
          resolved_by: users.idOf(t.resolved?.by),
          resolved_at: date(t.resolved?.at),
          position,
        })
        const msgs = (t.msgs ?? []).filter((m: Json) => users.idOf(m.by))
        if (msgs.length) {
          await trx.table('comments').insert(
            msgs.map((m: Json) => ({
              id: String(m.id),
              thread_id: String(t.id),
              author_id: users.idOf(m.by),
              body: m.text,
              mentions: (m.mentions ?? []).map((n: string) => users.idOf(n)).filter(Boolean),
              created_at: date(m.at) ?? new Date(),
            }))
          )
        }
      }
    }
  }

  private saveTemplates(trx: TransactionClientContract, list: Json[]) {
    return this.mergeById(trx, 'report_templates', list, 'top', (t) => ({
      name: t.name,
      exam_type: t.type || null,
      html: t.html,
      builtin: !!t.builtin,
      updated_at: date(t.updatedAt),
    }))
  }

  private savePhrases(trx: TransactionClientContract, list: Json[]) {
    return this.mergeById(trx, 'phrase_templates', list, 'bottom', (p) => ({
      grp: p.group,
      body: p.text,
    }))
  }

  private async mergeById(
    trx: TransactionClientContract,
    table: string,
    list: Json[],
    place: 'top' | 'bottom',
    build: (item: Json) => Row
  ) {
    await trx.from('clinics').where('id', this.clinicId).forUpdate().first()
    const rows: Row[] = await trx.from(table).where('clinic_id', this.clinicId)
    const byId = new Map(rows.map((r) => [r.id, r]))
    const fresh = list.filter((i) => !byId.has(String(i?.id)))
    const positions = rows.map((r) => r.position)
    let next =
      place === 'top' ? Math.min(0, ...positions) - fresh.length : Math.max(-1, ...positions) + 1
    for (const item of list) {
      const id = String(item?.id ?? '')
      if (!/^[\w-]{1,60}$/.test(id)) continue
      const existing = byId.get(id)
      if (existing?.deleted_at) continue
      const row = {
        ...build(item),
        deleted_at: item.deletedAt ? (date(item.deletedAt) ?? new Date()) : null,
      }
      if (existing) await trx.from(table).where({ clinic_id: this.clinicId, id }).update(row)
      else await trx.table(table).insert({ ...row, id, clinic_id: this.clinicId, position: next++ })
    }
  }

  private async saveUsers(
    trx: TransactionClientContract,
    list: Json[],
    users: Awaited<ReturnType<StateService['usersOf']>>
  ) {
    for (const u of list) {
      const email = String(u.email).toLowerCase()
      const existing = users.rows.find((r) => r.id === u.id || r.email === email)
      const role = u.role === 'doctor' && u.resident ? 'resident' : u.role
      const row = {
        full_name: u.name,
        email,
        role,
        is_coordinator: role === 'doctor' && !!u.coordinator,
        is_active: u.active !== false,
        supervisor_id: role === 'resident' ? users.idOf(u.supervisor) : null,
        updated_at: new Date(),
        ...(typeof u.password === 'string' && u.password.length >= 8
          ? { password: await hash.make(u.password), must_change_password: true }
          : {}),
      }
      if (existing) {
        await trx.from('users').where('id', existing.id).update(row)
      } else {
        await trx.table('users').insert({
          ...row,
          clinic_id: this.clinicId,
          password: row.password ?? (await hash.make(string.random(24))),
          created_at: new Date(),
        })
      }
    }
  }

  private async saveDoctors(
    trx: TransactionClientContract,
    map: Record<string, Json>,
    users: Awaited<ReturnType<StateService['usersOf']>>
  ) {
    const role = roleOf(this.user)
    for (const [name, profile] of Object.entries(map)) {
      const id = users.idOf(name)
      if (!id || !profile) continue
      if (id !== this.user.id && role !== 'coordinator') continue
      const data = { ...profile }
      delete data.name
      await trx
        .from('users')
        .where('id', id)
        .update({ profile: JSON.stringify(data) })
    }
  }

  private async saveAnnotations(trx: TransactionClientContract, code: string, list: Json[]) {
    const examId = await this.examId(trx, code)
    await trx.from('annotations').where('exam_id', examId).delete()
    if (!list.length) return
    await trx.table('annotations').insert(
      list.map((a) => ({
        id: String(a.id),
        exam_id: examId,
        t: a.t,
        duration: a.d ?? null,
        label: a.label,
        source: a.src === 'ai' ? 'ai' : 'doctor',
        ai_score: a.score ?? null,
        created_by: this.user.id,
      }))
    )
  }

  private async saveExamData(
    trx: TransactionClientContract,
    code: string,
    kind: string,
    value: Json
  ) {
    const examId = await this.examId(trx, code)
    let data = value
    if (kind === 'draft') {
      const current = await trx
        .from('exam_data')
        .where({ exam_id: examId, key: kind })
        .forUpdate()
        .first()
      data = { ...value, rev: checkRev(current?.data, value) }
    }
    await trx
      .table('exam_data')
      .insert({ exam_id: examId, key: kind, data: JSON.stringify(data), updated_at: new Date() })
      .onConflict(['exam_id', 'key'])
      .merge()
    return kind === 'draft' ? { rev: data.rev } : undefined
  }

  private async saveUserSetting(trx: TransactionClientContract, kind: string, value: Json) {
    await trx
      .table('user_settings')
      .insert({ user_id: this.user.id, key: kind, data: JSON.stringify(value) })
      .onConflict(['user_id', 'key'])
      .merge()
  }
}
