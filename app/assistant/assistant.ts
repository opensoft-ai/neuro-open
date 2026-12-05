import { streamText, type LanguageModel } from 'ai'
import env from '#start/env'
import logger from '@adonisjs/core/services/logger'
import { languageModel, PROVIDERS } from '#assistant/providers'
import { systemPrompt, type PromptInput } from '#assistant/prompt'

export type ChatMessage = { role: 'user' | 'assistant'; content: string }
export type ChatInput = PromptInput & { messages: ChatMessage[] }

export default class Assistant {
  provider = env.get('AI_PROVIDER') ?? 'google'
  modelId = env.get('AI_MODEL') ?? 'gemini-3.1-flash-lite'

  get enabled() {
    const entry = PROVIDERS[this.provider]
    return Boolean(entry && process.env[entry.apiKeyEnv])
  }

  model(): LanguageModel {
    return languageModel(this.provider, this.modelId)
  }

  stream({ messages, ...input }: ChatInput, abortSignal?: AbortSignal) {
    return streamText({
      model: this.model(),
      instructions: systemPrompt(input),
      messages,
      temperature: 0.3,
      maxOutputTokens: 1500,
      abortSignal,
      onError: ({ error }) => logger.error({ err: error }, 'assistant stream failed'),
    }).textStream
  }
}
