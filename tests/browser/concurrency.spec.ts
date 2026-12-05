import { test } from '@japa/runner'
import db from '@adonisjs/lucid/services/db'
import { DEMO_PASSWORD } from '#database/seeders/demo_seeder'
import { EMAILS, withDemo } from '#tests/helpers'

test.group('two open tabs', (group) => {
  withDemo(group)

  test('a stale tab keeps the changes made in the other one', async ({ visit, assert }) => {
    const first = await visit('/login')
    await first.fill('#email', EMAILS.reception)
    await first.fill('#password', DEMO_PASSWORD)
    await Promise.all([first.waitForURL('**/worklist'), first.click('#form button[type=submit]')])
    const second = await first.context().newPage()
    await second.goto('/worklist')

    const edit = (page: typeof first, index: number, field: string, value: string) =>
      page.evaluate(
        `(() => {
          const list = JSON.parse(NeuroStore.getItem("neuroopen-patients-extra"));
          list[${index}].${field} = ${JSON.stringify(value)};
          NeuroStore.setItem("neuroopen-patients-extra", JSON.stringify(list));
          return list[${index}].mrn;
        })()`
      ) as Promise<string>
    const mrnA = await edit(first, 0, 'phone', '11911112222')
    const mrnB = await edit(second, 1, 'phone', '11933334444')

    const addDevice = (page: typeof first, name: string) =>
      page.evaluate(
        `(() => {
          const list = NeuroData.loadCatalog("devices");
          list.push({ id: "devices-" + ${JSON.stringify(name)}, name: ${JSON.stringify(name)} });
          NeuroData.saveCatalog("devices", list);
        })()`
      )
    await addDevice(first, 'Primeiro')
    await addDevice(second, 'Segundo')

    const [a, b] = await Promise.all(
      [mrnA, mrnB].map((mrn) => db.from('patients').where('mrn', mrn).firstOrFail())
    )
    assert.equal(a.phone, '11911112222')
    assert.equal(b.phone, '11933334444')

    const reserved = await Promise.all(
      [first, second].map((page) => page.evaluate('NeuroStore.reserve("patient")'))
    )
    assert.notEqual(reserved[0], reserved[1])

    const { catalogs } = await db.from('clinics').where('id', a.clinic_id).firstOrFail()
    const names = catalogs.devices.filter((d: any) => !d.deletedAt).map((d: any) => d.name)
    assert.includeMembers(names, ['Primeiro', 'Segundo'])
  })

  test('the second tab saving the same report draft is warned to reload', async ({
    visit,
    assert,
  }) => {
    const first = await visit('/login')
    await first.fill('#email', EMAILS.doctor)
    await first.fill('#password', DEMO_PASSWORD)
    await Promise.all([first.waitForURL('**/worklist'), first.click('#form button[type=submit]')])
    const second = await first.context().newPage()
    await second.goto('/worklist')

    const messages: string[] = []
    second.on('dialog', (d) => {
      messages.push(d.message())
      d.dismiss()
    })
    const save = (page: typeof first, html: string) =>
      page.evaluate(
        `NeuroStore.setItem("neuroopen-report-draft-EX-2503", ${JSON.stringify(JSON.stringify({ html }))})`
      )
    assert.isTrue(await save(first, '<p>primeira</p>'))
    assert.isTrue(await save(first, '<p>primeira, de novo</p>'))
    assert.isFalse(await save(second, '<p>segunda</p>'))
    assert.match(messages[0], /alterado por outra pessoa/)

    const row = await db.from('exam_data').where('key', 'draft').firstOrFail()
    assert.equal(row.data.html, '<p>primeira, de novo</p>')
  })
})
