import { test } from '@japa/runner'
import { DEMO_PASSWORD } from '#database/seeders/demo_seeder'
import { EMAILS, withDemo } from '#tests/helpers'

test.group('new exam form', (group) => {
  withDemo(group)

  test('starts empty and keeps the order fields optional', async ({ visit, assert }) => {
    const page = await visit('/login')
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.fill('#email', EMAILS.reception)
    await page.fill('#password', DEMO_PASSWORD)
    await Promise.all([page.waitForURL('**/worklist'), page.click('#form button[type=submit]')])
    await page.goto('/exams/new')

    assert.equal(await page.inputValue('#e-datetime'), '')
    assert.equal(await page.inputValue('#o-insurance'), '')
    assert.equal(await page.inputValue('#o-crm-uf'), '')
    assert.equal(await page.inputValue('#o-tuss-code'), '')
    assert.equal(await page.locator('#type-seg [data-on="true"]').count(), 0)
    assert.equal(await page.locator('#priority-seg [data-on="true"]').count(), 0)
    assert.notInclude(await page.locator('label[for="o-cid"]').textContent(), '*')

    page.on('dialog', (dialog) => dialog.accept())
    assert.equal(await page.locator('[data-manage="devices"]').count(), 1)
    await page.evaluate('openCatalog("devices")')
    await page.fill('#cat-name', 'Aparelho Teste')
    await Promise.all([
      page.waitForResponse((r) => r.url().endsWith('/api/state') && r.ok()),
      page.click('#cat-form button[type=submit]'),
    ])
    assert.equal(await page.locator('#e-device option', { hasText: 'Aparelho Teste' }).count(), 1)

    const row = page.locator('#cat-list li', { hasText: 'Aparelho Teste' })
    await row.locator('[data-cat-edit]').click()
    await page.fill('[data-cat-input]', 'Aparelho Renomeado')
    await page.click('[data-cat-save]')
    assert.equal(
      await page.locator('#e-device option', { hasText: 'Aparelho Renomeado' }).count(),
      1
    )

    await page
      .locator('#cat-list li', { hasText: 'Aparelho Renomeado' })
      .locator('[data-cat-delete]')
      .click()
    assert.equal(
      await page.locator('#e-device option', { hasText: 'Aparelho Renomeado' }).count(),
      0
    )
    assert.deepEqual(errors, [])
  })
})
