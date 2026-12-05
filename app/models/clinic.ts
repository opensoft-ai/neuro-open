import { ClinicSchema } from '#database/schema'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'

export default class Clinic extends ClinicSchema {
  @hasMany(() => User) declare users: HasMany<typeof User>
}
