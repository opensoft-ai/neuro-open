import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import type { HttpContext } from '@adonisjs/core/http'
import { passwordValidator } from '#validators/user'

const ERRORS: Record<string, string> = {
  required: 'required',
  minLength: 'length',
  maxLength: 'length',
  confirmed: 'mismatch',
  notSameAs: 'same',
}

export default class PasswordController {
  async edit({ auth, view }: HttpContext) {
    return view.render('pages/password', { forced: auth.user!.mustChangePassword })
  }

  async update({ auth, request, response, session }: HttpContext) {
    const user = auth.user!
    const [error, input] = await passwordValidator.tryValidate(request.all())
    if (error) {
      session.flash('error', ERRORS[error.messages[0].rule] ?? 'required')
      return response.redirect('/password')
    }
    if (!(await hash.verify(user.password, input.current_password))) {
      session.flash('error', 'current')
      return response.redirect('/password')
    }

    const forced = user.mustChangePassword
    user.password = input.password
    user.mustChangePassword = false
    user.passwordChangedAt = DateTime.now()
    await user.save()
    session.regenerate()

    if (forced) return response.redirect('/worklist')
    session.flash('success', 'changed')
    return response.redirect('/password')
  }
}
