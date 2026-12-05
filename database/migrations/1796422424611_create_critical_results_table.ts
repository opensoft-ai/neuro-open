import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('critical_results', (table) => {
      table.uuid('exam_id').primary().references('id').inTable('exams').onDelete('CASCADE')
      table.uuid('marked_by').references('id').inTable('users')
      table.timestamp('marked_at', { useTz: true }).notNullable()
      table.timestamp('acked_at', { useTz: true })
      table.jsonb('data').notNullable()
    })
  }

  async down() {
    this.schema.dropTable('critical_results')
  }
}
