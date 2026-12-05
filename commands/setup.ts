import { BaseCommand, flags } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'

const ROLES = ['doctor', 'technician', 'reception'] as const

export default class Setup extends BaseCommand {
  static commandName = 'setup'
  static description = 'Create a clinic and its first user (coordinator)'
  static options: CommandOptions = { startApp: true }

  @flags.string({ description: 'Clinic name' })
  declare clinic: string

  @flags.string({ description: 'Full name of the first user' })
  declare name: string

  @flags.string({ description: 'E-mail used to log in' })
  declare email: string

  @flags.string({ description: 'doctor, technician or reception', default: 'doctor' })
  declare role: string

  @flags.string({ description: 'Password (asked when omitted)' })
  declare password: string

  async run() {
    const { default: db } = await import('@adonisjs/lucid/services/db')
    const { default: hash } = await import('@adonisjs/core/services/hash')

    const clinic = (this.clinic ?? (await this.prompt.ask('Clinic name'))).trim()
    const name = (this.name ?? (await this.prompt.ask('Full name of the first user'))).trim()
    const email = (this.email ?? (await this.prompt.ask('E-mail'))).trim().toLowerCase()
    const password = this.password ?? (await this.prompt.secure('Password (min. 8 characters)'))
    const role = this.role as (typeof ROLES)[number]

    const errors = [
      !clinic && 'Clinic name is required',
      !name && 'Name is required',
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && 'Invalid e-mail',
      password.length < 8 && 'Password must have at least 8 characters',
      !ROLES.includes(role) && `Role must be one of: ${ROLES.join(', ')}`,
      (await db.from('users').where('email', email).first()) && 'E-mail already in use',
    ].filter(Boolean)
    if (errors.length) {
      errors.forEach((e) => this.logger.error(e as string))
      this.exitCode = 1
      return
    }

    await db.transaction(async (trx) => {
      const [row] = await trx
        .table('clinics')
        .insert({ name: clinic, settings: JSON.stringify({ name: clinic }) })
        .returning('id')
      await trx.table('users').insert({
        clinic_id: row.id,
        full_name: name,
        email,
        password: await hash.make(password),
        role,
        is_coordinator: true,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      })
    })
    this.logger.success(`Clinic "${clinic}" created. Log in as ${email}.`)
  }
}
