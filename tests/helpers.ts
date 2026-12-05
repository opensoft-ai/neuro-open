import type { Group } from '@japa/runner/core'
import db from '@adonisjs/lucid/services/db'
import testUtils from '@adonisjs/core/services/test_utils'
import User from '#models/user'
import DemoSeeder from '#database/seeders/demo_seeder'

export const EMAILS = {
  coordinator: 'helena.prado@clinicaexemplo.com.br',
  doctor: 'ricardo.alves@clinicaexemplo.com.br',
  resident: 'felipe.costa@clinicaexemplo.com.br',
  technician: 'carlos.menezes@clinicaexemplo.com.br',
  reception: 'recepcao@clinicaexemplo.com.br',
  inactive: 'renata.lima@clinicaexemplo.com.br',
}

export function withDemo(group: Group) {
  group.each.setup(async () => {
    const rollback = await testUtils.db().withGlobalTransaction()
    await new DemoSeeder(db.connection()).run()
    return rollback
  })
}

export const userAs = (who: keyof typeof EMAILS) => User.findByOrFail('email', EMAILS[who])

export const examOf = (code: string) => db.from('exams').where('code', code).firstOrFail()
