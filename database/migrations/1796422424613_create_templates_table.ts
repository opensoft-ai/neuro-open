import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('report_templates', (table) => {
      table.text('id').notNullable()
      table.uuid('clinic_id').notNullable().references('id').inTable('clinics').onDelete('CASCADE')
      table.text('name').notNullable()
      table.text('exam_type')
      table.text('html').notNullable()
      table.boolean('builtin').notNullable().defaultTo(false)
      table.integer('position').notNullable().defaultTo(0)
      table.timestamp('updated_at', { useTz: true })
      table.primary(['clinic_id', 'id'])
    })
    this.schema.createTable('phrase_templates', (table) => {
      table.text('id').notNullable()
      table.uuid('clinic_id').notNullable().references('id').inTable('clinics').onDelete('CASCADE')
      table.text('grp').notNullable()
      table.text('body').notNullable()
      table.integer('position').notNullable().defaultTo(0)
      table.primary(['clinic_id', 'id'])
    })
  }

  async down() {
    this.schema.dropTable('phrase_templates')
    this.schema.dropTable('report_templates')
  }
}
