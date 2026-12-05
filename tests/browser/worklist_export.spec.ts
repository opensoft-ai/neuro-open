import { test } from '@japa/runner'
import { readFile } from 'node:fs/promises'
import { DEMO_PASSWORD } from '#database/seeders/demo_seeder'
import { EMAILS, withDemo } from '#tests/helpers'

test.group('worklist export', (group) => {
  withDemo(group)

  test('exports the filtered queue as CSV and PDF', async ({ visit, assert }) => {
    const page = await visit('/login')
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.fill('#email', EMAILS.coordinator)
    await page.fill('#password', DEMO_PASSWORD)
    await Promise.all([page.waitForURL('**/worklist'), page.click('#form button[type=submit]')])

    await page.click('[data-quick="urgent"]')
    const onScreen = await page.locator('#rows tr[data-row]').count()

    await page.click('#ex-open')
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.click('[data-export="csv"]'),
    ])
    const csv = await readFile((await download.path())!, 'utf8')
    const lines = csv
      .replace(/^\uFEFF/, '')
      .trim()
      .split('\r\n')
    assert.match(download.suggestedFilename(), /^worklist-\d{4}-\d{2}-\d{2}\.csv$/)
    assert.equal(lines[0].split(';')[0], 'Exame')
    assert.lengthOf(lines, onScreen + 1)

    await page.click('#ex-open')
    await page.click('[data-export="pdf"]')
    const frame = await page.waitForSelector('iframe[srcdoc]', { state: 'attached' })
    const html = (await frame.getAttribute('srcdoc'))!
    assert.equal(html.split('<tr>').length - 2, onScreen)
    assert.deepEqual(errors, [])
  })
})
