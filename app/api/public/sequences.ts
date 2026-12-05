import type { TransactionClientContract } from '@adonisjs/lucid/types/database'

const SEQUENCES = {
  exam: { table: 'exams', column: 'code', prefix: 'EX-', floor: 2412 },
  patient: { table: 'patients', column: 'mrn', prefix: 'P-', floor: 10482 },
}

export async function nextCode(
  trx: TransactionClientContract,
  kind: keyof typeof SEQUENCES,
  clinicId: string
) {
  const { table, column, prefix, floor } = SEQUENCES[kind]
  await trx.rawQuery('select pg_advisory_xact_lock(hashtext(?))', [`${table}:${clinicId}`])
  const row = await trx
    .from(table)
    .where('clinic_id', clinicId)
    .select(trx.raw(`max(nullif(regexp_replace(${column}, '[^0-9]', '', 'g'), '')::int) as max`))
    .first()
  return `${prefix}${Math.max(floor, Number(row?.max ?? 0)) + 1}`
}
