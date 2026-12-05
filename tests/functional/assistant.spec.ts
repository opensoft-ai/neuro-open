import { test } from '@japa/runner'
import app from '@adonisjs/core/services/app'
import { MockLanguageModelV4, simulateReadableStream } from 'ai/test'
import Assistant from '#assistant/assistant'
import { userAs, withDemo } from '#tests/helpers'

function mockModel(deltas: string[]) {
  return new MockLanguageModelV4({
    modelId: 'mock',
    doStream: async () => ({
      stream: simulateReadableStream({
        chunks: [
          { type: 'text-start', id: '1' },
          ...deltas.map((delta) => ({ type: 'text-delta' as const, id: '1', delta })),
          { type: 'text-end', id: '1' },
          {
            type: 'finish',
            finishReason: { unified: 'stop', raw: undefined },
            usage: {
              inputTokens: { total: 1, noCache: 1, cacheRead: 0, cacheWrite: 0 },
              outputTokens: { total: 1, text: 1, reasoning: 0 },
            },
          },
        ],
      }),
    }),
  })
}

let model = mockModel([])
let enabled = true

class FakeAssistant extends Assistant {
  get enabled() {
    return enabled
  }
  model() {
    return model
  }
}

const payload = {
  screen: 'viewer',
  lang: 'pt',
  context: 'Paciente Ana Clara Souza, CPF 123.456.789-09, tel (11) 98765-4321. Exame EX-2503.',
  messages: [{ role: 'user', content: 'Resuma o exame da Ana Clara' }],
}

const sentPrompt = () => JSON.stringify(model.doStreamCalls[0].prompt)

test.group('assistant', (group) => {
  withDemo(group)
  group.each.setup(() => {
    model = mockModel(['Atividade de base ', '**organizada**.'])
    enabled = true
    app.container.swap(Assistant, () => new FakeAssistant())
    return () => app.container.restore(Assistant)
  })

  test('streams the answer and never sends patient identifiers', async ({ client, assert }) => {
    const response = await client
      .post('/api/assistant')
      .loginAs(await userAs('doctor'))
      .withCsrfToken()
      .json(payload)
    response.assertStatus(200)
    assert.equal(response.text(), 'Atividade de base **organizada**.')

    const prompt = sentPrompt()
    for (const leaked of ['Ana Clara', '123.456.789-09', '98765-4321']) {
      assert.notInclude(prompt, leaked)
    }
    assert.include(prompt, 'A. C. S.')
    assert.include(prompt, 'EX-2503')
    assert.include(prompt, 'Resuma o exame da A. C. S.')
    assert.include(prompt, 'role is \\"doctor\\"')
  })

  test('the coordinator is identified as such', async ({ client, assert }) => {
    const response = await client
      .post('/api/assistant')
      .loginAs(await userAs('coordinator'))
      .withCsrfToken()
      .json(payload)
    response.assertStatus(200)
    assert.include(sentPrompt(), 'role is \\"coordinator\\"')
  })

  test('without the provider key the assistant is off', async ({ client, assert }) => {
    enabled = false
    const response = await client
      .post('/api/assistant')
      .loginAs(await userAs('reception'))
      .withCsrfToken()
      .json({ ...payload, screen: 'assistant' })
    response.assertStatus(503)
    assert.lengthOf(model.doStreamCalls, 0)
  })

  test('malformed conversations are rejected', async ({ client, assert }) => {
    const response = await client
      .post('/api/assistant')
      .loginAs(await userAs('doctor'))
      .withCsrfToken()
      .json({ ...payload, messages: [] })
    response.assertStatus(422)
    assert.lengthOf(model.doStreamCalls, 0)
  })

  test('guests are sent to the login page', async ({ client }) => {
    const response = await client.post('/api/assistant').withCsrfToken().json(payload).redirects(0)
    response.assertStatus(302)
  })
})
