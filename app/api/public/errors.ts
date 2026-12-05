import type { HttpContext } from '@adonisjs/core/http'

export type FieldError = { message: string; field?: string; rule?: string }

export function apiError(
  response: HttpContext['response'],
  status: number,
  errors: string | FieldError[]
) {
  const list = typeof errors === 'string' ? [{ message: errors }] : errors
  return response.status(status).json({ errors: list })
}

export function renderApiError(error: any, { response }: HttpContext) {
  const status = Number(error?.status) || 500
  response.header('Cache-Control', 'no-store')
  if (status === 422 && Array.isArray(error?.messages))
    return apiError(response, 422, error.messages)
  return apiError(
    response,
    status,
    status >= 500 ? 'Internal server error' : String(error?.message)
  )
}
