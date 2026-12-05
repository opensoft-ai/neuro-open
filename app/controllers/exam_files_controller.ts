import { basename } from 'node:path'
import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'
import db from '@adonisjs/lucid/services/db'
import StateService from '#services/state_service'
import { can, roleOf } from '#abilities/roles'
import { fileValidator } from '#validators/state'

export default class ExamFilesController {
  async show({ auth, params, response }: HttpContext) {
    const exam = await db
      .from('exams')
      .where({ clinic_id: auth.user!.clinicId, code: params.code })
      .first()
    const path = [exam?.edf_path, exam?.data?.edfAnnotations]
      .filter(Boolean)
      .find((p: string) => basename(p) === params.name)
    if (!path) return response.notFound()
    return response.download(app.makePath('storage', path))
  }

  async store({ auth, params, request, response }: HttpContext) {
    const user = auth.user!
    if (!can(roleOf(user), 'registerExams') || !/^[\w-]+$/.test(params.code)) {
      return response.forbidden()
    }
    const { file, kind } = await request.validateUsing(fileValidator)
    const name = basename(file.clientName).replace(/[^\w.-]/g, '_')
    const dir = `edf/${user.clinicId}/${params.code}`
    await new StateService(user).attachFile(params.code, `${dir}/${name}`, kind ?? 'edf')
    await file.move(app.makePath('storage', dir), { name, overwrite: true })
    return { url: `/exams/${params.code}/files/${name}` }
  }
}
