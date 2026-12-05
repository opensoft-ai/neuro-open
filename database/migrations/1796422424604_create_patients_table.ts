import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('patients', (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.uuid('clinic_id').notNullable().references('id').inTable('clinics')
      table.text('mrn').notNullable()
      table.text('name').notNullable()
      table.date('birth_date')
      table.enum('sex', ['F', 'M'])
      table.text('cpf')
      table.text('phone')
      table.text('guardian')
      table.jsonb('consent')
      table.jsonb('data').notNullable().defaultTo('{}')
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.unique(['clinic_id', 'mrn'])
    })
    this.schema.raw('create index patients_name on patients using gin (name gin_trgm_ops)')
  }

  async down() {
    this.schema.dropTable('patients')
  }
}
