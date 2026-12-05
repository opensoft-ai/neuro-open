import { test } from '@japa/runner'
import { rm, writeFile } from 'node:fs/promises'
import app from '@adonisjs/core/services/app'
import db from '@adonisjs/lucid/services/db'
import { DEMO_CLINIC_ID } from '#database/seeders/demo_seeder'
import { generateToken } from '#api/public/tokens'
import { resetLimits } from '#api/public/token_middleware'
import { userAs, withDemo } from '#tests/helpers'

const SAMPLE = app.makePath('database', 'samples', 'edf', 'S001R01.edf')
const FAKE = app.tmpPath('fake.edf')
const UPLOAD_CODE = 'EX-99001'

async function tokenFor(clinicId = DEMO_CLINIC_ID, extra: Record<string, unknown> = {}) {
  const { secret, prefix, hash } = generateToken()
  const coordinator = await userAs('coordinator')
  await db.table('api_tokens').insert({
    clinic_id: clinicId,
    name: 'Agenda',
    prefix,
    token_hash: hash,
    created_by: coordinator.id,
    ...extra,
  })
  return secret
}

const PATIENT = {
  name: 'Marina Duarte',
  birthDate: '1990-04-12',
  sex: 'F',
  cpf: '529.982.247-25',
  consent: { accepted: true, channel: 'digital' },
}

test.group('public api · authentication', (group) => {
  withDemo(group)
  group.each.setup(() => resetLimits())

  test('requests without a valid token are refused', async ({ client }) => {
    const missing = await client.get('/api/v1/exams/EX-2503')
    missing.assertStatus(401)
    missing.assertHeader('www-authenticate', 'Bearer')
    missing.assertBody({ errors: [{ message: 'Missing, invalid, expired or inactive token' }] })

    const wrong = await client.get('/api/v1/exams/EX-2503').bearerToken(`neo_${'a'.repeat(43)}`)
    wrong.assertStatus(401)
  })

  test('inactive and expired tokens are refused', async ({ client }) => {
    const inactive = await tokenFor(DEMO_CLINIC_ID, { is_active: false })
    const expired = await tokenFor(DEMO_CLINIC_ID, { expires_at: new Date(Date.now() - 1000) })
    const withInactive = await client.get('/api/v1/exams/EX-2503').bearerToken(inactive)
    const withExpired = await client.get('/api/v1/exams/EX-2503').bearerToken(expired)
    withInactive.assertStatus(401)
    withExpired.assertStatus(401)
  })

  test('a token only reaches its own clinic', async ({ client }) => {
    const [other] = await db.table('clinics').insert({ name: 'Outra clínica' }).returning('id')
    const secret = await tokenFor(other.id)
    const response = await client.get('/api/v1/exams/EX-2503').bearerToken(secret)
    response.assertStatus(404)
  })

  test('repeated failures from one address are rate limited', async ({ client }) => {
    for (let i = 0; i < 20; i++) await client.get('/api/v1/exams/EX-2503')
    const blocked = await client.get('/api/v1/exams/EX-2503')
    blocked.assertStatus(429)
    blocked.assertHeader('retry-after', '60')
  })

  test('only JSON is served', async ({ client }) => {
    const secret = await tokenFor()
    const response = await client
      .get('/api/v1/exams/EX-2501/report')
      .bearerToken(secret)
      .header('Accept', 'application/pdf')
    response.assertStatus(406)
    response.assertBody({
      errors: [{ message: 'This API only returns JSON. PDF is not supported yet.' }],
    })
  })
})

test.group('public api · patients', (group) => {
  withDemo(group)
  group.each.setup(() => resetLimits())

  test('creates a patient with consent', async ({ client, assert }) => {
    const secret = await tokenFor()
    const response = await client.post('/api/v1/patients').bearerToken(secret).json(PATIENT)
    response.assertStatus(201)
    const { patient } = response.body()
    assert.match(patient.mrn, /^P-\d+$/)
    assert.equal(patient.birthDate, '1990-04-12')
    assert.notProperty(patient, 'cpf')

    const row = await db.from('patients').where('mrn', patient.mrn).firstOrFail()
    assert.equal(row.cpf, '529.982.247-25')
    assert.include(row.consent, { accepted: true, channel: 'digital', signedBy: 'Marina Duarte' })
  })

  test('rejects invalid data', async ({ client, assert }) => {
    const secret = await tokenFor()
    const invalid = await client
      .post('/api/v1/patients')
      .bearerToken(secret)
      .json({ ...PATIENT, cpf: '111.111.111-11', consent: { accepted: false, channel: 'digital' } })
    invalid.assertStatus(422)
    const fields = invalid.body().errors.map((e: { field: string }) => e.field)
    assert.includeMembers(fields, ['cpf', 'consent.accepted'])

    const minor = await client
      .post('/api/v1/patients')
      .bearerToken(secret)
      .json({ ...PATIENT, cpf: undefined, birthDate: '2015-01-01' })
    minor.assertStatus(422)
    minor.assertBodyContains({ errors: [{ field: 'guardian' }] })
  })

  test('a CPF can only be registered once', async ({ client }) => {
    const secret = await tokenFor()
    const first = await client.post('/api/v1/patients').bearerToken(secret).json(PATIENT)
    const again = await client.post('/api/v1/patients').bearerToken(secret).json(PATIENT)
    again.assertStatus(409)
    again.assertBodyContains({ patient: { mrn: first.body().patient.mrn } })
  })
})

test.group('public api · exams', (group) => {
  withDemo(group)
  group.each.setup(() => resetLimits())
  group.setup(() => writeFile(FAKE, 'not an edf file'))
  group.teardown(async () => {
    await rm(FAKE, { force: true })
    await rm(app.makePath('storage', 'edf', DEMO_CLINIC_ID, UPLOAD_CODE), {
      recursive: true,
      force: true,
    })
  })

  async function newExam(client: any, secret: string) {
    const created = await client.post('/api/v1/patients').bearerToken(secret).json(PATIENT)
    return client
      .post('/api/v1/exams')
      .bearerToken(secret)
      .json({
        patientMrn: created.body().patient.mrn,
        type: 'routine',
        priority: 'urgent',
        order: { cid: { code: 'g40.9' }, requester: { name: 'Dr. André Martins' } },
      })
  }

  test('creates an exam and logs who did it', async ({ client, assert }) => {
    const secret = await tokenFor()
    const response = await newExam(client, secret)
    response.assertStatus(201)
    const { exam } = response.body()
    assert.match(exam.code, /^EX-\d+$/)
    assert.include(exam, { status: 'pending', type: 'routine', priority: 'urgent', file: null })

    const row = await db.from('exams').where('code', exam.code).firstOrFail()
    assert.equal(row.data.order.cid.code, 'G40.9')
    const log = await db.from('exam_log').where('exam_id', row.id).firstOrFail()
    assert.include(log, { actor_name: 'API · Agenda', actor_role: 'api', action: 'created' })
  })

  test('refuses an unknown patient', async ({ client }) => {
    const secret = await tokenFor()
    const response = await client
      .post('/api/v1/exams')
      .bearerToken(secret)
      .json({ patientMrn: 'P-0', type: 'routine' })
    response.assertStatus(422)
    response.assertBodyContains({ errors: [{ field: 'patientMrn' }] })
  })

  test('uploads one EDF file per exam', async ({ client, assert }) => {
    const secret = await tokenFor()
    const created = await newExam(client, secret)
    await db.from('exams').where('code', created.body().exam.code).update({ code: UPLOAD_CODE })
    const target = UPLOAD_CODE

    const fake = await client
      .post(`/api/v1/exams/${target}/file`)
      .bearerToken(secret)
      .file('file', FAKE)
    fake.assertStatus(422)
    fake.assertBodyContains({ errors: [{ field: 'file', rule: 'edf' }] })

    const upload = await client
      .post(`/api/v1/exams/${target}/file`)
      .bearerToken(secret)
      .file('file', SAMPLE)
    upload.assertStatus(201)
    assert.deepEqual(upload.body().exam.file, { channels: 64, durationSec: 61 })

    const again = await client
      .post(`/api/v1/exams/${target}/file`)
      .bearerToken(secret)
      .file('file', SAMPLE)
    again.assertStatus(409)

    const status = await client.get(`/api/v1/exams/${target}`).bearerToken(secret)
    status.assertStatus(200)
    status.assertBodyContains({ exam: { code: target, file: { channels: 64 } } })
  })

  test('returns the released report as JSON', async ({ client, assert }) => {
    const secret = await tokenFor()
    const response = await client.get('/api/v1/exams/EX-2501/report').bearerToken(secret)
    response.assertStatus(200)
    const { report } = response.body()
    assert.equal(report.format, 'json')
    assert.match(report.verification.code, /^[0-9A-F]{4}-[0-9A-F]{4}$/)
    assert.include(report.verification.url, '/verify?c=')
    assert.include(report.html, 'Impressão diagnóstica')

    const pending = await client.get('/api/v1/exams/EX-2503/report').bearerToken(secret)
    pending.assertStatus(404)
    pending.assertBody({ errors: [{ message: 'The report has not been released yet' }] })
  })

  test('unknown routes answer in JSON', async ({ client }) => {
    const secret = await tokenFor()
    const response = await client.get('/api/v1/exams/abc').bearerToken(secret)
    response.assertStatus(404)
    response.assertBodyContains({ errors: [{}] })
  })
})

test.group('api tokens management', (group) => {
  withDemo(group)
  group.each.setup(() => resetLimits())

  test('the coordinator creates a token and sees it only once', async ({ client, assert }) => {
    const coordinator = await userAs('coordinator')
    const created = await client
      .post('/api/tokens')
      .loginAs(coordinator)
      .withCsrfToken()
      .json({ name: 'Agenda da clínica', duration: '1y' })
    created.assertStatus(201)
    const { token, secret } = created.body()
    assert.match(secret, /^neo_[\w-]{43}$/)
    assert.equal(token.prefix, secret.slice(0, 12))
    assert.equal(token.status, 'active')
    assert.equal(token.createdBy, coordinator.fullName)

    const list = await client.get('/api/tokens').loginAs(coordinator)
    assert.notInclude(JSON.stringify(list.body()), secret)
    assert.notProperty(list.body().tokens[0], 'token_hash')

    const works = await client.get('/api/v1/exams/EX-2503').bearerToken(secret)
    works.assertStatus(200)
  })

  test('a deactivated token stops working', async ({ client }) => {
    const coordinator = await userAs('coordinator')
    const created = await client
      .post('/api/tokens')
      .loginAs(coordinator)
      .withCsrfToken()
      .json({ name: 'Estação EEG', duration: 'never' })
    const { token, secret } = created.body()

    const off = await client
      .patch(`/api/tokens/${token.id}`)
      .loginAs(coordinator)
      .withCsrfToken()
      .json({ active: false })
    off.assertStatus(200)
    off.assertBodyContains({ token: { status: 'inactive', updatedBy: coordinator.fullName } })
    const after = await client.get('/api/v1/exams/EX-2503').bearerToken(secret)
    after.assertStatus(401)
  })

  test('only the coordinator manages tokens', async ({ client }) => {
    const doctor = await userAs('doctor')
    const list = await client.get('/api/tokens').loginAs(doctor)
    list.assertStatus(403)
    const created = await client
      .post('/api/tokens')
      .loginAs(doctor)
      .withCsrfToken()
      .json({ name: 'x', duration: '3m' })
    created.assertStatus(403)
  })
})
