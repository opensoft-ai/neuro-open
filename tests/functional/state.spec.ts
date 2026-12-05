import { test } from '@japa/runner'
import type { ApiClient } from '@japa/api-client'
import db from '@adonisjs/lucid/services/db'
import StateService from '#services/state_service'
import { examOf, userAs, withDemo } from '#tests/helpers'

type Who = Parameters<typeof userAs>[0]

async function put(client: ApiClient, who: Who, key: string, value: unknown, status = 204) {
  const user = await userAs(who)
  const response = await client.put('/api/state').loginAs(user).withCsrfToken().json({ key, value })
  response.assertStatus(status)
}

async function stateOf(who: Who) {
  const user = await userAs(who)
  return new StateService(user).load()
}

test.group('state api', (group) => {
  withDemo(group)

  test('unknown keys are rejected', async ({ client }) => {
    await put(client, 'coordinator', 'neuroopen-session', {}, 422)
  })

  test('writes outside the role are forbidden', async ({ client }) => {
    await put(client, 'reception', 'neuroopen-reports', {}, 403)
    await put(client, 'technician', 'neuroopen-templates', [], 403)
    await put(client, 'doctor', 'neuroopen-users', [], 403)
    await put(client, 'reception', 'neuroopen-annotations-EX-2503', [], 403)
  })

  test('assignments move the exam to the doctor and back to the queue', async ({
    client,
    assert,
  }) => {
    await put(client, 'doctor', 'neuroopen-assignments', { 'EX-2503': 'Dr. Ricardo Alves' })
    const ricardo = await userAs('doctor')
    let exam = await examOf('EX-2503')
    assert.equal(exam.doctor_id, ricardo.id)
    assert.equal(exam.status, 'in_progress')
    await put(client, 'doctor', 'neuroopen-assignments', { 'EX-2503': '' })
    exam = await examOf('EX-2503')
    assert.isNull(exam.doctor_id)
    assert.equal(exam.status, 'pending')
  })

  test('a null patch entry removes only that exam review', async ({ client, assert }) => {
    await put(client, 'coordinator', 'neuroopen-reviews', { 'EX-2502': null })
    assert.lengthOf(await db.from('reviews'), 0)
    assert.lengthOf(await db.from('second_opinions'), 1)
  })

  test('deleting and restoring an exam', async ({ client, assert }) => {
    await put(client, 'reception', 'neuroopen-exams-deleted', {
      'EX-2505': { at: Date.now(), reason: 'duplicate' },
    })
    const removed = await examOf('EX-2505')
    assert.isNotNull(removed.deleted_at)
    await put(client, 'reception', 'neuroopen-exams-deleted', { 'EX-2505': null })
    const exam = await examOf('EX-2505')
    assert.isNull(exam.deleted_at)
    assert.notProperty(exam.data, 'deleted')
  })

  test('signing a report stores it and closes the exam', async ({ client, assert }) => {
    const record = {
      report: { html: '<p>ok</p>' },
      signedBy: 'Dra. Helena Prado',
      signedAt: Date.now(),
      hash: 'ab'.repeat(32),
    }
    await put(client, 'coordinator', 'neuroopen-reports', { 'EX-2505': record }, 200)
    const exam = await examOf('EX-2505')
    assert.equal(exam.status, 'reported')
    const report = await db.from('reports').where('exam_id', exam.id).firstOrFail()
    assert.equal(report.hash, record.hash)
    assert.equal(report.data.report.html, '<p>ok</p>')
  })

  test('new exams are inserted once and linked to the patient', async ({ client, assert }) => {
    const state = await stateOf('reception')
    const code = state['neuroopen-next-code']
    assert.equal(code, 'EX-2507')
    const exam = {
      id: code,
      patient: 'Rodrigo Almeida',
      sex: 'M',
      mrn: 'P-20101',
      type: 'routine',
      priority: 'urgent',
      status: 'pending',
      receivedAt: Date.now(),
      doctor: null,
      duration: '20 min',
      channels: 21,
    }
    const list = [...state['neuroopen-exams-extra'], exam]
    await put(client, 'reception', 'neuroopen-exams-extra', list)
    await put(client, 'reception', 'neuroopen-exams-extra', list)
    const rows = await db.from('exams').where('code', code)
    assert.lengthOf(rows, 1)
    assert.equal(rows[0].priority, 'urgent')
    assert.equal(rows[0].data.channels, 21)
    assert.isNotNull(rows[0].patient_id)
    const next = await stateOf('reception')
    assert.equal(next['neuroopen-next-code'], 'EX-2508')
  })

  test('patients are upserted by record number', async ({ client, assert }) => {
    const patient = {
      name: 'Nova Paciente',
      birth: '2000-01-02',
      sex: 'F',
      mrn: 'P-30000',
      doc: '',
      phone: '(11) 90000-0000',
    }
    await put(client, 'reception', 'neuroopen-patients-extra', [patient])
    await put(client, 'reception', 'neuroopen-patients-extra', [
      { ...patient, phone: '(11) 91111-1111' },
    ])
    const rows = await db.from('patients').where('mrn', 'P-30000')
    assert.lengthOf(rows, 1)
    assert.equal(rows[0].phone, '(11) 91111-1111')
  })

  test('per-exam data, annotations and user settings round-trip', async ({ client, assert }) => {
    const mark = { id: 'a1', t: 12.5, label: 'Piscamento', by: 'doctor' }
    await put(client, 'technician', 'neuroopen-annotations-EX-2503', [mark])
    await put(client, 'technician', 'neuroopen-hypnogram-EX-2504', { n: 3, edits: {} })
    await put(client, 'technician', 'neuroopen-montages', { me: [] })
    const state = await stateOf('technician')
    assert.deepEqual(state['neuroopen-annotations-EX-2503'], [mark])
    assert.deepEqual(state['neuroopen-hypnogram-EX-2504'], { n: 3, edits: {} })
    assert.deepEqual(state['neuroopen-montages'], { me: [] })
    assert.notProperty(await stateOf('reception'), 'neuroopen-montages')
  })

  test('drafts can be removed', async ({ client, assert }) => {
    await put(client, 'doctor', 'neuroopen-report-draft-EX-2503', { html: '<p>x</p>' }, 200)
    const user = await userAs('doctor')
    const response = await client
      .delete('/api/state/neuroopen-report-draft-EX-2503')
      .loginAs(user)
      .withCsrfToken()
    response.assertStatus(204)
    assert.lengthOf(await db.from('exam_data'), 0)
  })

  test('the log records the signed-in user, not the client', async ({ client, assert }) => {
    const user = await userAs('technician')
    const response = await client
      .post('/api/exams/EX-2503/log')
      .loginAs(user)
      .withCsrfToken()
      .json({ action: 'opened', detail: 'trace' })
    response.assertStatus(200)
    response.assertBodyContains({ user: 'Carlos Menezes', role: 'technician' })
    const exam = await examOf('EX-2503')
    const last = await db
      .from('exam_log')
      .where('exam_id', exam.id)
      .orderBy('id', 'desc')
      .firstOrFail()
    assert.equal(last.actor_name, 'Carlos Menezes')
  })

  test('the coordinator creates users with a temporary password', async ({ client, assert }) => {
    const state = await stateOf('coordinator')
    const users = state['neuroopen-users']
    const created = {
      id: 'u1',
      name: 'Dra. Nova',
      email: 'nova@clinicaexemplo.com.br',
      role: 'doctor',
      active: true,
      password: 'temporaria1',
    }
    await put(client, 'coordinator', 'neuroopen-users', [...users, created])
    await put(client, 'coordinator', 'neuroopen-users', [
      ...users,
      { ...created, password: undefined },
    ])
    const rows = await db.from('users').where('email', created.email)
    assert.lengthOf(rows, 1)
    assert.isTrue(rows[0].must_change_password)
    const login = await client
      .post('/login')
      .withCsrfToken()
      .form({ email: created.email, password: 'temporaria1' })
      .redirects(0)
    login.assertHeader('location', '/worklist')
  })

  test('the exam log cannot be edited', async ({ assert }) => {
    await assert.rejects(() => db.from('exam_log').update({ detail: 'x' }))
  })
})
