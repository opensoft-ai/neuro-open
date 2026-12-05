import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import db from '@adonisjs/lucid/services/db'
import { bearerOf, hashToken } from '#api/public/tokens'
import { apiError } from '#api/public/errors'

export type ApiClient = { clinicId: string; tokenId: string; name: string }

declare module '@adonisjs/core/http' {
  interface HttpContext {
    apiClient: ApiClient
  }
}

const WINDOW_MS = 60_000
const MAX_REQUESTS = 120
const MAX_FAILURES = 20
const windows = new Map<string, { count: number; resetAt: number }>()

export const resetLimits = () => windows.clear()

function windowOf(key: string, now: number) {
  let current = windows.get(key)
  if (!current || current.resetAt <= now) {
    if (windows.size > 10_000) {
      for (const [k, w] of windows) if (w.resetAt <= now) windows.delete(k)
    }
    current = { count: 0, resetAt: now + WINDOW_MS }
    windows.set(key, current)
  }
  return current
}

async function authenticate(header: string | undefined): Promise<ApiClient | null> {
  const secret = bearerOf(header)
  if (!secret) return null
  const token = await db
    .from('api_tokens')
    .where({ token_hash: hashToken(secret), is_active: true })
    .where((q) => q.whereNull('expires_at').orWhere('expires_at', '>', new Date()))
    .first()
  if (!token) return null
  if (!token.last_used_at || Date.now() - token.last_used_at.getTime() > WINDOW_MS) {
    await db.from('api_tokens').where('id', token.id).update({ last_used_at: new Date() })
  }
  return { clinicId: token.clinic_id, tokenId: token.id, name: token.name }
}

export default class TokenMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    const { request, response } = ctx
    response.header('Cache-Control', 'no-store')
    if (!request.accepts(['json'])) {
      return apiError(response, 406, 'This API only returns JSON. PDF is not supported yet.')
    }

    const now = Date.now()
    const failures = windowOf(`failure:${request.ip()}`, now)
    if (failures.count >= MAX_FAILURES) return this.tooMany(ctx, failures.resetAt)

    const client = await authenticate(request.header('authorization'))
    if (!client) {
      failures.count++
      response.header('WWW-Authenticate', 'Bearer')
      return apiError(response, 401, 'Missing, invalid, expired or inactive token')
    }

    const usage = windowOf(`token:${client.tokenId}`, now)
    if (++usage.count > MAX_REQUESTS) return this.tooMany(ctx, usage.resetAt)

    ctx.apiClient = client
    return next()
  }

  private tooMany({ response }: HttpContext, resetAt: number) {
    response.header('Retry-After', String(Math.ceil((resetAt - Date.now()) / 1000)))
    return apiError(response, 429, 'Too many requests')
  }
}
