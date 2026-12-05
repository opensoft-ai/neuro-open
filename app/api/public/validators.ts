import vine from '@vinejs/vine'

const digitsOf = (value: string) => value.replace(/\D/g, '')

export function isValidCpf(value: string) {
  const d = digitsOf(value)
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false
  const check = (n: number) => {
    let sum = 0
    for (let i = 0; i < n; i++) sum += Number(d[i]) * (n + 1 - i)
    const rest = (sum * 10) % 11
    return rest === 10 ? 0 : rest
  }
  return check(9) === Number(d[9]) && check(10) === Number(d[10])
}

export const formatCpf = (value: string) =>
  digitsOf(value).replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')

const cpf = vine.createRule((value, _, field) => {
  if (typeof value === 'string' && !isValidCpf(value)) {
    field.report('The {{ field }} field must be a valid CPF', 'cpf', field)
  }
})

const text = (max: number) => vine.string().trim().maxLength(max)

export const patientValidator = vine.create({
  name: text(200).minLength(2),
  birthDate: vine.date({ formats: ['YYYY-MM-DD'] }).beforeOrEqual('today'),
  sex: vine.enum(['F', 'M']),
  cpf: vine.string().use(cpf()).optional(),
  phone: vine
    .string()
    .regex(/^\+?[\d\s()-]{10,20}$/)
    .optional(),
  guardian: text(200).minLength(2).optional(),
  consent: vine.object({
    accepted: vine.accepted(),
    channel: vine.enum(['digital', 'printed']),
    research: vine.boolean().optional(),
  }),
})

export const examValidator = vine.create({
  patientMrn: text(40),
  type: vine.enum(['routine', 'prolonged', 'sleep', 'video']),
  priority: vine.enum(['routine', 'urgent']).optional(),
  device: text(100).optional(),
  order: vine
    .object({
      requester: vine.object({ name: text(200), crm: text(40).optional() }).optional(),
      cid: vine
        .object({
          code: vine
            .string()
            .trim()
            .regex(/^[A-Z]\d{2}(\.\d{1,2})?$/i),
          label: text(200).optional(),
        })
        .optional(),
      insurance: vine
        .object({ name: text(100), plan: text(100).optional(), card: text(60).optional() })
        .optional(),
      tuss: vine
        .object({ code: vine.string().regex(/^\d{8}$/), label: text(200).optional() })
        .optional(),
      authorization: text(60).optional(),
      indication: text(2000).optional(),
    })
    .optional(),
})

export const tokenValidator = vine.create({
  name: text(80).minLength(2),
  duration: vine.enum(['3m', '1y', 'never']),
})

export const tokenStatusValidator = vine.create({
  active: vine.boolean(),
})
