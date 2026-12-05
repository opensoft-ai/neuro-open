import { ExamSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Patient from '#models/patient'

export default class Exam extends ExamSchema {
  @belongsTo(() => Patient) declare patient: BelongsTo<typeof Patient>
}
