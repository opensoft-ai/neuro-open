import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('reports', (table) => {
      table.uuid('exam_id').primary().references('id').inTable('exams').onDelete('CASCADE')
      table.integer('version').notNullable().defaultTo(1)
      table.text('hash').notNullable()
      table.uuid('signed_by').references('id').inTable('users')
      table.timestamp('signed_at', { useTz: true }).notNullable()
      table.timestamp('first_signed_at', { useTz: true }).notNullable()
      table.jsonb('data').notNullable()
    })
    this.schema.raw('create index reports_hash on reports (upper(left(hash, 8)))')
  }

  async down() {
    this.schema.dropTable('reports')
  }
}
