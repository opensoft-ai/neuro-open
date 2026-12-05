import { Readable } from 'node:stream'
import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import Assistant from '#assistant/assistant'
import { redactor } from '#assistant/redaction'
import { chatValidator } from '#assistant/validator'

export default class AssistantController {
  @inject()
  async chat({ auth, request, response }: HttpContext, assistant: Assistant) {
    if (!assistant.enabled) return response.serviceUnavailable({ error: 'assistant_disabled' })
    const [error, data] = await chatValidator.tryValidate(request.all())
    if (error) return response.unprocessableEntity({ errors: error.messages })

    const user = auth.user!
    const patients = await db
      .from('patients')
      .where('clinic_id', user.clinicId)
      .select('name', 'guardian')
    const redact = redactor(patients.flatMap((p) => [p.name, p.guardian].filter(Boolean)))

    const abort = new AbortController()
    response.response.once('close', () => abort.abort())
    const text = assistant.stream(
      {
        lang: data.lang,
        screen: data.screen,
        role: user.isCoordinator ? 'coordinator' : user.role,
        context: redact(data.context ?? ''),
        messages: data.messages.map((m) => ({ role: m.role, content: redact(m.content) })),
      },
      abort.signal
    )
    response.header('content-type', 'text/plain; charset=utf-8')
    response.header('cache-control', 'no-store')
    response.stream(Readable.from(text))
  }
}
