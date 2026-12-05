import type { LanguageModel } from 'ai'
import { createGoogle } from '@ai-sdk/google'

export type Provider = {
  apiKeyEnv: string
  create: (model: string, apiKey: string) => LanguageModel
}

export const PROVIDERS: Record<string, Provider> = {
  google: {
    apiKeyEnv: 'GEMINI_API_KEY',
    create: (model, apiKey) => createGoogle({ apiKey })(model),
  },
}

export function languageModel(
  provider: string,
  model: string,
  env: Record<string, string | undefined> = process.env
): LanguageModel {
  const entry = PROVIDERS[provider]
  if (!entry) {
    throw new Error(
      `Unknown AI_PROVIDER "${provider}". Available: ${Object.keys(PROVIDERS).join(', ')}`
    )
  }
  const apiKey = env[entry.apiKeyEnv]
  if (!apiKey) throw new Error(`${entry.apiKeyEnv} is required when AI_PROVIDER=${provider}`)
  return entry.create(model, apiKey)
}
