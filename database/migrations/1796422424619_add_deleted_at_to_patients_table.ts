import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.alterTable('patients', (table) => {
      table.timestamp('deleted_at', { useTz: true })
    })
  }

  async down() {
    this.schema.alterTable('patients', (table) => {
      table.dropColumn('deleted_at')
    })
  }
}
