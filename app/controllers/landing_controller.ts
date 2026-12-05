import type { HttpContext } from '@adonisjs/core/http'
import site from '#config/site'
import { PERMISSIONS, ROLES, ROLE_LABELS } from '#abilities/roles'

const GALLERY = [
  {
    img: '/images/gallery/viewer.png',
    icon: 'activity',
    tab: 'Visualizador',
    path: 'viewer',
    title: 'O traçado no navegador',
    desc: 'Montagens, sensibilidade, filtros e notch, régua e marcações, com o painel do laudo sempre ao lado.',
    alt: 'Visualizador de EEG do NeuroOpen com traçado, montagens, filtros e painel do laudo',
    en: {
      tab: 'Viewer',
      title: 'The trace in the browser',
      desc: 'Montages, sensitivity, filters and notch, ruler and marks, with the report panel always at hand.',
      alt: 'NeuroOpen EEG viewer with the trace, montages, filters and report panel',
    },
  },
  {
    img: '/images/gallery/worklist.png',
    icon: 'list-checks',
    tab: 'Worklist',
    path: 'worklist',
    title: 'A fila em ordem de prioridade',
    desc: 'Urgentes no topo, prazo do laudo em cada exame e pedidos de segunda opinião à vista.',
    alt: 'Worklist com exames ordenados por urgência, status e prazo do laudo',
    en: {
      tab: 'Worklist',
      title: 'The queue in order of priority',
      desc: 'Urgent exams on top, the report deadline on every exam and second-opinion requests in plain sight.',
      alt: 'Worklist with exams sorted by urgency, status and report deadline',
    },
  },
  {
    img: '/images/gallery/seizure.png',
    icon: 'sparkles',
    tab: 'IA e tendências',
    path: 'viewer?id=EX-2505',
    dark: true,
    title: 'Uma crise real, encontrada em segundos',
    desc: 'EEG real do banco CHB-MIT: o espectrograma e o aEEG do registro inteiro apontam a crise, e a IA sugere os trechos para o médico revisar.',
    alt: 'Visualizador no tema escuro mostrando tendências do registro, crise registrada e painel de detecção por IA',
    en: {
      tab: 'AI and trends',
      title: 'A real seizure, found in seconds',
      desc: 'A real EEG from the CHB-MIT database: the spectrogram and aEEG of the whole recording point to the seizure, and the AI suggests the segments for the physician to review.',
      alt: 'Viewer in dark theme showing recording trends, a recorded seizure and the AI detection panel',
    },
  },
  {
    img: '/images/gallery/hypnogram.png',
    icon: 'moon',
    tab: 'Sono',
    path: 'viewer?id=EX-2504',
    title: 'Hipnograma e resumo do sono',
    desc: 'Estágios lidos do arquivo ou estagiados à mão, com tempo total de sono, eficiência e latências prontos para o laudo.',
    alt: 'Hipnograma de uma polissonografia com a tabela de estágios e as medidas do sono',
    en: {
      tab: 'Sleep',
      title: 'Hypnogram and sleep summary',
      desc: 'Stages read from the file or scored by hand, with total sleep time, efficiency and latencies ready for the report.',
      alt: 'Polysomnography hypnogram with the stage table and sleep measures',
    },
  },
  {
    img: '/images/gallery/report.png',
    icon: 'file-check',
    tab: 'Laudo',
    path: 'report?id=EX-2501',
    title: 'Laudo assinado e verificável',
    desc: 'Assinatura com CRM e RQE, QR code de verificação, versões e adendos, PDF e link seguro para o paciente.',
    alt: 'Laudo de EEG assinado com QR code de verificação e opções de compartilhamento',
    en: {
      tab: 'Report',
      title: 'A signed, verifiable report',
      desc: 'Signature with medical license and specialty numbers, verification QR code, versions and addenda, PDF and a secure link for the patient.',
      alt: 'Signed EEG report with a verification QR code and sharing options',
    },
  },
  {
    img: '/images/gallery/dashboard.png',
    icon: 'layout-dashboard',
    tab: 'Dashboard',
    path: 'dashboard',
    title: 'A clínica num relance',
    desc: 'Exames aguardando, urgentes, prazo do laudo e produtividade de cada médico.',
    alt: 'Dashboard com indicadores da fila, prazo do laudo e produtividade por médico',
    en: {
      tab: 'Dashboard',
      title: 'The clinic at a glance',
      desc: 'Waiting and urgent exams, report deadlines and each physician’s output.',
      alt: 'Dashboard with queue indicators, report deadlines and output per physician',
    },
  },
]

export default class LandingController {
  async show({ view }: HttpContext) {
    return view.render('pages/landing', {
      repoUrl: site.repoUrl,
      gallery: GALLERY,
      roles: ROLES,
      roleLabels: ROLE_LABELS,
      permissions: Object.values(PERMISSIONS),
    })
  }
}
