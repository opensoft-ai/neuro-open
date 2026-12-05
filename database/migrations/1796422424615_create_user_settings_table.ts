import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('user_settings', (table) => {
      table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE')
      table
        .enum('key', ['montages', 'dictation', 'assistant', 'assistant_chats', 'notif_read'])
        .notNullable()
      table.jsonb('data').notNullable()
      table.primary(['user_id', 'key'])
    })
  }

  async down() {
    this.schema.dropTable('user_settings')
  }
}
