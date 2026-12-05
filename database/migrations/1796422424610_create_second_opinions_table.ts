import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('second_opinions', (table) => {
      table.text('id').primary()
      table.uuid('exam_id').notNullable().references('id').inTable('exams').onDelete('CASCADE')
      table.uuid('from_id').notNullable().references('id').inTable('users')
      table.uuid('to_id').notNullable().references('id').inTable('users')
      table.text('question').notNullable()
      table.text('answer')
      table.timestamp('answered_at', { useTz: true })
      table.jsonb('data').notNullable().defaultTo('{}')
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
    })
    this.schema.raw('create index opinions_to on second_opinions (to_id) where answered_at is null')
  }

  async down() {
    this.schema.dropTable('second_opinions')
  }
}
