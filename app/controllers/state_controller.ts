import type { HttpContext } from '@adonisjs/core/http'
import StateService, { canWrite } from '#services/state_service'
import db from '@adonisjs/lucid/services/db'
import { nextCode } from '#api/public/sequences'
import { logValidator, stateValidator } from '#validators/state'

export default class StateController {
  async update({ auth, request, response }: HttpContext) {
    const { key, value } = await request.validateUsing(stateValidator)
    const saved = await new StateService(auth.user!).save(key, value)
    return saved ?? response.noContent()
  }

  async reserve({ auth, params, response }: HttpContext) {
    const kind = params.kind === 'exam' ? 'exam' : params.kind === 'patient' ? 'patient' : null
    if (!kind) return response.notFound()
    const key = kind === 'exam' ? 'neuroopen-exams-extra' : 'neuroopen-patients-extra'
    if (!canWrite(auth.user!, key)) return response.forbidden()
    const code = await db.transaction((trx) => nextCode(trx, kind, auth.user!.clinicId))
    return { code }
  }

  async destroy({ auth, params, response }: HttpContext) {
    await new StateService(auth.user!).remove(params.key)
    return response.noContent()
  }

  async log({ auth, params, request }: HttpContext) {
    const { action, detail } = await request.validateUsing(logValidator)
    return new StateService(auth.user!).log(params.code, action, detail)
  }
}
