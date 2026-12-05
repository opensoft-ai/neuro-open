import { ClinicSchema } from '#database/schema'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'

const IMAGE = /^data:image\/(png|jpeg|svg\+xml);base64,[A-Za-z0-9+/=]+$/

export default class Clinic extends ClinicSchema {
  @hasMany(() => User) declare users: HasMany<typeof User>

  static logoOf(settings: { logo?: unknown } | null | undefined) {
    const logo = settings?.logo
    return typeof logo === 'string' && IMAGE.test(logo) ? logo : null
  }
}
