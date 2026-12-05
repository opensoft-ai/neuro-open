import vine from '@vinejs/vine'

/**
 * Shared rules for email.
 */
const email = () => vine.string().email().maxLength(254)

/**
 * Validator to use before validating user credentials
 * during login
 */
export const loginValidator = vine.create({
  email: email(),
  password: vine.string(),
})

export const passwordValidator = vine.create({
  current_password: vine.string(),
  password: vine
    .string()
    .minLength(8)
    .maxLength(128)
    .confirmed({ confirmationField: 'password_confirmation' })
    .notSameAs('current_password'),
})
