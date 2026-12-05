import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.alterTable('clinics', (table) => {
      table.jsonb('sequences').notNullable().defaultTo('{}')
    })
  }

  async down() {
    this.schema.alterTable('clinics', (table) => {
      table.dropColumn('sequences')
    })
  }
}
