import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('exams', (table) => {
      table.uuid('id').primary().defaultTo(this.raw('gen_random_uuid()'))
      table.uuid('clinic_id').notNullable().references('id').inTable('clinics')
      table.text('code').notNullable()
      table.uuid('patient_id').references('id').inTable('patients')
      table.enum('type', ['routine', 'prolonged', 'sleep', 'video']).notNullable()
      table.enum('priority', ['routine', 'urgent']).notNullable().defaultTo('routine')
      table
        .enum('status', ['pending', 'in_progress', 'reported'])
        .notNullable()
        .defaultTo('pending')
      table.uuid('doctor_id').references('id').inTable('users')
      table.text('edf_path')
      table.jsonb('data').notNullable().defaultTo('{}')
      table.timestamp('created_at', { useTz: true }).notNullable().defaultTo(this.now())
      table.timestamp('deleted_at', { useTz: true })
      table.unique(['clinic_id', 'code'])
    })
    this.schema.raw(
      `create index exams_queue on exams (clinic_id, (priority = 'urgent') desc, created_at) where status <> 'reported' and deleted_at is null`
    )
    this.schema.raw('create index exams_patient on exams (patient_id, created_at desc)')
  }

  async down() {
    this.schema.dropTable('exams')
  }
}
