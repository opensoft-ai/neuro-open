import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('exam_data', (table) => {
      table.uuid('exam_id').notNullable().references('id').inTable('exams').onDelete('CASCADE')
      table.enum('key', ['ai', 'draft', 'hypnogram', 'clip', 'channels']).notNullable()
      table.jsonb('data').notNullable()
      table.timestamp('updated_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.primary(['exam_id', 'key'])
    })
  }

  async down() {
    this.schema.dropTable('exam_data')
  }
}
