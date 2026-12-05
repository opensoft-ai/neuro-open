import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('reviews', (table) => {
      table.uuid('exam_id').primary().references('id').inTable('exams').onDelete('CASCADE')
      table.uuid('author_id').notNullable().references('id').inTable('users')
      table.uuid('reviewer_id').notNullable().references('id').inTable('users')
      table.enum('status', ['pending', 'returned', 'approved']).notNullable()
      table.jsonb('data').notNullable().defaultTo('{}')
    })
    this.schema.raw(
      `create index reviews_reviewer on reviews (reviewer_id) where status = 'pending'`
    )
  }

  async down() {
    this.schema.dropTable('reviews')
  }
}
