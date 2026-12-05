import db from '@adonisjs/lucid/services/db'
import type { TransactionClientContract } from '@adonisjs/lucid/types/database'

type Client = typeof db | TransactionClientContract

export const SEQUENCES = {
  exam: { table: 'exams', column: 'code', prefix: 'EX-', floor: 2412 },
  patient: { table: 'patients', column: 'mrn', prefix: 'P-', floor: 10482 },
}

export type SequenceKind = keyof typeof SEQUENCES

async function lastNumber(
  client: Client,
  kind: SequenceKind,
  clinicId: string,
  counters: Record<string, number> | null
) {
  const { table, column, floor } = SEQUENCES[kind]
  const row = await client
    .from(table)
    .where('clinic_id', clinicId)
    .select(client.raw(`max(nullif(regexp_replace(${column}, '[^0-9]', '', 'g'), '')::int) as max`))
    .first()
  return Math.max(floor, Number(row?.max ?? 0), Number(counters?.[kind] ?? 0))
}

export async function peekCode(kind: SequenceKind, clinicId: string) {
  const clinic = await db.from('clinics').where('id', clinicId).select('sequences').first()
  return `${SEQUENCES[kind].prefix}${(await lastNumber(db, kind, clinicId, clinic?.sequences)) + 1}`
}

export async function nextCode(
  trx: TransactionClientContract,
  kind: SequenceKind,
  clinicId: string
) {
  const clinic = await trx
    .from('clinics')
    .where('id', clinicId)
    .forUpdate()
    .select('sequences')
    .firstOrFail()
  const next = (await lastNumber(trx, kind, clinicId, clinic.sequences)) + 1
  await trx
    .from('clinics')
    .where('id', clinicId)
    .update({ sequences: JSON.stringify({ ...clinic.sequences, [kind]: next }) })
  return `${SEQUENCES[kind].prefix}${next}`
}
