import { test } from '@japa/runner'
import { existsSync } from 'node:fs'
import { rm } from 'node:fs/promises'
import app from '@adonisjs/core/services/app'
import db from '@adonisjs/lucid/services/db'
import { DEMO_CLINIC_ID } from '#database/seeders/demo_seeder'
import { userAs, withDemo } from '#tests/helpers'

const PDF = Buffer.from('%PDF-1.4\n%%EOF\n')
const MRN = 'P-20102'

function upload(client: any, user: any, contents: Buffer, filename: string, mrn = MRN) {
  return client
    .post(`/api/patients/${mrn}/consent-file`)
    .loginAs(user)
    .withCsrfToken()
    .accept('json')
    .file('file', contents, { filename })
}

test.group('consent file', (group) => {
  withDemo(group)
  group.teardown(() =>
    rm(app.makePath('storage', 'consents', DEMO_CLINIC_ID), { recursive: true, force: true })
  )

  test('reception attaches the signed form and staff can open it', async ({ client, assert }) => {
    const reception = await userAs('reception')
    const first = await upload(client, reception, PDF, 'termo.pdf')
    first.assertStatus(200)
    const { consent_file: old } = await db.from('patients').where('mrn', MRN).firstOrFail()

    const second = await upload(client, reception, PDF, 'termo-novo.PDF')
    second.assertStatus(200)
    const { consent_file: path } = await db.from('patients').where('mrn', MRN).firstOrFail()
    assert.match(path, new RegExp(`^consents/${DEMO_CLINIC_ID}/[\\w-]+/consent-\\d+\\.pdf$`))
    assert.isFalse(existsSync(app.makePath('storage', old)))

    const file = await client.get(`/patients/${MRN}/consent-file`).loginAs(await userAs('doctor'))
    file.assertStatus(200)
    assert.equal(file.header('content-type'), 'application/pdf')

    const page = await client.get('/patients').loginAs(reception)
    assert.include(page.text(), '"consentFile":true')
  })

  test('rejects other file types and unknown patients', async ({ client }) => {
    const reception = await userAs('reception')
    const html = await upload(client, reception, Buffer.from('<script>'), 'termo.html')
    html.assertStatus(422)
    const unknown = await upload(client, reception, PDF, 'termo.pdf', 'P-99999')
    unknown.assertStatus(404)
    const missing = await client.get('/patients/P-99999/consent-file').loginAs(reception)
    missing.assertStatus(404)
    const guest = await client.get(`/patients/${MRN}/consent-file`).redirects(0)
    guest.assertStatus(302)
  })
})
