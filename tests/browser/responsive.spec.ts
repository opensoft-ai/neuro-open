import { test } from '@japa/runner'
import { DEMO_PASSWORD } from '#database/seeders/demo_seeder'
import { EMAILS, withDemo } from '#tests/helpers'

test.group('responsive layout', (group) => {
  withDemo(group)

  test('worklist and viewer work on a phone', async ({ visit, assert }) => {
    const page = await visit('/login')
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.setViewportSize({ width: 390, height: 844 })
    await page.fill('#email', EMAILS.doctor)
    await page.fill('#password', DEMO_PASSWORD)
    await Promise.all([page.waitForURL('**/worklist'), page.click('#form button[type=submit]')])
    const overflow = () => page.evaluate('document.documentElement.scrollWidth - innerWidth')

    assert.equal(await overflow(), 0)
    assert.isFalse(await page.locator('aside .nav-item').first().isVisible())
    await page.click('#nav-open')
    assert.isTrue(await page.locator('aside .nav-item').first().isVisible())
    await Promise.all([page.waitForURL('**/patients'), page.click('aside a[href="/patients"]')])

    await page.goto('/viewer?id=EX-2505')
    await page.waitForSelector('#t-time:not(:empty)')
    assert.equal(await overflow(), 0)
    await page.click('#side-open')
    await page.waitForFunction(
      'document.querySelector("#side").getBoundingClientRect().right <= innerWidth'
    )
    await page.click('[data-side-close]')
    await page.waitForFunction(
      'document.querySelector("#side").getBoundingClientRect().left >= innerWidth'
    )
    assert.deepEqual(errors, [])
  })
})
