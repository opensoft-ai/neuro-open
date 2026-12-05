import { test } from '@japa/runner'
import { rm } from 'node:fs/promises'
import app from '@adonisjs/core/services/app'
import db from '@adonisjs/lucid/services/db'
import { DEMO_CLINIC_ID } from '#database/seeders/demo_seeder'
import { examOf, userAs, withDemo } from '#tests/helpers'

const SAMPLE = app.makePath('database', 'samples', 'edf', 'S001R01.edf')

test.group('exam files', (group) => {
  withDemo(group)
  group.teardown(() =>
    rm(app.makePath('storage', 'edf', DEMO_CLINIC_ID, 'EX-2506'), { recursive: true, force: true })
  )

  test('signed-in users of the clinic download the EDF', async ({ client, assert }) => {
    const response = await client
      .get('/exams/EX-2503/files/S001R03.edf')
      .loginAs(await userAs('doctor'))
    response.assertStatus(200)
    assert.isAbove(Number(response.header('content-length')), 1000)
  })

  test('unknown files are not served', async ({ client }) => {
    const user = await userAs('doctor')
    const other = await client.get('/exams/EX-2503/files/S001R01.edf').loginAs(user)
    other.assertStatus(404)
    const missing = await client.get('/exams/EX-9999/files/x.edf').loginAs(user)
    missing.assertStatus(404)
    const guest = await client.get('/exams/EX-2503/files/S001R03.edf').redirects(0)
    guest.assertStatus(302)
  })

  test('reception uploads the EDF of a new exam', async ({ client, assert }) => {
    const exam = await examOf('EX-2503')
    await db.table('exams').insert({
      clinic_id: exam.clinic_id,
      code: 'EX-2506',
      type: 'routine',
      priority: 'routine',
      status: 'pending',
      data: '{}',
    })
    const response = await client
      .post('/api/exams/EX-2506/files')
      .loginAs(await userAs('reception'))
      .withCsrfToken()
      .file('file', SAMPLE)
    response.assertStatus(200)
    response.assertBodyContains({ url: '/exams/EX-2506/files/S001R01.edf' })
    const saved = await examOf('EX-2506')
    assert.equal(saved.edf_path, `edf/${DEMO_CLINIC_ID}/EX-2506/S001R01.edf`)
    assert.equal(saved.data.channels, 64)
    assert.equal(saved.data.duration, '1 min')
    const log = await db.from('exam_log').where({ exam_id: saved.id, action: 'file_uploaded' })
    assert.lengthOf(log, 1)

    const broken = await client
      .post('/api/exams/EX-2506/files')
      .loginAs(await userAs('reception'))
      .withCsrfToken()
      .accept('json')
      .file('file', Buffer.from('not an edf'), { filename: 'broken.edf' })
    broken.assertStatus(422)
  })

  test('residents cannot upload exam files', async ({ client }) => {
    const response = await client
      .post('/api/exams/EX-2503/files')
      .loginAs(await userAs('resident'))
      .withCsrfToken()
      .file('file', SAMPLE)
    response.assertStatus(403)
  })
})

test.group('report verification', (group) => {
  withDemo(group)

  test('a valid code shows the signed report without its content', async ({ client, assert }) => {
    const report = await db
      .from('reports as r')
      .join('exams as e', 'e.id', 'r.exam_id')
      .where('e.code', 'EX-2501')
      .firstOrFail()
    const code = report.hash.slice(0, 8).toUpperCase()
    const response = await client.get(`/verify?c=${code}`)
    response.assertStatus(200)
    const html = response.text()
    assert.include(html, '"EX-2501"')
    assert.include(html, '"R. A."')
    assert.notInclude(html, 'Rodrigo Almeida')
    assert.notInclude(html, 'Atividade de base')
    const log = await db.from('exam_log').where({ exam_id: report.exam_id, action: 'verified' })
    assert.lengthOf(log, 1)
  })

  test('an unknown code returns no record', async ({ client, assert }) => {
    const response = await client.get('/verify?c=00000000')
    response.assertStatus(200)
    assert.include(response.text(), 'window.__NEURO__ = {}')
  })
})
