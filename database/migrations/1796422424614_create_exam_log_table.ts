import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('exam_log', (table) => {
      table.bigIncrements('id')
      table.uuid('exam_id').notNullable().references('id').inTable('exams').onDelete('CASCADE')
      table.uuid('actor_id').references('id').inTable('users')
      table.text('actor_name').notNullable()
      table.text('actor_role').notNullable()
      table.text('action').notNullable()
      table.text('detail').notNullable().defaultTo('')
      table.timestamp('at', { useTz: true }).notNullable().defaultTo(this.now())
      table.index(['exam_id', 'at'])
    })
    this.schema.raw(`
      create or replace function exam_log_append_only() returns trigger language plpgsql as $$
      begin
        if tg_op = 'DELETE' and not exists (select 1 from exams where id = old.exam_id) then
          return old;
        end if;
        raise exception 'exam_log is append-only';
      end $$
    `)
    this.schema.raw(`
      create trigger exam_log_append_only
      before update or delete on exam_log
      for each row execute function exam_log_append_only()
    `)
  }

  async down() {
    this.schema.dropTable('exam_log')
    this.schema.raw('drop function if exists exam_log_append_only')
  }
}
