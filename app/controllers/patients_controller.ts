import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { can, roleOf } from '#abilities/roles'
import { deletePatientValidator } from '#validators/patient'

export const activePatient = (clinicId: string, mrn: string) =>
  db.from('patients').where({ clinic_id: clinicId, mrn }).whereNull('deleted_at').first()

export default class PatientsController {
  async destroy({ auth, params, request, response }: HttpContext) {
    const user = auth.user!
    if (!can(roleOf(user), 'deletePatients')) return response.forbidden()
    const { reason } = await request.validateUsing(deletePatientValidator)
    const patient = await activePatient(user.clinicId, params.mrn)
    if (!patient) return response.notFound()
    const exam = await db
      .from('exams')
      .where('patient_id', patient.id)
      .whereNull('deleted_at')
      .first()
    if (exam) return response.conflict({ errors: [{ message: 'Patient has exams' }] })
    const deleted = { by: user.fullName, reason }
    await db
      .from('patients')
      .where('id', patient.id)
      .update({ deleted_at: new Date(), data: JSON.stringify({ ...patient.data, deleted }) })
    return response.noContent()
  }
}
