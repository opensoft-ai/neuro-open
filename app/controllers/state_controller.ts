import type { HttpContext } from '@adonisjs/core/http'
import StateService from '#services/state_service'
import { logValidator, stateValidator } from '#validators/state'

export default class StateController {
  async update({ auth, request, response }: HttpContext) {
    const { key, value } = await request.validateUsing(stateValidator)
    await new StateService(auth.user!).save(key, value)
    return response.noContent()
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
