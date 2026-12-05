/* ========================= i18n ========================= */
const I18N = {
  pt: {
    nav_section_main: "Fluxo", nav_section_system: "Sistema", nav_dashboard: "Dashboard", nav_patients: "Pacientes",
    nav_worklist: "Worklist", nav_new: "Novo exame", nav_templates: "Modelos de laudo", nav_phrases: "Modelos de frase", nav_settings: "Configurações", nav_assistant: "Assistente IA",
    theme_toggle: "Alternar tema claro/escuro",
    title: "Pacientes", subtitle: "Cadastro de pacientes e histórico de exames.", new_exam: "Novo exame",
    search_ph: "Buscar por nome, prontuário ou CPF…", count: "{n} pacientes", count_1: "1 paciente", more: "Mostrar mais {n}",
    col_patient: "Paciente", col_mrn: "Prontuário", col_doc: "CPF", col_phone: "Telefone", col_exams: "Exames", col_last: "Último exame",
    empty: "Nenhum paciente encontrado.", years: "anos", months: "meses", sex_M: "Masculino", sex_F: "Feminino", sex_O: "Outro",
    close: "Fechar", history: "Histórico de exames", exams_n: "{n} exames", exam_1: "1 exame", no_exams: "Nenhum exame registrado.",
    new_for: "Novo exame para este paciente",
    new_patient: "Novo paciente", np_title: "Novo paciente", np_mrn: "Prontuário", np_save: "Cadastrar paciente",
    np_name: "Nome completo", np_name_ph: "Nome e sobrenome", np_social: "Nome social", np_social_ph: "Como o paciente prefere ser chamado", f_civil: "Nome civil",
    tab_basic: "Dados", tab_docs: "Documentos", tab_contact: "Contato", tab_plan: "Convênio",
    f_cns: "Cartão Nacional de Saúde (CNS)", f_rg: "RG ou documento estrangeiro", f_rg_ph: "Ex.: 12.345.678-9 ou passaporte",
    f_mother: "Nome da mãe", f_gender: "Identidade de gênero",
    g_none: "Não informada", g_cis_woman: "Mulher cisgênero", g_cis_man: "Homem cisgênero", g_trans_woman: "Mulher trans",
    g_trans_man: "Homem trans", g_nonbinary: "Não binária", g_other: "Outra",
    f_email: "E-mail", f_street: "Endereço", f_num: "Nº", f_district: "Bairro", f_city: "Cidade",
    f_emergency: "Contato de emergência", f_em_name: "Nome", f_address: "Endereço",
    f_plan_type: "Atendimento", plan_private: "Particular", plan_insurance: "Convênio", plan_private_hint: "Paciente particular: sem dados de convênio.",
    f_insurer: "Operadora", f_insurer_ph: "Ex.: Unimed", f_card: "Nº da carteirinha", f_validity: "Validade", f_plan: "Convênio",
    cep_loading: "Buscando endereço…", cep_not_found: "CEP não encontrado. Preencha o endereço manualmente.",
    e_cns: "CNS inválido.", e_email: "E-mail inválido.", np_birth: "Data de nascimento", np_sex: "Sexo",
    optional: "(opcional)", cancel: "Cancelar",
    pd_btn: "Excluir paciente", pd_title: "Excluir paciente", pd_confirm: "Excluir",
    pd_text: "O cadastro sai das listas e da busca, mas fica guardado no banco para auditoria, com o motivo, quem excluiu e quando.",
    pd_reason: "Motivo", pd_reason_ph: "Ex.: cadastro duplicado", e_pd_reason: "Informe o motivo (mínimo 3 caracteres).",
    pd_has_exams: "Paciente com exames não pode ser excluído. Exclua os exames na worklist antes.",
    e_pd_failed: "Não foi possível excluir o paciente ({status}).", toast_deleted: "Paciente {name} excluído.",
    np_guardian_ph: "Nome do responsável", np_guardian_hint: "Obrigatório para menores de 18 anos.",
    e_name: "Informe nome e sobrenome.", e_birth: "Informe a data de nascimento.", e_birth_future: "A data não pode ser no futuro.",
    e_sex: "Selecione o sexo.", e_doc: "CPF inválido.", e_doc_dup: "Já existe um paciente com este CPF.",
    e_phone: "Telefone incompleto.", e_guardian: "Informe o responsável.", toast_created: "Paciente {name} cadastrado.",
    f_birth: "Nascimento", f_doc: "CPF", f_phone: "Telefone", f_guardian: "Responsável", f_mrn: "Prontuário", f_first: "Primeiro exame",
    status_pending: "Aguardando", status_in_progress: "Em laudo", status_reported: "Laudado",
    normal: "Normal", abnormal: "Anormal", unassigned: "Não atribuído", urgent: "Urgente",
    type_routine: "EEG de rotina", type_prolonged: "EEG prolongado", type_sleep: "EEG com sono", type_video: "Vídeo-EEG",
    // Consentimento LGPD
    tab_consent: "LGPD", col_consent: "LGPD", consent_title: "Consentimento LGPD",
    consent_sum_1: "Finalidade: realizar o exame e emitir o laudo.",
    consent_sum_2: "Dados sensíveis de saúde, tratados com base no art. 11 da LGPD (Lei nº 13.709/2018).",
    consent_sum_3: "Compartilhamento apenas com o médico solicitante e com o próprio paciente (ou responsável).",
    consent_sum_4: "Direito de acesso, correção e revogação do consentimento a qualquer momento.",
    consent_read: "Ler termo completo",
    consent_accept: "O paciente (ou responsável legal) leu e concorda com o termo",
    consent_research: "Autoriza o uso dos dados anonimizados em ensino e pesquisa",
    consent_channel: "Forma de coleta", channel_digital: "Assinado digitalmente", channel_printed: "Assinado em papel (arquivado)",
    consent_minor: "Paciente menor de 18 anos: o consentimento é dado pelo responsável legal ({name}).",
    consent_guardian_tbd: "informe o nome na aba Dados",
    consent_ok: "Consentimento LGPD", consent_none: "Sem consentimento",
    consent_register: "Registrar consentimento",
    consent_details: "Versão {v} · {channel} · por {by}",
    consent_research_yes: "Autoriza uso anonimizado em ensino e pesquisa.", consent_research_no: "Não autoriza uso em ensino e pesquisa.",
    consent_pending_hint: "Este paciente ainda não tem o termo de consentimento registrado.",
    e_consent: "O aceite do termo é obrigatório.",
    consent_file: "Termo assinado (opcional)", consent_file_pick: "Anexar arquivo · PDF, JPG ou PNG até 10 MB",
    consent_file_view: "Ver termo assinado", consent_file_attach: "Anexar termo assinado",
    e_consent_file: "Use um PDF, JPG ou PNG de até 10 MB.", e_consent_upload: "O consentimento foi salvo, mas o envio do arquivo falhou. Tente anexar de novo pela ficha do paciente.",
    toast_consent_file: "Termo assinado anexado.",
    cm_title: "Registrar consentimento LGPD", cm_save: "Salvar consentimento", cm_guardian: "Responsável legal",
    toast_consent: "Consentimento de {name} registrado.",
    terms_title: "Termo de consentimento para tratamento de dados pessoais",
    terms_version: "Versão {v}",
    terms_draft: "Modelo a ser revisado pelo jurídico da clínica antes do uso (versão {v}).",
    terms_paras: [
      "Pelo presente termo, o(a) paciente, ou seu responsável legal, autoriza a {clinic} (“Clínica”), na condição de controladora, a tratar seus dados pessoais nos termos da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).",
      "Dados tratados: identificação e contato (nome, data de nascimento, sexo, CPF, telefone e endereço), dados do convênio e do pedido médico e dados pessoais sensíveis referentes à saúde, como o registro do eletroencefalograma (EEG), o vídeo quando houver, o questionário clínico, as medicações em uso e o laudo.",
      "Finalidade: os dados serão usados exclusivamente para realizar o exame, elaborar e emitir o laudo, faturar o atendimento junto ao convênio, quando aplicável, e cumprir obrigações legais e regulatórias, como a guarda do prontuário.",
      "Base legal: o tratamento de dados sensíveis de saúde se apoia no art. 11 da LGPD, em especial no consentimento específico e destacado do titular (art. 11, I) e na tutela da saúde em procedimento realizado por profissionais de saúde (art. 11, II, “f”).",
      "Compartilhamento: os dados não serão vendidos nem cedidos a terceiros. O laudo e os dados do exame serão compartilhados apenas com o médico solicitante e com o próprio paciente ou seu responsável legal. Fornecedores contratados pela Clínica (por exemplo, armazenamento em nuvem) só tratam os dados sob as instruções dela e com dever de sigilo.",
      "Ensino e pesquisa: mediante autorização separada e opcional, dados anonimizados — sem qualquer informação que permita identificar o paciente — poderão ser usados em atividades de ensino e pesquisa. A recusa não afeta o atendimento.",
      "Segurança e guarda: a Clínica adota medidas técnicas e administrativas para proteger os dados, como controle de acesso por perfil, registro de auditoria e criptografia. Os dados são mantidos pelo prazo exigido para o prontuário (no mínimo 20 anos, conforme a Lei nº 13.787/2018) e depois eliminados ou anonimizados.",
      "Direitos do titular: a qualquer momento e sem custo, o titular pode pedir confirmação do tratamento, acesso, correção, anonimização, portabilidade, informação sobre compartilhamentos e a revogação deste consentimento, pelo canal do encarregado de dados (DPO) da Clínica. A revogação não atinge tratamentos já realizados nem os dados que a lei obriga a manter.",
      "Crianças e adolescentes: para pacientes menores de 18 anos, o consentimento é dado por um dos pais ou pelo responsável legal, no melhor interesse do paciente (art. 14 da LGPD).",
    ],
  },
  en: {
    nav_section_main: "Workflow", nav_section_system: "System", nav_dashboard: "Dashboard", nav_patients: "Patients",
    nav_worklist: "Worklist", nav_new: "New exam", nav_templates: "Report templates", nav_phrases: "Phrase templates", nav_settings: "Settings", nav_assistant: "AI assistant",
    theme_toggle: "Toggle light/dark theme",
    title: "Patients", subtitle: "Patient records and exam history.", new_exam: "New exam",
    search_ph: "Search by name, record number or ID…", count: "{n} patients", count_1: "1 patient", more: "Show {n} more",
    col_patient: "Patient", col_mrn: "Record no.", col_doc: "National ID", col_phone: "Phone", col_exams: "Exams", col_last: "Last exam",
    empty: "No patients found.", years: "y/o", months: "months", sex_M: "Male", sex_F: "Female", sex_O: "Other",
    close: "Close", history: "Exam history", exams_n: "{n} exams", exam_1: "1 exam", no_exams: "No exams on record.",
    new_for: "New exam for this patient",
    new_patient: "New patient", np_title: "New patient", np_mrn: "Record no.", np_save: "Register patient",
    np_name: "Full name", np_name_ph: "First and last name", np_social: "Social name", np_social_ph: "How the patient prefers to be called", f_civil: "Legal name",
    tab_basic: "Details", tab_docs: "Documents", tab_contact: "Contact", tab_plan: "Insurance",
    f_cns: "National Health Card (CNS)", f_rg: "ID or foreign document", f_rg_ph: "E.g. 12.345.678-9 or passport",
    f_mother: "Mother's name", f_gender: "Gender identity",
    g_none: "Not informed", g_cis_woman: "Cisgender woman", g_cis_man: "Cisgender man", g_trans_woman: "Trans woman",
    g_trans_man: "Trans man", g_nonbinary: "Non-binary", g_other: "Other",
    f_email: "Email", f_street: "Address", f_num: "No.", f_district: "District", f_city: "City",
    f_emergency: "Emergency contact", f_em_name: "Name", f_address: "Address",
    f_plan_type: "Payment", plan_private: "Self-pay", plan_insurance: "Insurance", plan_private_hint: "Self-pay patient: no insurance details.",
    f_insurer: "Insurer", f_insurer_ph: "E.g. Unimed", f_card: "Member ID", f_validity: "Valid until", f_plan: "Insurance",
    cep_loading: "Looking up address…", cep_not_found: "Postal code not found. Fill in the address manually.",
    e_cns: "Invalid CNS.", e_email: "Invalid email.", np_birth: "Date of birth", np_sex: "Sex",
    optional: "(optional)", cancel: "Cancel",
    pd_btn: "Delete patient", pd_title: "Delete patient", pd_confirm: "Delete",
    pd_text: "The record leaves the lists and search, but stays in the database for auditing, with the reason, who deleted it and when.",
    pd_reason: "Reason", pd_reason_ph: "E.g. duplicate record", e_pd_reason: "Enter the reason (at least 3 characters).",
    pd_has_exams: "A patient with exams cannot be deleted. Delete the exams in the worklist first.",
    e_pd_failed: "Could not delete the patient ({status}).", toast_deleted: "Patient {name} deleted.",
    np_guardian_ph: "Guardian's name", np_guardian_hint: "Required for patients under 18.",
    e_name: "Enter first and last name.", e_birth: "Enter the date of birth.", e_birth_future: "The date cannot be in the future.",
    e_sex: "Select the sex.", e_doc: "Invalid national ID.", e_doc_dup: "A patient with this ID already exists.",
    e_phone: "Incomplete phone number.", e_guardian: "Enter the guardian.", toast_created: "Patient {name} registered.",
    f_birth: "Date of birth", f_doc: "National ID", f_phone: "Phone", f_guardian: "Guardian", f_mrn: "Record no.", f_first: "First exam",
    status_pending: "Pending", status_in_progress: "In review", status_reported: "Reported",
    normal: "Normal", abnormal: "Abnormal", unassigned: "Unassigned", urgent: "Urgent",
    type_routine: "Routine EEG", type_prolonged: "Prolonged EEG", type_sleep: "Sleep EEG", type_video: "Video-EEG",
    // LGPD consent
    tab_consent: "LGPD", col_consent: "LGPD", consent_title: "LGPD consent",
    consent_sum_1: "Purpose: perform the exam and issue the report.",
    consent_sum_2: "Sensitive health data, processed under article 11 of the LGPD (Brazilian Law 13,709/2018).",
    consent_sum_3: "Shared only with the referring physician and the patient (or guardian).",
    consent_sum_4: "Right to access, correct and revoke consent at any time.",
    consent_read: "Read full terms",
    consent_accept: "The patient (or legal guardian) has read and agrees to the terms",
    consent_research: "Allows anonymized data to be used for teaching and research",
    consent_channel: "How it was collected", channel_digital: "Signed digitally", channel_printed: "Signed on paper (filed)",
    consent_minor: "Patient under 18: consent is given by the legal guardian ({name}).",
    consent_guardian_tbd: "enter the name in the Details tab",
    consent_ok: "LGPD consent", consent_none: "No consent",
    consent_register: "Record consent",
    consent_details: "Version {v} · {channel} · by {by}",
    consent_research_yes: "Allows anonymized use for teaching and research.", consent_research_no: "Does not allow use for teaching and research.",
    consent_pending_hint: "This patient has no consent form on record yet.",
    e_consent: "Accepting the terms is required.",
    consent_file: "Signed form (optional)", consent_file_pick: "Attach file · PDF, JPG or PNG up to 10 MB",
    consent_file_view: "View signed form", consent_file_attach: "Attach signed form",
    e_consent_file: "Use a PDF, JPG or PNG up to 10 MB.", e_consent_upload: "The consent was saved, but the file upload failed. Try attaching it again from the patient record.",
    toast_consent_file: "Signed form attached.",
    cm_title: "Record LGPD consent", cm_save: "Save consent", cm_guardian: "Legal guardian",
    toast_consent: "Consent recorded for {name}.",
    terms_title: "Consent form for the processing of personal data",
    terms_version: "Version {v}",
    terms_draft: "Template to be reviewed by the clinic's legal team before use (version {v}).",
    terms_paras: [
      "By this form, the patient, or their legal guardian, authorizes {clinic} (the “Clinic”), as data controller, to process their personal data under the Brazilian General Data Protection Law (Law 13,709/2018 — LGPD).",
      "Data processed: identification and contact data (name, date of birth, sex, national ID, phone and address), insurance and referral data, and sensitive health data such as the electroencephalogram (EEG) recording, video when applicable, the clinical questionnaire, current medications and the report.",
      "Purpose: the data will be used solely to perform the exam, prepare and issue the report, bill the insurer when applicable, and meet legal and regulatory obligations such as keeping the medical record.",
      "Legal basis: processing of sensitive health data relies on article 11 of the LGPD, in particular the data subject's specific and highlighted consent (art. 11, I) and the protection of health in procedures performed by health professionals (art. 11, II, “f”).",
      "Sharing: the data will not be sold or transferred to third parties. The report and exam data will be shared only with the referring physician and with the patient or their legal guardian. Vendors hired by the Clinic (for example, cloud storage) process the data only under its instructions and under confidentiality.",
      "Teaching and research: with a separate, optional authorization, anonymized data — with no information that could identify the patient — may be used for teaching and research. Declining does not affect care.",
      "Security and retention: the Clinic adopts technical and administrative measures to protect the data, such as role-based access control, audit logging and encryption. Data is kept for the period required for medical records (at least 20 years, under Law 13,787/2018) and then deleted or anonymized.",
      "Data subject rights: at any time and free of charge, the data subject may request confirmation of processing, access, correction, anonymization, portability, information about sharing and the revocation of this consent through the Clinic's data protection officer (DPO). Revocation does not affect processing already carried out or data the law requires to be kept.",
      "Children and adolescents: for patients under 18, consent is given by a parent or legal guardian, in the patient's best interest (art. 14 of the LGPD).",
    ],
  },
};

/* ========================= Dados ========================= */
const NOW = Date.now();
const queue = NeuroData.loadExams();
// pacientes do cadastro + quem aparece na fila sem cadastro (ex.: criado em "Novo exame")
const patients = NeuroData.loadPatients();
queue.forEach((e) => {
  if (!patients.some((p) => p.mrn === e.mrn))
    patients.unshift({ name: e.patient, birth: null, age: e.age, sex: e.sex, mrn: e.mrn || "—", doc: e.doc || "", phone: e.phone || "" });
});
// pacientes recém-cadastrados ainda não têm exames
const openIds = new Set(queue.map((e) => e.id));
const past = JSON.parse(NeuroStore.getItem("neuroopen-past") || "{}");
const queueOf = new Map();
queue.forEach((e) => queueOf.set(e.mrn, [...(queueOf.get(e.mrn) || []), e]));
const examsOf = (p) => (p.created ? [] : [...(queueOf.get(p.mrn) || []), ...NeuroData.pastExamsOf(p.mrn, openIds, past)]).sort((a, b) => a.receivedMin - b.receivedMin);
patients.forEach((p) => (p.exams = examsOf(p)));

const TYPE_ICON = { routine: "activity", prolonged: "timer", sleep: "moon", video: "video" };
const STATUS_CLS = {
  pending: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300",
  in_progress: "border-blue-200 bg-primary-soft text-primary dark:border-blue-500/30 dark:text-blue-300",
  reported: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300",
};

const PAGE = 100;
const state = { lang: NeuroStore.getItem("neuroopen-lang") || "pt", search: "", limit: PAGE };
const $ = (s) => document.querySelector(s);
const t = (k, v = {}) => (I18N[state.lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
const locale = () => (state.lang === "pt" ? "pt-BR" : "en-US");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const initials = (n) => n.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
// LGPD: na lista, CPF e telefone mascarados; completos só na ficha do paciente
const maskDoc = (v) => v.replace(/^(\d{3})\.(\d{3})\.(\d{3})-(\d{2})$/, "•••.$2.$3-••");
const maskTel = (v) => v.replace(/(\d{4,5})-(\d{4})$/, (_, a, b) => "•".repeat(a.length) + "-" + b);
const day = (d) => NeuroData.whenHtml(+d, state.lang, NeuroData.fmtDay(+d, state.lang));
const fmtDate = (d) => new Intl.DateTimeFormat(locale(), { day: "2-digit", month: "short", year: "numeric" }).format(d);
const examDate = (e) => new Date(NOW - e.receivedMin * 60000);
function ageOf(p) {
  if (!p.birth) return p.age != null ? `${p.age} ${t("years")}` : "—";
  const b = new Date(p.birth + "T00:00"), n = new Date();
  let y = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) y--;
  if (y >= 2) return `${y} ${t("years")}`;
  const m = (n.getFullYear() - b.getFullYear()) * 12 + n.getMonth() - b.getMonth() - (n.getDate() < b.getDate() ? 1 : 0);
  return `${m} ${t("months")}`;
}

/* ========================= Consentimento LGPD ========================= */
// Pacientes de exemplo não são persistidos: consentimentos registrados depois ficam em "neuroopen-consents" (mrn -> consent)
const consentMap = () => JSON.parse(NeuroStore.getItem("neuroopen-consents") || "{}");
const consentOf = (p, map = consentMap()) => p.consent || map[p.mrn] || null;
const yearsOf = (p) => (p.birth ? yearsOld(p.birth) : p.age ?? null);
function consentBadge(c, withDate = false) {
  if (!c?.accepted) return `<span class="badge border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"><i data-lucide="shield-alert" class="h-3 w-3"></i>${t("consent_none")}</span>`;
  const when = fmtDate(new Date(c.at));
  return `<span class="badge border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300" title="${when}"><i data-lucide="shield-check" class="h-3 w-3"></i>${t("consent_ok")}${withDate ? " · " + when : ""}</span>`;
}

const CONSENT_ACCEPT = ".pdf,.jpg,.jpeg,.png";
const consentFileOk = (f) => !f || (/.(pdf|jpe?g|png)$/i.test(f.name) && f.size <= 10 * 1024 * 1024);
const consentFileUrl = (mrn) => `/patients/${encodeURIComponent(mrn)}/consent-file`;
async function uploadConsentFile(p, file) {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch(`/api/patients/${encodeURIComponent(p.mrn)}/consent-file`, {
    method: "POST", body, headers: { "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').content, Accept: "application/json" },
  });
  if (res.ok) p.consentFile = true;
  return res.ok;
}
const showFileName = (pre) => { const f = $(`#${pre}-file`).files[0]; $(`#${pre}-file-name`).textContent = f ? f.name : t("consent_file_pick"); };

/* Campos do consentimento (usados no cadastro e no modal "Registrar consentimento") */
const consentFieldsHtml = (pre, errKey) => `
  <div class="space-y-4">
    <div class="rounded-lg border border-border bg-muted/40 p-3.5">
      <p class="flex items-center gap-2 text-sm font-semibold"><i data-lucide="shield-check" class="h-4 w-4 text-primary"></i><span data-i18n="consent_title"></span></p>
      <ul class="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
        <li data-i18n="consent_sum_1"></li><li data-i18n="consent_sum_2"></li><li data-i18n="consent_sum_3"></li><li data-i18n="consent_sum_4"></li>
      </ul>
      <button type="button" class="btn btn-ghost btn-sm mt-2 -ml-2 text-primary" data-action="open-terms"><i data-lucide="file-text" class="h-3.5 w-3.5"></i><span data-i18n="consent_read"></span></button>
    </div>
    <div id="${pre}-minor" class="hidden">
      <p class="flex gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
        <i data-lucide="baby" class="mt-px h-3.5 w-3.5 shrink-0"></i><span data-minor-text></span>
      </p>
    </div>
    <div>
      <label id="${pre}-consent" class="consent-check"><input id="${pre}-accept" type="checkbox" /><span><span data-i18n="consent_accept"></span> <span class="text-destructive">*</span></span></label>
      <p class="np-err hidden" data-err="${errKey}"></p>
    </div>
    <label class="consent-check"><input id="${pre}-research" type="checkbox" /><span data-i18n="consent_research"></span></label>
    <div>
      <span class="np-label"><span data-i18n="consent_channel"></span> <span class="text-destructive">*</span></span>
      <div id="${pre}-channel" class="grid h-9 grid-cols-2 gap-1 rounded-md bg-muted p-1">
        <button type="button" class="np-seg" data-channel="digital" data-i18n="channel_digital"></button>
        <button type="button" class="np-seg" data-channel="printed" data-i18n="channel_printed"></button>
      </div>
    </div>
    <div>
      <span class="np-label" data-i18n="consent_file"></span>
      <label class="flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-border px-3 py-2.5 text-sm text-muted-foreground hover:bg-accent">
        <i data-lucide="paperclip" class="h-4 w-4 shrink-0"></i><span id="${pre}-file-name" class="truncate"></span>
        <input id="${pre}-file" type="file" accept="${CONSENT_ACCEPT}" class="sr-only" data-consent-file />
      </label>
      <p class="np-err hidden" data-err="${pre === "cm" ? "cm_file" : "consent_file"}"></p>
    </div>
  </div>`;
$("#np-consent-fields").innerHTML = consentFieldsHtml("np", "consent");
$("#cm-consent-fields").innerHTML = consentFieldsHtml("cm", "cm_consent");

function openTerms() {
  const v = NeuroData.CONSENT_VERSION;
  $("#terms-version").textContent = t("terms_version", { v });
  $("#terms-draft").innerHTML = `<i data-lucide="triangle-alert" class="mt-px h-3.5 w-3.5 shrink-0"></i><span>${esc(t("terms_draft", { v }))}</span>`;
  const clinic = NeuroData.loadClinic().name;
  $("#terms-body").innerHTML = I18N[state.lang].terms_paras.map((s) => `<p>${esc(s.replace("{clinic}", clinic))}</p>`).join("");
  $("#terms").classList.replace("hidden", "flex");
  lucide.createIcons();
}
const closeTerms = () => $("#terms").classList.replace("flex", "hidden");
const termsOpen = () => $("#terms").classList.contains("flex");

/* ========================= Render ========================= */
function renderStatic() {
  document.documentElement.lang = locale();
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", el.title); });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.className = "lang-btn rounded px-2.5 py-1 transition-colors " +
      (b.dataset.lang === state.lang ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground");
  });
}

function renderRows() {
  const q = norm(state.search.trim()), qd = state.search.replace(/\D/g, "");
  const list = patients.filter((p) => !q || norm(p.name).includes(q) || norm(p.social || "").includes(q) || norm(p.mrn).includes(q) || (qd.length >= 3 && p.doc.replace(/\D/g, "").includes(qd)));
  $("#count").textContent = list.length === 1 ? t("count_1") : t("count", { n: list.length });
  const consents = consentMap();
  const rest = list.length - state.limit;
  $("#rows").innerHTML = list.length ? list.slice(0, state.limit).map((p) => {
    const last = p.exams[0];
    const open = p.exams.some((e) => e.status !== "reported");
    return `
      <tr class="cursor-pointer border-b border-border last:border-0 hover:bg-accent/60" data-mrn="${esc(p.mrn)}">
        <td class="px-4 py-3">
          <div class="flex items-center gap-3">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary">${initials(p.social || p.name)}</span>
            <div class="min-w-0">
              <p class="truncate font-medium">${esc(p.social || p.name)}</p>
              <p class="truncate text-xs text-muted-foreground">${p.social ? esc(p.name) + " · " : ""}${ageOf(p)} · ${t("sex_" + p.sex)}</p>
            </div>
          </div>
        </td>
        <td class="px-4 py-3 font-mono text-xs">${esc(p.mrn)}</td>
        <td class="px-4 py-3 text-muted-foreground tabular-nums">${p.doc ? esc(maskDoc(p.doc)) : "—"}</td>
        <td class="px-4 py-3 whitespace-nowrap text-muted-foreground tabular-nums">${p.phone ? esc(maskTel(p.phone)) : "—"}</td>
        <td class="px-4 py-3 text-center tabular-nums">${p.exams.length}</td>
        <td class="px-4 py-3">
          ${last ? `<p class="flex items-center gap-1.5">${t("type_" + last.type)}${open ? `<span class="h-1.5 w-1.5 rounded-full bg-amber-500" title="${t("status_pending")}"></span>` : ""}</p>
                    <p class="text-xs text-muted-foreground">${day(examDate(last))}</p>` : `<span class="text-muted-foreground">—</span>`}
        </td>
        <td class="px-4 py-3">${consentBadge(consentOf(p, consents))}</td>
        <td class="px-4 py-3 text-muted-foreground"><i data-lucide="chevron-right" class="h-4 w-4"></i></td>
      </tr>`;
  }).join("") + (rest > 0 ? `<tr><td colspan="8" class="px-4 py-3 text-center"><button type="button" class="btn btn-ghost btn-sm text-primary" data-more>${t("more", { n: Math.min(rest, PAGE) })}</button></td></tr>` : "")
    : `<tr><td colspan="8" class="px-4 py-14 text-center text-sm text-muted-foreground">${t("empty")}</td></tr>`;
  lucide.createIcons();
}

/* ========================= Ficha ========================= */
let current = null;
function openSheet(mrn) {
  current = patients.find((p) => p.mrn === mrn);
  if (!current) return;
  renderSheet();
  $("#sheet").classList.replace("hidden", "flex");
}
function renderSheet() {
  const p = current;
  $("#sheet-avatar").textContent = initials(p.social || p.name);
  $("#sheet-name").textContent = p.social || p.name;
  $("#sheet-sub").textContent = `${ageOf(p)} · ${t("sex_" + p.sex)} · ${p.mrn}`;
  const field = (label, value) => `<div><dt class="text-xs text-muted-foreground">${label}</dt><dd class="mt-0.5 font-medium">${value || "—"}</dd></div>`;
  $("#sheet-data").innerHTML =
    (p.social ? field(t("f_civil"), esc(p.name)) : "") +
    field(t("f_birth"), p.birth ? fmtDate(new Date(p.birth + "T00:00")) : "") +
    field(t("f_doc"), esc(p.doc)) +
    field(t("f_phone"), esc(p.phone)) +
    field(t("f_mrn"), `<span class="font-mono text-xs">${esc(p.mrn)}</span>`) +
    (p.guardian ? field(t("f_guardian"), esc(p.guardian)) : "") +
    (p.mother ? field(t("f_mother"), esc(p.mother)) : "") +
    (p.cns ? field("CNS", `<span class="tabular-nums">${esc(p.cns)}</span>`) : "") +
    (p.rg ? field(t("f_rg"), esc(p.rg)) : "") +
    (p.gender ? field(t("f_gender"), t("g_" + p.gender)) : "") +
    (p.email ? field(t("f_email"), esc(p.email)) : "") +
    (p.plan ? field(t("f_plan"), p.plan.type === "insurance" ? esc([p.plan.insurer, p.plan.card].filter(Boolean).join(" · ")) : t("plan_private")) : "") +
    (p.emergency ? field(t("f_emergency"), esc([p.emergency.name, p.emergency.phone].filter(Boolean).join(" · "))) : "") +
    (p.address ? `<div class="col-span-full">${field(t("f_address"), esc([[p.address.street, p.address.num].filter(Boolean).join(", "), p.address.district, [p.address.city, p.address.uf].filter(Boolean).join("/"), p.address.cep].filter(Boolean).join(" · ")))}</div>` : "") +
    field(t("f_first"), p.exams.length ? fmtDate(examDate(p.exams[p.exams.length - 1])) : "");
  // Consentimento LGPD: status e, se pendente, botão para registrar
  const c = consentOf(p);
  $("#sheet-consent").innerHTML = c?.accepted
    ? `<div class="rounded-lg border border-border px-4 py-3">
         <div class="flex flex-wrap items-center gap-2">${consentBadge(c, true)}</div>
         <p class="mt-1.5 text-xs text-muted-foreground">${esc(t("consent_details", { v: c.version, channel: t("channel_" + c.channel), by: c.signedBy }))}</p>
         <p class="text-xs text-muted-foreground">${t(c.research ? "consent_research_yes" : "consent_research_no")}</p>
         ${p.consentFile
           ? `<a class="btn btn-ghost btn-sm mt-1 -ml-2 text-primary" href="${consentFileUrl(p.mrn)}" target="_blank" rel="noopener"><i data-lucide="file-check" class="h-3.5 w-3.5"></i>${t("consent_file_view")}</a>`
           : `<label class="btn btn-ghost btn-sm mt-1 -ml-2 cursor-pointer text-primary"><i data-lucide="paperclip" class="h-3.5 w-3.5"></i>${t("consent_file_attach")}<input type="file" accept="${CONSENT_ACCEPT}" class="sr-only" data-sheet-consent-file /></label>`}
       </div>`
    : `<div class="flex flex-col gap-3 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-amber-500/30 dark:bg-amber-500/5">
         <div class="min-w-0">${consentBadge(c)}<p class="mt-1.5 text-xs text-muted-foreground">${t("consent_pending_hint")}</p></div>
         <button class="btn btn-outline btn-sm shrink-0" data-action="register-consent"><i data-lucide="shield-check" class="h-3.5 w-3.5"></i>${t("consent_register")}</button>
       </div>`;
  $("#sheet-count").textContent = p.exams.length === 1 ? t("exam_1") : t("exams_n", { n: p.exams.length });
  $("#sheet-exams").innerHTML = p.exams.length ? p.exams.map((e, i) => `
    <button class="flex w-full items-center gap-3 border-b border-border px-4 py-3 text-left last:border-0 hover:bg-accent" data-exam="${i}">
      <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground"><i data-lucide="${TYPE_ICON[e.type]}" class="h-4 w-4"></i></span>
      <span class="min-w-0 flex-1">
        <span class="flex items-center gap-2 text-sm font-medium">${t("type_" + e.type)}
          ${e.priority === "urgent" && e.status !== "reported" ? `<span class="text-xs font-medium text-red-600 dark:text-red-400">· ${t("urgent")}</span>` : ""}
        </span>
        <span class="block truncate text-xs text-muted-foreground">${e.id} · ${day(examDate(e))} · ${e.doctor ? esc(e.doctor) : t("unassigned")}</span>
      </span>
      ${e.conclusion ? `<span class="badge ${e.conclusion === "normal" ? "border-border bg-muted text-muted-foreground" : "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"}">${t(e.conclusion)}</span>` : ""}
      <span class="badge ${STATUS_CLS[e.status]}">${t("status_" + e.status)}</span>
      <i data-lucide="chevron-right" class="h-4 w-4 shrink-0 text-muted-foreground"></i>
    </button>`).join("")
    : `<p class="px-4 py-8 text-center text-sm text-muted-foreground">${t("no_exams")}</p>`;
  $("#sheet-new").href = `/exams/new?patient=${encodeURIComponent(p.mrn)}`;
  const registered = p.birth !== null;
  $("#sheet-delete-wrap").classList.toggle("hidden", !(registered && NeuroSession.user()?.coordinator));
  $("#sheet-delete").disabled = p.exams.length > 0;
  $("#sheet-delete-wrap").title = p.exams.length ? t("pd_has_exams") : "";
  lucide.createIcons();
}

/* ========================= Excluir paciente (exclusão lógica) ========================= */
function pdError(msg) {
  const el = document.querySelector('[data-err="pd_reason"]');
  el.textContent = msg || ""; el.classList.toggle("hidden", !msg);
  $("#pd-reason").dataset.invalid = !!msg;
}
function openDeletePatient() {
  $("#pd-sub").textContent = `${current.social || current.name} · ${current.mrn}`;
  $("#pd-reason").value = ""; pdError("");
  $("#pd").classList.replace("hidden", "flex");
  $("#pd-reason").focus();
}
const closeDeletePatient = () => $("#pd").classList.replace("flex", "hidden");
async function deletePatient() {
  const reason = $("#pd-reason").value.trim();
  if (reason.length < 3) { pdError(t("e_pd_reason")); $("#pd-reason").focus(); return; }
  const p = current;
  const res = await fetch(`/api/patients/${encodeURIComponent(p.mrn)}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json", Accept: "application/json", "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').content },
    body: JSON.stringify({ reason }),
  });
  if (!res.ok) { pdError(res.status === 409 ? t("pd_has_exams") : t("e_pd_failed", { status: res.status })); return; }
  patients.splice(patients.indexOf(p), 1);
  window.__NEURO__["neuroopen-patients-extra"] = (window.__NEURO__["neuroopen-patients-extra"] || []).filter((x) => x.mrn !== p.mrn);
  closeDeletePatient(); closeSheet(); renderRows();
  toast(t("toast_deleted", { name: p.social || p.name }), "trash-2");
}
$("#pd-form").addEventListener("submit", (e) => { e.preventDefault(); deletePatient(); });
$("#pd").addEventListener("mousedown", (e) => { if (e.target === e.currentTarget) closeDeletePatient(); });
$("#pd").addEventListener("click", (e) => { if (e.target.closest("[data-pd-close]")) closeDeletePatient(); });
$("#pd-reason").addEventListener("input", () => pdError(""));
const closeSheet = () => $("#sheet").classList.replace("flex", "hidden");

function openExam(e) {
  const exam = { ...e, patient: current.social || current.name, sex: current.sex, mrn: current.mrn, age: parseInt(ageOf(current)) || current.age };
  sessionStorage.setItem("neuroopen-current-exam", JSON.stringify(exam));
  location.href = `${e.status === "reported" ? "/report" : "/viewer"}?id=${encodeURIComponent(e.id)}`;
}

/* ========================= Novo paciente ========================= */
const np = { sex: "", mrn: "" };
const digits = (v) => v.replace(/\D/g, "");
const maskCpf = (v) => digits(v).slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
const maskPhone = (v) => { const d = digits(v).slice(0, 11); return d.length <= 2 ? d.replace(/(\d+)/, "($1") : d.length <= 10 ? d.replace(/(\d{2})(\d{0,4})(\d{0,4})/, "($1) $2-$3").replace(/-$/, "") : d.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3"); };
function cpfValid(v) {
  const d = digits(v);
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  const dv = (n) => { let s = 0; for (let i = 0; i < n; i++) s += +d[i] * (n + 1 - i); const r = (s * 10) % 11; return r === 10 ? 0 : r; };
  return dv(9) === +d[9] && dv(10) === +d[10];
}
const yearsOld = (birth) => { if (!birth) return null; const b = new Date(birth + "T00:00"), n = new Date(); let y = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) y--; return y; };

const maskCns = (v) => digits(v).slice(0, 15).replace(/(\d{3})(\d)/, "$1 $2").replace(/(\d{4})(\d)/, "$1 $2").replace(/(\d{4})(\d)/, "$1 $2");
const maskCep = (v) => digits(v).slice(0, 8).replace(/(\d{5})(\d)/, "$1-$2");
// CNS: 15 dígitos, soma ponderada (15..1) divisível por 11
const cnsValid = (v) => { const d = digits(v); if (d.length !== 15 || !/^[1-27-9]/.test(d)) return false; let s = 0; for (let i = 0; i < 15; i++) s += +d[i] * (15 - i); return s % 11 === 0; };
const PANEL_OF = { name: "basic", birth: "basic", sex: "basic", doc: "basic", phone: "basic", guardian: "basic", cns: "docs", email: "contact", em_phone: "contact", consent: "consent", consent_file: "consent" };

function npTab(tab) {
  np.tab = tab;
  document.querySelectorAll("#np-tabs [data-tab]").forEach((b) => (b.dataset.on = b.dataset.tab === tab));
  document.querySelectorAll("#np [data-panel]").forEach((el) => el.classList.toggle("hidden", el.dataset.panel !== tab));
}

function openNewPatient() {
  Object.assign(np, { sex: "", plan: "private", channel: "digital", mrn: NeuroData.nextMrn() });
  document.querySelectorAll("#np-form input:not([type=checkbox]), #np-form select").forEach((el) => (el.value = ""));
  document.querySelectorAll("#np-form input[type=checkbox]").forEach((el) => (el.checked = false));
  $("#np-cep-hint").classList.add("hidden");
  npTab("basic");
  $("#np-mrn").textContent = np.mrn;
  $("#np-birth").max = new Date().toISOString().slice(0, 10);
  clearNpErrors(); renderNp(); showFileName("np");
  $("#np").classList.replace("hidden", "flex");
  lucide.createIcons();
  setTimeout(() => $("#np-name").focus(), 0);
}
const closeNewPatient = () => $("#np").classList.replace("flex", "hidden");
function renderNp() {
  document.querySelectorAll("[data-sex]").forEach((b) => (b.dataset.on = b.dataset.sex === np.sex));
  const y = yearsOld($("#np-birth").value);
  $("#np-age").textContent = y != null && y >= 0 ? ageOf({ birth: $("#np-birth").value }) : "";
  $("#np-guardian-wrap").classList.toggle("hidden", !(y != null && y < 18));
  document.querySelectorAll("[data-plan]").forEach((b) => (b.dataset.on = b.dataset.plan === np.plan));
  $("#np-plan-fields").classList.toggle("hidden", np.plan !== "insurance");
  $("#np-plan-private").classList.toggle("hidden", np.plan === "insurance");
  // consentimento: forma de coleta e aviso de menor (consente o responsável)
  document.querySelectorAll("#np-channel [data-channel]").forEach((b) => (b.dataset.on = b.dataset.channel === np.channel));
  const minor = y != null && y >= 0 && y < 18;
  $("#np-minor").classList.toggle("hidden", !minor);
  $("#np-minor [data-minor-text]").textContent = t("consent_minor", { name: $("#np-guardian").value.trim() || t("consent_guardian_tbd") });
}
function npError(k, msg) {
  const el = document.querySelector(`[data-err="${k}"]`);
  el.textContent = msg || ""; el.classList.toggle("hidden", !msg);
  const input = $("#np-" + k); if (input) input.dataset.invalid = !!msg;
  // bolinha vermelha na aba que tem erro
  document.querySelectorAll("#np-tabs [data-tab]").forEach((b) => {
    const has = [...document.querySelectorAll("#np [data-err]")].some((p) => !p.classList.contains("hidden") && PANEL_OF[p.dataset.err] === b.dataset.tab);
    b.querySelector(".np-dot").classList.toggle("hidden", !has);
  });
}
const clearNpErrors = () => Object.keys(PANEL_OF).forEach((k) => npError(k, ""));

async function saveNewPatient() {
  clearNpErrors();
  const v = (k) => $("#np-" + k).value.trim();
  const birth = v("birth"), y = yearsOld(birth), errs = {};
  if (v("name").split(/\s+/).filter(Boolean).length < 2) errs.name = t("e_name");
  if (!birth) errs.birth = t("e_birth"); else if (new Date(birth + "T00:00") > new Date()) errs.birth = t("e_birth_future");
  if (!np.sex) errs.sex = t("e_sex");
  if (v("doc")) {
    if (!cpfValid(v("doc"))) errs.doc = t("e_doc");
    else if (patients.some((p) => p.doc && digits(p.doc) === digits(v("doc")))) errs.doc = t("e_doc_dup");
  }
  if (v("phone") && digits(v("phone")).length < 10) errs.phone = t("e_phone");
  if (y != null && y < 18 && !v("guardian")) errs.guardian = t("e_guardian");
  if (v("cns") && !cnsValid(v("cns"))) errs.cns = t("e_cns");
  if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) errs.email = t("e_email");
  if (v("em_phone") && digits(v("em_phone")).length < 10) errs.em_phone = t("e_phone");
  if (!$("#np-accept").checked) errs.consent = t("e_consent");
  if (!consentFileOk($("#np-file").files[0])) errs.consent_file = t("e_consent_file");
  Object.entries(errs).forEach(([k, m]) => npError(k, m));
  if (Object.keys(errs).length) {
    const first = Object.keys(errs)[0];
    if (!errs[Object.keys(errs).find((k) => PANEL_OF[k] === np.tab)]) npTab(PANEL_OF[first]);
    $("#np-" + (Object.keys(errs).find((k) => PANEL_OF[k] === np.tab) || first))?.focus();
    return;
  }

  const mrn = NeuroStore.reserve("patient");
  if (!mrn) return;
  const p = { name: v("name").replace(/\s+/g, " "), social: v("social").replace(/\s+/g, " "), birth, sex: np.sex, mrn, doc: v("doc"), phone: v("phone"), created: Date.now() };
  if (y < 18) p.guardian = v("guardian");
  // dados opcionais: só grava o que foi preenchido
  ["cns", "rg", "mother", "gender", "email"].forEach((k) => { if (v(k)) p[k] = v(k); });
  const addr = { cep: v("cep"), street: v("street"), num: v("num"), district: v("district"), city: v("city"), uf: v("uf").toUpperCase() };
  if (Object.values(addr).some(Boolean)) p.address = addr;
  if (v("em_name") || v("em_phone")) p.emergency = { name: v("em_name"), phone: v("em_phone") };
  p.plan = np.plan === "insurance" ? { type: "insurance", insurer: v("insurer"), card: v("card"), validity: v("validity") } : { type: "private" };
  p.consent = {
    accepted: true, at: Date.now(), version: NeuroData.CONSENT_VERSION, channel: np.channel,
    signedBy: y < 18 ? p.guardian : p.name, research: $("#np-research").checked,
  };
  NeuroData.savePatient(p);
  const created = { ...p, exams: [] };
  patients.unshift(created);
  const file = $("#np-file").files[0];
  if (file && !(await uploadConsentFile(created, file))) alert(t("e_consent_upload"));
  closeNewPatient();
  state.search = ""; $("#search").value = "";
  renderRows();
  toast(t("toast_created", { name: p.social || p.name }), "user-check");
  openSheet(p.mrn);
}

/* ========================= Registrar consentimento (paciente já cadastrado) ========================= */
const cm = { channel: "digital", minor: false };
function cmError(k, msg) {
  const el = document.querySelector(`[data-err="cm_${k}"]`);
  el.textContent = msg || ""; el.classList.toggle("hidden", !msg);
  const input = $("#cm-" + k); if (input) input.dataset.invalid = !!msg;
}
function renderCm() {
  document.querySelectorAll("#cm-channel [data-channel]").forEach((b) => (b.dataset.on = b.dataset.channel === cm.channel));
  $("#cm-minor").classList.toggle("hidden", !cm.minor);
  $("#cm-minor [data-minor-text]").textContent = t("consent_minor", { name: $("#cm-guardian").value.trim() || "—" });
}
function openConsent() {
  const p = current; if (!p) return;
  const y = yearsOf(p);
  Object.assign(cm, { channel: "digital", minor: y != null && y < 18 });
  $("#cm-sub").textContent = `${p.social || p.name} · ${p.mrn}`;
  $("#cm-accept").checked = false; $("#cm-research").checked = false;
  $("#cm-file").value = ""; showFileName("cm"); cmError("file", "");
  $("#cm-guardian").value = p.guardian || "";
  $("#cm-guardian-wrap").classList.toggle("hidden", !cm.minor);
  cmError("consent", ""); cmError("guardian", "");
  renderCm();
  $("#cm").classList.replace("hidden", "flex");
  lucide.createIcons();
}
const closeConsent = () => $("#cm").classList.replace("flex", "hidden");
async function saveConsent() {
  const p = current, guardian = $("#cm-guardian").value.trim().replace(/\s+/g, " ");
  let ok = true;
  if (cm.minor && !guardian) { cmError("guardian", t("e_guardian")); ok = false; }
  if (!$("#cm-accept").checked) { cmError("consent", t("e_consent")); ok = false; }
  const file = $("#cm-file").files[0];
  if (!consentFileOk(file)) { cmError("file", t("e_consent_file")); ok = false; }
  if (!ok) return;
  const consent = {
    accepted: true, at: Date.now(), version: NeuroData.CONSENT_VERSION, channel: cm.channel,
    signedBy: cm.minor ? guardian : p.name, research: $("#cm-research").checked,
  };
  const map = consentMap(); map[p.mrn] = consent;
  NeuroStore.setItem("neuroopen-consents", JSON.stringify(map));
  p.consent = consent;
  if (cm.minor && !p.guardian) p.guardian = guardian;
  if (file && !(await uploadConsentFile(p, file))) alert(t("e_consent_upload"));
  closeConsent(); renderSheet(); renderRows();
  toast(t("toast_consent", { name: p.social || p.name }), "shield-check");
}
$("#cm-form").addEventListener("submit", (e) => { e.preventDefault(); saveConsent(); });
$("#cm").addEventListener("mousedown", (e) => { if (e.target === e.currentTarget) closeConsent(); });
$("#cm").addEventListener("click", (e) => {
  if (e.target.closest("[data-cm-close]")) { closeConsent(); return; }
  const ch = e.target.closest("[data-channel]");
  if (ch) { cm.channel = ch.dataset.channel; renderCm(); }
});
$("#cm-guardian").addEventListener("input", () => { cmError("guardian", ""); renderCm(); });
$("#cm-accept").addEventListener("change", () => cmError("consent", ""));

// Termo completo
$("#terms").addEventListener("mousedown", (e) => { if (e.target === e.currentTarget) closeTerms(); });
$("#terms").addEventListener("click", (e) => { if (e.target.closest("[data-terms-close]")) closeTerms(); });

function toast(msg, icon = "info") {
  const el = document.createElement("div");
  el.className = "card flex items-center gap-3 px-4 py-3 text-sm shadow-lg transition-all duration-300 translate-y-2 opacity-0";
  el.innerHTML = `<i data-lucide="${icon}" class="h-4 w-4 text-primary"></i><span>${esc(msg)}</span>`;
  $("#toasts").appendChild(el); lucide.createIcons();
  requestAnimationFrame(() => el.classList.remove("translate-y-2", "opacity-0"));
  setTimeout(() => { el.classList.add("opacity-0"); setTimeout(() => el.remove(), 300); }, 2600);
}

$("#np-doc").addEventListener("input", (e) => { e.target.value = maskCpf(e.target.value); npError("doc", ""); });
$("#np-phone").addEventListener("input", (e) => { e.target.value = maskPhone(e.target.value); npError("phone", ""); });
$("#np-birth").addEventListener("input", () => { npError("birth", ""); renderNp(); });
$("#np-cns").addEventListener("input", (e) => { e.target.value = maskCns(e.target.value); npError("cns", ""); });
$("#np-em_phone").addEventListener("input", (e) => { e.target.value = maskPhone(e.target.value); npError("em_phone", ""); });
$("#np-email").addEventListener("input", () => npError("email", ""));
// CEP completo: busca o endereço no ViaCEP (serviço público); se falhar, preenche à mão
$("#np-cep").addEventListener("input", async (e) => {
  e.target.value = maskCep(e.target.value);
  const d = digits(e.target.value), hint = $("#np-cep-hint");
  if (d.length !== 8) { hint.classList.add("hidden"); return; }
  hint.textContent = t("cep_loading"); hint.classList.remove("hidden");
  try {
    const r = await (await fetch(`https://viacep.com.br/ws/${d}/json/`)).json();
    if (r.erro) throw 0;
    $("#np-street").value = r.logradouro || ""; $("#np-district").value = r.bairro || "";
    $("#np-city").value = r.localidade || ""; $("#np-uf").value = r.uf || "";
    hint.classList.add("hidden"); $("#np-num").focus();
  } catch { hint.textContent = t("cep_not_found"); }
});
["name", "guardian"].forEach((k) => $("#np-" + k).addEventListener("input", () => npError(k, "")));
$("#np-guardian").addEventListener("input", renderNp);
$("#np-accept").addEventListener("change", () => npError("consent", ""));
$("#np-form").addEventListener("submit", (e) => { e.preventDefault(); saveNewPatient(); });
$("#np").addEventListener("mousedown", (e) => { if (e.target === e.currentTarget) closeNewPatient(); });
$("#np").addEventListener("click", (e) => {
  if (e.target.closest("[data-np-close]")) { closeNewPatient(); return; }
  const tb = e.target.closest("[data-tab]");
  if (tb) { npTab(tb.dataset.tab); return; }
  const pl = e.target.closest("[data-plan]");
  if (pl) { np.plan = pl.dataset.plan; renderNp(); return; }
  const ch = e.target.closest("[data-channel]");
  if (ch) { np.channel = ch.dataset.channel; renderNp(); return; }
  const sx = e.target.closest("[data-sex]");
  if (sx) { np.sex = sx.dataset.sex; npError("sex", ""); renderNp(); }
});

/* ========================= Eventos ========================= */
document.addEventListener("change", async (e) => {
  if (e.target.matches("[data-consent-file]")) {
    const pre = e.target.id.split("-")[0];
    showFileName(pre);
    (pre === "cm" ? cmError : npError)(pre === "cm" ? "file" : "consent_file", consentFileOk(e.target.files[0]) ? "" : t("e_consent_file"));
    return;
  }
  if (!e.target.matches("[data-sheet-consent-file]") || !current) return;
  const file = e.target.files[0];
  if (!file) return;
  if (!consentFileOk(file)) { toast(t("e_consent_file"), "circle-alert"); return; }
  if (await uploadConsentFile(current, file)) { renderSheet(); toast(t("toast_consent_file"), "file-check"); }
  else alert(t("e_consent_upload"));
});
$("#search").addEventListener("input", (e) => { state.search = e.target.value; state.limit = PAGE; renderRows(); });
document.addEventListener("click", (e) => {
  const lang = e.target.closest("[data-lang]");
  if (lang) { state.lang = lang.dataset.lang; NeuroStore.setItem("neuroopen-lang", state.lang); renderStatic(); renderRows(); renderNp(); renderCm(); if (current) renderSheet(); return; }
  if (e.target.closest("[data-more]")) { state.limit += PAGE; renderRows(); return; }
  if (e.target.closest('[data-action="open-terms"]')) { openTerms(); return; }
  if (e.target.closest('[data-action="new-patient"]')) { openNewPatient(); return; }
  if (e.target.closest('[data-action="register-consent"]')) { openConsent(); return; }
  if (e.target.closest('[data-action="delete-patient"]')) { openDeletePatient(); return; }
  if (e.target.closest("#np, #cm, #terms, #pd")) return;
  if (e.target.closest("[data-sheet-close]")) { closeSheet(); return; }
  const ex = e.target.closest("[data-exam]");
  if (ex) { openExam(current.exams[+ex.dataset.exam]); return; }
  const row = e.target.closest("[data-mrn]");
  if (row) openSheet(row.dataset.mrn);
});
$("#sheet").addEventListener("mousedown", (e) => { if (e.target === e.currentTarget) closeSheet(); });
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (termsOpen()) closeTerms();
  else if ($("#pd").classList.contains("flex")) closeDeletePatient();
  else if ($("#cm").classList.contains("flex")) closeConsent();
  else if ($("#np").classList.contains("flex")) closeNewPatient(); else closeSheet();
});
$("#theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  NeuroStore.setItem("neuroopen-theme", dark ? "dark" : "light");
});

renderStatic(); renderRows();
// Ajuda para desenvolvimento: /patients?mrn=P-20102 abre a ficha
const pre = new URLSearchParams(location.search).get("mrn");
if (pre) openSheet(pre);
if (new URLSearchParams(location.search).get("new")) openNewPatient();
