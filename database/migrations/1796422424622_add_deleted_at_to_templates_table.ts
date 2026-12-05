import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    for (const name of ['report_templates', 'phrase_templates']) {
      this.schema.alterTable(name, (table) => {
        table.timestamp('deleted_at', { useTz: true })
      })
    }
  }

  async down() {
    for (const name of ['report_templates', 'phrase_templates']) {
      this.schema.alterTable(name, (table) => {
        table.dropColumn('deleted_at')
      })
    }
  }
}
