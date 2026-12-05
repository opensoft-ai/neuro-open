import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { can, roleOf } from '#abilities/roles'
import { apiError } from '#api/public/errors'
import { expiresAt, generateToken } from '#api/public/tokens'
import { tokenStatusValidator, tokenValidator } from '#api/public/validators'

type Row = Record<string, any>

const iso = (value: Date | null) => (value ? value.toISOString() : null)

function present(token: Row) {
  const expired = !!token.expires_at && token.expires_at <= new Date()
  return {
    id: token.id,
    name: token.name,
    prefix: token.prefix,
    status: !token.is_active ? 'inactive' : expired ? 'expired' : 'active',
    expiresAt: iso(token.expires_at),
    lastUsedAt: iso(token.last_used_at),
    createdAt: iso(token.created_at),
    createdBy: token.created_by_name ?? null,
    updatedAt: iso(token.updated_at),
    updatedBy: token.updated_by_name ?? null,
  }
}

function tokensOf(clinicId: string) {
  return db
    .from('api_tokens as t')
    .leftJoin('users as c', 'c.id', 't.created_by')
    .leftJoin('users as u', 'u.id', 't.updated_by')
    .where('t.clinic_id', clinicId)
    .select('t.*', 'c.full_name as created_by_name', 'u.full_name as updated_by_name')
}

export default class TokensController {
  async index({ auth, response }: HttpContext) {
    const user = auth.user!
    if (!can(roleOf(user), 'manageApiTokens')) return apiError(response, 403, 'Forbidden')
    const rows = await tokensOf(user.clinicId).orderBy('t.created_at', 'desc')
    return { tokens: rows.map(present) }
  }

  async store({ auth, request, response }: HttpContext) {
    const user = auth.user!
    if (!can(roleOf(user), 'manageApiTokens')) return apiError(response, 403, 'Forbidden')
    const [error, input] = await tokenValidator.tryValidate(request.body())
    if (error) return apiError(response, 422, error.messages)

    const { secret, prefix, hash } = generateToken()
    const [row] = await db
      .table('api_tokens')
      .insert({
        clinic_id: user.clinicId,
        name: input.name,
        prefix,
        token_hash: hash,
        expires_at: expiresAt(input.duration),
        created_by: user.id,
      })
      .returning('id')
    const token = await tokensOf(user.clinicId).where('t.id', row.id).firstOrFail()
    return response.created({ token: present(token), secret })
  }

  async update({ auth, params, request, response }: HttpContext) {
    const user = auth.user!
    if (!can(roleOf(user), 'manageApiTokens')) return apiError(response, 403, 'Forbidden')
    const [error, input] = await tokenStatusValidator.tryValidate(request.body())
    if (error) return apiError(response, 422, error.messages)

    const updated = await db
      .from('api_tokens')
      .where({ id: params.id, clinic_id: user.clinicId })
      .update({ is_active: input.active, updated_by: user.id, updated_at: new Date() })
      .returning('id')
    if (!updated.length) return apiError(response, 404, 'Token not found')
    const token = await tokensOf(user.clinicId).where('t.id', params.id).firstOrFail()
    return { token: present(token) }
  }
}
