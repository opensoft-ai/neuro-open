import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

const PRIVATE = new Set([
  'report',
  'html',
  'text',
  'signature',
  'order',
  'indication',
  'techEvents',
  'thread',
])

const strip = (value: any): any => {
  if (Array.isArray(value)) return value.map(strip)
  if (!value || typeof value !== 'object') return value
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => !PRIVATE.has(key))
      .map(([key, v]) => [key, strip(v)])
  )
}

const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => `${part[0].toUpperCase()}.`)
    .join(' ')

export default class VerifyController {
  async show({ request, view }: HttpContext) {
    const code = String(request.input('c', ''))
      .toUpperCase()
      .replace(/[^0-9A-F]/g, '')
    const state: Record<string, any> = {}
    if (code.length === 8) {
      const like = `%"hash": "${code.toLowerCase()}%`
      const row = await db
        .from('reports as r')
        .join('exams as e', 'e.id', 'r.exam_id')
        .whereNull('e.deleted_at')
        .where((q) => {
          q.whereRaw('upper(left(r.hash, 8)) = ?', [code]).orWhereRaw('r.data::text like ?', [like])
        })
        .select('r.data', 'e.id as exam_id', 'e.clinic_id')
        .first()
      if (row) {
        const clinic = await db.from('clinics').where('id', row.clinic_id).first()
        const exam = row.data.exam ?? {}
        const record = {
          ...strip(row.data),
          exam: {
            id: exam.id,
            type: exam.type,
            examDate: exam.examDate,
            age: exam.age,
            patient: initials(exam.patient),
          },
        }
        state['neuroopen-reports'] = { [exam.id]: record }
        state['neuroopen-clinic'] = {
          ...clinic.settings,
          name: clinic.name,
          logo: clinic.settings?.logo ?? null,
        }
        await db.table('exam_log').insert({
          exam_id: row.exam_id,
          actor_name: 'Visitante (sem login)',
          actor_role: 'public',
          action: 'verified',
          detail: code.replace(/(.{4})/, '$1-'),
        })
      }
    }
    view.share({
      neuroState: JSON.stringify(state).replace(/</g, '\\u003c'),
      neuroUser: 'null',
    })
    return view.render('pages/verify')
  }
}
