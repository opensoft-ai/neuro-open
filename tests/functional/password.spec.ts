import { test } from '@japa/runner'
import hash from '@adonisjs/core/services/hash'
import db from '@adonisjs/lucid/services/db'
import { userAs, withDemo } from '#tests/helpers'

const TEMPORARY = 'provisoria1'

async function temporaryUser() {
  const user = await userAs('technician')
  user.password = TEMPORARY
  user.mustChangePassword = true
  await user.save()
  return user
}

function change(client: any, user: any, fields: Record<string, string>) {
  return client.post('/password').loginAs(user).withCsrfToken().form(fields).redirects(0)
}

test.group('password', (group) => {
  withDemo(group)

  test('a temporary password blocks everything until it is changed', async ({ client }) => {
    const user = await temporaryUser()
    const page = await client.get('/worklist').loginAs(user).redirects(0)
    page.assertStatus(302)
    page.assertHeader('location', '/password')

    const api = await client
      .put('/api/state')
      .loginAs(user)
      .withCsrfToken()
      .json({ key: 'neuroopen-clinic', value: {} })
    api.assertStatus(403)

    const form = await client.get('/password').loginAs(user)
    form.assertStatus(200)
  })

  test('the new password must be valid and different', async ({ client, assert }) => {
    const user = await temporaryUser()
    const cases = [
      {
        current_password: 'errada123',
        password: 'novasenha1',
        password_confirmation: 'novasenha1',
      },
      { current_password: TEMPORARY, password: 'curta', password_confirmation: 'curta' },
      { current_password: TEMPORARY, password: 'novasenha1', password_confirmation: 'outra1234' },
      { current_password: TEMPORARY, password: TEMPORARY, password_confirmation: TEMPORARY },
    ]
    for (const fields of cases) {
      const response = await change(client, user, fields)
      response.assertHeader('location', '/password')
    }
    const row = await db.from('users').where('id', user.id).firstOrFail()
    assert.isTrue(row.must_change_password)
    assert.isTrue(await hash.verify(row.password, TEMPORARY))
  })

  test('changing the temporary password releases the account', async ({ client, assert }) => {
    const user = await temporaryUser()
    const response = await change(client, user, {
      current_password: TEMPORARY,
      password: 'minhasenha9',
      password_confirmation: 'minhasenha9',
    })
    response.assertHeader('location', '/worklist')

    const row = await db.from('users').where('id', user.id).firstOrFail()
    assert.isFalse(row.must_change_password)
    assert.isNotNull(row.password_changed_at)
    assert.isTrue(await hash.verify(row.password, 'minhasenha9'))

    const page = await client.get('/worklist').loginAs(await userAs('technician'))
    page.assertStatus(200)
  })

  test('any user can change the password at any time', async ({ client }) => {
    const user = await userAs('doctor')
    const response = await change(client, user, {
      current_password: 'neuroopen',
      password: 'outrasenha7',
      password_confirmation: 'outrasenha7',
    })
    response.assertHeader('location', '/password')
  })
})
