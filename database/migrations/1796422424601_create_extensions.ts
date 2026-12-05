import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.raw('create extension if not exists pg_trgm')
  }

  async down() {
    this.schema.raw('drop extension if exists pg_trgm')
  }
}
