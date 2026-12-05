import { test } from '@japa/runner'
import db from '@adonisjs/lucid/services/db'
import { DEMO_CLINIC_ID } from '#database/seeders/demo_seeder'
import StateService from '#services/state_service'
import { userAs, withDemo } from '#tests/helpers'

test.group('concurrent users', (group) => {
  withDemo(group)

  test('codes are reserved by the server and never repeat', async ({ client, assert }) => {
    const reception = await userAs('reception')
    const technician = await userAs('technician')
    const reserve = (user: any, kind: string) =>
      client.post(`/api/sequences/${kind}`).loginAs(user).withCsrfToken()

    const before = await new StateService(reception).load()
    const codes: string[] = []
    for (const user of [reception, technician, reception]) {
      const response = await reserve(user, 'patient')
      response.assertStatus(200)
      codes.push(response.body().code)
    }
    assert.equal(codes[0], before['neuroopen-next-mrn'])
    assert.lengthOf(new Set(codes), 3)

    const exam = await reserve(reception, 'exam')
    assert.equal(exam.body().code, before['neuroopen-next-code'])
    const after = await new StateService(reception).load()
    assert.notEqual(after['neuroopen-next-code'], exam.body().code)

    const resident = await reserve(await userAs('resident'), 'exam')
    resident.assertStatus(403)
    const unknown = await reserve(reception, 'report')
    unknown.assertStatus(404)
  })

  test('a stale patient list does not undo other edits', async ({ client, assert }) => {
    const reception = await userAs('reception')
    const patients = await db
      .from('patients')
      .where('clinic_id', DEMO_CLINIC_ID)
      .orderBy('mrn')
      .limit(2)
    const [a, b] = patients
    const put = (value: unknown) =>
      client
        .put('/api/state')
        .loginAs(reception)
        .withCsrfToken()
        .json({ key: 'neuroopen-patients-extra', value })

    await put([{ mrn: a.mrn, name: a.name, phone: '11911112222' }])
    await put([{ mrn: b.mrn, name: b.name, phone: '11933334444' }])

    const rows = await db.from('patients').whereIn('id', [a.id, b.id]).orderBy('mrn')
    assert.deepEqual(
      rows.map((r) => r.phone),
      ['11911112222', '11933334444']
    )
  })
})
