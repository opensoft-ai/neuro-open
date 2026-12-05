import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import StateService, { clientUser } from '#services/state_service'
import { can, roleOf, type Permission } from '#abilities/roles'
import Assistant from '#assistant/assistant'
import Clinic from '#models/clinic'

type Page = { view: string; permission?: Permission; history?: boolean; past?: boolean }

export const PAGES: Record<string, Page> = {
  'worklist': { view: 'pages/worklist', permission: 'viewWorklist' },
  'exams.new': { view: 'pages/new_exam', permission: 'registerExams' },
  'patients': { view: 'pages/patients', past: true },
  'viewer': { view: 'pages/viewer', permission: 'openTrace', past: true },
  'report': { view: 'pages/report' },
  'templates': { view: 'pages/templates', permission: 'manageTemplates' },
  'settings': { view: 'pages/settings' },
  'dashboard': { view: 'pages/dashboard', history: true },
  'assistant': { view: 'pages/assistant' },
}

export default class PagesController {
  async show({ auth, route, request, response, view }: HttpContext) {
    const page = PAGES[route!.name!]
    const user = auth.user!
    if (page.permission && !can(roleOf(user), page.permission)) {
      return response.redirect('/worklist')
    }
    const ai = new Assistant().enabled
    if (route!.name === 'assistant' && !ai) return response.redirect('/worklist')
    const service = new StateService(user)
    const extra = [request.input('id'), request.input('exam')].filter(Boolean).map(String)
    const state = await service.load(extra)
    if (page.history) state['neuroopen-history'] = await service.history(90)
    if (page.past) {
      const open = state['neuroopen-exams-extra'] as { id: string; mrn?: string }[]
      const mrns =
        route!.name === 'viewer'
          ? [
              ...new Set(
                open.filter((e) => !extra.length || extra.includes(e.id)).map((e) => e.mrn!)
              ),
            ]
          : undefined
      state['neuroopen-past'] = await service.pastExams(mrns?.filter(Boolean))
    }
    const users = await db.from('users').where('clinic_id', user.clinicId)
    view.share({
      clinicLogo: Clinic.logoOf(state['neuroopen-clinic']),
      neuroState: JSON.stringify(state).replace(/</g, '\\u003c'),
      neuroUser: JSON.stringify({
        ...clientUser(user, users),
        ai,
      }).replace(/</g, '\\u003c'),
    })
    return view.render(page.view)
  }
}
