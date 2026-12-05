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

  test('items are merged by id and only removed logically', async ({ client, assert }) => {
    const reception = await userAs('reception')
    const technician = await userAs('technician')
    await save(client, reception, {
      devices: [
        { id: 'devices-a', name: '  Nihon   Kohden ' },
        { id: 'devices-b', name: 'Neurovirtual' },
      ],
      insurances: [{ id: 'insurances-a', name: 'Unimed' }],
    }).then((r: any) => r.assertStatus(204))

    await save(client, technician, {
      devices: [{ id: 'devices-c', name: 'Natus' }],
      insurances: [{ id: 'bad id!', name: 'x' }],
    }).then((r: any) => r.assertStatus(204))
    await save(client, reception, {
      devices: [{ id: 'devices-b', name: 'Neurovirtual', deletedAt: 1 }],
    }).then((r: any) => r.assertStatus(204))

    const { catalogs } = await db.from('clinics').where('id', DEMO_CLINIC_ID).firstOrFail()
    assert.deepEqual(catalogs.devices, [
      { id: 'devices-a', name: 'Nihon Kohden' },
      { id: 'devices-b', name: 'Neurovirtual', deletedAt: 1 },
      { id: 'devices-c', name: 'Natus' },
    ])
    assert.deepEqual(catalogs.insurances, [{ id: 'insurances-a', name: 'Unimed' }])
  })

  test('residents cannot change catalogs', async ({ client }) => {
    const response = await save(client, await userAs('resident'), { devices: [] })
    response.assertStatus(403)
  })
})
