import { test } from '@japa/runner'
import db from '@adonisjs/lucid/services/db'
import { DEMO_CLINIC_ID } from '#database/seeders/demo_seeder'
import { userAs, withDemo } from '#tests/helpers'

function save(client: any, user: any, value: unknown) {
  return client
    .put('/api/state')
    .loginAs(user)
    .withCsrfToken()
    .json({ key: 'neuroopen-catalogs', value })
}

test.group('catalogs', (group) => {
  withDemo(group)

  test('items are never removed, only marked as deleted', async ({ client, assert }) => {
    const reception = await userAs('reception')
    await save(client, reception, {
      devices: [
        { id: 'devices-a', name: '  Nihon   Kohden ' },
        { id: 'devices-b', name: 'Neurovirtual' },
      ],
      insurances: [{ id: 'insurances-a', name: 'Unimed' }],
    }).then((r: any) => r.assertStatus(204))

    await save(client, reception, {
      devices: [{ id: 'devices-a', name: 'Nihon Kohden' }],
      insurances: [{ id: 'bad id!', name: 'x' }],
    }).then((r: any) => r.assertStatus(204))

    const { catalogs } = await db.from('clinics').where('id', DEMO_CLINIC_ID).firstOrFail()
    assert.deepEqual(catalogs.devices[0], { id: 'devices-a', name: 'Nihon Kohden' })
    assert.equal(catalogs.devices[1].id, 'devices-b')
    assert.isNumber(catalogs.devices[1].deletedAt)
    assert.lengthOf(catalogs.insurances, 1)
    assert.isNumber(catalogs.insurances[0].deletedAt)
  })

  test('residents cannot change catalogs', async ({ client }) => {
    const response = await save(client, await userAs('resident'), { devices: [] })
    response.assertStatus(403)
  })
})
