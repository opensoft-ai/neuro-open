import { test } from '@japa/runner'
import { DEMO_PASSWORD } from '#database/seeders/demo_seeder'
import { EMAILS, withDemo } from '#tests/helpers'

test.group('dashboard filters', (group) => {
  withDemo(group)

  test('period, type and priority filter the dashboard', async ({ visit, assert }) => {
    const page = await visit('/login')
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.fill('#email', EMAILS.coordinator)
    await page.fill('#password', DEMO_PASSWORD)
    await Promise.all([page.waitForURL('**/worklist'), page.click('#form button[type=submit]')])
    await page.goto('/dashboard')

    const period = page.locator('[data-period]').first()
    assert.include(await period.textContent(), '30')
    const totalBefore = await page.locator('#daily-total').textContent()

    await page.click('#fl-open')
    await page.click('[data-fl-days="7"]')
    await page.click('[data-fl-prio="urgent"]')
    await page.selectOption('#fl-type', 'routine')
    await page.click('#fl-apply')

    assert.include(await period.textContent(), '7')
    assert.equal(await page.locator('#fl-count').textContent(), '3')
    assert.notEqual(await page.locator('#daily-total').textContent(), totalBefore)

    await page.click('#fl-open')
    await page.click('#fl-reset')
    await page.click('#fl-apply')
    assert.include(await period.textContent(), '30')
    assert.isTrue(await page.locator('#fl-count').isHidden())
    assert.deepEqual(errors, [])
  })
})
