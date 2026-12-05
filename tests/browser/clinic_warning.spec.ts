import { test } from '@japa/runner'
import ace from '@adonisjs/core/services/ace'
import testUtils from '@adonisjs/core/services/test_utils'

test.group('new clinic', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('the coordinator is told to fill in CNPJ and medical director', async ({
    visit,
    assert,
  }) => {
    await ace.exec('setup', [
      '--clinic=Clínica Nova',
      '--name=Dra. Ana Teste',
      '--email=ana@clinicanova.test',
      '--password=senha-forte-123',
    ])
    const page = await visit('/login')
    await page.fill('#email', 'ana@clinicanova.test')
    await page.fill('#password', 'senha-forte-123')
    await Promise.all([page.waitForURL('**/worklist'), page.click('#form button[type=submit]')])

    const warn = page.locator('#clinic-warn')
    await warn.waitFor({ state: 'visible' })
    const text = await warn.innerText()
    assert.include(text, 'CNPJ')
    assert.include(text, 'responsável técnico')
    assert.equal(await warn.locator('a').getAttribute('href'), '/settings#clinica')
  })
})
