import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { basename, extname } from 'node:path'
import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'
import db from '@adonisjs/lucid/services/db'
import StateService from '#services/state_service'
import { can, roleOf } from '#abilities/roles'
import { fileValidator, videoValidator } from '#validators/state'
import { formatDuration, readEdfHeader } from '#api/public/edf'

async function sendRange({ request, response }: HttpContext, path: string) {
  const { size } = await stat(path)
  response.header('Accept-Ranges', 'bytes')
  response.type(extname(path))
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.header('range') ?? '')
  if (!range) {
    response.header('Content-Length', size)
    return response.stream(createReadStream(path))
  }
  const start = range[1] ? Number(range[1]) : size - Number(range[2])
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
  if (start < 0 || start >= size || start > end) {
    response.header('Content-Range', `bytes */${size}`)
    return response.requestedRangeNotSatisfiable()
  }
  response.status(206)
  response.header('Content-Range', `bytes ${start}-${end}/${size}`)
  response.header('Content-Length', end - start + 1)
  return response.stream(createReadStream(path, { start, end }))
}

export default class ExamFilesController {
  async show(ctx: HttpContext) {
    const { auth, params, response } = ctx
    const exam = await db
      .from('exams')
      .where({ clinic_id: auth.user!.clinicId, code: params.code })
      .first()
    const path = [exam?.edf_path, exam?.data?.edfAnnotations, exam?.data?.video]
      .filter(Boolean)
      .find((p: string) => basename(p) === params.name)
    if (!path) return response.notFound()
    if (path === exam.data.video) return sendRange(ctx, app.makePath('storage', path))
    return response.download(app.makePath('storage', path))
  }

  async store({ auth, params, request, response }: HttpContext) {
    const user = auth.user!
    if (!can(roleOf(user), 'registerExams') || !/^[\w-]+$/.test(params.code)) {
      return response.forbidden()
    }
    const video = request.input('kind') === 'video'
    const { file, kind } = video
      ? { ...(await request.validateUsing(videoValidator)), kind: 'video' as const }
      : await request.validateUsing(fileValidator)
    const clean = basename(file.clientName).replace(/[^\w.-]/g, '_')
    const name = video ? `${basename(clean, extname(clean))}.${file.extname}` : clean
    const dir = `edf/${user.clinicId}/${params.code}`
    const service = new StateService(user)
    if ((kind ?? 'edf') !== 'edf') {
      await service.attachFile(params.code, `${dir}/${name}`, kind!)
      await file.move(app.makePath('storage', dir), { name, overwrite: true })
      return { url: `/exams/${params.code}/files/${name}` }
    }
    const info = await readEdfHeader(file.tmpPath!)
    if (!info) {
      return response.unprocessableEntity({
        errors: [
          { field: 'file', rule: 'edf', message: 'The file is not a valid EDF or EDF+ recording' },
        ],
      })
    }
    const meta = { ...info, duration: formatDuration(info.durationSec) }
    await service.attachFile(params.code, `${dir}/${name}`, 'edf', meta)
    await file.move(app.makePath('storage', dir), { name, overwrite: true })
    await service.log(params.code, 'file_uploaded', `${info.channels} ch · ${meta.duration}`)
    return {
      url: `/exams/${params.code}/files/${name}`,
      channels: info.channels,
      duration: meta.duration,
    }
  }
}
