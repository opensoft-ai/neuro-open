import { test } from '@japa/runner'
import db from '@adonisjs/lucid/services/db'
import { DEMO_CLINIC_ID } from '#database/seeders/demo_seeder'
import { userAs, withDemo } from '#tests/helpers'

const LOGO = 'data:image/png;base64,iVBORw0KGgo='

async function setLogo(logo: string | null) {
  const clinic = await db.from('clinics').where('id', DEMO_CLINIC_ID).firstOrFail()
  await db
    .from('clinics')
    .where('id', DEMO_CLINIC_ID)
    .update({ settings: JSON.stringify({ ...clinic.settings, logo }) })
}

test.group('clinic logo', (group) => {
  withDemo(group)

  test('the clinic logo replaces the default one', async ({ client }) => {
    await setLogo(LOGO)
    const login = await client.get('/login')
    login.assertTextIncludes(`src="${LOGO}"`)
    const page = await client.get('/worklist').loginAs(await userAs('doctor'))
    page.assertTextIncludes(`src="${LOGO}"`)
  })

  test('without a valid logo the default one is used', async ({ client, assert }) => {
    await setLogo('javascript:alert(1)')
    const page = await client.get('/worklist').loginAs(await userAs('doctor'))
    assert.notInclude(page.text(), 'src="javascript:')
    page.assertTextIncludes('aria-label="NeuroOpen"')
  })
})
