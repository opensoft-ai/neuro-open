import { test } from '@japa/runner'
import db from '@adonisjs/lucid/services/db'
import { DEMO_PASSWORD } from '#database/seeders/demo_seeder'
import { EMAILS, withDemo } from '#tests/helpers'

test.group('doctor CRMs', (group) => {
  withDemo(group)

  test('a physician keeps CRMs from other states and picks the main one', async ({
    visit,
    assert,
  }) => {
    const page = await visit('/login')
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.fill('#email', EMAILS.doctor)
    await page.fill('#password', DEMO_PASSWORD)
    await Promise.all([page.waitForURL('**/worklist'), page.click('#form button[type=submit]')])
    await page.goto('/settings#perfil')

    const main = await page.inputValue('#p-crm')
    await page.click('[data-action="crm-add"]')
    await page.fill('[data-crm="number"]', '123456')
    await page.selectOption('[data-crm="uf"]', 'ES')
    await page.fill('[data-crm="rqe"]', '777')
    await page.click('[data-crm-main="0"]')
    assert.equal(await page.inputValue('#p-crm'), '123456')
    assert.equal(await page.inputValue('#p-uf'), 'ES')
    assert.equal(await page.inputValue('[data-crm="number"]'), main)

    await page.click('[data-action="crm-add"]')
    await Promise.all([
      page.waitForResponse((r) => r.url().endsWith('/api/state') && r.ok()),
      page.click('[data-action="save-profile"]'),
    ])

    const user = await db.from('users').where('email', EMAILS.doctor).firstOrFail()
    assert.include(user.profile, { crmNumber: '123456', crmUf: 'ES', rqe: '777' })
    assert.deepEqual(user.profile.otherCrms, [{ number: main, uf: 'SP', rqe: '23456' }])
    assert.deepEqual(errors, [])
  })
})
