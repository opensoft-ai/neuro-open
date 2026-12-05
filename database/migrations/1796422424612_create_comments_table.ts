import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('comment_threads', (table) => {
      table.text('id').primary()
      table.uuid('exam_id').notNullable().references('id').inTable('exams').onDelete('CASCADE')
      table.jsonb('anchor')
      table.uuid('resolved_by').references('id').inTable('users')
      table.timestamp('resolved_at', { useTz: true })
      table.integer('position').notNullable().defaultTo(0)
      table.index(['exam_id'])
    })
    this.schema.createTable('comments', (table) => {
      table.text('id').primary()
      table
        .text('thread_id')
        .notNullable()
        .references('id')
        .inTable('comment_threads')
        .onDelete('CASCADE')
      table.uuid('author_id').notNullable().references('id').inTable('users')
      table.text('body').notNullable()
      table.specificType('mentions', 'uuid[]').notNullable().defaultTo('{}')
      table.timestamp('created_at', { useTz: true }).notNullable()
      table.index(['thread_id', 'created_at'])
    })
    this.schema.raw('create index comments_mentions on comments using gin (mentions)')
  }

  async down() {
    this.schema.dropTable('comments')
    this.schema.dropTable('comment_threads')
  }
}
