import { test } from '@japa/runner'
import { initials, redactor } from '#assistant/redaction'

test.group('redaction', () => {
  const redact = redactor(['Ana Clara Souza', 'Rodrigo Almeida', 'Solo'])

  test('patient names become initials', ({ assert }) => {
    assert.equal(redact('Exame de Ana Clara Souza'), 'Exame de A. C. S.')
    assert.equal(redact('e a ana clara?'), 'e a A. C. S.?')
    assert.equal(redact('RODRIGO ALMEIDA, 34 anos'), 'R. A., 34 anos')
    assert.equal(redact('Ana chegou; Anabela Clara também'), 'Ana chegou; Anabela Clara também')
  })

  test('documents and contacts are removed', ({ assert }) => {
    assert.equal(redact('CPF 123.456.789-09 ou 12345678909'), 'CPF [CPF] ou [CPF]')
    assert.equal(redact('tel (11) 98765-4321 / 11 3456-7890'), 'tel [telefone] / [telefone]')
    assert.equal(redact('mail ana@exemplo.com.br'), 'mail [email]')
  })

  test('clinical data is kept', ({ assert }) => {
    const text = 'EX-2503 em 2026-12-04, crise às 49:56 (01:02:03), CRM 123456, 21 canais a 256 Hz'
    assert.equal(redact(text), text)
  })

  test('initials use every word of the name', ({ assert }) => {
    assert.equal(initials('Rodrigo Almeida'), 'R. A.')
  })
})
