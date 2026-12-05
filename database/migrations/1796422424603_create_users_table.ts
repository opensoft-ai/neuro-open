import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('users', (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.uuid('clinic_id').notNullable().references('id').inTable('clinics')
      table.text('full_name').notNullable()
      table.string('email', 254).notNullable().unique()
      table.string('password').notNullable()
      table.enum('role', ['doctor', 'resident', 'technician', 'reception']).notNullable()
      table.boolean('is_coordinator').notNullable().defaultTo(false)
      table.boolean('is_active').notNullable().defaultTo(true)
      table.uuid('supervisor_id').references('id').inTable('users')
      table.jsonb('profile').notNullable().defaultTo('{}')
      table.timestamp('last_access_at', { useTz: true })
      table.timestamp('created_at', { useTz: true }).notNullable()
      table.timestamp('updated_at', { useTz: true })
      table.unique(['clinic_id', 'full_name'])
    })
  }

  async down() {
    this.schema.dropTable('users')
  }
}
