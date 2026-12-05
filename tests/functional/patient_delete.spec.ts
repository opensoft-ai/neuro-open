import { test } from '@japa/runner'
import db from '@adonisjs/lucid/services/db'
import { DEMO_CLINIC_ID } from '#database/seeders/demo_seeder'
import { userAs, withDemo } from '#tests/helpers'

const LONE = 'P-29999'

async function lonePatient() {
  await db.table('patients').insert({
    clinic_id: DEMO_CLINIC_ID,
    mrn: LONE,
    name: 'Paciente Sem Exame',
    data: '{}',
  })
}

function remove(client: any, user: any, mrn: string, reason = 'Cadastro duplicado') {
  return client
    .delete(`/api/patients/${mrn}`)
    .loginAs(user)
    .withCsrfToken()
    .accept('json')
    .json({ reason })
}

test.group('patient delete', (group) => {
  withDemo(group)

  test('the coordinator soft deletes a patient without exams', async ({ client, assert }) => {
    await lonePatient()
    const coordinator = await userAs('coordinator')
    const response = await remove(client, coordinator, LONE)
    response.assertStatus(204)

    const row = await db.from('patients').where('mrn', LONE).firstOrFail()
    assert.isNotNull(row.deleted_at)
    assert.deepEqual(row.data.deleted, { by: coordinator.fullName, reason: 'Cadastro duplicado' })

    const page = await client.get('/patients').loginAs(coordinator)
    assert.notInclude(page.text(), LONE)
    assert.include(page.text(), '"neuroopen-next-mrn":"P-30000"')

    await client
      .put('/api/state')
      .loginAs(coordinator)
      .withCsrfToken()
      .json({ key: 'neuroopen-patients-extra', value: [{ mrn: LONE, name: 'Outra Pessoa' }] })
    const after = await db.from('patients').where('mrn', LONE).firstOrFail()
    assert.equal(after.name, 'Paciente Sem Exame')
    assert.isNotNull(after.deleted_at)
  })

  test('patients with exams, other roles and empty reasons are refused', async ({ client }) => {
    await lonePatient()
    const coordinator = await userAs('coordinator')
    const withExams = await remove(client, coordinator, 'P-20102')
    withExams.assertStatus(409)
    const doctor = await remove(client, await userAs('doctor'), LONE)
    doctor.assertStatus(403)
    const noReason = await remove(client, coordinator, LONE, ' ')
    noReason.assertStatus(422)
    const unknown = await remove(client, coordinator, 'P-99999')
    unknown.assertStatus(404)
  })
})

test.group('not found page', () => {
  test('unknown pages render the 404 page', async ({ client, assert }) => {
    const response = await client.get('/worklist21321')
    response.assertStatus(404)
    assert.include(response.text(), 'Página não encontrada')
    assert.include(response.text(), 'href="/worklist"')
  })
})
