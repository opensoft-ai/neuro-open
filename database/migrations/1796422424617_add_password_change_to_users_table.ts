import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.alterTable('users', (table) => {
      table.boolean('must_change_password').notNullable().defaultTo(false)
      table.timestamp('password_changed_at', { useTz: true })
    })
  }

  async down() {
    this.schema.alterTable('users', (table) => {
      table.dropColumns('must_change_password', 'password_changed_at')
    })
  }
}
