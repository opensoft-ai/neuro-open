import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.alterTable('patients', (table) => {
      table.string('consent_file', 300)
    })
  }

  async down() {
    this.schema.alterTable('patients', (table) => {
      table.dropColumn('consent_file')
    })
  }
}
