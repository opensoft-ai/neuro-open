import vine from '@vinejs/vine'

export const chatValidator = vine.create({
  screen: vine.enum(['assistant', 'viewer']),
  lang: vine.enum(['pt', 'en']),
  context: vine.string().maxLength(40_000).optional(),
  messages: vine
    .array(
      vine.object({
        role: vine.enum(['user', 'assistant']),
        content: vine.string().minLength(1).maxLength(8000),
      })
    )
    .minLength(1)
    .maxLength(40),
})
