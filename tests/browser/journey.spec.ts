import { test } from '@japa/runner'
import { DEMO_PASSWORD } from '#database/seeders/demo_seeder'
import { EMAILS, withDemo } from '#tests/helpers'

test.group('journey', (group) => {
  withDemo(group)

  test('the coordinator signs in, sees the queue and opens a trace', async ({ visit, assert }) => {
    const page = await visit('/login')
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.fill('#email', EMAILS.coordinator)
    await page.fill('#password', DEMO_PASSWORD)
    await Promise.all([page.waitForURL('**/worklist'), page.click('#form button[type=submit]')])
    await page.assertTextContains('body', 'Ana Clara Souza')
    await page.goto('/viewer?id=EX-2503')
    await page.waitForSelector('canvas')
    assert.deepEqual(errors, [])
  })
})
