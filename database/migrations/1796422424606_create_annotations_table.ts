import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('annotations', (table) => {
      table.text('id').primary()
      table.uuid('exam_id').notNullable().references('id').inTable('exams').onDelete('CASCADE')
      table.float('t').notNullable()
      table.float('duration')
      table.text('label').notNullable()
      table.enum('source', ['doctor', 'ai']).notNullable().defaultTo('doctor')
      table.float('ai_score')
      table.uuid('created_by').references('id').inTable('users')
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.index(['exam_id', 't'])
    })
  }

  async down() {
    this.schema.dropTable('annotations')
  }
}
