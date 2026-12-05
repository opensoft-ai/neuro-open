import { test } from '@japa/runner'
import { DEMO_PASSWORD } from '#database/seeders/demo_seeder'
import { EMAILS, userAs, withDemo } from '#tests/helpers'

const PAGES = [
  '/worklist',
  '/patients',
  '/report?id=EX-2501',
  '/settings',
  '/dashboard',
  '/assistant',
]

test.group('pages', (group) => {
  withDemo(group)

  test('public pages render', async ({ client }) => {
    for (const path of ['/', '/brand', '/docs', '/login', '/verify']) {
      const response = await client.get(path)
      response.assertStatus(200)
    }
  })

  test('guests are sent to the login page', async ({ client }) => {
    const response = await client.get('/worklist').redirects(0)
    response.assertStatus(302)
    response.assertHeader('location', '/login')
  })

  test('the coordinator opens every clinical page with the state embedded', async ({
    client,
    assert,
  }) => {
    const user = await userAs('coordinator')
    for (const path of [...PAGES, '/viewer?id=EX-2503', '/templates']) {
      const response = await client.get(path).loginAs(user)
      response.assertStatus(200)
      assert.include(response.text(), 'window.__NEURO__ = {')
      assert.include(response.text(), '"name":"Dra. Helena Prado"')
    }
  })

  test('pages outside a role redirect to the worklist', async ({ client }) => {
    const cases = [
      ['reception', '/viewer'],
      ['reception', '/templates'],
      ['technician', '/templates'],
      ['resident', '/exams/new'],
    ] as const
    for (const [who, path] of cases) {
      const response = await client
        .get(path)
        .loginAs(await userAs(who))
        .redirects(0)
      response.assertStatus(302)
      response.assertHeader('location', '/worklist')
    }
  })

  test('the state never leaks html-breaking characters', async ({ client, assert }) => {
    const response = await client.get('/worklist').loginAs(await userAs('reception'))
    const json = response.text().match(/window\.__NEURO__ = (.*?); window\.__USER__/)![1]
    assert.notInclude(json, '</')
    assert.isArray(JSON.parse(json)['neuroopen-exams-extra'])
  })
})

test.group('login', (group) => {
  withDemo(group)

  test('valid credentials open the worklist and record the access', async ({ client, assert }) => {
    const response = await client
      .post('/login')
      .withCsrfToken()
      .form({ email: EMAILS.technician.toUpperCase(), password: DEMO_PASSWORD })
      .redirects(0)
    response.assertStatus(302)
    response.assertHeader('location', '/worklist')
    const user = await userAs('technician')
    assert.isTrue(user.lastAccessAt!.toMillis() > Date.now() - 60000)
  })

  test('wrong password goes back to the login', async ({ client }) => {
    const response = await client
      .post('/login')
      .header('referer', '/login')
      .withCsrfToken()
      .form({ email: EMAILS.technician, password: 'wrong-password' })
      .redirects(0)
    response.assertStatus(302)
    response.assertHeader('location', '/login')
  })

  test('inactive users cannot sign in', async ({ client }) => {
    const response = await client
      .post('/login')
      .header('referer', '/login')
      .withCsrfToken()
      .form({ email: EMAILS.inactive, password: DEMO_PASSWORD })
      .redirects(0)
    response.assertStatus(302)
    response.assertHeader('location', '/login')
    response.assertFlashMessage('error', 'inactive')
  })
})
