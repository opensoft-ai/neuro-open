import { readFileSync } from 'node:fs'

const TEMPLATE = readFileSync(new URL('./system.md', import.meta.url), 'utf8')
const LANGUAGES = { pt: 'Brazilian Portuguese', en: 'English' }

export type PromptInput = { lang: 'pt' | 'en'; role: string; screen: string; context: string }

export function systemPrompt(input: PromptInput, today = new Date()) {
  const values: Record<string, string> = {
    language: LANGUAGES[input.lang],
    role: input.role,
    screen: input.screen,
    today: today.toISOString().slice(0, 10),
    context: input.context.trim() || '(empty)',
  }
  return TEMPLATE.replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key] ?? '')
}
