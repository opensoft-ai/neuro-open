import { basename, extname } from 'node:path'
import { rm } from 'node:fs/promises'
import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'
import db from '@adonisjs/lucid/services/db'
import { can, roleOf } from '#abilities/roles'
import { consentFileValidator } from '#validators/patient'
import { activePatient as patientOf } from '#controllers/patients_controller'

export default class ConsentFilesController {
  async show({ auth, params, response }: HttpContext) {
    const patient = await patientOf(auth.user!.clinicId, params.mrn)
    if (!patient?.consent_file) return response.notFound()
    return response.download(app.makePath('storage', patient.consent_file))
  }

  async store({ auth, params, request, response }: HttpContext) {
    const user = auth.user!
    if (!can(roleOf(user), 'registerPatients')) return response.forbidden()
    const patient = await patientOf(user.clinicId, params.mrn)
    if (!patient) return response.notFound()
    const { file } = await request.validateUsing(consentFileValidator)
    const dir = `consents/${user.clinicId}/${patient.id}`
    const name = `consent-${Date.now()}${extname(file.clientName).toLowerCase()}`
    await file.move(app.makePath('storage', dir), { name })
    await db
      .from('patients')
      .where('id', patient.id)
      .update({ consent_file: `${dir}/${name}` })
    if (patient.consent_file)
      await rm(app.makePath('storage', patient.consent_file), { force: true })
    return { name: basename(name) }
  }
}
