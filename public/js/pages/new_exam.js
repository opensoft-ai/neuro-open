/* ========================= i18n ========================= */
const I18N = {
  pt: {
    nav_section_main: "Fluxo", nav_section_system: "Sistema",
    nav_dashboard: "Dashboard", nav_patients: "Pacientes", nav_worklist: "Worklist", nav_new: "Novo exame", nav_templates: "Modelos de laudo", nav_phrases: "Modelos de frase", nav_settings: "Configurações", nav_assistant: "Assistente IA",
    role_doctor: "Médica", theme_toggle: "Alternar tema claro/escuro",
    title: "Novo exame", subtitle: "Cadastre o paciente, envie o arquivo do EEG e preencha a anamnese.",
    back_to_worklist: "Voltar para a worklist",
    step_1: "Paciente", step_1_desc: "Quem fez o exame",
    step_2: "Exame", step_2_desc: "Arquivo e detalhes",
    step_3: "Questionário", step_3_desc: "Anamnese clínica",
    step_4: "Revisão", step_4_desc: "Confirmar e enviar",
    step_of: "Etapa {n} de 4",
    back: "Voltar", next: "Continuar", submit: "Enviar para a worklist",
    optional: "(opcional)", yes: "Sim", no: "Não",

    s1_title: "Dados do paciente", s1_desc: "Busque um paciente já cadastrado ou cadastre um novo.",
    mode_search: "Buscar", mode_new: "Novo paciente",
    search_label: "Paciente", search_ph: "Digite o nome, prontuário ou CPF…",
    search_empty: "Nenhum paciente encontrado.", search_create: "Cadastrar “{q}” como novo paciente",
    change: "Trocar",
    f_name: "Nome completo", f_name_ph: "Ex.: Maria Aparecida da Silva",
    f_birth: "Data de nascimento", f_sex: "Sexo", sex_F: "Feminino", sex_M: "Masculino", sex_O: "Outro",
    f_doc: "CPF", f_phone: "Telefone",
    age_years: "{n} anos", age_months: "{n} meses",
    mrn_auto: "O número de prontuário é gerado automaticamente ao salvar.",

    s2_title: "Arquivo e detalhes do exame", s2_desc: "Envie o arquivo do aparelho e informe como o exame foi feito.",
    f_file: "Arquivo do EEG",
    drop_click: "Clique para enviar", drop_or: "ou arraste o arquivo aqui",
    drop_formats: "EDF, EDF+ ou BDF",
    use_sample: "Usar exemplo",
    uploading: "Lendo arquivo…", remove: "Remover",
    meta_channels: "Canais",
   
   
    name_mismatch: "O nome no arquivo (“{file}”) é diferente do paciente selecionado (“{patient}”). Confira antes de enviar.",
    file_trunc: "O arquivo parece incompleto: tem menos dados do que o cabeçalho indica.",
    f_type: "Tipo de exame",
    type_routine: "EEG de rotina", type_routine_desc: "20–40 min, em vigília",
    type_prolonged: "EEG prolongado", type_prolonged_desc: "1 a 4 horas de registro",
    type_sleep: "EEG com sono", type_sleep_desc: "Sono espontâneo ou induzido",
    type_video: "Vídeo-EEG", type_video_desc: "Monitorização com vídeo sincronizado",
    type_suggest: "Sugerido pela duração do arquivo",
    f_priority: "Prioridade", prio_routine: "Rotina", prio_urgent: "Urgente",
    f_datetime: "Data e hora da realização",
    f_device: "Aparelho", device_none: "Selecione o aparelho",
    cat_manage: "Gerenciar", cat_add: "Adicionar", cat_devices: "Aparelhos", cat_insurances: "Convênios",
    cat_ph_devices: "Nome do aparelho", cat_ph_insurances: "Nome do convênio", cat_edit: "Renomear", cat_delete: "Excluir",
    cat_save: "Salvar", cat_cancel: "Cancelar", cat_empty: "Nenhum item cadastrado.", cat_required: "Informe o nome.",
    cat_dup: "Já existe um item com esse nome.", cat_confirm: "Excluir “{name}”? Exames já registrados continuam com esse nome.",
    cat_hint: "Excluir só esconde o item das listas: exames já registrados continuam com o nome.",
    f_requester: "Médico solicitante", f_requester_ph: "Nome do médico que pediu o exame",
    f_activations: "Procedimentos de ativação",
    act_hv: "Hiperventilação", act_ips: "Fotoestimulação intermitente", act_sd: "Privação de sono", act_ss: "Sono espontâneo",
    f_notes: "Observações do técnico", f_notes_ph: "Intercorrências, artefatos…",

    s3_title: "Questionário clínico", s3_desc: "Informações que ajudam o médico a interpretar o exame.",
    q_skip: "Preencher depois",
    q_skipped: "O questionário ficará pendente e poderá ser preenchido depois pela worklist.",
    f_indication: "Indicação clínica / queixa principal", f_indication_ph: "Ex.: Episódios de perda de consciência há 3 meses, com abalos em membros superiores…",
    f_history: "Histórico relevante",
    h_epilepsy: "Epilepsia", h_recent_seizure: "Crise recente", h_tbi: "Trauma craniano", h_stroke: "AVC",
    h_headache: "Cefaleia", h_syncope: "Síncope / desmaio", h_sleep: "Distúrbio do sono",
    h_development: "Atraso no desenvolvimento", h_cognitive: "Declínio cognitivo",
    f_last_seizure: "Data da última crise", f_sleep_hours: "Horas de sono na noite anterior",
    f_meds: "Medicações em uso", f_meds_ph: "Digite e pressione Enter…",
    meds_hint: "Ex.: Ácido valproico 500 mg, Levetiracetam…", no_meds: "Não usa medicações",
    f_sedation: "Sedação durante o exame", f_sedation_drug: "Qual medicação?", f_sedation_drug_ph: "Ex.: Hidrato de cloral",

    s4_title: "Revise antes de enviar", s4_desc: "Confira os dados. Depois de enviado, o exame entra na fila de laudo.",
    edit: "Editar",
    r_patient: "Paciente", r_exam: "Exame", r_file: "Arquivo", r_questionnaire: "Questionário",
    r_name: "Nome", r_birth: "Nascimento", r_sex: "Sexo", r_mrn: "Prontuário", r_doc: "CPF", r_phone: "Telefone",
    r_type: "Tipo", r_priority: "Prioridade", r_datetime: "Realização", r_device: "Aparelho", r_requester: "Solicitante",
    r_activations: "Ativações", r_notes: "Observações",
    r_indication: "Indicação", r_history: "Histórico", r_last_seizure: "Última crise", r_sleep: "Sono na noite anterior",
    r_meds: "Medicações", r_sedation: "Sedação", r_pending: "Pendente — será preenchido depois",
    r_none: "Nenhuma", new_mrn: "Novo (gerado ao salvar)", hours: "{n} h",

    err_select_patient: "Selecione um paciente ou cadastre um novo.",
    err_name: "Informe o nome completo.", err_birth: "Informe uma data de nascimento válida.", err_sex: "Selecione o sexo.",
    r_no_file: "Sem arquivo. Envie depois pela worklist.", err_file_wait: "Aguarde a leitura do arquivo terminar.",
    err_file_invalid: "Não foi possível ler este arquivo. Envie um EDF, EDF+ ou BDF válido.",
    err_file_type: "Formato não suportado. Envie um arquivo .edf ou .bdf.",
    err_datetime: "Informe quando o exame foi realizado.", err_indication: "Descreva a indicação clínica ou marque “Preencher depois”.",
    err_fix: "Corrija os campos destacados para continuar.",
    step_first: "Preencha a etapa {n} · {name} antes de continuar.", step_missing: "Falta preencher", step_ok: "Preenchido",

    success_title: "Exame enviado para a worklist",
    success_desc_short: "Ele já está na fila e aguarda o laudo médico.",
    go_worklist: "Ir para a worklist", another: "Cadastrar outro exame",
    sample_loaded: "EEG de exemplo carregado.",

    // Pedido médico
    order_title: "Pedido médico", order_desc: "Dados da solicitação e do convênio, como constam no pedido.",
    f_crm: "CRM", f_uf: "UF",
    f_cid: "CID-10", f_cid_ph: "Busque por código ou descrição (ex.: G40 ou epilepsia)",
    cid_free: "Texto livre: não corresponde a um código da lista.",
    f_order_indication: "Indicação clínica do pedido", f_order_indication_ph: "Como escrita no pedido médico",
    f_insurance: "Convênio", ins_private: "Particular",
    f_ins_plan: "Plano", f_ins_plan_ph: "Ex.: Enfermaria", f_ins_card: "Nº da carteirinha", f_authorization: "Nº da guia / autorização",
    f_tuss: "Procedimento TUSS", f_tuss_code: "Código TUSS", f_tuss_label: "Descrição do procedimento",
    tuss_note: "Confira o código na tabela TUSS vigente da ANS.",
    err_requester: "Nome do médico solicitante muito curto.", err_crm: "O CRM deve ter só números (até 8 dígitos).",
    err_type: "Escolha o tipo de exame.", err_priority: "Escolha a prioridade.", ins_none: "Não informado", uf_none: "UF",
    r_order: "Pedido médico", r_cid: "CID-10", r_order_indication: "Indicação", r_insurance: "Convênio",
    r_authorization: "Guia / autorização", r_tuss: "TUSS",

    // Responsável e consentimento LGPD
    f_guardian: "Responsável legal", f_guardian_ph: "Nome completo do responsável", guardian_hint: "Obrigatório para menores de 18 anos.",
    err_guardian: "Informe o nome do responsável legal.", r_guardian: "Responsável",
    consent_title: "Consentimento LGPD", consent_desc: "Registre o aceite do termo antes de cadastrar o paciente.",
    consent_sum_1: "Finalidade: realizar o exame e emitir o laudo.",
    consent_sum_2: "Dados sensíveis de saúde, tratados com base no art. 11 da LGPD (Lei nº 13.709/2018).",
    consent_sum_3: "Compartilhamento apenas com o médico solicitante e com o próprio paciente (ou responsável).",
    consent_sum_4: "Direito de acesso, correção e revogação do consentimento a qualquer momento.",
    consent_read: "Ler termo completo",
    consent_accept: "O paciente (ou responsável legal) leu e concorda com o termo",
    consent_research: "Autoriza o uso dos dados anonimizados em ensino e pesquisa",
    consent_channel: "Forma de coleta", channel_digital: "Assinado digitalmente", channel_printed: "Assinado em papel (arquivado)",
    consent_minor: "Paciente menor de 18 anos: o consentimento é dado pelo responsável legal informado acima.",
    err_consent: "O aceite do termo é obrigatório.",
    r_consent: "Consentimento LGPD", r_consent_ok: "Aceito", r_consent_by: "por {name}",
    r_research_yes: "autoriza ensino e pesquisa", r_research_no: "não autoriza ensino e pesquisa",
    r_consent_on: "Registrado em {date}", r_consent_pending: "Sem consentimento — registre na ficha do paciente",
    close: "Fechar",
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
    nav_section_main: "Workflow", nav_section_system: "System",
    nav_dashboard: "Dashboard", nav_patients: "Patients", nav_worklist: "Worklist", nav_new: "New exam", nav_templates: "Report templates", nav_phrases: "Phrase templates", nav_settings: "Settings", nav_assistant: "AI assistant",
    role_doctor: "Physician", theme_toggle: "Toggle light/dark theme",
    title: "New exam", subtitle: "Register the patient, upload the EEG file and fill in the clinical history.",
    back_to_worklist: "Back to worklist",
    step_1: "Patient", step_1_desc: "Who took the exam",
    step_2: "Exam", step_2_desc: "File and details",
    step_3: "Questionnaire", step_3_desc: "Clinical history",
    step_4: "Review", step_4_desc: "Confirm and submit",
    step_of: "Step {n} of 4",
    back: "Back", next: "Continue", submit: "Send to worklist",
    optional: "(optional)", yes: "Yes", no: "No",

    s1_title: "Patient information", s1_desc: "Search for an existing patient or register a new one.",
    mode_search: "Search", mode_new: "New patient",
    search_label: "Patient", search_ph: "Type name, record number or ID…",
    search_empty: "No patients found.", search_create: "Register “{q}” as a new patient",
    change: "Change",
    f_name: "Full name", f_name_ph: "e.g. Mary Ann Smith",
    f_birth: "Date of birth", f_sex: "Sex", sex_F: "Female", sex_M: "Male", sex_O: "Other",
    f_doc: "National ID", f_phone: "Phone",
    age_years: "{n} years old", age_months: "{n} months old",
    mrn_auto: "The medical record number is generated automatically on save.",

    s2_title: "File and exam details", s2_desc: "Upload the device file and describe how the exam was performed.",
    f_file: "EEG file",
    drop_click: "Click to upload", drop_or: "or drag the file here",
    drop_formats: "EDF, EDF+ or BDF",
    use_sample: "Use sample",
    uploading: "Reading file…", remove: "Remove",
    meta_channels: "Channels",
   
   
    name_mismatch: "The name in the file (“{file}”) differs from the selected patient (“{patient}”). Please double-check before submitting.",
    file_trunc: "The file looks incomplete: it has less data than its header declares.",
    f_type: "Exam type",
    type_routine: "Routine EEG", type_routine_desc: "20–40 min, awake",
    type_prolonged: "Prolonged EEG", type_prolonged_desc: "1 to 4 hours of recording",
    type_sleep: "Sleep EEG", type_sleep_desc: "Spontaneous or induced sleep",
    type_video: "Video-EEG", type_video_desc: "Monitoring with synchronized video",
    type_suggest: "Suggested from file duration",
    f_priority: "Priority", prio_routine: "Routine", prio_urgent: "Urgent",
    f_datetime: "Date and time performed",
    f_device: "Device", device_none: "Select the device",
    cat_manage: "Manage", cat_add: "Add", cat_devices: "Devices", cat_insurances: "Insurance plans",
    cat_ph_devices: "Device name", cat_ph_insurances: "Insurance name", cat_edit: "Rename", cat_delete: "Delete",
    cat_save: "Save", cat_cancel: "Cancel", cat_empty: "No items yet.", cat_required: "Enter the name.",
    cat_dup: "An item with this name already exists.", cat_confirm: "Delete “{name}”? Exams already registered keep this name.",
    cat_hint: "Deleting only hides the item from the lists: exams already registered keep the name.",
    f_requester: "Referring physician", f_requester_ph: "Name of the physician who ordered the exam",
    f_activations: "Activation procedures",
    act_hv: "Hyperventilation", act_ips: "Intermittent photic stimulation", act_sd: "Sleep deprivation", act_ss: "Spontaneous sleep",
    f_notes: "Technician notes", f_notes_ph: "Incidents, artifacts…",

    s3_title: "Clinical questionnaire", s3_desc: "Information that helps the physician interpret the exam.",
    q_skip: "Fill in later",
    q_skipped: "The questionnaire will stay pending and can be completed later from the worklist.",
    f_indication: "Clinical indication / chief complaint", f_indication_ph: "e.g. Episodes of loss of consciousness for 3 months, with upper limb jerks…",
    f_history: "Relevant history",
    h_epilepsy: "Epilepsy", h_recent_seizure: "Recent seizure", h_tbi: "Head trauma", h_stroke: "Stroke",
    h_headache: "Headache", h_syncope: "Syncope / fainting", h_sleep: "Sleep disorder",
    h_development: "Developmental delay", h_cognitive: "Cognitive decline",
    f_last_seizure: "Date of last seizure", f_sleep_hours: "Hours of sleep the night before",
    f_meds: "Current medications", f_meds_ph: "Type and press Enter…",
    meds_hint: "e.g. Valproic acid 500 mg, Levetiracetam…", no_meds: "No medications",
    f_sedation: "Sedation during the exam", f_sedation_drug: "Which drug?", f_sedation_drug_ph: "e.g. Chloral hydrate",

    s4_title: "Review before submitting", s4_desc: "Check the data. Once submitted, the exam enters the reporting queue.",
    edit: "Edit",
    r_patient: "Patient", r_exam: "Exam", r_file: "File", r_questionnaire: "Questionnaire",
    r_name: "Name", r_birth: "Date of birth", r_sex: "Sex", r_mrn: "Record no.", r_doc: "National ID", r_phone: "Phone",
    r_type: "Type", r_priority: "Priority", r_datetime: "Performed", r_device: "Device", r_requester: "Referring",
    r_activations: "Activations", r_notes: "Notes",
    r_indication: "Indication", r_history: "History", r_last_seizure: "Last seizure", r_sleep: "Sleep the night before",
    r_meds: "Medications", r_sedation: "Sedation", r_pending: "Pending — to be filled in later",
    r_none: "None", new_mrn: "New (generated on save)", hours: "{n} h",

    err_select_patient: "Select a patient or register a new one.",
    err_name: "Enter the full name.", err_birth: "Enter a valid date of birth.", err_sex: "Select the sex.",
    r_no_file: "No file. Upload it later from the worklist.", err_file_wait: "Wait for the file to finish reading.",
    err_file_invalid: "This file could not be read. Upload a valid EDF, EDF+ or BDF file.",
    err_file_type: "Unsupported format. Upload an .edf or .bdf file.",
    err_datetime: "Enter when the exam was performed.", err_indication: "Describe the clinical indication or check “Fill in later”.",
    err_fix: "Fix the highlighted fields to continue.",
    step_first: "Complete step {n} · {name} before moving on.", step_missing: "Needs filling in", step_ok: "Complete",

    success_title: "Exam sent to the worklist",
    success_desc_short: "It is now in the queue, waiting for the physician's report.",
    go_worklist: "Go to worklist", another: "Register another exam",
    sample_loaded: "Sample EEG loaded.",

    // Medical order
    order_title: "Medical order", order_desc: "Referral and insurance details, as written on the order.",
    f_crm: "CRM (license no.)", f_uf: "State",
    f_cid: "ICD-10", f_cid_ph: "Search by code or description (e.g. G40 or epilepsy)",
    cid_free: "Free text: does not match a code from the list.",
    f_order_indication: "Clinical indication on the order", f_order_indication_ph: "As written on the medical order",
    f_insurance: "Insurance", ins_private: "Self-pay",
    f_ins_plan: "Plan", f_ins_plan_ph: "e.g. Standard ward", f_ins_card: "Member ID", f_authorization: "Authorization no.",
    f_tuss: "TUSS procedure", f_tuss_code: "TUSS code", f_tuss_label: "Procedure description",
    tuss_note: "Check the code against the current ANS TUSS table.",
    err_requester: "Referring physician's name is too short.", err_crm: "The CRM must be digits only (up to 8).",
    err_type: "Choose the exam type.", err_priority: "Choose the priority.", ins_none: "Not provided", uf_none: "State",
    r_order: "Medical order", r_cid: "ICD-10", r_order_indication: "Indication", r_insurance: "Insurance",
    r_authorization: "Authorization", r_tuss: "TUSS",

    // Guardian and LGPD consent
    f_guardian: "Legal guardian", f_guardian_ph: "Guardian's full name", guardian_hint: "Required for patients under 18.",
    err_guardian: "Enter the legal guardian's name.", r_guardian: "Guardian",
    consent_title: "LGPD consent", consent_desc: "Record acceptance of the terms before registering the patient.",
    consent_sum_1: "Purpose: perform the exam and issue the report.",
    consent_sum_2: "Sensitive health data, processed under article 11 of the LGPD (Brazilian Law 13,709/2018).",
    consent_sum_3: "Shared only with the referring physician and the patient (or guardian).",
    consent_sum_4: "Right to access, correct and revoke consent at any time.",
    consent_read: "Read full terms",
    consent_accept: "The patient (or legal guardian) has read and agrees to the terms",
    consent_research: "Allows anonymized data to be used for teaching and research",
    consent_channel: "How it was collected", channel_digital: "Signed digitally", channel_printed: "Signed on paper (filed)",
    consent_minor: "Patient under 18: consent is given by the legal guardian entered above.",
    err_consent: "Accepting the terms is required.",
    r_consent: "LGPD consent", r_consent_ok: "Accepted", r_consent_by: "by {name}",
    r_research_yes: "allows teaching and research", r_research_no: "does not allow teaching and research",
    r_consent_on: "Recorded on {date}", r_consent_pending: "No consent — record it in the patient's file",
    close: "Close",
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

/* ========================= Pacientes já cadastrados (fictícios) ========================= */
// Exemplos + cadastrados no navegador (data.js)
let PATIENTS = NeuroData.loadPatients();

const TYPES = [
  { k: "routine",   icon: "activity" },
  { k: "prolonged", icon: "timer" },
  { k: "sleep",     icon: "moon" },
  { k: "video",     icon: "video" },
];
const ACTIVATIONS = ["hv", "ips", "sd", "ss"];
const HISTORY = ["epilepsy", "recent_seizure", "tbi", "stroke", "headache", "syncope", "sleep", "development", "cognitive"];

/* ========================= Estado ========================= */
const freshForm = () => ({
  step: 1, maxStep: 1,
  patientMode: "search", selectedPatient: null, search: "",
  patient: { name: "", birth: "", sex: "", doc: "", phone: "", guardian: "" },
  consent: { accepted: false, research: false, channel: "digital" },
  file: null, edf: null, fileStatus: "empty", uploadPct: 0, fileError: null,
  exam: { type: "", typeTouched: false, priority: "", device: "", datetime: "", dtFromFile: false, activations: [], notes: "" },
  // pedido médico (vira exam.order no envio)
  order: { reqName: "", crmNumber: "", crmUf: "", cidText: "", indication: "",
           insurance: "", plan: "", card: "", authorization: "", tussCode: "", tussLabel: "" },
  q: { skip: false, indication: "", history: [], lastSeizure: "", sleepHours: "", meds: [], noMeds: false, sedation: "no", sedationDrug: "" },
  errors: {},
});
let form = freshForm();
let lang = NeuroStore.getItem("neuroopen-lang") || "pt";

/* ========================= Utilitários ========================= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const t = (key, vars = {}) => (I18N[lang][key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
const locale = () => (lang === "pt" ? "pt-BR" : "en-US");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
const initials = (name) => name.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?";
const getPath = (obj, path) => path.split(".").reduce((o, k) => o?.[k], obj);
const setPath = (obj, path, v) => { const ks = path.split("."); const last = ks.pop(); ks.reduce((o, k) => o[k], obj)[last] = v; };

function ageFrom(birth) {
  if (!birth) return null;
  const b = new Date(birth + "T00:00:00"), n = new Date();
  if (isNaN(b) || b > n) return null;
  let y = n.getFullYear() - b.getFullYear();
  if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) y--;
  if (y >= 2) return { years: y, label: t("age_years", { n: y }) };
  const m = (n.getFullYear() - b.getFullYear()) * 12 + n.getMonth() - b.getMonth() - (n.getDate() < b.getDate() ? 1 : 0);
  return { years: y, label: t("age_months", { n: Math.max(0, m) }) };
}
const isMinor = (birth) => { const a = ageFrom(birth); return !!a && a.years < 18; };
const fmtDate = (iso) => iso ? new Intl.DateTimeFormat(locale(), { dateStyle: "medium" }).format(new Date(iso.length === 10 ? iso + "T00:00:00" : iso)) : "—";
const fmtDateTime = (d) => d ? new Intl.DateTimeFormat(locale(), { dateStyle: "medium", timeStyle: "short" }).format(d instanceof Date ? d : new Date(d)) : "—";
function fmtSeconds(sec) {
  sec = Math.round(sec);
  if (sec < 60) return `${sec} s`;
  const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60);
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}
const fmtBytes = (b) => b < 1024 ** 2 ? `${(b / 1024).toFixed(0)} KB` : `${(b / 1024 ** 2).toFixed(1)} MB`;
const maskCpf = (v) => v.replace(/\D/g, "").slice(0, 11)
  .replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
const maskPhone = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

/* Paciente efetivo da etapa 1 (existente ou novo) */
function currentPatient() {
  if (form.patientMode === "search") return form.selectedPatient;
  const p = form.patient;
  return p.name.trim() ? { ...p, mrn: null } : null;
}

/* ========================= Leitura de cabeçalho EDF / BDF ========================= */
async function parseEdf(file) {
  const head = new Uint8Array(await file.slice(0, 256).arrayBuffer());
  if (head.length < 256) throw new Error("short");
  const ascii = (u8, a, n) => String.fromCharCode(...u8.subarray(a, a + n)).trim();
  const isBdf = head[0] === 0xff;
  const version = ascii(head, 0, 8);
  if (!isBdf && version !== "0") throw new Error("version");

  const patientField = ascii(head, 8, 80);
  const startdate = ascii(head, 168, 8), starttime = ascii(head, 176, 8);
  const headerBytes = parseInt(ascii(head, 184, 8), 10);
  const reserved = ascii(head, 192, 44);
  const nrec = parseInt(ascii(head, 236, 8), 10);
  const recDur = parseFloat(ascii(head, 244, 8));
  const ns = parseInt(ascii(head, 252, 4), 10);
  if (!(ns > 0) || headerBytes !== 256 * (ns + 1) || !(recDur > 0)) throw new Error("header");

  const sh = new Uint8Array(await file.slice(256, headerBytes).arrayBuffer());
  if (sh.length < ns * 256) throw new Error("short");
  const field = (offset, size) => Array.from({ length: ns }, (_, i) => ascii(sh, offset + i * size, size));
  const labels = field(0, 16);
  const spr = field(ns * (16 + 80 + 8 + 8 + 8 + 8 + 8 + 80), 8).map(Number);
  if (spr.some((n) => !(n > 0))) throw new Error("spr");

  const bytesPerSample = isBdf ? 3 : 2;
  const recBytes = spr.reduce((a, b) => a + b, 0) * bytesPerSample;
  const available = Math.floor((file.size - headerBytes) / recBytes);
  const records = nrec > 0 ? nrec : available;
  const truncated = nrec > 0 && available < nrec;

  const signals = labels.map((l, i) => ({ label: l, fs: spr[i] / recDur })).filter((s) => !/annotation/i.test(s.label));
  const rates = signals.map((s) => s.fs);
  const fs = rates.sort((a, b) => rates.filter((v) => v === b).length - rates.filter((v) => v === a).length)[0];

  let start = null;
  const dm = startdate.match(/^(\d\d)\.(\d\d)\.(\d\d)$/), tm = starttime.match(/^(\d\d)\.(\d\d)\.(\d\d)$/);
  if (dm && tm) {
    const yy = +dm[3], year = yy >= 85 ? 1900 + yy : 2000 + yy;
    start = new Date(year, +dm[2] - 1, +dm[1], +tm[1], +tm[2], +tm[3]);
    if (isNaN(start)) start = null;
  }

  // EDF+: "código sexo nascimento nome_com_underscores"; EDF simples: texto livre
  let patientName = null;
  const parts = patientField.split(/\s+/);
  if (parts.length >= 4 && /^(M|F|X)$/i.test(parts[1])) {
    const n = parts.slice(3).join(" ").replace(/_/g, " ").trim();
    if (n && n !== "X") patientName = n;
  } else if (patientField && patientField !== "X") {
    patientName = patientField;
  }

  const format = isBdf ? (reserved.startsWith("BDF+") ? "BDF+" : "BDF") : reserved.startsWith("EDF+") ? "EDF+" : "EDF";
  return { format, channels: signals.length, labels: signals.map((s) => s.label), fs, durationSec: records * recDur, start, patientName, truncated };
}

/* ========================= EEG sintético de exemplo (EDF válido, 19 canais, 2 min) ========================= */
function makeSampleEdf() {
  const labels = ["Fp1", "Fp2", "F7", "F3", "Fz", "F4", "F8", "T3", "C3", "Cz", "C4", "T4", "T5", "P3", "Pz", "P4", "T6", "O1", "O2"];
  const ns = labels.length, fs = 256, nrec = 120, recDur = 1;
  const pad = (s, n) => String(s).padEnd(n, " ").slice(0, n);
  const two = (n) => String(n).padStart(2, "0");
  const d = new Date(Date.now() - 40 * 60000);
  const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"][d.getMonth()];
  const all = (v, n) => labels.map(() => pad(v, n)).join("");

  let h = pad("0", 8) + pad("P-EXEMPLO F 14-MAR-1992 Paciente_Exemplo", 80)
    + pad(`Startdate ${two(d.getDate())}-${MON}-${d.getFullYear()} X X NeuroOpen`, 80)
    + pad(`${two(d.getDate())}.${two(d.getMonth() + 1)}.${two(d.getFullYear() % 100)}`, 8)
    + pad(`${two(d.getHours())}.${two(d.getMinutes())}.${two(d.getSeconds())}`, 8)
    + pad(256 * (ns + 1), 8) + pad("", 44) + pad(nrec, 8) + pad(recDur, 8) + pad(ns, 4);
  h += labels.map((l) => pad("EEG " + l, 16)).join("");
  h += all("AgAgCl electrode", 80) + all("uV", 8) + all("-3276.8", 8) + all("3276.7", 8)
     + all("-32768", 8) + all("32767", 8) + all("HP:0.5Hz LP:70Hz", 80) + all(fs, 8) + all("", 32);
  const header = new Uint8Array([...h].map((c) => c.charCodeAt(0)));

  // Sinal: ritmo alfa posterior (10 Hz) + teta + ruído + piscadas em Fp1/Fp2. Unidade digital = 0,1 µV
  const data = new Int16Array(ns * fs * nrec);
  let k = 0;
  for (let r = 0; r < nrec; r++) {
    for (let s = 0; s < ns; s++) {
      const posterior = /^(O|P|T5|T6)/.test(labels[s]) ? 1 : 0.35;
      const frontal = /^Fp/.test(labels[s]);
      for (let i = 0; i < fs; i++) {
        const tt = r + i / fs;
        let v = 35 * posterior * Math.sin(2 * Math.PI * 10 * tt + s * 0.3)
              + 12 * Math.sin(2 * Math.PI * 5 * tt + s)
              + (Math.random() - 0.5) * 16;
        if (frontal) { const ph = tt % 7; v += 140 * Math.exp(-((ph - 3.5) ** 2) / 0.02); }
        data[k++] = Math.max(-32768, Math.min(32767, Math.round(v * 10)));
      }
    }
  }
  return new File([header, data.buffer], "exemplo_eeg_neuroopen.edf", { type: "application/octet-stream" });
}

/* ========================= Arquivo ========================= */
async function handleFile(file) {
  if (!file) return;
  form.errors.file = null;
  form.file = file; form.edf = null; form.fileError = null; form.fileStatus = "reading"; form.uploadPct = 0;
  renderFile();

  if (!/\.(edf|bdf|rec)$/i.test(file.name)) {
    form.fileStatus = "error"; form.fileError = "err_file_type";
    renderFile(); return;
  }

  // Progresso visual (a leitura do cabeçalho em si é instantânea)
  const tick = setInterval(() => {
    form.uploadPct = Math.min(90, form.uploadPct + 12 + Math.random() * 10);
    renderFileProgress();
  }, 90);

  try {
    const [edf] = await Promise.all([parseEdf(file), new Promise((r) => setTimeout(r, 900))]);
    if (form.file !== file) return; // outro arquivo foi escolhido no meio
    form.edf = edf; form.fileStatus = "done"; form.uploadPct = 100;
    if (edf.start && !form.exam.dtTouched) {
      const s = edf.start;
      form.exam.datetime = new Date(s - s.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      form.exam.dtFromFile = true;
      $("#e-datetime").value = form.exam.datetime;
    }
    if (!form.exam.typeTouched) {
      form.exam.type = edf.durationSec >= 6 * 3600 ? "sleep" : edf.durationSec >= 60 * 60 ? "prolonged" : "routine";
    }
  } catch {
    if (form.file !== file) return;
    form.fileStatus = "error"; form.fileError = "err_file_invalid";
  } finally {
    clearInterval(tick);
  }
  renderFile(); renderTypes(); renderErrors();
  if (typeof renderStepper === "function") renderStepper(false);
}

function removeFile() {
  form.file = null; form.edf = null; form.fileStatus = "empty"; form.fileError = null; form.uploadPct = 0;
  $("#file-input").value = "";
  renderFile();
}

function nameMismatch() {
  const p = currentPatient();
  if (!p || !form.edf?.patientName) return null;
  const a = norm(p.name), b = norm(form.edf.patientName);
  if (!a || !b || a === b || a.includes(b) || b.includes(a)) return null;
  return t("name_mismatch", { file: form.edf.patientName, patient: p.name });
}

/* ========================= Validação ========================= */
function validate(step, silent = false) {
  const e = {};
  if (step === 1) {
    if (form.patientMode === "search") {
      if (!form.selectedPatient) e.selectedPatient = "err_select_patient";
    } else {
      const p = form.patient;
      if (p.name.trim().split(/\s+/).filter(Boolean).length < 2) e["patient.name"] = "err_name";
      if (!ageFrom(p.birth)) e["patient.birth"] = "err_birth";
      if (!p.sex) e["patient.sex"] = "err_sex";
      if (isMinor(p.birth) && p.guardian.trim().length < 3) e["patient.guardian"] = "err_guardian";
      if (!form.consent.accepted) e["consent.accepted"] = "err_consent";
    }
  }
  if (step === 2) {
    if (form.fileStatus === "reading") e.file = "err_file_wait";
    else if (form.fileStatus === "error") e.file = form.fileError;
    if (!form.exam.type) e["exam.type"] = "err_type";
    if (!form.exam.priority) e["exam.priority"] = "err_priority";
    if (!form.exam.datetime) e["exam.datetime"] = "err_datetime";
    const o = form.order;
    if (o.reqName.trim() && o.reqName.trim().length < 3) e["order.reqName"] = "err_requester";
    if (o.crmNumber.trim() && !/^\d{1,8}$/.test(o.crmNumber.trim())) e["order.crmNumber"] = "err_crm";
  }
  if (step === 3) {
    if (!form.q.skip && form.q.indication.trim().length < 3) e["q.indication"] = "err_indication";
  }
  if (silent) return Object.keys(e).length === 0;
  form.errors = e;
  renderErrors();
  return Object.keys(e).length === 0;
}
const stepOk = (n) => (n === 4 ? [1, 2, 3].every((s) => validate(s, true)) : validate(n, true));
// etapas que o usuário tentou passar sem preencher (ficam vermelhas até serem corrigidas)
const stepErr = new Set();

function renderErrors() {
  $$("[data-error]").forEach((el) => {
    const key = form.errors[el.dataset.error];
    el.innerHTML = key ? `<i data-lucide="circle-alert" class="h-3.5 w-3.5"></i>${esc(t(key))}` : "";
  });
  $$("[data-bind]").forEach((el) => el.setAttribute("aria-invalid", form.errors[el.dataset.bind] ? "true" : "false"));
  $("#sex-seg").setAttribute("aria-invalid", form.errors["patient.sex"] ? "true" : "false");
  $("#patient-search").setAttribute("aria-invalid", form.errors.selectedPatient ? "true" : "false");
  $("#consent-accept-box").setAttribute("aria-invalid", form.errors["consent.accepted"] ? "true" : "false");
  $("#dropzone").classList.toggle("!border-destructive", !!form.errors.file && form.fileStatus === "empty");
  lucide.createIcons();
}

/* ========================= Navegação ========================= */
function goTo(step) {
  form.step = step;
  form.maxStep = Math.max(form.maxStep, step);
  $$(".step-panel").forEach((p) => p.classList.toggle("hidden", +p.dataset.panel !== step));
  if (step === 4) renderReview();
  renderStepper(); renderFooter();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function next() {
  if (form.step < 4) {
    if (!validate(form.step)) { stepErr.add(form.step); renderStepper(); toast(t("err_fix"), "circle-alert", "destructive"); focusFirstError(); return; }
    goTo(form.step + 1);
  } else {
    for (const s of [1, 2, 3]) if (!validate(s, true)) { stepErr.add(s); goTo(s); validate(s); toast(t("err_fix"), "circle-alert", "destructive"); return; }
    submit();
  }
}
function focusFirstError() {
  const key = Object.keys(form.errors)[0];
  const el = document.querySelector(`[data-bind="${key}"]`) || (key === "selectedPatient" && $("#patient-search")) || (key === "consent.accepted" && $("#c-accept"));
  el?.focus?.();
}

/* ========================= Envio ========================= */
async function upload(code, file) {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch(`/api/exams/${encodeURIComponent(code)}/files`, {
    method: "POST", body, headers: { "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').content, Accept: "application/json" },
  });
  return res.ok;
}

async function submit() {
  const p = currentPatient();
  const stored = JSON.parse(NeuroStore.getItem("neuroopen-exams-extra") || "[]");
  const id = JSON.parse(NeuroStore.getItem("neuroopen-next-code"));
  window.__NEURO__["neuroopen-next-code"] = `EX-${+id.replace(/\D/g, "") + 1}`;
  const age = ageFrom(p.birth);
  let mrn = p.mrn;
  if (!mrn) {
    // paciente novo: grava no cadastro com o consentimento LGPD (prontuário livre também entre os exames já criados)
    const num = (m) => +String(m || "").replace(/\D/g, "") || 0;
    mrn = `P-${Math.max(num(NeuroData.nextMrn()), ...stored.map((e) => num(e.mrn) + 1))}`;
    const rec = { name: p.name.trim().replace(/\s+/g, " "), birth: p.birth, sex: p.sex, mrn, doc: p.doc, phone: p.phone };
    if (isMinor(p.birth)) rec.guardian = p.guardian.trim().replace(/\s+/g, " ");
    rec.consent = {
      accepted: true, at: Date.now(), version: NeuroData.CONSENT_VERSION, channel: form.consent.channel,
      signedBy: rec.guardian || rec.name, research: form.consent.research,
    };
    NeuroData.savePatient(rec);
  }
  const exam = {
    id, patient: p.name.trim(), sex: p.sex, age: age ? age.years : 0, mrn,
    type: form.exam.type, duration: form.edf ? fmtSeconds(form.edf.durationSec) : "", channels: form.edf?.channels || 0,
    device: form.exam.device || "—", priority: form.exam.priority, status: "pending",
    receivedAt: Date.now(), doctor: null, questionnaire: !form.q.skip,
    order: buildOrder(),
    anamnesis: form.q.skip ? null : {
      indication: form.q.indication.trim(),
      history: form.q.history.map((h) => t("h_" + h)).join(", "),
      meds: form.q.noMeds ? t("r_none") : form.q.meds.join(", "),
      sleep: form.q.sleepHours ? t("hours", { n: form.q.sleepHours }) : "",
      sedation: form.q.sedation === "yes" ? `${t("yes")}${form.q.sedationDrug ? " · " + form.q.sedationDrug : ""}` : t("no"),
      activations: form.exam.activations.map((a) => t("act_" + a)).join(", "),
      notes: form.exam.notes.trim(),
    },
  };
  stored.push(exam);
  NeuroStore.setItem("neuroopen-exams-extra", JSON.stringify(stored));
  NeuroData.logAction(id, "created", `${exam.patient} · ${mrn}`);
  if (exam.questionnaire) NeuroData.logAction(id, "questionnaire", "");
  if (form.file && !(await upload(id, form.file))) alert(lang === "en" ? "The exam was saved, but the EDF upload failed. Upload it again from the worklist (row menu → Attach EDF file)." : "O exame foi salvo, mas o envio do arquivo EDF falhou. Envie de novo pela worklist (menu da linha → Anexar arquivo EDF).");

  $("#wizard").classList.add("hidden");
  $("#page-head").classList.add("hidden");
  $("#success").classList.replace("hidden", "flex");
  $("#success-desc").textContent = t("success_desc_short");
  const info = (label, value) => `
    <div class="flex items-center justify-between gap-4 px-4 py-2.5">
      <dt class="text-muted-foreground">${label}</dt><dd class="truncate text-right font-medium">${value}</dd>
    </div>`;
  const prBadge = exam.priority === "urgent"
    ? `<span class="badge border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"><i data-lucide="triangle-alert" class="h-3 w-3"></i>${t("prio_urgent")}</span>`
    : `<span class="badge border-border bg-muted text-muted-foreground">${t("prio_routine")}</span>`;
  $("#success-info").innerHTML =
    info(t("r_exam"), `<span class="font-mono text-[13px]">${id}</span>`) +
    info(t("r_patient"), esc(exam.patient)) +
    info(t("r_type"), t("type_" + exam.type)) +
    info(t("r_priority"), prBadge);
  lucide.createIcons();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetForm() {
  form = freshForm();
  $$("[data-bind]").forEach((el) => (el.value = getPath(form, el.dataset.bind) ?? ""));
  $("#patient-search").value = "";
  $("#file-input").value = "";
  $("#q-skip").checked = false; $("#q-no-meds").checked = false;
  $("#c-accept").checked = false; $("#c-research").checked = false;
  PATIENTS = NeuroData.loadPatients();
  $("#success").classList.replace("flex", "hidden");
  $("#wizard").classList.remove("hidden");
  $("#page-head").classList.remove("hidden");
  renderAll(); goTo(1);
}

/* ========================= Render ========================= */
function renderStatic() {
  document.documentElement.lang = locale();
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  $$("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", el.title); });
  $$(".lang-btn").forEach((b) => {
    const on = b.dataset.lang === lang;
    b.className = "lang-btn rounded px-2.5 py-1 transition-colors " + (on ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground");
  });
  renderCatalogSelects();
  const o = form.order;
  $("#o-crm-uf").innerHTML = `<option value="">${t("uf_none")}</option>` + NeuroData.UFS.map((uf) => `<option ${o.crmUf === uf ? "selected" : ""}>${uf}</option>`).join("");
  $("#requesters-list").innerHTML = NeuroData.REQUESTERS.map((r) => `<option value="${esc(r.name)}">${esc(r.crm)}</option>`).join("");
  $("#cid-list").innerHTML = NeuroData.CIDS.map((c) => `<option value="${esc(c.code + " — " + c.label)}"></option>`).join("");
}

/* ========================= Aparelhos e convênios (exclusão lógica) ========================= */
const activeItems = (kind) => NeuroData.loadCatalog(kind).filter((i) => !i.deletedAt);
const option = (value, label, current) => `<option value="${esc(value)}" ${current === value ? "selected" : ""}>${esc(label)}</option>`;
function renderCatalogSelects() {
  $("#e-device").innerHTML = option("", t("device_none"), form.exam.device) +
    activeItems("devices").map((i) => option(i.name, i.name, form.exam.device)).join("");
  $("#o-insurance").innerHTML = option("", t("ins_none"), form.order.insurance) + option("Particular", t("ins_private"), form.order.insurance) +
    activeItems("insurances").map((i) => option(i.name, i.name, form.order.insurance)).join("");
}
const cat = { kind: null, editing: null };
function catError(key) { $("#cat-error").textContent = key ? t(key) : ""; $("#cat-error").classList.toggle("hidden", !key); }
function renderCatalog() {
  $("#cat-title").textContent = t("cat_" + cat.kind);
  $("#cat-name").placeholder = t("cat_ph_" + cat.kind);
  const items = activeItems(cat.kind);
  $("#cat-list").innerHTML = items.length ? items.map((i) => cat.editing === i.id
    ? `<li class="flex items-center gap-2 px-3 py-2"><input class="input h-8" maxlength="80" value="${esc(i.name)}" data-cat-input="${i.id}" />
         <button type="button" class="btn btn-primary btn-sm h-8 shrink-0" data-cat-save="${i.id}">${t("cat_save")}</button>
         <button type="button" class="btn btn-ghost btn-sm h-8 shrink-0" data-cat-cancel>${t("cat_cancel")}</button></li>`
    : `<li class="flex items-center gap-2 px-3 py-2"><span class="min-w-0 flex-1 truncate text-sm">${esc(i.name)}</span>
         <button type="button" class="btn btn-ghost btn-icon h-8 w-8 text-muted-foreground" data-cat-edit="${i.id}" title="${t("cat_edit")}" aria-label="${t("cat_edit")}"><i data-lucide="pencil" class="h-3.5 w-3.5"></i></button>
         <button type="button" class="btn btn-ghost btn-icon h-8 w-8 text-muted-foreground hover:text-destructive" data-cat-delete="${i.id}" title="${t("cat_delete")}" aria-label="${t("cat_delete")}"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i></button></li>`).join("")
    : `<li class="px-3 py-6 text-center text-sm text-muted-foreground">${t("cat_empty")}</li>`;
  lucide.createIcons();
  $("[data-cat-input]")?.focus();
}
function catalogNameOk(name, exceptId) {
  if (!name) { catError("cat_required"); return false; }
  const taken = activeItems(cat.kind).some((i) => i.id !== exceptId && norm(i.name) === norm(name)) ||
    (cat.kind === "insurances" && ["particular", norm(t("ins_private"))].includes(norm(name)));
  if (taken) { catError("cat_dup"); return false; }
  catError(""); return true;
}
function saveCatalogItems(items, renamed) {
  NeuroData.saveCatalog(cat.kind, items);
  const field = cat.kind === "devices" ? form.exam : form.order, key = cat.kind === "devices" ? "device" : "insurance";
  if (renamed && field[key] === renamed.from) field[key] = renamed.to;
  if (field[key] && field[key] !== "Particular" && !activeItems(cat.kind).some((i) => i.name === field[key])) field[key] = "";
  renderCatalogSelects(); renderOrder(); renderCatalog();
}
function openCatalog(kind) {
  Object.assign(cat, { kind, editing: null });
  $("#cat-name").value = ""; catError("");
  renderCatalog();
  $("#cat").classList.replace("hidden", "flex");
  $("#cat-name").focus();
}
const closeCatalog = () => $("#cat").classList.replace("flex", "hidden");
$("#cat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#cat-name").value.trim().replace(/\s+/g, " ");
  if (!catalogNameOk(name)) return;
  const id = `${cat.kind}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  $("#cat-name").value = "";
  saveCatalogItems([...NeuroData.loadCatalog(cat.kind), { id, name }]);
});
$("#cat").addEventListener("mousedown", (e) => { if (e.target === e.currentTarget) closeCatalog(); });
$("#cat").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.dataset.catInput) { e.preventDefault(); $(`[data-cat-save="${e.target.dataset.catInput}"]`).click(); }
  if (e.key === "Escape") { e.stopPropagation(); if (cat.editing) { cat.editing = null; renderCatalog(); } else closeCatalog(); }
});
$("#cat").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.hasAttribute("data-cat-close")) { closeCatalog(); return; }
  if (b.hasAttribute("data-cat-cancel")) { cat.editing = null; catError(""); renderCatalog(); return; }
  if (b.dataset.catEdit) { cat.editing = b.dataset.catEdit; catError(""); renderCatalog(); return; }
  const all = NeuroData.loadCatalog(cat.kind);
  if (b.dataset.catSave) {
    const id = b.dataset.catSave, name = $(`[data-cat-input="${id}"]`).value.trim().replace(/\s+/g, " ");
    if (!catalogNameOk(name, id)) return;
    const from = all.find((i) => i.id === id).name;
    cat.editing = null;
    saveCatalogItems(all.map((i) => (i.id === id ? { ...i, name } : i)), { from, to: name });
    return;
  }
  if (b.dataset.catDelete) {
    const item = all.find((i) => i.id === b.dataset.catDelete);
    if (!confirm(t("cat_confirm", { name: item.name }))) return;
    saveCatalogItems(all.map((i) => (i.id === item.id ? { ...i, deletedAt: Date.now() } : i)));
  }
});
document.addEventListener("click", (e) => { const m = e.target.closest("[data-manage]"); if (m) openCatalog(m.dataset.manage); });

let stepperKey = "";
function renderStepper(force = true) {
  const st = [1, 2, 3, 4].map((n) => {
    const ok = n < 4 && stepOk(n);
    if (ok) stepErr.delete(n);
    return n === form.step ? (stepErr.has(n) ? "cur-err" : ok ? "cur-ok" : "cur")
      : stepErr.has(n) ? "err" : ok && n <= form.maxStep ? "ok" : n < form.step ? "ok" : "todo";
  });
  const key = st.join() + lang;
  if (!force && key === stepperKey) return;
  stepperKey = key;
  const C = "flex h-8 w-8 shrink-0 items-center justify-center rounded-full";
  const circle = {
    ok: `<span class="${C} bg-emerald-600 text-white"><i data-lucide="check" class="h-4 w-4"></i></span>`,
    err: `<span class="${C} bg-destructive text-white"><i data-lucide="alert-circle" class="h-4 w-4"></i></span>`,
    "cur-ok": `<span class="${C} border-2 border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"><i data-lucide="check" class="h-4 w-4"></i></span>`,
    "cur-err": (n) => `<span class="${C} border-2 border-destructive bg-red-50 text-sm font-semibold text-destructive dark:bg-red-500/15">${n}</span>`,
    cur: (n) => `<span class="${C} border-2 border-primary bg-primary-soft text-sm font-semibold text-primary">${n}</span>`,
    todo: (n) => `<span class="${C} border border-input text-sm font-medium text-muted-foreground">${n}</span>`,
  };
  $("#stepper").innerHTML = [1, 2, 3, 4].map((n, i) => {
    const s0 = st[i], cur = n === form.step, c = circle[s0];
    const sub = s0 === "err" || s0 === "cur-err" ? `<span class="block truncate text-xs font-medium text-destructive">${t("step_missing")}</span>`
      : s0 === "ok" || s0 === "cur-ok" ? `<span class="block truncate text-xs text-emerald-700 dark:text-emerald-400">${t("step_ok")}</span>`
      : `<span class="block truncate text-xs text-muted-foreground">${t("step_" + n + "_desc")}</span>`;
    return `
      <li>
        <button class="flex w-full items-center gap-3 rounded-lg p-1.5 text-left transition-colors ${cur ? "cursor-default" : "hover:bg-accent cursor-pointer"} ${s0 === "err" || s0 === "cur-err" ? "bg-red-50/70 dark:bg-red-500/10" : ""}"
                data-goto="${n}" ${cur ? 'aria-current="step"' : ""}>
          ${typeof c === "function" ? c(n) : c}
          <span class="min-w-0 leading-tight">
            <span class="block truncate text-sm font-medium ${s0 === "err" || s0 === "cur-err" ? "text-destructive" : cur || s0 === "ok" ? "text-foreground" : "text-muted-foreground"}">${t("step_" + n)}</span>
            ${sub}
          </span>
        </button>
      </li>`;
  }).join("");
  lucide.createIcons();
}
// tentar ir para uma etapa à frente: para na primeira incompleta, marca de vermelho e mostra os campos
function jumpTo(n) {
  if (n <= form.step) { goTo(n); return; }
  for (let s = form.step; s < n; s++) {
    if (!validate(s, true)) {
      stepErr.add(s);
      if (s !== form.step) goTo(s);
      validate(s); renderStepper();
      toast(t("step_first", { n: s, name: t("step_" + s) }), "circle-alert", "destructive");
      focusFirstError();
      return;
    }
  }
  goTo(n);
}

function renderFooter() {
  $("#btn-back").style.visibility = form.step === 1 ? "hidden" : "visible";
  $("#step-counter").textContent = t("step_of", { n: form.step });
  $("#btn-next").innerHTML = form.step === 4
    ? `<i data-lucide="send" class="h-4 w-4"></i>${t("submit")}`
    : `${t("next")}<i data-lucide="arrow-right" class="h-4 w-4"></i>`;
  lucide.createIcons();
}

/* Etapa 1 */
function renderPatientMode() {
  $$("[data-mode]").forEach((b) => (b.dataset.on = b.dataset.mode === form.patientMode));
  $("#mode-search").classList.toggle("hidden", form.patientMode !== "search");
  $("#mode-new").classList.toggle("hidden", form.patientMode !== "new");
}

function renderSearch() {
  const sel = form.selectedPatient;
  $("#search-box").classList.toggle("hidden", !!sel);
  if (sel) {
    const age = ageFrom(sel.birth);
    $("#selected-patient").innerHTML = `
      <div class="flex items-center gap-4 rounded-lg border border-primary bg-primary-soft/50 p-4">
        <div class="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">${initials(sel.name)}</div>
        <div class="min-w-0 flex-1">
          <p class="font-medium">${esc(sel.name)}</p>
          <p class="text-xs text-muted-foreground">${age ? age.label : ""} · ${t("sex_" + sel.sex)} · ${sel.mrn}${sel.doc ? " · " + sel.doc : ""}</p>
        </div>
        <button class="btn btn-outline btn-sm" data-action="change-patient"><i data-lucide="repeat" class="h-3.5 w-3.5"></i>${t("change")}</button>
      </div>`;
    lucide.createIcons();
    return;
  }
  $("#selected-patient").innerHTML = "";
  // Só busca depois que a pessoa digita (mín. 2 caracteres); nunca lista todos de cara
  const typed = form.search.trim().length >= 2;
  $("#search-results").classList.toggle("hidden", !typed);
  $("#new-cta").classList.toggle("hidden", typed);
  if (!typed) { $("#search-results").innerHTML = ""; return; }
  const q = norm(form.search);
  const qDigits = form.search.replace(/\D/g, "");
  const list = PATIENTS.filter((p) =>
    norm(p.name).includes(q) || norm(p.mrn).includes(q) || (qDigits.length >= 3 && p.doc.replace(/\D/g, "").includes(qDigits))
  ).slice(0, 8);
  const rows = list.map((p) => {
    const age = ageFrom(p.birth);
    return `
      <button class="flex w-full items-center gap-3 border-b border-border px-3 py-2.5 text-left last:border-0 hover:bg-accent" data-pick="${p.mrn}">
        <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary">${initials(p.name)}</span>
        <span class="min-w-0 flex-1">
          <span class="block truncate text-sm font-medium">${esc(p.name)}</span>
          <span class="block truncate text-xs text-muted-foreground">${age ? age.label : ""} · ${t("sex_" + p.sex)} · ${p.mrn}</span>
        </span>
        <i data-lucide="chevron-right" class="h-4 w-4 text-muted-foreground"></i>
      </button>`;
  }).join("");
  const createRow = form.search.trim()
    ? `<button class="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm font-medium text-primary hover:bg-accent" data-action="create-from-search">
         <i data-lucide="user-plus" class="h-4 w-4"></i>${esc(t("search_create", { q: form.search.trim() }))}
       </button>`
    : "";
  $("#search-results").innerHTML = (rows || `<p class="px-3 py-4 text-center text-sm text-muted-foreground">${t("search_empty")}</p>`) +
    (createRow ? `<div class="border-t border-border">${createRow}</div>` : "");
  lucide.createIcons();
}

function renderNewPatient() {
  $$("#sex-seg [data-value]").forEach((b) => (b.dataset.on = b.dataset.value === form.patient.sex));
  const age = ageFrom(form.patient.birth);
  $("#age-hint").textContent = age ? age.label : "";
  const minor = isMinor(form.patient.birth);
  $("#guardian-wrap").classList.toggle("hidden", !minor);
  $("#consent-minor").classList.toggle("hidden", !minor);
  $$("#channel-seg [data-channel]").forEach((b) => (b.dataset.on = b.dataset.channel === form.consent.channel));
}

/* Etapa 2 */
function renderFile() {
  const card = $("#file-card");
  const has = form.fileStatus !== "empty";
  $("#dropzone").classList.toggle("hidden", has);
  card.classList.toggle("hidden", !has);
  if (!has) { card.innerHTML = ""; return; }

  const f = form.file, edf = form.edf;
  let detail;
  if (form.fileStatus === "reading") detail = `<span class="text-primary">${t("uploading")}</span>`;
  else if (form.fileStatus === "error") detail = `<span class="text-destructive">${t(form.fileError)}</span>`;
  else detail = [edf.format, `${edf.channels} ${t("meta_channels").toLowerCase()}`, fmtSeconds(edf.durationSec), `${+edf.fs.toFixed(2)} Hz`, fmtBytes(f.size)].join(" · ");

  const icon = { reading: "loader-circle", done: "circle-check", error: "circle-x" }[form.fileStatus];
  const iconCls = {
    reading: "text-primary animate-spin",
    done: "text-emerald-600 dark:text-emerald-400",
    error: "text-destructive",
  }[form.fileStatus];

  const mismatch = nameMismatch();
  card.innerHTML = `
    <div class="relative flex items-center gap-3 overflow-hidden rounded-lg border ${form.fileStatus === "error" ? "border-red-300 dark:border-red-500/40" : "border-border"} px-4 py-3">
      <i data-lucide="${icon}" class="h-5 w-5 shrink-0 ${iconCls}"></i>
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-medium">${esc(f.name)}</p>
        <p class="truncate text-xs text-muted-foreground">${detail}</p>
      </div>
      <button class="btn btn-ghost btn-icon text-muted-foreground" data-action="remove-file" title="${t("remove")}" aria-label="${t("remove")}"><i data-lucide="x" class="h-4 w-4"></i></button>
      ${form.fileStatus === "reading" ? `<div id="upload-bar" class="absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-150" style="width:${form.uploadPct}%"></div>` : ""}
    </div>
    ${edf?.truncated ? warnBox(t("file_trunc")) : ""}
    ${mismatch ? warnBox(mismatch) : ""}`;
  lucide.createIcons();
}
const warnBox = (msg) => `
  <div class="mt-3 flex gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
    <i data-lucide="triangle-alert" class="mt-px h-3.5 w-3.5 shrink-0"></i><span>${esc(msg)}</span>
  </div>`;
function renderFileProgress() {
  const bar = $("#upload-bar");
  if (bar) bar.style.width = form.uploadPct + "%";
}

function renderTypes() {
  $("#type-seg").innerHTML = TYPES.map(({ k, icon }) => `
    <button type="button" class="seg-btn justify-center" data-type="${k}" data-on="${form.exam.type === k}" title="${t("type_" + k + "_desc")}">
      <i data-lucide="${icon}" class="h-4 w-4"></i>${t("type_" + k)}
    </button>`).join("");
  const hint = $("#type-hint");
  const suggested = form.edf && !form.exam.typeTouched;
  hint.classList.toggle("hidden", !suggested);
  hint.innerHTML = suggested ? `<span class="inline-flex items-center gap-1 text-primary"><i data-lucide="sparkles" class="h-3 w-3"></i>${t("type_suggest")}</span>` : "";
  renderOrder();
  lucide.createIcons();
}

/* Pedido médico */
// "G40.9 — Epilepsia…", só o código ou só a descrição; o resto vira texto livre
function parseCid(text) {
  const s = String(text || "").trim();
  if (!s) return null;
  const m = s.match(/^([A-Za-z]\d{2}(?:\.\d{1,2})?)\s*(?:[—–-]\s*(.*))?$/);
  if (m) {
    const code = m[1].toUpperCase();
    const known = NeuroData.CIDS.find((c) => c.code === code);
    return { code, label: (m[2] || "").trim() || known?.label || "" };
  }
  const byLabel = NeuroData.CIDS.find((c) => norm(c.label) === norm(s));
  return byLabel ? { ...byLabel } : { code: "", label: s };
}
function buildOrder() {
  const o = form.order, priv = !o.insurance || o.insurance === "Particular";
  return {
    requester: { name: o.reqName.trim(), crm: o.crmNumber.trim() ? `CRM${o.crmUf ? "-" + o.crmUf : ""} ${o.crmNumber.trim()}` : "" },
    cid: parseCid(o.cidText) || { code: "", label: "" },
    insurance: { name: o.insurance, plan: priv ? "" : o.plan.trim(), card: priv ? "" : o.card.trim() },
    tuss: { code: o.tussCode.trim(), label: o.tussLabel.trim() },
    authorization: priv ? "" : o.authorization.trim(),
    indication: o.indication.trim(),
  };
}
function renderOrder() {
  const o = form.order;
  $$(".ins-field").forEach((el) => el.classList.toggle("hidden", !o.insurance || o.insurance === "Particular"));
  const cid = parseCid(o.cidText);
  $("#cid-hint").textContent = !cid ? "" : cid.code && cid.label ? `${cid.code} · ${cid.label}` : cid.code ? cid.code : t("cid_free");
  $("#tuss-hint").innerHTML = `<span class="inline-flex items-center gap-1"><i data-lucide="info" class="h-3 w-3"></i>${esc(t("tuss_note"))}</span>`;
}

function renderPriority() {
  $$("#priority-seg [data-priority]").forEach((b) => {
    const on = b.dataset.priority === form.exam.priority;
    b.dataset.on = on;
    b.classList.toggle("!text-red-600", on && b.dataset.priority === "urgent");
    b.classList.toggle("dark:!text-red-400", on && b.dataset.priority === "urgent");
  });
}

const chipsHtml = (items, selected, prefix, group, disabled = false) => items.map((k) => {
  const on = selected.includes(k);
  return `<button type="button" class="chip" data-chip="${group}" data-value="${k}" data-on="${on}" ${disabled ? "disabled" : ""}>
            ${on ? '<i data-lucide="check" class="h-3.5 w-3.5"></i>' : ""}${t(prefix + k)}</button>`;
}).join("");

function renderActivations() {
  $("#activation-chips").innerHTML = chipsHtml(ACTIVATIONS, form.exam.activations, "act_", "activations");
  lucide.createIcons();
}

/* Etapa 3 */
function renderQuestionnaire() {
  const off = form.q.skip;
  $("#q-fields").classList.toggle("opacity-40", off);
  $("#q-fields").classList.toggle("pointer-events-none", off);
  $$("#q-fields input, #q-fields textarea, #q-fields button").forEach((el) => (el.disabled = off));
  $("#history-chips").innerHTML = chipsHtml(HISTORY, form.q.history, "h_", "history", off);
  $$("#sedation-seg [data-sedation]").forEach((b) => (b.dataset.on = b.dataset.sedation === form.q.sedation));
  $("#sedation-drug-wrap").classList.toggle("hidden", form.q.sedation !== "yes");
  $("#q-med-input").disabled = off || form.q.noMeds;
  $("#meds-tags").innerHTML = form.q.meds.map((m, i) => `
    <span class="inline-flex items-center gap-1 rounded-md bg-primary-soft py-0.5 pl-2 pr-1 text-xs font-medium text-primary">
      ${esc(m)}<button type="button" class="rounded p-0.5 hover:bg-primary/15" data-remove-med="${i}" aria-label="remover"><i data-lucide="x" class="h-3 w-3"></i></button>
    </span>`).join("");
  lucide.createIcons();
}

/* Etapa 4 */
function renderReview() {
  const p = currentPatient() || {};
  const age = ageFrom(p.birth);
  const ex = form.exam, q = form.q, edf = form.edf, od = buildOrder();
  const row = (label, value) => `
    <div class="grid grid-cols-3 gap-3 py-2 text-sm">
      <dt class="text-muted-foreground">${label}</dt>
      <dd class="col-span-2 break-words">${value || "—"}</dd>
    </div>`;
  const block = (title, icon, step, body) => `
    <div class="rounded-xl border border-border">
      <div class="flex items-center justify-between border-b border-border px-4 py-3">
        <h3 class="flex items-center gap-2 text-sm font-semibold"><i data-lucide="${icon}" class="h-4 w-4 text-primary"></i>${title}</h3>
        <button class="btn btn-ghost btn-sm text-primary" data-goto="${step}"><i data-lucide="pencil" class="h-3.5 w-3.5"></i>${t("edit")}</button>
      </div>
      <dl class="divide-y divide-border px-4">${body}</dl>
    </div>`;
  const prBadge = ex.priority === "urgent"
    ? `<span class="badge border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"><i data-lucide="triangle-alert" class="h-3 w-3"></i>${t("prio_urgent")}</span>`
    : `<span class="badge border-border bg-muted text-muted-foreground">${t("prio_routine")}</span>`;

  $("#review").innerHTML =
    block(t("r_patient"), "user", 1,
      row(t("r_name"), esc(p.name)) +
      row(t("r_birth"), p.birth ? `${fmtDate(p.birth)}${age ? ` · ${age.label}` : ""}` : "") +
      row(t("r_sex"), p.sex ? t("sex_" + p.sex) : "") +
      row(t("r_mrn"), p.mrn || `<span class="text-muted-foreground">${t("new_mrn")}</span>`) +
      (p.doc ? row(t("r_doc"), esc(p.doc)) : "") +
      (p.phone ? row(t("r_phone"), esc(p.phone)) : "") +
      (p.guardian && (p.mrn || isMinor(p.birth)) ? row(t("r_guardian"), esc(p.guardian)) : "") +
      row(t("r_consent"), consentReview(p))) +
    block(t("r_exam"), "activity", 2,
      row(t("r_file"), edf ? `${esc(form.file.name)} <span class="text-muted-foreground">· ${edf.format} · ${edf.channels} ${t("meta_channels").toLowerCase()} · ${fmtSeconds(edf.durationSec)}</span>` : `<span class="text-muted-foreground">${t("r_no_file")}</span>`) +
      row(t("r_type"), t("type_" + ex.type)) +
      row(t("r_priority"), prBadge) +
      row(t("r_datetime"), ex.datetime ? fmtDateTime(ex.datetime) : "") +
      row(t("r_device"), esc(ex.device)) +
      row(t("r_activations"), ex.activations.map((a) => t("act_" + a)).join(", ")) +
      (ex.notes.trim() ? row(t("r_notes"), esc(ex.notes)) : "")) +
    block(t("r_order"), "clipboard-pen-line", 2,
      row(t("r_requester"), od.requester.name ? `${esc(od.requester.name)} <span class="text-muted-foreground">· ${esc(od.requester.crm)}</span>` : "") +
      row(t("r_cid"), od.cid.code || od.cid.label ? esc([od.cid.code, od.cid.label].filter(Boolean).join(" — ")) : "") +
      (od.indication ? row(t("r_order_indication"), esc(od.indication)) : "") +
      row(t("r_insurance"), esc(od.insurance.name === "Particular" ? t("ins_private") : [od.insurance.name, od.insurance.plan, od.insurance.card].filter(Boolean).join(" · "))) +
      (od.authorization ? row(t("r_authorization"), esc(od.authorization)) : "") +
      row(t("r_tuss"), esc([od.tuss.code, od.tuss.label].filter(Boolean).join(" · ")))) +
    block(t("r_questionnaire"), "clipboard-list", 3,
      q.skip
        ? row(t("r_questionnaire"), `<span class="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300"><i data-lucide="clock" class="h-3.5 w-3.5"></i>${t("r_pending")}</span>`)
        : row(t("r_indication"), esc(q.indication)) +
          row(t("r_history"), q.history.map((h) => t("h_" + h)).join(", ")) +
          (q.lastSeizure ? row(t("r_last_seizure"), fmtDate(q.lastSeizure)) : "") +
          (q.sleepHours ? row(t("r_sleep"), t("hours", { n: q.sleepHours })) : "") +
          row(t("r_meds"), q.noMeds ? t("r_none") : esc(q.meds.join(", "))) +
          row(t("r_sedation"), q.sedation === "yes" ? `${t("yes")}${q.sedationDrug ? " · " + esc(q.sedationDrug) : ""}` : t("no")));

  const mismatch = nameMismatch();
  $("#name-warning-review").innerHTML = mismatch ? warnBox(mismatch) : "";
  lucide.createIcons();
}

/* Linha "Consentimento LGPD" da revisão (novo: o que foi marcado; existente: status salvo) */
function consentReview(p) {
  if (!p.mrn) {
    const c = form.consent;
    if (!c.accepted) return "";
    const by = isMinor(p.birth) && p.guardian ? ` · ${t("r_consent_by", { name: esc(p.guardian.trim()) })}` : "";
    return `<span class="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300"><i data-lucide="shield-check" class="h-3.5 w-3.5"></i>${t("r_consent_ok")}</span>` +
      ` <span class="text-muted-foreground">· ${t("channel_" + c.channel)}${by} · ${t(c.research ? "r_research_yes" : "r_research_no")}</span>`;
  }
  const saved = p.consent || JSON.parse(NeuroStore.getItem("neuroopen-consents") || "{}")[p.mrn];
  return saved?.accepted
    ? `<span class="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300"><i data-lucide="shield-check" class="h-3.5 w-3.5"></i>${t("r_consent_on", { date: fmtDate(new Date(saved.at).toISOString()) })}</span>`
    : `<span class="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300"><i data-lucide="shield-alert" class="h-3.5 w-3.5"></i>${t("r_consent_pending")}</span>`;
}

/* Termo completo */
function openTerms() {
  const v = NeuroData.CONSENT_VERSION;
  $("#terms-version").textContent = t("terms_version", { v });
  $("#terms-draft").innerHTML = `<i data-lucide="triangle-alert" class="mt-px h-3.5 w-3.5 shrink-0"></i><span>${esc(t("terms_draft", { v }))}</span>`;
  const clinic = NeuroData.loadClinic().name;
  $("#terms-body").innerHTML = I18N[lang].terms_paras.map((s) => `<p>${esc(s.replace("{clinic}", clinic))}</p>`).join("");
  $("#terms").classList.replace("hidden", "flex");
  lucide.createIcons();
}
const closeTerms = () => $("#terms").classList.replace("flex", "hidden");

function renderAll() {
  renderStatic(); renderStepper(); renderFooter();
  renderPatientMode(); renderSearch(); renderNewPatient();
  renderFile(); renderTypes(); renderPriority(); renderActivations();
  renderQuestionnaire(); renderErrors();
  if (form.step === 4) renderReview();
}

/* ========================= Toast ========================= */
function toast(msg, icon = "info", tone = "primary") {
  const el = document.createElement("div");
  el.className = "card flex items-center gap-3 px-4 py-3 text-sm shadow-lg transition-all duration-300 translate-y-2 opacity-0";
  el.innerHTML = `<i data-lucide="${icon}" class="h-4 w-4 ${tone === "destructive" ? "text-destructive" : "text-primary"}"></i><span>${esc(msg)}</span>`;
  $("#toasts").appendChild(el);
  lucide.createIcons();
  requestAnimationFrame(() => el.classList.remove("translate-y-2", "opacity-0"));
  setTimeout(() => { el.classList.add("opacity-0"); setTimeout(() => el.remove(), 300); }, 2600);
}

/* ========================= Eventos ========================= */
// Campos simples com data-bind
document.addEventListener("input", (ev) => {
  const el = ev.target;
  if (!el.dataset.bind) return;
  if (el.dataset.bind === "patient.doc") el.value = maskCpf(el.value);
  if (el.dataset.bind === "patient.phone") el.value = maskPhone(el.value);
  if (el.dataset.bind === "order.crmNumber") el.value = el.value.replace(/\D/g, "").slice(0, 8);
  setPath(form, el.dataset.bind, el.value);
  if (el.dataset.bind === "exam.datetime") { form.exam.dtTouched = true; form.exam.dtFromFile = false; }
  if (form.errors[el.dataset.bind]) { delete form.errors[el.dataset.bind]; renderErrors(); }
  if (el.dataset.bind === "patient.birth") renderNewPatient();
  if (el.dataset.bind.startsWith("order.")) onOrderInput(el.dataset.bind);
 
});
$("#e-device").addEventListener("change", (ev) => { form.exam.device = ev.target.value; });
function onOrderInput(bind) {
  const o = form.order;
  if (bind === "order.reqName") {
    // sugestão escolhida na lista: preenche CRM e UF
    const r = NeuroData.REQUESTERS.find((x) => norm(x.name) === norm(o.reqName));
    const m = r?.crm.match(/^CRM-([A-Z]{2})\s*(\d+)$/);
    if (m) {
      o.crmUf = m[1]; o.crmNumber = m[2];
      $("#o-crm-uf").value = o.crmUf; $("#o-crm").value = o.crmNumber;
      delete form.errors["order.crmNumber"]; renderErrors();
    }
  }
  renderOrder(); lucide.createIcons();
}
$("#c-accept").addEventListener("change", (ev) => {
  form.consent.accepted = ev.target.checked;
  if (form.errors["consent.accepted"]) { delete form.errors["consent.accepted"]; renderErrors(); }
});
$("#c-research").addEventListener("change", (ev) => { form.consent.research = ev.target.checked; });
$("#terms").addEventListener("mousedown", (ev) => { if (ev.target === ev.currentTarget) closeTerms(); });
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && $("#terms").classList.contains("flex")) closeTerms(); });

$("#patient-search").addEventListener("input", (ev) => { form.search = ev.target.value; renderSearch(); });

// Arquivo: input, arrastar e soltar, exemplo
$("#file-input").addEventListener("change", (ev) => handleFile(ev.target.files[0]));
const dz = $("#dropzone");
["dragenter", "dragover"].forEach((n) => dz.addEventListener(n, (ev) => { ev.preventDefault(); dz.classList.add("!border-primary", "!bg-primary-soft/60"); }));
["dragleave", "drop"].forEach((n) => dz.addEventListener(n, (ev) => { ev.preventDefault(); dz.classList.remove("!border-primary", "!bg-primary-soft/60"); }));
dz.addEventListener("drop", (ev) => handleFile(ev.dataTransfer.files[0]));
$("#sample-btn").addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); handleFile(makeSampleEdf()); toast(t("sample_loaded"), "flask-conical"); });

// Medicações (tags)
$("#q-med-input").addEventListener("keydown", (ev) => {
  const v = ev.target.value.trim().replace(/,$/, "");
  if ((ev.key === "Enter" || ev.key === ",") && v) {
    ev.preventDefault();
    if (!form.q.meds.some((m) => norm(m) === norm(v))) form.q.meds.push(v);
    ev.target.value = ""; renderQuestionnaire();
  } else if (ev.key === "Enter") {
    ev.preventDefault();
  } else if (ev.key === "Backspace" && !ev.target.value && form.q.meds.length) {
    form.q.meds.pop(); renderQuestionnaire();
  }
});
$("#q-no-meds").addEventListener("change", (ev) => {
  form.q.noMeds = ev.target.checked;
  if (form.q.noMeds) { form.q.meds = []; $("#q-med-input").value = ""; }
  renderQuestionnaire();
});
$("#q-skip").addEventListener("change", (ev) => {
  form.q.skip = ev.target.checked;
  delete form.errors["q.indication"];
  renderQuestionnaire(); renderErrors();
  if (form.q.skip) toast(t("q_skipped"), "clock");
});

$("#btn-next").addEventListener("click", next);
$("#btn-back").addEventListener("click", () => form.step > 1 && goTo(form.step - 1));
$("#btn-another").addEventListener("click", resetForm);

$("#theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  NeuroStore.setItem("neuroopen-theme", dark ? "dark" : "light");
});

// o stepper acompanha o preenchimento (verde quando a etapa fica completa)
const refreshStepper = () => setTimeout(() => renderStepper(false), 0);
["input", "change", "click"].forEach((ev) => document.addEventListener(ev, refreshStepper));

// Cliques delegados
document.addEventListener("click", (ev) => {
  const el = ev.target.closest("button, [data-goto]");
  if (!el) return;

  if (el.dataset.lang) { lang = el.dataset.lang; NeuroStore.setItem("neuroopen-lang", lang); renderAll(); return; }
  if (el.dataset.action === "open-terms") { openTerms(); return; }
  if (el.hasAttribute("data-terms-close")) { closeTerms(); return; }
  if (el.dataset.channel) { form.consent.channel = el.dataset.channel; renderNewPatient(); return; }

  if (el.dataset.goto) {
    const n = +el.dataset.goto;
    if (n !== form.step) jumpTo(n);
    return;
  }

  if (el.dataset.mode) {
    form.patientMode = el.dataset.mode; form.errors = {};
    renderPatientMode(); renderErrors(); renderFile(); return;
  }
  if (el.dataset.pick) {
    form.selectedPatient = PATIENTS.find((p) => p.mrn === el.dataset.pick);
    delete form.errors.selectedPatient;
    renderSearch(); renderErrors(); renderFile(); return;
  }
  if (el.dataset.action === "change-patient") {
    form.selectedPatient = null; renderSearch(); renderFile();
    $("#patient-search").focus(); return;
  }
  if (el.dataset.action === "create-from-search") {
    form.patientMode = "new"; form.patient.name = form.search.trim(); $("#p-name").value = form.patient.name;
    renderPatientMode(); $("#p-birth").focus(); return;
  }
  if (el.closest("#sex-seg") && el.dataset.value) {
    form.patient.sex = el.dataset.value; delete form.errors["patient.sex"];
    renderNewPatient(); renderErrors(); return;
  }
  if (el.dataset.action === "remove-file") { removeFile(); return; }
  if (el.dataset.type) {
    form.exam.type = el.dataset.type; form.exam.typeTouched = true;
    renderTypes(); return;
  }
  if (el.dataset.priority) { form.exam.priority = el.dataset.priority; renderPriority(); return; }
  if (el.dataset.chip) {
    const list = el.dataset.chip === "activations" ? form.exam.activations : form.q.history;
    const i = list.indexOf(el.dataset.value);
    i >= 0 ? list.splice(i, 1) : list.push(el.dataset.value);
    el.dataset.chip === "activations" ? renderActivations() : renderQuestionnaire();
    return;
  }
  if (el.dataset.sedation) { form.q.sedation = el.dataset.sedation; renderQuestionnaire(); return; }
  if (el.dataset.removeMed !== undefined) { form.q.meds.splice(+el.dataset.removeMed, 1); renderQuestionnaire(); return; }
});

/* ========================= Início ========================= */
$$("[data-bind]").forEach((el) => (el.value = getPath(form, el.dataset.bind) ?? ""));
// Vindo da ficha do paciente (/patients?…): já seleciona o paciente
const preMrn = new URLSearchParams(location.search).get("patient");
if (preMrn) form.selectedPatient = PATIENTS.find((p) => p.mrn === preMrn) || null;
renderAll();
goTo(1);

// Ajuda para desenvolvimento: /exams/new?demo=4 preenche dados de exemplo e abre a etapa indicada
const demo = +new URLSearchParams(location.search).get("demo");
if (demo >= 1 && demo <= 4) {
  form.selectedPatient = PATIENTS[1];
  form.exam.activations = ["hv", "ips"]; form.exam.device = "Nihon Kohden"; form.exam.priority = "urgent";
  form.q.indication = "Episódios de perda de consciência há 3 meses.";
  form.q.history = ["epilepsy", "syncope"]; form.q.meds = ["Levetiracetam 500 mg"];
  $("#q-indication").value = form.q.indication;
  Object.assign(form.order, { reqName: "Dr. Marcos Vieira", crmNumber: "111111", crmUf: "SP", cidText: "G40.9 — Epilepsia, não especificada",
    insurance: "Unimed", plan: "Enfermaria", card: "0012345678", authorization: "482913" });
  ["reqName", "crmNumber", "cidText", "plan", "card", "authorization"].forEach((k) => ($(`[data-bind="order.${k}"]`).value = form.order[k]));
  handleFile(makeSampleEdf()).then(() => { renderAll(); form.maxStep = 4; goTo(demo); });
}
