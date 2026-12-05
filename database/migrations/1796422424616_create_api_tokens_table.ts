import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('api_tokens', (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.uuid('clinic_id').notNullable().references('id').inTable('clinics')
      table.text('name').notNullable()
      table.text('prefix').notNullable()
      table.text('token_hash').notNullable().unique()
      table.timestamp('expires_at', { useTz: true })
      table.boolean('is_active').notNullable().defaultTo(true)
      table.timestamp('last_used_at', { useTz: true })
      table.uuid('created_by').notNullable().references('id').inTable('users')
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.uuid('updated_by').references('id').inTable('users')
      table.timestamp('updated_at', { useTz: true })
      table.index(['clinic_id', 'created_at'])
    })
  }

  async down() {
    this.schema.dropTable('api_tokens')
  }
}
