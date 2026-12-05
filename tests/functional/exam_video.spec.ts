import { test } from '@japa/runner'
import { rm } from 'node:fs/promises'
import app from '@adonisjs/core/services/app'
import { DEMO_CLINIC_ID } from '#database/seeders/demo_seeder'
import { examOf, userAs, withDemo } from '#tests/helpers'

const VIDEO = Buffer.concat([
  Buffer.from('000000186674797069736f6d0000020069736f6d69736f32', 'hex'),
  Buffer.alloc(16),
])

function upload(client: any, user: any, contents: Buffer, filename: string) {
  return client
    .post('/api/exams/EX-2503/files')
    .loginAs(user)
    .withCsrfToken()
    .accept('json')
    .field('kind', 'video')
    .file('file', contents, { filename })
}

test.group('exam video', (group) => {
  withDemo(group)
  group.teardown(() =>
    rm(app.makePath('storage', 'edf', DEMO_CLINIC_ID, 'EX-2503', 'camera.mp4'), { force: true })
  )

  test('the technician uploads the video and it streams in ranges', async ({ client, assert }) => {
    const response = await upload(client, await userAs('technician'), VIDEO, 'camera.mp4')
    response.assertStatus(200)
    response.assertBodyContains({ url: '/exams/EX-2503/files/camera.mp4' })
    const exam = await examOf('EX-2503')
    assert.equal(exam.data.video, `edf/${DEMO_CLINIC_ID}/EX-2503/camera.mp4`)
    assert.equal(exam.edf_path, `edf/${DEMO_CLINIC_ID}/EX-2503/S001R03.edf`)

    const doctor = await userAs('doctor')
    const part = await client
      .get('/exams/EX-2503/files/camera.mp4')
      .loginAs(doctor)
      .header('range', 'bytes=10-14')
    part.assertStatus(206)
    assert.equal(part.header('content-range'), 'bytes 10-14/40')
    assert.equal(part.header('content-type'), 'video/mp4')

    const outside = await client
      .get('/exams/EX-2503/files/camera.mp4')
      .loginAs(doctor)
      .header('range', 'bytes=50-')
    outside.assertStatus(416)

    const page = await client.get('/worklist').loginAs(doctor)
    assert.include(page.text(), '"video":"/exams/EX-2503/files/camera.mp4"')
  })

  test('rejects other files and residents', async ({ client }) => {
    const technician = await userAs('technician')
    const exe = await upload(client, technician, Buffer.from('%PDF-1.4 %%EOF'), 'camera.mp4')
    exe.assertStatus(422)
    const resident = await upload(client, await userAs('resident'), VIDEO, 'camera.mp4')
    resident.assertStatus(403)
  })
})

test.group('assistant without an AI key', (group) => {
  withDemo(group)

  test('the assistant page is not served', async ({ client, cleanup }) => {
    const key = process.env.GEMINI_API_KEY
    delete process.env.GEMINI_API_KEY
    cleanup(() => {
      process.env.GEMINI_API_KEY = key
    })
    const response = await client
      .get('/assistant')
      .loginAs(await userAs('doctor'))
      .redirects(0)
    response.assertStatus(302)
    response.assertHeader('location', '/worklist')
  })
})
