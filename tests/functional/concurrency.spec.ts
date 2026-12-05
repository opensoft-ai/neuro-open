import { test } from '@japa/runner'
import db from '@adonisjs/lucid/services/db'
import { DEMO_CLINIC_ID } from '#database/seeders/demo_seeder'
import StateService from '#services/state_service'
import { userAs, withDemo } from '#tests/helpers'

test.group('concurrent users', (group) => {
  withDemo(group)

  test('codes are reserved by the server and never repeat', async ({ client, assert }) => {
    const reception = await userAs('reception')
    const technician = await userAs('technician')
    const reserve = (user: any, kind: string) =>
      client.post(`/api/sequences/${kind}`).loginAs(user).withCsrfToken()

    const before = await new StateService(reception).load()
    const codes: string[] = []
    for (const user of [reception, technician, reception]) {
      const response = await reserve(user, 'patient')
      response.assertStatus(200)
      codes.push(response.body().code)
    }
    assert.equal(codes[0], before['neuroopen-next-mrn'])
    assert.lengthOf(new Set(codes), 3)

    const exam = await reserve(reception, 'exam')
    assert.equal(exam.body().code, before['neuroopen-next-code'])
    const after = await new StateService(reception).load()
    assert.notEqual(after['neuroopen-next-code'], exam.body().code)

    const resident = await reserve(await userAs('resident'), 'exam')
    resident.assertStatus(403)
    const unknown = await reserve(reception, 'report')
    unknown.assertStatus(404)
  })

  test('a stale patient list does not undo other edits', async ({ client, assert }) => {
    const reception = await userAs('reception')
    const patients = await db
      .from('patients')
      .where('clinic_id', DEMO_CLINIC_ID)
      .orderBy('mrn')
      .limit(2)
    const [a, b] = patients
    const put = (value: unknown) =>
      client
        .put('/api/state')
        .loginAs(reception)
        .withCsrfToken()
        .json({ key: 'neuroopen-patients-extra', value })

    await put([{ mrn: a.mrn, name: a.name, phone: '11911112222' }])
    await put([{ mrn: b.mrn, name: b.name, phone: '11933334444' }])

    const rows = await db.from('patients').whereIn('id', [a.id, b.id]).orderBy('mrn')
    assert.deepEqual(
      rows.map((r) => r.phone),
      ['11911112222', '11933334444']
    )
  })

  test('templates and phrases merge by id and are deleted logically', async ({
    client,
    assert,
  }) => {
    const coordinator = await userAs('coordinator')
    const put = async (key: string, value: unknown, status = 204) => {
      const response = await client
        .put('/api/state')
        .loginAs(coordinator)
        .withCsrfToken()
        .json({ key, value })
      response.assertStatus(status)
    }
    const tpl = (id: string, name: string) => ({ id, name, type: '', html: '<p>x</p>' })

    await put('neuroopen-templates', [tpl('tpl-a', 'A'), tpl('tpl-b', 'B')])
    await put('neuroopen-templates', [tpl('tpl-a', 'A2')])
    await put('neuroopen-templates', [{ ...tpl('tpl-b', 'B'), deletedAt: Date.now() }])
    await put('neuroopen-phrases', [{ id: 'ph-x', group: 'G', text: 'Frase nova' }])

    const state = await new StateService(coordinator).load()
    const templates = state['neuroopen-templates']
    const names = templates.map((t: any) => t.name)
    assert.include(names, 'A2')
    assert.notInclude(names, 'B')
    assert.include(
      state['neuroopen-phrases'].map((p: any) => p.id),
      'ph-x'
    )
    const gone = await db
      .from('report_templates')
      .where({ clinic_id: DEMO_CLINIC_ID, id: 'tpl-b' })
      .first()
    assert.isNotNull(gone.deleted_at)
  })

  test('saving one user leaves the others untouched', async ({ client, assert }) => {
    const coordinator = await userAs('coordinator')
    const technician = await userAs('technician')
    const response = await client
      .put('/api/state')
      .loginAs(coordinator)
      .withCsrfToken()
      .json({
        key: 'neuroopen-users',
        value: [
          {
            id: 'u-new',
            name: 'Dra. Nova',
            email: 'nova@clinica.test',
            role: 'doctor',
            active: true,
          },
        ],
      })
    response.assertStatus(204)
    const row = await db.from('users').where('id', technician.id).firstOrFail()
    assert.isTrue(row.is_active)
  })

  test('a stale report draft or signature is refused', async ({ client, assert }) => {
    const doctor = await userAs('doctor')
    const put = async (key: string, value: unknown, status = 200) => {
      const response = await client
        .put('/api/state')
        .loginAs(doctor)
        .withCsrfToken()
        .json({ key, value })
      response.assertStatus(status)
      return response.body()
    }
    const draft = 'neuroopen-report-draft-EX-2503'

    const first = await put(draft, { html: '<p>a</p>', rev: 0 })
    assert.equal(first.rev, 1)
    await put(draft, { html: '<p>b</p>', rev: 0 }, 409)
    await put(draft, { html: '<p>c</p>', rev: 1 }, 200)

    const record = (version: number, events: unknown[] = []) => ({
      report: { html: `<p>v${version}</p>` },
      signedBy: 'Dra. Helena Prado',
      signedAt: Date.now(),
      hash: String(version).repeat(64),
      version,
      events,
      rev: 0,
    })
    const signed = await put('neuroopen-reports', { 'EX-2505': record(1) })
    assert.deepEqual(signed.revs, { 'EX-2505': 1 })
    await put('neuroopen-reports', { 'EX-2505': record(2) }, 409)
    await put('neuroopen-reports', { 'EX-2505': record(1, [{ type: 'downloaded', at: 1 }]) })
    await put('neuroopen-reports', { 'EX-2505': record(1, [{ type: 'downloaded', at: 2 }]) })
    const state = await new StateService(doctor).load()
    const report = state['neuroopen-reports']['EX-2505']
    assert.equal(report.report.html, '<p>v1</p>')
    assert.lengthOf(report.events, 2)
  })
})
