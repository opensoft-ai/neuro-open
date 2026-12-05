import { DateTime } from 'luxon'
import User from '#models/user'
import Clinic from '#models/clinic'
import db from '@adonisjs/lucid/services/db'
import { loginValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class SessionController {
  async create({ view }: HttpContext) {
    const clinics = await db.from('clinics').select('settings').limit(2)
    const clinicLogo = clinics.length === 1 ? Clinic.logoOf(clinics[0].settings) : null
    return view.render('pages/login', { clinicLogo })
  }

  async store({ request, auth, response, session }: HttpContext) {
    const { email, password } = await request.validateUsing(loginValidator)
    const user = await User.verifyCredentials(email.toLowerCase(), password)
    if (!user.isActive) {
      session.flash('error', 'inactive')
      return response.redirect().back()
    }
    await auth.use('web').login(user)
    user.lastAccessAt = DateTime.now()
    await user.save()
    return response.redirect('/worklist')
  }

  async destroy({ auth, response }: HttpContext) {
    await auth.use('web').logout()
    return response.redirect('/login')
  }
}
