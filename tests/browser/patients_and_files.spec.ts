import { test } from '@japa/runner'
import { rm } from 'node:fs/promises'
import app from '@adonisjs/core/services/app'
import { DEMO_CLINIC_ID, DEMO_PASSWORD } from '#database/seeders/demo_seeder'
import { EMAILS, withDemo } from '#tests/helpers'

test.group('patients and files', (group) => {
  withDemo(group)
  group.teardown(() =>
    rm(app.makePath('storage', 'consents', DEMO_CLINIC_ID), { recursive: true, force: true })
  )

  test('worklist flags the EDF and the patient record offers delete and consent file', async ({
    visit,
    assert,
  }) => {
    const page = await visit('/login')
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.fill('#email', EMAILS.coordinator)
    await page.fill('#password', DEMO_PASSWORD)
    await Promise.all([page.waitForURL('**/worklist'), page.click('#form button[type=submit]')])

    assert.isAbove(await page.locator('[data-edf="ok"]').count(), 0)

    await page.goto('/patients')
    await page.click('[data-mrn="P-20102"]')
    const remove = page.locator('#sheet-delete')
    assert.isTrue(await remove.isVisible())
    assert.isTrue(await remove.isDisabled())

    await page.click('[data-action="register-consent"]')
    await page.check('#cm-accept')
    await page.setInputFiles('#cm-file', {
      name: 'termo.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4 %%EOF'),
    })
    await Promise.all([
      page.waitForResponse((r) => r.url().endsWith('/consent-file') && r.ok()),
      page.click('#cm-form button[type=submit]'),
    ])
    await page.waitForSelector('#sheet-consent a[href="/patients/P-20102/consent-file"]')
    assert.deepEqual(errors, [])
  })
})

test.group('viewer video', (group) => {
  withDemo(group)

  test('an exam without video shows the upload state', async ({ visit, assert }) => {
    const page = await visit('/login')
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.fill('#email', EMAILS.coordinator)
    await page.fill('#password', DEMO_PASSWORD)
    await Promise.all([page.waitForURL('**/worklist'), page.click('#form button[type=submit]')])
    await page.goto('/viewer?id=EX-2503')
    await page.click('#t-video')
    assert.isTrue(await page.locator('#vid-empty').isVisible())
    assert.isTrue(await page.locator('#vid-empty label').isVisible())
    assert.isTrue(await page.locator('#vid').isHidden())
    assert.isTrue(await page.locator('#no-edf').isHidden())

    await page.goto('/worklist')
    const missing = page.locator('tr[data-row]:has([data-edf="missing"])').first()
    const id = await missing.getAttribute('data-row')
    await page.goto(`/viewer?id=${id}`)
    assert.isTrue(await page.locator('#no-edf').isVisible())
    assert.deepEqual(errors, [])
  })
})
