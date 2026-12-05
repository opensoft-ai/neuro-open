(() => {
  const read = (key, fallback) => JSON.parse(NeuroStore.getItem(key) || fallback);

  /** Fila atual: exemplos + criados no navegador, com laudos assinados e exclusões aplicados. */
  function loadExams() {
    const now = Date.now();
    const exams = [];

    read("neuroopen-exams-extra", "[]").forEach((e) =>
      exams.push({ ...e, receivedMin: Math.max(0, Math.round((now - e.receivedAt) / 60000)) }));

    const signed = read("neuroopen-reports", "{}");
    exams.forEach((e) => {
      const r = signed[e.id];
      // a primeira assinatura define quem laudou e quando (adendos e novas versões ficam no histórico)
      const first = r?.history?.[0] || r;
      if (r) Object.assign(e, { status: "reported", doctor: first.signedBy, reportedMin: Math.round((now - first.signedAt) / 60000), version: r.version || 1 });
    });

    const critical = loadCritical();
    exams.forEach((e) => { if (critical[e.id]) e.critical = critical[e.id]; });

    const assignments = loadAssignments();
    exams.forEach((e) => {
      if (e.status !== "reported" && assignments[e.id] !== undefined) e.doctor = assignments[e.id] || null;
    });

    const reviews = loadReviews(), opinions = loadOpinions();
    exams.forEach((e) => {
      const rv = reviews[e.id];
      if (rv && e.status !== "reported") {
        e.review = rv;
        e.doctor = rv.author;
        if (rv.status === "pending") e.status = "review";
      }
      e.opinions = opinions[e.id] || [];
    });

    const deleted = read("neuroopen-exams-deleted", "{}");
    return exams.filter((e) => !deleted[e.id]);
  }

  const history = () => read("neuroopen-history", "[]").map((h) => ({ ...h, day: new Date(h.receivedAt).setHours(0, 0, 0, 0) }));

  function pastExamsOf(mrn) {
    const open = new Set(loadExams().map((e) => e.id));
    return (read("neuroopen-past", "{}")[mrn] || []).filter((e) => !open.has(e.id));
  }

  /** Pacientes: exemplos + cadastrados no navegador (localStorage "neuroopen-patients-extra"). */
  function loadPatients() {
    return read("neuroopen-patients-extra", "[]");
  }
  function savePatient(p) {
    const extra = read("neuroopen-patients-extra", "[]");
    extra.unshift(p);
    NeuroStore.setItem("neuroopen-patients-extra", JSON.stringify(extra));
  }
  /** Próximo prontuário livre (P-10483, P-10484…). */
  function nextMrn() {
    const reserved = +String(read("neuroopen-next-mrn", '""')).replace(/\D/g, "") - 1 || 0;
    const max = Math.max(10482, reserved, ...loadPatients().map((p) => +String(p.mrn).replace(/\D/g, "") || 0));
    return `P-${max + 1}`;
  }

  /* ===================== Modelos de laudo e modelos de frase ===================== */
  const DEFAULT_PHRASES = {
    pt: [
      { group: "Atividade de base", field: "description", items: [
        "Atividade de base organizada, com ritmo alfa posterior de 9–10 Hz, simétrico e reativo à abertura ocular.",
        "Atividade de base lentificada para a idade, com predomínio de ritmos teta difusos.",
        "Ritmo beta de baixa amplitude nas regiões anteriores.",
        "Sono com elementos fisiológicos (fusos, complexos K e ondas agudas do vértex) simétricos.",
      ]},
      { group: "Ativações", field: "description", items: [
        "Hiperventilação sem alterações significativas.",
        "Fotoestimulação intermitente com resposta de arrastamento fisiológica.",
        "Hiperventilação não realizada por falta de colaboração.",
      ]},
      { group: "Achados", field: "description", items: [
        "Não foram observadas atividades epileptiformes nem assimetrias.",
        "Surtos de complexos espícula-onda generalizados a 3 Hz, síncronos e simétricos.",
        "Ondas agudas esporádicas na região temporal esquerda.",
        "Lentificação focal intermitente em região temporal direita.",
        "Artefatos de movimento e musculares dificultam a análise em alguns trechos.",
      ]},
      { group: "Impressão", field: "impression", items: [
        "Eletroencefalograma dentro dos limites da normalidade para a idade.",
        "EEG anormal pela presença de atividade epileptiforme generalizada.",
        "EEG anormal pela presença de disfunção focal em região temporal.",
        "Correlacionar com os dados clínicos.",
        "Um EEG normal não exclui o diagnóstico de epilepsia.",
      ]},
    ],
    en: [
      { group: "Background", field: "description", items: [
        "Organized background activity with a 9–10 Hz posterior alpha rhythm, symmetric and reactive to eye opening.",
        "Background activity slow for age, with predominantly diffuse theta rhythms.",
        "Low-amplitude beta activity over the anterior regions.",
        "Sleep with symmetric physiological features (spindles, K-complexes and vertex sharp waves).",
      ]},
      { group: "Activation", field: "description", items: [
        "Hyperventilation without significant changes.",
        "Intermittent photic stimulation with a physiological driving response.",
        "Hyperventilation not performed due to lack of cooperation.",
      ]},
      { group: "Findings", field: "description", items: [
        "No epileptiform activity or asymmetries were observed.",
        "Bursts of generalized 3 Hz spike-and-wave complexes, synchronous and symmetric.",
        "Sporadic sharp waves over the left temporal region.",
        "Intermittent focal slowing over the right temporal region.",
        "Movement and muscle artifacts hinder analysis in some segments.",
      ]},
      { group: "Impression", field: "impression", items: [
        "Electroencephalogram within normal limits for age.",
        "Abnormal EEG due to generalized epileptiform activity.",
        "Abnormal EEG due to focal temporal dysfunction.",
        "Correlate with clinical data.",
        "A normal EEG does not rule out epilepsy.",
      ]},
    ],
  };
  const DEFAULT_TEMPLATES = {
    pt: {
      normal: {
        description: "Atividade de base organizada, com ritmo alfa posterior de 9–10 Hz, simétrico, de média amplitude e reativo à abertura ocular. Ritmo beta de baixa amplitude nas regiões anteriores. Não foram observadas atividades epileptiformes nem assimetrias. Hiperventilação e fotoestimulação intermitente sem alterações significativas.",
        conclusion: "normal",
        impression: "Eletroencefalograma dentro dos limites da normalidade para a idade, em vigília.",
      },
      gen: {
        description: "Atividade de base organizada, com ritmo alfa posterior de 9–10 Hz, simétrico e reativo à abertura ocular. Durante a hiperventilação foram registrados surtos de complexos espícula-onda generalizados a 3 Hz, síncronos e simétricos, com predomínio frontal e duração de 2 a 4 segundos. Fotoestimulação com resposta de arrastamento fisiológica.",
        conclusion: "abnormal",
        impression: "EEG anormal pela presença de atividade epileptiforme generalizada (espícula-onda a 3 Hz), ativada pela hiperventilação. Achado compatível com epilepsia generalizada. Correlacionar com os dados clínicos.",
      },
      focal: {
        description: "Atividade de base organizada, com ritmo alfa posterior de 9 Hz, reativo à abertura ocular. Observa-se lentificação focal intermitente na região temporal esquerda, com ondas teta e delta polimórficas em T3 e T5. Não foram observadas atividades epileptiformes. Ativações sem alterações adicionais.",
        conclusion: "abnormal",
        impression: "EEG anormal por lentificação focal intermitente na região temporal esquerda, sugestiva de disfunção cerebral focal nessa região.",
      },
    },
    en: {
      normal: {
        description: "Well-organized background with a 9–10 Hz posterior alpha rhythm, symmetric, of medium amplitude and reactive to eye opening. Low-amplitude beta activity over anterior regions. No epileptiform activity or asymmetries were seen. Hyperventilation and intermittent photic stimulation produced no significant changes.",
        conclusion: "normal",
        impression: "Normal awake electroencephalogram for age.",
      },
      gen: {
        description: "Well-organized background with a 9–10 Hz posterior alpha rhythm, symmetric and reactive to eye opening. During hyperventilation, bursts of generalized 3 Hz spike-and-wave complexes were recorded, synchronous and symmetric, with frontal predominance and lasting 2 to 4 seconds. Photic stimulation elicited a physiological driving response.",
        conclusion: "abnormal",
        impression: "Abnormal EEG due to generalized epileptiform activity (3 Hz spike-and-wave), activated by hyperventilation. Finding consistent with generalized epilepsy. Correlate with clinical data.",
      },
      focal: {
        description: "Well-organized background with a 9 Hz posterior alpha rhythm, reactive to eye opening. Intermittent focal slowing is seen over the left temporal region, with polymorphic theta and delta waves at T3 and T5. No epileptiform activity was seen. Activation procedures produced no additional changes.",
        conclusion: "abnormal",
        impression: "Abnormal EEG due to intermittent focal slowing over the left temporal region, suggestive of focal cerebral dysfunction in that area.",
      },
    },
  };

  const TPL_NAMES = {
    pt: { normal: "EEG normal em vigília", gen: "Atividade epileptiforme generalizada", focal: "Lentificação focal" },
    en: { normal: "Normal awake EEG", gen: "Generalized epileptiform activity", focal: "Focal slowing" },
  };
  const SEC = {
    pt: ["Dados técnicos", "Descrição dos achados", "Impressão diagnóstica"],
    en: ["Technical data", "Description of findings", "Diagnostic impression"],
  };
  const TECH = {
    pt: "Registro digital com eletrodos posicionados segundo o Sistema Internacional 10-20. Analisado em montagens referenciais e bipolares. Ativações: hiperventilação e fotoestimulação intermitente.",
    en: "Digital recording with electrodes placed according to the International 10-20 System. Reviewed in referential and bipolar montages. Activation: hyperventilation and intermittent photic stimulation.",
  };
  const CONCL = { pt: { normal: "Normal", abnormal: "Anormal" }, en: { normal: "Normal", abnormal: "Abnormal" } };
  const escH = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /** Estrutura vazia de um laudo (as três seções). */
  const skeletonHtml = (lang = "pt") => SEC[lang].map((h, i) => `<h3>${h}</h3><p>${i === 0 ? escH(TECH[lang]) : "<br>"}</p>`).join("");

  /** Modelos de laudo: salvos no navegador ("neuroopen-templates") ou os padrões no idioma atual. */
  function loadTemplates(lang = "pt") {
    const saved = read("neuroopen-templates", "null");
    if (saved) return saved;
    return Object.entries(DEFAULT_TEMPLATES[lang]).map(([k, r]) => ({
      id: "tpl-" + k, name: TPL_NAMES[lang][k], type: "", builtin: true, updatedAt: null,
      html: `<h3>${SEC[lang][0]}</h3><p>${escH(TECH[lang])}</p><h3>${SEC[lang][1]}</h3><p>${escH(r.description)}</p>` +
            `<h3>${SEC[lang][2]}</h3><p><strong>${CONCL[lang][r.conclusion]}.</strong> ${escH(r.impression)}</p>`,
    }));
  }
  const saveTemplates = (list) => NeuroStore.setItem("neuroopen-templates", JSON.stringify(list));

  /** Modelos de frase: lista plana { id, group, text }. */
  function loadPhrases(lang = "pt") {
    const saved = read("neuroopen-phrases", "null");
    if (saved) return saved;
    return DEFAULT_PHRASES[lang].flatMap((g, gi) => g.items.map((text, pi) => ({ id: `ph-${gi}-${pi}`, group: g.group, text })));
  }
  const savePhrases = (list) => NeuroStore.setItem("neuroopen-phrases", JSON.stringify(list));

  /* ===================================================================
     Configurações da clínica, perfis de médico e usuários
     -------------------------------------------------------------------
     neuroopen-clinic     dados da clínica e do cabeçalho do laudo
     neuroopen-doctors    perfil profissional de cada médico (por nome)
     neuroopen-users      usuários e perfis de acesso
     =================================================================== */
  const UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];

  const DEFAULT_CLINIC = {
    name: "Clínica Exemplo de Neurofisiologia", legalName: "Clínica Exemplo de Neurofisiologia Ltda.",
    cnpj: "00.000.000/0001-00", cnes: "0000000",
    address: "Rua Exemplo, 100 · Centro", city: "São Paulo", uf: "SP", phone: "(11) 0000-0000", email: "contato@clinicaexemplo.com.br",
    logo: null, color: "#1d64d8",
    director: { name: "Dra. Helena Prado", crm: "CRM-SP 000000" }, // responsável técnico (obrigatório no laudo)
    footerNote: "Este laudo tem validade com assinatura eletrônica. Confira a autenticidade pelo QR code ou pelo código de verificação.",
    showQr: true, showDirector: true,
  };
  const loadClinic = () => ({ ...DEFAULT_CLINIC, ...read("neuroopen-clinic", "{}") });
  const saveClinic = (c) => NeuroStore.setItem("neuroopen-clinic", JSON.stringify(c));

  const DEFAULT_DOCTORS = {};
  /** Perfil profissional do médico (nome, CRM/UF, RQE, especialidade e imagem da assinatura). */
  function loadDoctor(name) {
    const saved = read("neuroopen-doctors", "{}");
    return { ...(DEFAULT_DOCTORS[name] || { name, crmNumber: "", crmUf: "SP", rqe: "", otherCrms: [], specialty: "", area: "", signature: null }), ...(saved[name] || {}) };
  }
  function saveDoctor(p) {
    const saved = read("neuroopen-doctors", "{}");
    saved[p.name] = p;
    NeuroStore.setItem("neuroopen-doctors", JSON.stringify(saved));
  }
  const crmOf = (d) => (d && d.crmNumber ? `CRM-${d.crmUf} ${d.crmNumber}` : "");
  /** Linha de credenciais: "CRM-SP 000000 · RQE 12345 · Neurologia". */
  const credentialsOf = (d) => [crmOf(d), d?.rqe ? `RQE ${d.rqe}` : "", d?.specialty].filter(Boolean).join(" · ");

  /** Perfis de acesso e o que cada um pode fazer.
      Não há perfil de administrador: um médico marcado como coordenador (coordinator: true)
      também altera os dados da clínica, gerencia usuários e redistribui exames. */
  const ROLES = {
    doctor:    { pt: "Médico",        en: "Physician",     color: "blue",    perms: ["worklist", "exams", "patients", "viewer", "marks", "report", "sign", "templates", "share", "log"] },
    technician:{ pt: "Técnico",       en: "Technician",    color: "amber",   perms: ["exams", "patients", "worklist", "viewer", "marks", "log"] },
    reception: { pt: "Recepção",      en: "Reception",     color: "emerald", perms: ["exams", "patients", "worklist", "share"] },
  };
  const loadUsers = () => read("neuroopen-users", "[]").filter((u) => ROLES[u.role]);
  /** Coordenador: médico ativo que redistribui exames e administra a clínica. */
  const isCoordinator = (name) => loadUsers().some((u) => u.name === name && u.coordinator && u.active);
  const saveUsers = (list) => NeuroStore.setItem("neuroopen-users", JSON.stringify(list));

  /* ===================================================================
     Pedido médico (exam.order) e consentimento LGPD (patient.consent)
     -------------------------------------------------------------------
     exam.order = { requester: { name, crm }, cid: { code, label }, insurance: { name, plan, card },
                    tuss: { code, label }, authorization, indication }
     patient.consent = { accepted, at, version, channel: "digital"|"printed", signedBy, research }
     =================================================================== */
  const CIDS = [
    ["G40.0", "Epilepsia idiopática relacionada à localização"],
    ["G40.1", "Epilepsia sintomática relacionada à localização, com crises parciais simples"],
    ["G40.2", "Epilepsia sintomática relacionada à localização, com crises parciais complexas"],
    ["G40.3", "Epilepsia e síndromes epilépticas idiopáticas generalizadas"],
    ["G40.4", "Outras epilepsias e síndromes epilépticas generalizadas"],
    ["G40.9", "Epilepsia, não especificada"],
    ["G41.9", "Estado de mal epiléptico, não especificado"],
    ["R56.8", "Outras convulsões e as não especificadas"],
    ["R56.0", "Convulsões febris"],
    ["R55", "Síncope e colapso"],
    ["R40.2", "Coma, não especificado"],
    ["R41.0", "Desorientação, não especificada"],
    ["R51", "Cefaleia"],
    ["G43.9", "Enxaqueca, sem especificação"],
    ["G47.4", "Narcolepsia e cataplexia"],
    ["G93.4", "Encefalopatia não especificada"],
    ["F44.5", "Convulsões dissociativas"],
    ["F90.0", "Distúrbios da atividade e da atenção"],
    ["F84.0", "Autismo infantil"],
    ["Z03.3", "Observação por suspeita de transtorno do sistema nervoso"],
  ].map(([code, label]) => ({ code, label }));

  // Códigos TUSS de exemplo, tirados de fonte secundária: conferir na tabela TUSS vigente da ANS
  // antes de usar em produção. O vídeo-EEG não tem código próprio confirmado; o campo aceita digitação livre.
  const TUSS = [
    { code: "40103170", label: "Eletroencefalograma de rotina (vigília/sono, HV e FEI)", types: ["routine", "sleep"] },
    { code: "40103200", label: "Eletroencefalograma prolongado (até 2 h)", types: ["prolonged"] },
    { code: "", label: "Vídeo-EEG (código conforme acordo com o convênio)", types: ["video"] },
  ];
  /** Aparelhos e convênios da clínica: exclusão sempre lógica (deletedAt), porque exames guardam o nome. */
  const DEFAULT_CATALOGS = {
    devices: ["Nihon Kohden", "Neurovirtual", "Neurosoft", "EMSA", "Neurotec", "Natus", "Micromed"],
    insurances: ["SUS", "Amil", "Bradesco Saúde", "SulAmérica", "Unimed", "Hapvida NotreDame", "Porto Saúde", "Cassi"],
  };
  function loadCatalog(kind) {
    const saved = read("neuroopen-catalogs", "{}")[kind];
    return Array.isArray(saved) ? saved : DEFAULT_CATALOGS[kind].map((name, i) => ({ id: `${kind}-${i}`, name }));
  }
  function saveCatalog(kind, items) {
    const all = read("neuroopen-catalogs", "{}");
    for (const k of Object.keys(DEFAULT_CATALOGS)) all[k] = k === kind ? items : loadCatalog(k);
    NeuroStore.setItem("neuroopen-catalogs", JSON.stringify(all));
  }
  const REQUESTERS = [
    { name: "Dr. Marcos Vieira", crm: "CRM-SP 111111" },
    { name: "Dra. Patrícia Gomes", crm: "CRM-SP 222222" },
    { name: "Dr. André Martins", crm: "CRM-RJ 333333" },
  ];
  const CONSENT_VERSION = "1.0";

  const EMPTY_ORDER = { requester: { name: "", crm: "" }, cid: { code: "", label: "" }, tuss: { code: "", label: "" },
    insurance: { name: "", plan: "", card: "" }, authorization: "", indication: "" };
  const demoOrder = () => structuredClone(EMPTY_ORDER);
  const orderOf = (exam) => exam.order || demoOrder(exam);

  /* ===================================================================
     Verificação de laudo
     -------------------------------------------------------------------
     Código de verificação = 8 primeiros dígitos do SHA-256 do laudo, "XXXX-XXXX".
     Laudos assinados no navegador ficam em "neuroopen-reports"; os exames
     "Laudado" de exemplo ganham um laudo fictício com hash próprio.
     =================================================================== */
  const codeOf = (hash) => hash.slice(0, 8).toUpperCase().replace(/(.{4})/, "$1-");

  /** Hash fictício e estável (64 hex) para os laudos de exemplo. */
  function fakeHash(seed) {
    let out = "", h = 2166136261;
    for (let r = 0; r < 8; r++) { for (const c of seed + r) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } out += (h >>> 0).toString(16).padStart(8, "0"); }
    return out;
  }

  /**
   * Procura um código de verificação em todos os laudos, versões antigas e adendos.
   * Retorna { record, kind: "current" | "superseded" | "addendum", entry } ou null.
   */
  function lookupCode(code) {
    const want = String(code || "").toUpperCase().replace(/[^0-9A-F]/g, "");
    if (want.length !== 8) return null;
    const hit = (h) => h && h.slice(0, 8).toUpperCase() === want;
    const storedMap = read("neuroopen-reports", "{}");
    for (const r of Object.values(storedMap)) {
      if (hit(r.hash)) return { record: r, kind: "current", entry: r };
      const old = (r.history || []).find((v) => hit(v.hash));
      if (old) return { record: r, kind: "superseded", entry: old };
      const add = [...(r.addenda || []), ...(r.history || []).flatMap((v) => v.addenda || [])].find((a) => hit(a.hash));
      if (add) return { record: r, kind: "addendum", entry: add };
    }
    return null;
  }
  const findReportByCode = (code) => lookupCode(code)?.record || null;

  /* ===================================================================
     Atribuição de exames
     neuroopen-assignments  { [examId]: "Dra. Fulana" | "" }   ("" = devolvido à fila, sem médico)
     =================================================================== */
  const loadAssignments = () => read("neuroopen-assignments", "{}");
  function assignExam(examId, doctor) {
    const all = loadAssignments(); all[examId] = doctor || "";
    NeuroStore.setItem("neuroopen-assignments", JSON.stringify(all));
  }

  /* ===================================================================
     Prazo do laudo (SLA): por tipo de exame e prioridade, em horas.
     neuroopen-sla  { [type]: { routine: h, urgent: h } }  (editável no Dashboard pelo coordenador)
     =================================================================== */
  const DEFAULT_SLA = {
    routine:   { routine: 48,  urgent: 4 },
    prolonged: { routine: 72,  urgent: 4 },
    sleep:     { routine: 72,  urgent: 12 },
    video:     { routine: 120, urgent: 6 },
  };
  const loadSla = () => {
    const saved = read("neuroopen-sla", "{}");
    return Object.fromEntries(Object.entries(DEFAULT_SLA).map(([k, v]) => [k, { ...v, ...(saved[k] || {}) }]));
  };
  const saveSla = (sla) => NeuroStore.setItem("neuroopen-sla", JSON.stringify(sla));
  /**
   * Situação do prazo de um exame.
   *   aberto:  ok (até 75%), warn (75–100%, "vence em"), late (passou)
   *   laudado: met (no prazo) ou missed (fora do prazo)
   * Aceita exames da fila (receivedMin/reportedMin) e do histórico (tatMin).
   */
  function slaOf(e, sla = loadSla()) {
    const limit = Math.round((sla[e.type]?.[e.priority === "urgent" ? "urgent" : "routine"] ?? 48) * 60);
    const done = e.status === "reported" || e.tatMin != null;
    const used = e.tatMin ?? (done ? Math.max(0, e.receivedMin - (e.reportedMin ?? 0)) : e.receivedMin);
    const pct = used / limit;
    const state = done ? (used <= limit ? "met" : "missed") : pct >= 1 ? "late" : pct >= 0.75 ? "warn" : "ok";
    return { limit, used, left: limit - used, pct, state, done };
  }

  /* ===================================================================
     Resultado crítico (comunicação obrigatória ao solicitante)
     neuroopen-critical  { [examId]: { finding, note, markedBy, markedAt, requester, channels: [...],
                                       ack: null | { by, role, channel, readBack, note, at, registeredBy } } }
     =================================================================== */
  const loadCritical = () => read("neuroopen-critical", "{}");
  const saveCritical = (all) => NeuroStore.setItem("neuroopen-critical", JSON.stringify(all));
  const criticalOf = (examId) => loadCritical()[examId] || null;

  /* ===================================================================
     Revisão em duas etapas e segunda opinião
     -------------------------------------------------------------------
     neuroopen-reviews   { [examId]: { author, reviewer, status: "pending"|"returned", sentAt, html, thread: [{ by, at, kind, text }] } }
                          kind: "sent" (residente enviou) | "returned" (preceptor devolveu) | "resent"
     neuroopen-opinions  { [examId]: [{ id, from, to, question, at, answer, answeredAt }] }
     =================================================================== */
  const loadReviews = () => read("neuroopen-reviews", "{}");
  const saveReviews = (all) => NeuroStore.setItem("neuroopen-reviews", JSON.stringify(all));
  const loadOpinions = () => read("neuroopen-opinions", "{}");
  const saveOpinions = (all) => NeuroStore.setItem("neuroopen-opinions", JSON.stringify(all));
  /** Usuário é médico residente? (precisa de revisão de um preceptor para liberar laudo) */
  const residentInfo = (name) => loadUsers().find((u) => u.name === name && u.resident) || null;
  /** Médicos que podem revisar ou opinar (ativos, não residentes). */
  const seniorDoctors = () => loadUsers().filter((u) => u.role === "doctor" && u.active && !u.resident).map((u) => u.name);

  /* ===================================================================
     Log de ações do exame (auditoria)
     -------------------------------------------------------------------
     neuroopen-exam-logs  { [examId]: [{ at, user, role, action, detail }] }
     Em produção: tabela exam_logs, só inserção (nunca update/delete).
     =================================================================== */
  const LOG_KEY = "neuroopen-exam-logs";
  const LOG_ACTIONS = {
    created:        { icon: "file-plus",      tone: "slate",   pt: "Exame cadastrado",               en: "Exam registered" },
    file_uploaded:  { icon: "upload",         tone: "slate",   pt: "Arquivo EDF enviado",            en: "EDF file uploaded" },
    questionnaire:  { icon: "clipboard-list", tone: "slate",   pt: "Questionário preenchido",        en: "Questionnaire filled in" },
    assigned:       { icon: "user-check",     tone: "blue",    pt: "Exame assumido para laudar",     en: "Exam picked up for reporting" },
    reassigned:     { icon: "arrow-left-right", tone: "blue",  pt: "Exame redistribuído",            en: "Exam reassigned" },
    critical_marked:{ icon: "siren",          tone: "red",     pt: "Resultado crítico comunicado",   en: "Critical result reported" },
    critical_ack:   { icon: "phone-call",     tone: "red",     pt: "Leitura do resultado crítico confirmada", en: "Critical result receipt confirmed" },
    opened:         { icon: "activity",       tone: "blue",    pt: "Traçado aberto",                 en: "Trace opened" },
    mark_added:     { icon: "map-pin",        tone: "blue",    pt: "Marcação adicionada",            en: "Mark added" },
    comment_added:  { icon: "message-square-text", tone: "amber", pt: "Comentário da equipe",       en: "Team comment" },
    comment_resolved:{ icon: "circle-check",  tone: "slate",   pt: "Comentário resolvido",           en: "Comment resolved" },
    clipped:        { icon: "scissors",       tone: "amber",   pt: "Exame recortado",                en: "Exam clipped" },
    draft_saved:    { icon: "save",           tone: "blue",    pt: "Rascunho do laudo salvo",        en: "Report draft saved" },
    signed:         { icon: "signature",      tone: "emerald", pt: "Laudo assinado e liberado",      en: "Report signed and released" },
    review_sent:    { icon: "send",           tone: "violet",  pt: "Laudo enviado para revisão",     en: "Report sent for review" },
    review_returned:{ icon: "undo-2",         tone: "amber",   pt: "Laudo devolvido ao residente",   en: "Report returned to resident" },
    review_approved:{ icon: "user-round-check", tone: "emerald", pt: "Laudo revisado pelo preceptor", en: "Report reviewed by supervisor" },
    opinion_asked:  { icon: "message-circle-question", tone: "violet", pt: "Segunda opinião solicitada", en: "Second opinion requested" },
    opinion_given:  { icon: "message-circle-reply",    tone: "violet", pt: "Segunda opinião respondida", en: "Second opinion answered" },
    report_viewed:  { icon: "eye",            tone: "slate",   pt: "Laudo visualizado",              en: "Report viewed" },
    version_viewed: { icon: "history",        tone: "slate",   pt: "Versão anterior consultada",     en: "Previous version viewed" },
    addendum:       { icon: "file-plus-2",    tone: "amber",   pt: "Adendo assinado",                en: "Addendum signed" },
    new_version:    { icon: "file-pen-line",  tone: "amber",   pt: "Nova versão do laudo assinada",  en: "New report version signed" },
    downloaded:     { icon: "download",       tone: "slate",   pt: "PDF baixado",                    en: "PDF downloaded" },
    link_created:   { icon: "link",           tone: "slate",   pt: "Link de compartilhamento gerado", en: "Share link generated" },
    emailed:        { icon: "mail",           tone: "slate",   pt: "Laudo enviado por e-mail",       en: "Report e-mailed" },
    report_retrieved: { icon: "plug",         tone: "slate",   pt: "Laudo obtido pela API",          en: "Report retrieved via the API" },
    verified:       { icon: "shield-check",   tone: "violet",  pt: "Autenticidade verificada (página pública)", en: "Authenticity checked (public page)" },
  };

  /** Quem está usando o sistema agora (para o log). */
  function currentActor() {
    const u = window.NeuroSession?.user?.();
    if (!u) return { user: "Visitante (sem login)", role: "public" };
    return { user: u.name, role: u.resident ? "resident" : u.profile === "doctor" ? "doctor" : u.profile === "technician" ? "technician" : "reception" };
  }

  function logAction(examId, action, detail = "") {
    if (!examId || !window.__USER__) return;
    const entry = NeuroStore.log(examId, action, String(detail || ""));
    if (!entry) return;
    const all = read(LOG_KEY, "{}");
    (all[examId] = all[examId] || []).push(entry);
    window.__NEURO__[LOG_KEY] = all;
  }

  const examLog = (examOrId) => {
    const id = typeof examOrId === "string" ? examOrId : examOrId?.id;
    return [...(read(LOG_KEY, "{}")[id] || [])].sort((a, b) => b.at - a.at);
  };

  /* ===================================================================
     Datas: uma regra para o sistema todo
       recente (< 24 h)  → "há 3 h", "há 40 min", "agora"
       resto             → "4 dez, 15:06" (outro ano: "4 dez 2025")
       ao passar o mouse → data completa ("4 de dezembro de 2026 15:06")
     =================================================================== */
  const locOf = (lang) => (lang === "en" ? "en-US" : "pt-BR");
  function fmtDay(ms, lang = "pt") {
    const d = new Date(ms), loc = locOf(lang);
    const mon = d.toLocaleString(loc, { month: "short" }).replace(".", "");
    const same = d.getFullYear() === new Date().getFullYear();
    return lang === "en" ? `${mon} ${d.getDate()}${same ? "" : ", " + d.getFullYear()}` : `${d.getDate()} ${mon}${same ? "" : " " + d.getFullYear()}`;
  }
  function fmtShort(ms, lang = "pt") {
    const d = new Date(ms);
    if (d.getFullYear() !== new Date().getFullYear()) return fmtDay(ms, lang);
    return `${fmtDay(ms, lang)}, ${d.toLocaleTimeString(locOf(lang), { hour: "2-digit", minute: "2-digit" })}`;
  }
  const fmtFull = (ms, lang = "pt") => new Date(ms).toLocaleString(locOf(lang), { dateStyle: "long", timeStyle: "short" });
  function fmtAgo(min, lang = "pt") {
    if (min < 1) return lang === "en" ? "now" : "agora";
    const v = min < 60 ? `${min} min` : min < 1440 ? `${Math.floor(min / 60)} h` : `${Math.floor(min / 1440)} d`;
    return lang === "en" ? `${v} ago` : `há ${v}`;
  }
  function fmtWhen(ms, lang = "pt") {
    const min = Math.round((Date.now() - ms) / 60000);
    return min >= 0 && min < 1440 ? fmtAgo(min, lang) : fmtShort(ms, lang);
  }
  const escAttr = (s) => String(s).replace(/"/g, "&quot;");
  /** <time> com o texto curto e a data completa no title. */
  const whenHtml = (ms, lang = "pt", text = fmtWhen(ms, lang)) =>
    `<time datetime="${new Date(ms).toISOString()}" title="${escAttr(fmtFull(ms, lang))}">${text}</time>`;

  window.NeuroData = { fmtDay, fmtShort, fmtFull, fmtAgo, fmtWhen, whenHtml, loadExams, history, pastExamsOf, loadPatients, savePatient, nextMrn,
    DEFAULT_TEMPLATES, DEFAULT_PHRASES, skeletonHtml, loadTemplates, saveTemplates, loadPhrases, savePhrases,
    UFS, loadClinic, saveClinic, DEFAULT_CLINIC, loadDoctor, saveDoctor, crmOf, credentialsOf, ROLES, loadUsers, saveUsers, isCoordinator, loadAssignments, assignExam, loadCritical, saveCritical, criticalOf, DEFAULT_SLA, loadSla, saveSla, slaOf,
    CIDS, TUSS, loadCatalog, saveCatalog, REQUESTERS, CONSENT_VERSION, demoOrder, orderOf,
    codeOf, fakeHash, findReportByCode, lookupCode,
    LOG_ACTIONS, logAction, examLog,
    loadReviews, saveReviews, loadOpinions, saveOpinions, residentInfo, seniorDoctors };
})();
