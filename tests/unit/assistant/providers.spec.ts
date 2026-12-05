import { test } from '@japa/runner'
import { languageModel } from '#assistant/providers'
import { systemPrompt } from '#assistant/prompt'
import Assistant from '#assistant/assistant'

test.group('assistant providers', () => {
  test('google builds the configured Gemini model', ({ assert }) => {
    const model = languageModel('google', 'gemini-3.1-flash-lite', { GEMINI_API_KEY: 'k' })
    assert.equal(typeof model === 'string' ? model : model.modelId, 'gemini-3.1-flash-lite')
  })

  test('a provider without its API key is refused', ({ assert }) => {
    assert.throws(() => languageModel('google', 'gemini-3.1-flash-lite', {}), /GEMINI_API_KEY/)
  })

  test('unknown providers list the available ones', ({ assert }) => {
    assert.throws(() => languageModel('acme', 'x', {}), /Available: google/)
  })

  test('the assistant turns on with the provider key from .env', ({ assert }) => {
    const assistant = new Assistant()
    assert.isTrue(assistant.enabled)
    assert.equal(assistant.modelId, 'gemini-3.1-flash-lite')
    const model = assistant.model()
    assert.equal(typeof model === 'string' ? model : model.modelId, 'gemini-3.1-flash-lite')
  })
})

test.group('assistant prompt', () => {
  test('fills every placeholder', ({ assert }) => {
    const prompt = systemPrompt(
      { lang: 'en', role: 'technician', screen: 'assistant', context: '' },
      new Date('2026-12-04T12:00:00Z')
    )
    assert.notInclude(prompt, '{{')
    assert.include(prompt, 'Always answer in English')
    assert.include(prompt, '2026-12-04')
    assert.include(prompt, '(empty)')
  })
})
