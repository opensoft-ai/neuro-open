import { createHash, randomBytes } from 'node:crypto'

export const DURATIONS = { '3m': 3, '1y': 12, 'never': null } as const

export type Duration = keyof typeof DURATIONS

const FORMAT = /^neo_[\w-]{43}$/

export const hashToken = (secret: string) => createHash('sha256').update(secret).digest('hex')

export function generateToken() {
  const secret = `neo_${randomBytes(32).toString('base64url')}`
  return { secret, prefix: secret.slice(0, 12), hash: hashToken(secret) }
}

export function bearerOf(header: string | undefined) {
  const secret = /^bearer\s+(\S+)$/i.exec(header ?? '')?.[1]
  return secret && FORMAT.test(secret) ? secret : null
}

export function expiresAt(duration: Duration, from = new Date()) {
  const months = DURATIONS[duration]
  if (months === null) return null
  const date = new Date(from)
  date.setMonth(date.getMonth() + months)
  return date
}
