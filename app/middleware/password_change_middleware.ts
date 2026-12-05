import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class PasswordChangeMiddleware {
  async handle({ auth, request, response }: HttpContext, next: NextFn) {
    if (!auth.user?.mustChangePassword) return next()
    if (request.url().startsWith('/api/')) {
      return response.forbidden({ errors: [{ message: 'Password change required' }] })
    }
    return response.redirect('/password')
  }
}
