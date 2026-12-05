export const ROLES = ['reception', 'technician', 'resident', 'doctor', 'coordinator'] as const

export type Role = (typeof ROLES)[number]

/**
 * `with_supervisor`: the resident writes, but the supervisor signs.
 */
export type Grant = boolean | 'with_supervisor'

export const ROLE_LABELS: Record<Role, { pt: string; en: string }> = {
  reception: { pt: 'Recepção', en: 'Reception' },
  technician: { pt: 'Técnico', en: 'Technician' },
  resident: { pt: 'Residente', en: 'Resident' },
  doctor: { pt: 'Médico', en: 'Physician' },
  coordinator: { pt: 'Coordenador', en: 'Coordinator' },
}

const grants = (...values: Grant[]) =>
  Object.fromEntries(ROLES.map((role, index) => [role, values[index]])) as Record<Role, Grant>

export const PERMISSIONS = {
  viewWorklist: {
    label: { pt: 'Ver a worklist', en: 'View the worklist' },
    grants: grants(true, true, true, true, true),
  },
  registerPatients: {
    label: { pt: 'Cadastrar pacientes', en: 'Register patients' },
    grants: grants(true, true, true, true, true),
  },
  registerExams: {
    label: { pt: 'Cadastrar exames', en: 'Register exams' },
    grants: grants(true, true, false, true, true),
  },
  openTrace: {
    label: { pt: 'Abrir o traçado', en: 'Open the trace' },
    grants: grants(false, true, true, true, true),
  },
  markEvents: {
    label: { pt: 'Marcar eventos no traçado', en: 'Mark events on the trace' },
    grants: grants(false, true, true, true, true),
  },
  writeReports: {
    label: { pt: 'Escrever laudos', en: 'Write reports' },
    grants: grants(false, false, true, true, true),
  },
  signReports: {
    label: { pt: 'Assinar e liberar laudos', en: 'Sign and release reports' },
    grants: grants(false, false, 'with_supervisor', true, true),
  },
  manageTemplates: {
    label: { pt: 'Gerenciar modelos', en: 'Manage templates' },
    grants: grants(false, false, true, true, true),
  },
  shareReports: {
    label: { pt: 'Compartilhar laudos liberados', en: 'Share released reports' },
    grants: grants(true, false, true, true, true),
  },
  viewExamLog: {
    label: { pt: 'Ver o log do exame', en: 'View the exam log' },
    grants: grants(false, true, true, true, true),
  },
  deletePatients: {
    label: { pt: 'Excluir pacientes', en: 'Delete patients' },
    grants: grants(false, false, false, false, true),
  },
  reassignExams: {
    label: { pt: 'Redistribuir exames', en: 'Reassign exams' },
    grants: grants(false, false, false, false, true),
  },
  setDeadlines: {
    label: { pt: 'Definir prazos do laudo', en: 'Set report deadlines' },
    grants: grants(false, false, false, false, true),
  },
  editClinic: {
    label: { pt: 'Alterar dados da clínica', en: 'Edit clinic details' },
    grants: grants(false, false, false, false, true),
  },
  manageUsers: {
    label: { pt: 'Gerenciar usuários', en: 'Manage users' },
    grants: grants(false, false, false, false, true),
  },
  manageApiTokens: {
    label: { pt: 'Gerenciar tokens da API', en: 'Manage API tokens' },
    grants: grants(false, false, false, false, true),
  },
} as const

export type Permission = keyof typeof PERMISSIONS

/**
 * Coordinator is not stored as a role: it is a doctor with `is_coordinator`.
 */
export function roleOf(user: { role: string; isCoordinator: boolean }): Role {
  if (user.role === 'doctor' && user.isCoordinator) return 'coordinator'
  if (!(ROLES as readonly string[]).includes(user.role)) {
    throw new Error(`Unknown role "${user.role}"`)
  }
  return user.role as Role
}

export function can(role: Role, permission: Permission): Grant {
  return PERMISSIONS[permission].grants[role]
}
