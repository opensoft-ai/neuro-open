import { test } from '@japa/runner'
import ace from '@adonisjs/core/services/ace'
import db from '@adonisjs/lucid/services/db'
import testUtils from '@adonisjs/core/services/test_utils'

const args = (email: string, password = 'senha-forte-123') => [
  '--clinic=Clínica Nova',
  '--name=Dra. Ana Teste',
  `--email=${email}`,
  `--password=${password}`,
]

test.group('setup command', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('creates the clinic and its coordinator on an empty database', async ({
    client,
    assert,
  }) => {
    const command = await ace.exec('setup', args('Ana@ClinicaNova.test'))
    assert.equal(command.exitCode, 0)

    const user = await db.from('users').where('email', 'ana@clinicanova.test').firstOrFail()
    const clinic = await db.from('clinics').where('id', user.clinic_id).firstOrFail()
    assert.equal(clinic.name, 'Clínica Nova')
    assert.isTrue(user.is_coordinator)
    assert.equal(user.role, 'doctor')

    const login = await client
      .post('/login')
      .withCsrfToken()
      .form({ email: 'ana@clinicanova.test', password: 'senha-forte-123' })
      .redirects(0)
    assert.include(login.header('location'), '/worklist')

    const duplicate = await ace.exec('setup', args('ana@clinicanova.test'))
    assert.equal(duplicate.exitCode, 1)
    const weak = await ace.exec('setup', args('outra@clinicanova.test', '123'))
    assert.equal(weak.exitCode, 1)
    const clinics = await db.from('clinics').count('* as n')
    assert.equal(Number(clinics[0].n), 1)
  })
})
