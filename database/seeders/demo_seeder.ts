import { createHash } from 'node:crypto'
import { copyFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import app from '@adonisjs/core/services/app'
import hash from '@adonisjs/core/services/hash'
import db from '@adonisjs/lucid/services/db'

export const DEMO_PASSWORD = 'neuroopen'
export const DEMO_CLINIC_ID = '00000000-0000-4000-8000-000000000001'

const MIN = 60000
const DAY = 86400000
const sha256 = (text: string) => createHash('sha256').update(text).digest('hex')
const json = (value: unknown) => JSON.stringify(value)

const CLINIC = {
  name: 'Clínica Exemplo de Neurofisiologia',
  legalName: 'Clínica Exemplo de Neurofisiologia Ltda.',
  cnpj: '00.000.000/0001-00',
  cnes: '0000000',
  address: 'Rua Exemplo, 100 · Centro',
  city: 'São Paulo',
  uf: 'SP',
  phone: '(11) 0000-0000',
  email: 'contato@clinicaexemplo.com.br',
  logo: null,
  color: '#1d64d8',
  director: { name: 'Dra. Helena Prado', crm: 'CRM-SP 000000' },
  footerNote:
    'Este laudo tem validade com assinatura eletrônica. Confira a autenticidade pelo QR code ou pelo código de verificação.',
  showQr: true,
  showDirector: true,
}

const SLA = {
  routine: { routine: 48, urgent: 4 },
  prolonged: { routine: 72, urgent: 4 },
  sleep: { routine: 72, urgent: 12 },
  video: { routine: 120, urgent: 6 },
}

const doctor = (crmNumber: string, rqe: string, specialty: string, area: string) => ({
  crmNumber,
  crmUf: 'SP',
  rqe,
  specialty,
  area,
  signature: null,
})

const USERS = [
  {
    key: 'helena',
    name: 'Dra. Helena Prado',
    email: 'helena.prado@clinicaexemplo.com.br',
    role: 'doctor',
    coordinator: true,
    lastMin: 12,
    profile: doctor('000000', '12345', 'Neurologia', 'Neurofisiologia Clínica'),
  },
  {
    key: 'ricardo',
    name: 'Dr. Ricardo Alves',
    email: 'ricardo.alves@clinicaexemplo.com.br',
    role: 'doctor',
    lastMin: 180,
    profile: doctor('000001', '23456', 'Neurologia', 'Neurofisiologia Clínica'),
  },
  {
    key: 'juliana',
    name: 'Dra. Juliana Reis',
    email: 'juliana.reis@clinicaexemplo.com.br',
    role: 'doctor',
    lastMin: 2880,
    profile: doctor('000002', '34567', 'Neurologia Pediátrica', 'Neurofisiologia Clínica'),
  },
  {
    key: 'felipe',
    name: 'Dr. Felipe Costa',
    email: 'felipe.costa@clinicaexemplo.com.br',
    role: 'resident',
    lastMin: 25,
    profile: doctor('000003', '', 'Residente de Neurologia (R3)', ''),
  },
  {
    key: 'carlos',
    name: 'Carlos Menezes',
    email: 'carlos.menezes@clinicaexemplo.com.br',
    role: 'technician',
    lastMin: 40,
  },
  {
    key: 'patricia',
    name: 'Patrícia Souza',
    email: 'recepcao@clinicaexemplo.com.br',
    role: 'reception',
    lastMin: 5,
  },
  {
    key: 'renata',
    name: 'Renata Lima',
    email: 'renata.lima@clinicaexemplo.com.br',
    role: 'technician',
    active: false,
    lastMin: 86400,
  },
]

const PATIENTS = [
  {
    name: 'Rodrigo Almeida',
    birth: '1996-08-12',
    sex: 'M',
    mrn: 'P-20101',
    cpf: '321.654.987-00',
    phone: '(11) 90000-0001',
    consentDays: 20,
    channel: 'printed',
    research: true,
  },
  {
    name: 'Juliana Martins',
    birth: '1992-11-27',
    sex: 'F',
    mrn: 'P-20102',
    cpf: '654.987.321-11',
    phone: '(11) 90000-0002',
  },
  {
    name: 'Ana Clara Souza',
    birth: '2015-03-09',
    sex: 'F',
    mrn: 'P-20103',
    phone: '(11) 90000-0003',
    guardian: 'Patrícia Souza',
    consentDays: 38,
    channel: 'digital',
    research: true,
  },
]

const HISTORY_PATIENTS = [
  ['Mariana Lopes', '1988-02-14', 'F'],
  ['João Pedro Lima', '2009-06-30', 'M'],
  ['Fernanda Rocha', '1975-09-03', 'F'],
  ['Carlos Eduardo Dias', '1964-12-21', 'M'],
  ['Beatriz Nunes', '2001-04-17', 'F'],
  ['Gabriel Teixeira', '2016-10-08', 'M'],
  ['Luiza Carvalho', '1993-07-25', 'F'],
  ['Paulo Henrique Moura', '1958-01-11', 'M'],
  ['Camila Ferreira', '1985-05-29', 'F'],
  ['Thiago Barbosa', '1999-03-02', 'M'],
  ['Helena Castro', '2012-08-19', 'F'],
  ['Roberto Pires', '1970-11-06', 'M'],
] as const

const order = (
  requester: [string, string],
  cid: [string, string],
  tuss: [string, string],
  insurance: string,
  card: string,
  authorization: string
) => ({
  requester: { name: requester[0], crm: requester[1] },
  cid: { code: cid[0], label: cid[1] },
  tuss: { code: tuss[0], label: tuss[1] },
  insurance: { name: insurance, plan: insurance === 'Particular' ? '' : 'Enfermaria', card },
  authorization,
  indication: '',
})
const ROUTINE_TUSS: [string, string] = [
  '40103170',
  'Eletroencefalograma de rotina (vigília/sono, HV e FEI)',
]

const EXAMS = [
  {
    code: 'EX-2506',
    mrn: 'P-20102',
    type: 'routine',
    priority: 'routine',
    status: 'pending',
    receivedMin: 45,
    doctor: null,
    data: {
      device: 'Nihon Kohden',
      questionnaire: true,
      indication:
        'Cefaleia recorrente com episódios de ausência. Registro feito; arquivo ainda não enviado.',
      order: order(
        ['Dra. Patrícia Gomes', 'CRM-SP 222222'],
        ['G40.9', 'Epilepsia, não especificada'],
        ROUTINE_TUSS,
        'SulAmérica',
        '0009988776',
        '610045'
      ),
    },
  },
  {
    code: 'EX-2505',
    mrn: 'P-20103',
    type: 'prolonged',
    priority: 'urgent',
    status: 'pending',
    receivedMin: 200,
    doctor: null,
    edf: 'chb01_03.edf',
    data: {
      duration: '1 h',
      channels: 23,
      device: 'CHB-MIT · PhysioNet',
      questionnaire: true,
      techEvents: [{ t: 2996, d: 40, label: 'Crise registrada (anotação do banco CHB-MIT)' }],
      indication:
        'Epilepsia focal de difícil controle. Monitorização prolongada para caracterizar as crises.',
      order: order(
        ['Dra. Patrícia Gomes', 'CRM-SP 222222'],
        ['R56.8', 'Outras convulsões e as não especificadas'],
        ['40103200', 'Eletroencefalograma prolongado (até 2 h)'],
        'Unimed',
        '0001234567',
        '481230'
      ),
    },
  },
  {
    code: 'EX-2504',
    mrn: 'P-20102',
    type: 'sleep',
    priority: 'routine',
    status: 'in_progress',
    receivedMin: 150,
    doctor: 'ricardo',
    edf: 'SC4001E0-PSG.edf',
    annotations: 'SC4001EC-Hypnogram.edf',
    data: {
      duration: '22 h',
      channels: 7,
      device: 'Sleep-EDF · PhysioNet',
      questionnaire: true,
      indication: 'Queixa de sonolência diurna. Avaliar a arquitetura do sono.',
      order: order(
        ['Dr. Marcos Vieira', 'CRM-SP 111111'],
        ['G47.4', 'Narcolepsia e cataplexia'],
        ROUTINE_TUSS,
        'Bradesco Saúde',
        '0007654321',
        '552914'
      ),
    },
  },
  {
    code: 'EX-2503',
    mrn: 'P-20101',
    type: 'routine',
    priority: 'routine',
    status: 'pending',
    receivedMin: 380,
    doctor: null,
    edf: 'S001R03.edf',
    data: {
      duration: '2 min',
      channels: 64,
      device: 'BCI2000 · PhysioNet',
      questionnaire: true,
      indication: 'Registro durante tarefa motora (abrir e fechar as mãos).',
      order: order(
        ['Dr. André Martins', 'CRM-RJ 333333'],
        ['G40.9', 'Epilepsia, não especificada'],
        ROUTINE_TUSS,
        'Particular',
        '',
        ''
      ),
    },
  },
  {
    code: 'EX-2502',
    mrn: 'P-20101',
    type: 'routine',
    priority: 'routine',
    status: 'in_progress',
    receivedMin: 385,
    doctor: 'helena',
    edf: 'S001R02.edf',
    data: {
      duration: '1 min',
      channels: 64,
      device: 'BCI2000 · PhysioNet',
      questionnaire: true,
      indication: 'Linha de base em repouso, olhos fechados.',
      order: order(
        ['Dr. André Martins', 'CRM-RJ 333333'],
        ['G40.9', 'Epilepsia, não especificada'],
        ROUTINE_TUSS,
        'Particular',
        '',
        ''
      ),
    },
  },
  {
    code: 'EX-2501',
    mrn: 'P-20101',
    type: 'routine',
    priority: 'routine',
    status: 'reported',
    receivedMin: 390,
    reportedMin: 200,
    doctor: 'ricardo',
    edf: 'S001R01.edf',
    data: {
      duration: '1 min',
      channels: 64,
      device: 'BCI2000 · PhysioNet',
      questionnaire: true,
      indication: 'Linha de base em repouso, olhos abertos.',
      order: order(
        ['Dr. André Martins', 'CRM-RJ 333333'],
        ['G40.9', 'Epilepsia, não especificada'],
        ROUTINE_TUSS,
        'Particular',
        '',
        ''
      ),
    },
  },
]

const REPORT_2501 =
  '<h3>Dados técnicos</h3><p>Registro digital de 1 min com 64 canais (Sistema Internacional 10-10), frequência de amostragem de 160 Hz, em repouso com olhos abertos. Registro curto, sem provas de ativação.</p>' +
  '<h3>Descrição dos achados</h3><p>Atividade de base de baixa amplitude, com predomínio de ritmos rápidos nas regiões anteriores, compatível com vigília de olhos abertos. Não foram observadas atividades epileptiformes nem assimetrias consistentes no trecho analisado.</p>' +
  '<h3>Impressão diagnóstica</h3><p><strong>Normal.</strong> Trecho de EEG em vigília, olhos abertos, sem anormalidades no período registrado. Registro curto e sem ativações: não exclui alterações intermitentes.</p>'

const REVIEW_2502 =
  '<h3>Dados técnicos</h3><p>Registro digital de 1 min com 64 canais (Sistema Internacional 10-10), 160 Hz, em repouso com olhos fechados. Registro curto, sem provas de ativação.</p>' +
  '<h3>Descrição dos achados</h3><p>Ritmo alfa posterior bem formado, simétrico, com máximo nas regiões occipitais. Não foram observadas atividades epileptiformes no trecho analisado.</p>' +
  '<h3>Impressão diagnóstica</h3><p><strong>Normal.</strong> Trecho de EEG em vigília, olhos fechados, sem anormalidades no período registrado.</p>'

const NORMAL_HTML =
  '<h3>Dados técnicos</h3><p>Registro digital com eletrodos posicionados segundo o Sistema Internacional 10-20. Analisado em montagens referenciais e bipolares.</p>' +
  '<h3>Descrição dos achados</h3><p>Atividade de base organizada, com ritmo alfa posterior de 9–10 Hz, simétrico e reativo à abertura ocular. Não foram observadas atividades epileptiformes.</p>' +
  '<h3>Impressão diagnóstica</h3><p><strong>Normal.</strong> Eletroencefalograma dentro dos limites da normalidade para a idade.</p>'
const ABNORMAL_HTML =
  '<h3>Dados técnicos</h3><p>Registro digital com eletrodos posicionados segundo o Sistema Internacional 10-20. Analisado em montagens referenciais e bipolares.</p>' +
  '<h3>Descrição dos achados</h3><p>Lentificação focal intermitente na região temporal esquerda, com ondas teta e delta polimórficas em T3 e T5.</p>' +
  '<h3>Impressão diagnóstica</h3><p><strong>Anormal.</strong> EEG anormal por lentificação focal intermitente na região temporal esquerda.</p>'

export default class DemoSeeder extends BaseSeeder {
  static environment = ['development', 'testing']

  async run() {
    const now = Date.now()
    const at = (min: number) => new Date(now - min * MIN)
    const password = await hash.make(DEMO_PASSWORD)

    const [clinic] = await db
      .table('clinics')
      .insert({ id: DEMO_CLINIC_ID, name: CLINIC.name, settings: json(CLINIC), sla: json(SLA) })
      .returning('id')
    const clinicId = clinic.id as string

    const ids: Record<string, string> = {}
    for (const u of USERS) {
      const [row] = await db
        .table('users')
        .insert({
          clinic_id: clinicId,
          full_name: u.name,
          email: u.email,
          password,
          role: u.role,
          is_coordinator: !!u.coordinator,
          is_active: u.active !== false,
          supervisor_id: u.role === 'resident' ? ids.helena : null,
          profile: json(u.profile ?? {}),
          last_access_at: at(u.lastMin),
          created_at: new Date(now - 365 * DAY),
          updated_at: new Date(now - 365 * DAY),
        })
        .returning('id')
      ids[u.key] = row.id
    }
    const nameOf = (key: string) => USERS.find((u) => u.key === key)!.name
    const crmOf = (key: string) => `CRM-SP ${USERS.find((u) => u.key === key)!.profile!.crmNumber}`

    const patientIds: Record<string, string> = {}
    for (const p of PATIENTS) {
      const [row] = await db
        .table('patients')
        .insert({
          clinic_id: clinicId,
          mrn: p.mrn,
          name: p.name,
          birth_date: p.birth,
          sex: p.sex,
          cpf: p.cpf ?? null,
          phone: p.phone,
          guardian: p.guardian ?? null,
          consent: p.consentDays
            ? json({
                accepted: true,
                at: now - p.consentDays * DAY,
                version: '1.0',
                channel: p.channel,
                signedBy: p.guardian ?? p.name,
                research: p.research,
              })
            : null,
          data: json({}),
          created_at: new Date(now - 400 * DAY),
        })
        .returning('id')
      patientIds[p.mrn] = row.id
    }

    const examIds: Record<string, string> = {}
    for (const e of EXAMS) {
      const dir = `edf/${clinicId}/${e.code}`
      await mkdir(app.makePath('storage', dir), { recursive: true })
      for (const file of [e.edf, e.annotations].filter(Boolean) as string[]) {
        const source = app.makePath('database', 'samples', 'edf', file)
        const target = app.makePath('storage', dir, file)
        if (existsSync(source) && !existsSync(target)) await copyFile(source, target)
      }
      const [row] = await db
        .table('exams')
        .insert({
          clinic_id: clinicId,
          code: e.code,
          patient_id: patientIds[e.mrn],
          type: e.type,
          priority: e.priority,
          status: e.status,
          doctor_id: e.doctor ? ids[e.doctor] : null,
          edf_path: e.edf ? `${dir}/${e.edf}` : null,
          data: json({
            ...e.data,
            ...(e.annotations ? { edfAnnotations: `${dir}/${e.annotations}` } : {}),
          }),
          created_at: at(e.receivedMin),
        })
        .returning('id')
      examIds[e.code] = row.id

      const log = (min: number, key: string, action: string, detail = '') => ({
        exam_id: row.id,
        actor_id: ids[key],
        actor_name: nameOf(key),
        actor_role: USERS.find((u) => u.key === key)!.role,
        action,
        detail,
        at: at(min),
      })
      const patient = PATIENTS.find((p) => p.mrn === e.mrn)!
      const entries = [
        log(e.receivedMin + 25, 'patricia', 'created', `${patient.name} · ${patient.mrn}`),
        log(e.receivedMin, 'patricia', 'questionnaire'),
      ]
      if (e.edf) {
        entries.push(
          log(
            e.receivedMin + 2,
            'carlos',
            'file_uploaded',
            `${e.data.channels} canais · ${e.data.duration} · ${e.data.device}`
          )
        )
      }
      if (e.doctor) {
        const start =
          e.status === 'reported' ? (e.reportedMin ?? 60) + 40 : Math.round(e.receivedMin / 2)
        entries.push(log(start, e.doctor, 'assigned'), log(start - 1, e.doctor, 'opened'))
      }
      if (e.code === 'EX-2501') {
        entries.push(log(206, 'ricardo', 'draft_saved'))
      }
      await db.table('exam_log').insert(entries)
    }

    const ex2501 = EXAMS.find((e) => e.code === 'EX-2501')!
    const signedAt = now - 200 * MIN
    const signer = { name: nameOf('ricardo'), ...USERS.find((u) => u.key === 'ricardo')!.profile }
    const rodrigo = PATIENTS[0]
    const record: Record<string, any> = {
      exam: {
        id: 'EX-2501',
        patient: rodrigo.name,
        sex: rodrigo.sex,
        age: 30,
        mrn: rodrigo.mrn,
        type: 'routine',
        priority: 'routine',
        status: 'in_progress',
        doctor: signer.name,
        receivedAt: now - 390 * MIN,
        ...ex2501.data,
        examDate: now - 390 * MIN,
      },
      report: { html: REPORT_2501, conclusion: 'normal' },
      signedBy: signer.name,
      crm: crmOf('ricardo'),
      doctor: signer,
      signedAt,
    }
    record.hash = sha256(json(record))
    record.events = [
      { type: 'received', at: now - 390 * MIN },
      { type: 'signed', at: signedAt },
    ]
    await db.table('reports').insert({
      exam_id: examIds['EX-2501'],
      version: 1,
      hash: record.hash,
      signed_by: ids.ricardo,
      signed_at: new Date(signedAt),
      first_signed_at: new Date(signedAt),
      data: json(record),
    })
    await db.table('exam_log').insert({
      exam_id: examIds['EX-2501'],
      actor_id: ids.ricardo,
      actor_name: signer.name,
      actor_role: 'doctor',
      action: 'signed',
      detail: `${crmOf('ricardo')} · RQE 23456 · Neurologia · ${record.hash
        .slice(0, 8)
        .toUpperCase()
        .replace(/(.{4})/, '$1-')}`,
      at: new Date(signedAt),
    })

    await db.table('reviews').insert({
      exam_id: examIds['EX-2502'],
      author_id: ids.felipe,
      reviewer_id: ids.helena,
      status: 'pending',
      data: json({
        sentAt: now - 55 * MIN,
        html: REVIEW_2502,
        thread: [
          {
            by: nameOf('felipe'),
            at: now - 55 * MIN,
            kind: 'sent',
            text: 'Conferi o alfa no espectro (pico perto de 10 Hz em O1/O2). Pode revisar?',
          },
        ],
      }),
    })
    await db.table('exam_log').insert({
      exam_id: examIds['EX-2502'],
      actor_id: ids.felipe,
      actor_name: nameOf('felipe'),
      actor_role: 'resident',
      action: 'review_sent',
      detail: nameOf('helena'),
      at: at(55),
    })
    await db.table('second_opinions').insert({
      id: 'op1',
      exam_id: examIds['EX-2504'],
      from_id: ids.ricardo,
      to_id: ids.helena,
      question:
        'No hipnograma, o sono N3 se concentra no primeiro terço da noite. Você vê algo além disso na arquitetura do sono?',
      created_at: at(90),
      data: json({}),
    })

    await this.history(clinicId, ids, now)
  }

  private async history(clinicId: string, ids: Record<string, string>, now: number) {
    let seed = 20261204
    const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296
    const pick = <T>(list: [T, number][]) => {
      let r = rnd()
      for (const [value, weight] of list) if ((r -= weight) <= 0) return value
      return list[0][0]
    }
    const TYPES: [string, number][] = [
      ['routine', 0.55],
      ['prolonged', 0.17],
      ['sleep', 0.17],
      ['video', 0.11],
    ]
    const DOCTORS: [string, number][] = [
      ['helena', 0.5],
      ['ricardo', 0.35],
      ['juliana', 0.15],
    ]

    const patients = await db
      .table('patients')
      .insert(
        HISTORY_PATIENTS.map(([name, birth, sex], i) => ({
          clinic_id: clinicId,
          mrn: `P-${10470 + i}`,
          name,
          birth_date: birth,
          sex,
          phone: `(11) 90000-${String(1000 + i).padStart(4, '0')}`,
          consent: json({
            accepted: true,
            at: now - (60 + i) * DAY,
            version: '1.0',
            channel: i % 2 ? 'digital' : 'printed',
            signedBy: name,
            research: i % 3 === 0,
          }),
          data: json({}),
          created_at: new Date(now - 500 * DAY),
        }))
      )
      .returning('id')
    const demo = await db
      .from('patients')
      .where('clinic_id', clinicId)
      .whereIn('mrn', ['P-20101', 'P-20102'])
      .select('id')
    const pool = [...patients.map((p) => p.id), ...demo.map((p) => p.id)]

    const today = new Date(now)
    today.setHours(0, 0, 0, 0)
    let number = 1100
    const exams = []
    for (let d = 30; d >= 1; d--) {
      const day = new Date(today.getTime() - d * DAY)
      const weekend = day.getDay() === 0 || day.getDay() === 6
      const n = Math.round((weekend ? 3 : 10) + rnd() * (weekend ? 3 : 7))
      for (let i = 0; i < n; i++) {
        const type = pick(TYPES)
        const priority = rnd() < 0.2 ? 'urgent' : 'routine'
        const signer = pick(DOCTORS)
        let tat = Math.round(60 + rnd() * 900)
        if (priority === 'urgent') tat = Math.round(30 + (tat - 60) * 0.3)
        else if (type === 'routine' && tat > 600) tat += 2400
        const received = day.getTime() + (7 * 60 + Math.round(rnd() * 600)) * MIN
        exams.push({
          code: `EX-${number++}`,
          type,
          priority,
          doctor: signer,
          received,
          signed: Math.min(received + tat * MIN, now - (30 + Math.round(rnd() * 900)) * MIN),
          patient: pool[Math.floor(rnd() * pool.length)],
          abnormal: rnd() < 0.3,
        })
      }
    }

    const rows = await db
      .table('exams')
      .insert(
        exams.map((e) => ({
          clinic_id: clinicId,
          code: e.code,
          patient_id: e.patient,
          type: e.type,
          priority: e.priority,
          status: 'reported',
          doctor_id: ids[e.doctor],
          data: json({
            duration: '20 min',
            channels: 21,
            device: 'Nihon Kohden',
            questionnaire: true,
          }),
          created_at: new Date(e.received),
        }))
      )
      .returning(['id', 'code'])
    const idOf = new Map(rows.map((r) => [r.code, r.id]))
    const NAMES: Record<string, string> = {
      helena: 'Dra. Helena Prado',
      ricardo: 'Dr. Ricardo Alves',
      juliana: 'Dra. Juliana Reis',
    }
    const CRM: Record<string, string> = { helena: '000000', ricardo: '000001', juliana: '000002' }
    await db.table('reports').insert(
      exams.map((e) => {
        const record: Record<string, any> = {
          exam: { id: e.code, type: e.type, priority: e.priority, examDate: e.received },
          report: {
            html: e.abnormal ? ABNORMAL_HTML : NORMAL_HTML,
            conclusion: e.abnormal ? 'abnormal' : 'normal',
          },
          signedBy: NAMES[e.doctor],
          crm: `CRM-SP ${CRM[e.doctor]}`,
          signedAt: e.signed,
        }
        record.hash = sha256(json(record))
        record.events = [
          { type: 'received', at: e.received },
          { type: 'signed', at: e.signed },
        ]
        return {
          exam_id: idOf.get(e.code),
          version: 1,
          hash: record.hash,
          signed_by: ids[e.doctor],
          signed_at: new Date(e.signed),
          first_signed_at: new Date(e.signed),
          data: json(record),
        }
      })
    )
  }
}
