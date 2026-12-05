/* ========================= i18n ========================= */
const I18N = {
  pt: {
    nav_section_main: "Fluxo", nav_section_system: "Sistema",
    nav_dashboard: "Dashboard", nav_patients: "Pacientes", nav_worklist: "Worklist", nav_new: "Novo exame", nav_templates: "Modelos de laudo", nav_phrases: "Modelos de frase", nav_settings: "Configurações", nav_assistant: "Assistente IA",
    role_doctor: "Médica",
    title: "Worklist", subtitle: "Fila de exames de EEG da clínica, ordenada pelo prazo do laudo.",
    fl_btn: "Filtros", fl_title: "Filtros", fl_today: "Hoje", fl_7d: "Últimos 7 dias", fl_30d: "Últimos 30 dias",
    fl_from: "De", fl_to: "Até", fl_period: "Período", fl_by_created: "Data de criação", fl_by_released: "Data de liberação", fl_released_hint: "Mostra apenas exames já laudados.", fl_doctor_all: "Todos os médicos", fl_type_all: "Todos os tipos", fl_reset: "Limpar tudo", fl_apply: "Aplicar filtros",
    fl_range_err: "A data inicial não pode ser depois da final.",
    new_exam: "Novo exame", search_ph: "Buscar paciente, ID ou exame…",
    tab_all: "Todos", tab_pending: "Aguardando", tab_in_progress: "Em laudo", tab_reported: "Laudados",
    f_priority_all: "Prioridade: todas", f_type_all: "Tipo: todos",
    sort_urgent: "Urgentes primeiro", sort_oldest: "Mais antigos primeiro", sort_newest: "Mais recentes primeiro",
    clear: "Limpar filtros",
    col_patient: "Paciente", col_exam: "Exame", col_priority: "Prioridade", col_status: "Status",
    col_due: "Prazo", reported_at: "laudado {t}", received_at: "recebido {t}", q_all: "Todos", q_mine: "Meus", q_urgent: "Urgentes", q_pending: "Aguardando", q_review: "Em revisão", q_opinion: "Pedem minha opinião",
    col_received: "Recebido", col_released: "Liberado em", tat: "laudado em {t}", col_doctor: "Médico responsável",
    status_pending: "Aguardando", status_in_progress: "Em laudo", status_reported: "Laudado", status_review: "Em revisão",
    act_review: "Revisar", returned: "Devolvido", sla_due: "Vence em {t}", sla_warn: "Vence em {t}", sla_late: "Atrasado {t}", sla_met: "No prazo", sla_missed: "Fora do prazo", sla_limit: "Prazo do laudo: {t}", crit_pending: "Crítico · sem confirmação", crit_acked: "Crítico · confirmado", opinion_for_me: "Pedem sua opinião", opinion_waiting: "2ª opinião pendente", opinion_done: "2ª opinião respondida",
    menu_log: "Log do exame", menu_assign: "Redistribuir exame", menu_take: "Assumir exame",
    as_title: "Redistribuir exame", as_current: "Com:", as_to: "Passar para", as_required: "Escolha o médico.",
    as_note: "Motivo", as_note_ph: "Ex.: férias, sobrecarga, subespecialidade…", as_confirm: "Redistribuir",
    as_logged: "A mudança fica registrada no log do exame.", as_queue: "Devolver à fila (sem médico)", as_load: "{n} em aberto",
    as_resident: "residente", toast_assigned: "{id} passou para {name}.", toast_queue: "{id} voltou para a fila.",
    toast_taken: "Você assumiu o exame {id}.", as_same: "Já está com este médico",
    prio_urgent: "Urgente", prio_routine: "Rotina",
    type_routine: "EEG de rotina", type_prolonged: "EEG prolongado", type_sleep: "EEG com sono", type_video: "Vídeo-EEG",
    act_pending: "Laudar", act_in_progress: "Continuar", act_reported: "Ver laudo", act_view: "Abrir",
    menu_open: "Abrir no visualizador", menu_questionnaire: "Ver questionário", menu_download: "Baixar arquivo EDF", menu_attach: "Anexar arquivo EDF", attach_sending: "Enviando o EDF de {id}…", attach_done: "Arquivo EDF anexado a {id}.", attach_invalid: "Arquivo inválido. Envie um EDF ou EDF+.", attach_failed: "Não foi possível enviar o arquivo.",
    menu_make_urgent: "Marcar como urgente", menu_make_routine: "Marcar como rotina",
    unassigned: "Não atribuído", years: "anos", channels: "canais",
    q_ok: "Questionário preenchido", edf_ok: "Arquivo EDF anexado: {name}", edf_missing: "Sem EDF", edf_missing_title: "Exame sem arquivo EDF anexado.", q_missing: "Questionário pendente",
    waiting: "há {t}",
    showing: "Mostrando {from}–{to} de {total} exames", showing_zero: "Nenhum exame",
    empty_title: "Nenhum exame encontrado", empty_desc: "Ajuste os filtros ou o termo de busca.",
    clinic_warn: "Dados da clínica incompletos", clinic_warn_desc: "Falta preencher: {list}. Esses dados saem no cabeçalho de todo laudo assinado.", clinic_warn_cta: "Completar dados", gap_cnpj: "CNPJ", gap_director: "responsável técnico (nome e CRM)",
    first_title: "Nenhum exame cadastrado ainda", first_desc: "Os exames cadastrados aparecem aqui, ordenados pelo prazo do laudo.",
    toast_prio: "Prioridade de {name} atualizada.",
    toast_generic: "{action}: {name}",
    menu_delete: "Excluir exame",
    del_title: "Excluir exame", del_reason: "Motivo da exclusão", del_reason_required: "Selecione um motivo para continuar.",
    del_note: "Observação", optional: "(opcional)", del_note_ph: "Detalhe o motivo, se quiser…",
    del_confirm: "Excluir exame", cancel: "Cancelar", close: "Fechar",
    del_warn_reported: "Este exame já tem laudo assinado. O laudo deixará de aparecer na worklist.",
    reason_duplicate: "Exame duplicado", reason_wrong_file: "Arquivo incorreto ou corrompido",
    reason_wrong_patient: "Paciente errado", reason_cancelled: "Exame cancelado / não realizado",
    reason_quality: "Qualidade técnica insuficiente", reason_other: "Outro motivo",
    toast_deleted: "Exame {id} de {name} excluído.",
    theme_toggle: "Alternar tema claro/escuro",
    ex_btn: "Exportar", ex_csv: "Planilha (CSV)", ex_pdf: "PDF", ex_empty: "Nenhum exame para exportar.",
    ex_generated: "Gerado em {t} · {n} exames", ex_mrn: "Prontuário", ex_type: "Tipo", ex_received: "Recebido em", ex_released: "Laudado em",
  },
  en: {
    nav_section_main: "Workflow", nav_section_system: "System",
    nav_dashboard: "Dashboard", nav_patients: "Patients", nav_worklist: "Worklist", nav_new: "New exam", nav_templates: "Report templates", nav_phrases: "Phrase templates", nav_settings: "Settings", nav_assistant: "AI assistant",
    role_doctor: "Physician",
    title: "Worklist", subtitle: "Clinic EEG exam queue, sorted by report deadline.",
    fl_btn: "Filters", fl_title: "Filters", fl_today: "Today", fl_7d: "Last 7 days", fl_30d: "Last 30 days",
    fl_from: "From", fl_to: "To", fl_period: "Period", fl_by_created: "Created date", fl_by_released: "Released date", fl_released_hint: "Shows reported exams only.", fl_doctor_all: "All physicians", fl_type_all: "All types", fl_reset: "Clear all", fl_apply: "Apply filters",
    fl_range_err: "Start date can't be after end date.",
    new_exam: "New exam", search_ph: "Search patient, ID or exam…",
    tab_all: "All", tab_pending: "Pending", tab_in_progress: "In review", tab_reported: "Reported",
    f_priority_all: "Priority: all", f_type_all: "Type: all",
    sort_urgent: "Urgent first", sort_oldest: "Oldest first", sort_newest: "Newest first",
    clear: "Clear filters",
    col_patient: "Patient", col_exam: "Exam", col_priority: "Priority", col_status: "Status",
    col_due: "Deadline", reported_at: "reported {t}", received_at: "received {t}", q_all: "All", q_mine: "Mine", q_urgent: "Urgent", q_pending: "Waiting", q_review: "In review", q_opinion: "My opinion requested",
    col_received: "Received", col_released: "Released", tat: "reported in {t}", col_doctor: "Assigned physician",
    status_pending: "Pending", status_in_progress: "In progress", status_reported: "Reported", status_review: "Awaiting review",
    act_review: "Review", returned: "Returned", sla_due: "Due in {t}", sla_warn: "Due in {t}", sla_late: "Overdue {t}", sla_met: "On time", sla_missed: "Late", sla_limit: "Report deadline: {t}", crit_pending: "Critical · not confirmed", crit_acked: "Critical · confirmed", opinion_for_me: "Your opinion requested", opinion_waiting: "2nd opinion pending", opinion_done: "2nd opinion answered",
    menu_log: "Exam log", menu_assign: "Reassign exam", menu_take: "Take exam",
    as_title: "Reassign exam", as_current: "Assigned to:", as_to: "Assign to", as_required: "Choose a physician.",
    as_note: "Reason", as_note_ph: "E.g. vacation, workload, subspecialty…", as_confirm: "Reassign",
    as_logged: "The change is recorded in the exam log.", as_queue: "Return to queue (no physician)", as_load: "{n} open",
    as_resident: "resident", toast_assigned: "{id} assigned to {name}.", toast_queue: "{id} returned to the queue.",
    toast_taken: "You took exam {id}.", as_same: "Already assigned to this physician",
    prio_urgent: "Urgent", prio_routine: "Routine",
    type_routine: "Routine EEG", type_prolonged: "Prolonged EEG", type_sleep: "Sleep EEG", type_video: "Video-EEG",
    act_pending: "Report", act_in_progress: "Continue", act_reported: "View report", act_view: "Open",
    menu_open: "Open in viewer", menu_questionnaire: "View questionnaire", menu_download: "Download EDF file", menu_attach: "Attach EDF file", attach_sending: "Uploading the EDF for {id}…", attach_done: "EDF file attached to {id}.", attach_invalid: "Invalid file. Upload an EDF or EDF+ file.", attach_failed: "Could not upload the file.",
    menu_make_urgent: "Mark as urgent", menu_make_routine: "Mark as routine",
    unassigned: "Unassigned", years: "y/o", channels: "channels",
    q_ok: "Questionnaire completed", edf_ok: "EDF file attached: {name}", edf_missing: "No EDF", edf_missing_title: "Exam without an EDF file attached.", q_missing: "Questionnaire missing",
    waiting: "{t} ago",
    showing: "Showing {from}–{to} of {total} exams", showing_zero: "No exams",
    empty_title: "No exams found", empty_desc: "Adjust the filters or the search term.",
    clinic_warn: "Clinic details incomplete", clinic_warn_desc: "Still missing: {list}. These details go in the header of every signed report.", clinic_warn_cta: "Complete details", gap_cnpj: "CNPJ", gap_director: "medical director (name and CRM)",
    first_title: "No exams yet", first_desc: "Registered exams show up here, sorted by report due time.",
    toast_prio: "Priority updated for {name}.",
    toast_generic: "{action}: {name}",
    menu_delete: "Delete exam",
    del_title: "Delete exam", del_reason: "Reason for deletion", del_reason_required: "Select a reason to continue.",
    del_note: "Note", optional: "(optional)", del_note_ph: "Add details, if you want…",
    del_confirm: "Delete exam", cancel: "Cancel", close: "Close",
    del_warn_reported: "This exam already has a signed report. The report will no longer appear in the worklist.",
    reason_duplicate: "Duplicate exam", reason_wrong_file: "Wrong or corrupted file",
    reason_wrong_patient: "Wrong patient", reason_cancelled: "Exam cancelled / not performed",
    reason_quality: "Insufficient technical quality", reason_other: "Other reason",
    toast_deleted: "Exam {id} for {name} deleted.",
    theme_toggle: "Toggle light/dark theme",
    ex_btn: "Export", ex_csv: "Spreadsheet (CSV)", ex_pdf: "PDF", ex_empty: "No exams to export.",
    ex_generated: "Generated on {t} · {n} exams", ex_mrn: "Record no.", ex_type: "Type", ex_received: "Received", ex_released: "Reported",
  },
};

/* ========================= Dados (data.js) ========================= */
// Fila atual: exemplos fictícios + exames criados, laudos assinados e exclusões
const exams = NeuroData.loadExams();

// Exames excluídos (exclusão lógica: guarda motivo, observação, quem e quando)
const DELETED_KEY = "neuroopen-exams-deleted";
const deletedExams = JSON.parse(NeuroStore.getItem(DELETED_KEY) || "{}");
const DELETE_REASONS = ["duplicate", "wrong_file", "wrong_patient", "cancelled", "quality", "other"];

// Abre o exame: "Laudado" vai para o laudo final; os demais, para o visualizador
function openExam(e) {
  sessionStorage.setItem("neuroopen-current-exam", JSON.stringify(e));
  const page = e.status === "reported" ? "/report" : "/viewer";
  location.href = `${page}?id=${encodeURIComponent(e.id)}`;
}

const PAGE_SIZE = 8;
const NOW = Date.now();
// filtros avançados (modal "Filtros")
function emptyAdv() { return { field: "created", from: "", to: "", priority: "", type: "", doctor: "", status: [] }; }
const advCount = (a) => [a.from || a.to, a.priority, a.type, a.doctor, a.status.length].filter(Boolean).length;
const dayStart = (v) => new Date(v + "T00:00").getTime();
const inRange = (ts, from, to) => (!from || ts >= dayStart(from)) && (!to || ts < dayStart(to) + 86400000);
const state = { lang: NeuroStore.getItem("neuroopen-lang") || "pt", search: "", sort: null, page: 1, adv: emptyAdv(), quick: "all" };

const $ = (s) => document.querySelector(s);
const t = (key, vars = {}) =>
  (I18N[state.lang][key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
const locale = () => (state.lang === "pt" ? "pt-BR" : "en-US");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function fmtDuration(min) {
  if (min < 60) return `${min} min`;
  if (min < 1440) {
    const h = Math.floor(min / 60), m = min % 60;
    return m ? `${h} h ${m} min` : `${h} h`;
  }
  const d = Math.floor(min / 1440);
  return state.lang === "pt" ? `${d} ${d > 1 ? "dias" : "dia"}` : `${d} ${d > 1 ? "days" : "day"}`;
}
const fmtClock = (min) =>
  new Intl.DateTimeFormat(locale(), { hour: "2-digit", minute: "2-digit" }).format(new Date(NOW - min * 60000));
const fmtDay = (min) =>
  new Intl.DateTimeFormat(locale(), { day: "2-digit", month: "short" }).format(new Date(NOW - min * 60000));
// data completa: 04/12/2026 07:33
const fmtDateTime = (min) =>
  new Intl.DateTimeFormat(locale(), { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })
    .format(new Date(NOW - min * 60000)).replace(",", "");
const initials = (name) => name.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

/* ========================= Estilos de badges ========================= */
const STATUS_STYLE = {
  pending:     { cls: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300",           dot: "bg-amber-500" },
  in_progress: { cls: "border-blue-200 bg-primary-soft text-primary dark:border-blue-500/30 dark:text-blue-300",                                    dot: "bg-primary" },
  review:      { cls: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300",     dot: "bg-violet-500" },
  reported:    { cls: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300", dot: "bg-emerald-500" },
};
const PRIORITY_STYLE = {
  urgent:  { cls: "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300", icon: "triangle-alert" },
  routine: { cls: "border-border bg-muted text-muted-foreground", icon: null },
};
const TYPE_ICON = { routine: "activity", prolonged: "timer", sleep: "moon", video: "video" };

/* ========================= Filtro e ordenação ========================= */
function baseFiltered() {
  const q = norm(state.search.trim());
  return exams.filter((e) => {
    const a = state.adv;
    if (a.priority && e.priority !== a.priority) return false;
    if (a.type && e.type !== a.type) return false;
    if (a.from || a.to) {
      if (a.field === "released") {
        if (e.status !== "reported" || e.reportedMin == null) return false;
        if (!inRange(NOW - e.reportedMin * 60000, a.from, a.to)) return false;
      } else if (!inRange(NOW - e.receivedMin * 60000, a.from, a.to)) return false;
    }
    if (a.doctor === "__none" ? e.doctor : a.doctor && e.doctor !== a.doctor) return false;
    if (a.status.length && !a.status.includes(e.status)) return false;
    if (q) {
      const hay = norm([e.patient, e.mrn, e.id, t("type_" + e.type), e.device].join(" "));
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

const STATUS_ORDER = { pending: 0, review: 1, in_progress: 2, reported: 3 };
// atalhos de filtro acima da tabela (somam com a busca e o modal "Filtros")
const meName = () => window.NeuroSession?.user()?.name;
const QUICK = {
  all: () => true,
  mine: (e) => [e.doctor, e.review?.author, e.review?.reviewer].includes(meName()) && e.status !== "reported",
  urgent: (e) => e.priority === "urgent" && e.status !== "reported",
  pending: (e) => e.status === "pending",
  review: (e) => e.status === "review",
  opinion: (e) => (e.opinions || []).some((o) => o.to === meName() && !o.answeredAt),
};
function renderQuick(base) {
  const doc = isDoctor();
  const keys = ["all", ...(doc ? ["mine"] : []), "urgent", "pending", "review", ...(doc ? ["opinion"] : [])];
  $("#quick").innerHTML = keys.map((k) => {
    const n = base.filter(QUICK[k]).length;
    if (k === "opinion" && !n && state.quick !== k) return "";
    return `<button type="button" class="qf" data-quick="${k}" data-on="${state.quick === k}" data-hot="${(k === "urgent" || k === "opinion") && n > 0 && state.quick !== k}">${t("q_" + k)}<span class="qf-n">${n}</span></button>`;
  }).join("");
}
function sorted(list) {
  const arr = [...list];
  if (state.sort) {
    // valor de cada coluna; vazios (sem médico, sem liberação) sempre no fim
    const val = {
      patient: (e) => norm(e.patient), exam: (e) => norm(t("type_" + e.type)), doctor: (e) => e.doctor ? norm(e.doctor) : null,
      priority: (e) => (e.priority === "urgent" ? 0 : 1), status: (e) => STATUS_ORDER[e.status],
      received: (e) => -e.receivedMin, due: (e) => (e.status === "reported" ? null : NeuroData.slaOf(e).left),
    }[state.sort.key];
    const dir = state.sort.dir === "asc" ? 1 : -1;
    return arr.sort((a, b) => {
      const x = val(a), y = val(b);
      if (x == null || y == null) return x == null && y == null ? 0 : x == null ? 1 : -1;
      return (x < y ? -1 : x > y ? 1 : 0) * dir || b.receivedMin - a.receivedMin;
    });
  }
  // padrão: em aberto primeiro, pelo tempo que falta para o prazo; laudados no fim, do mais recente
  arr.sort((a, b) => {
    const ra = a.status === "reported", rb = b.status === "reported";
    if (ra !== rb) return ra ? 1 : -1;
    if (ra) return (a.reportedMin ?? 1e9) - (b.reportedMin ?? 1e9);
    return NeuroData.slaOf(a).left - NeuroData.slaOf(b).left;
  });
  return arr;
}

/* ========================= Render: textos estáticos ========================= */
// coordenador: avisa enquanto CNPJ ou responsável técnico estiverem vazios
function renderClinicWarn() {
  const gaps = NeuroData.isCoordinator(myName()) ? NeuroData.clinicGaps() : [];
  const el = document.getElementById("clinic-warn");
  el.classList.toggle("hidden", !gaps.length);
  el.classList.toggle("flex", !!gaps.length);
  el.innerHTML = gaps.length ? `
    <i data-lucide="building-2" class="mt-0.5 h-4 w-4 shrink-0"></i>
    <div class="min-w-0 flex-1">
      <p class="font-medium">${t("clinic_warn")}</p>
      <p class="mt-0.5 text-[13px]">${esc(t("clinic_warn_desc", { list: gaps.map((g) => t("gap_" + g)).join(", ") }))}</p>
    </div>
    <a href="/settings#clinica" class="btn btn-outline btn-sm shrink-0 self-center">${t("clinic_warn_cta")}</a>` : "";
}
function renderStatic() {
  renderClinicWarn();
  document.documentElement.lang = locale();
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
    el.setAttribute("aria-label", el.title);
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    const active = b.dataset.lang === state.lang;
    b.className = "lang-btn rounded px-2.5 py-1 transition-colors " +
      (active ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground");
  });

}

/* ========================= Render: linhas ========================= */
// prazo do laudo (SLA por tipo e prioridade, data.js)
function waitClass(e) {
  if (e.status === "reported") return "text-muted-foreground";
  const st = NeuroData.slaOf(e).state;
  return st === "late" ? "text-red-600 dark:text-red-400 font-medium" : st === "warn" ? "text-amber-600 dark:text-amber-400 font-medium" : "text-muted-foreground";
}
function slaHtml(e) {
  const s = NeuroData.slaOf(e);
  if (s.done) return `<p class="flex items-center gap-1 text-xs ${s.state === "met" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}"><i data-lucide="${s.state === "met" ? "check" : "alarm-clock-off"}" class="h-3 w-3"></i>${t(s.state === "met" ? "sla_met" : "sla_missed")}</p>`;
  if (s.state === "ok") return `<p class="text-xs text-muted-foreground" title="${t("sla_limit", { t: fmtDuration(s.limit) })}">${t("sla_due", { t: fmtDuration(s.left) })}</p>`;
  return `<span class="badge mt-1 ${s.state === "late" ? "border-red-300 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300" : "border-amber-200 bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}" title="${t("sla_limit", { t: fmtDuration(s.limit) })}"><i data-lucide="${s.state === "late" ? "alarm-clock-off" : "alarm-clock"}" class="h-3 w-3"></i>${s.state === "late" ? t("sla_late", { t: fmtDuration(-s.left) }) : t("sla_warn", { t: fmtDuration(s.left) })}</span>`;
}

// coluna "Prazo": quanto falta (ou quanto passou); laudados mostram se saíram no prazo
function dueHtml(e) {
  const s = NeuroData.slaOf(e), lim = `title="${t("sla_limit", { t: fmtDuration(s.limit) })}"`;
  if (s.done) {
    const at = e.reportedMin != null ? `<p class="text-xs text-muted-foreground">${t("reported_at", { t: NeuroData.whenHtml(NOW - e.reportedMin * 60000, state.lang) })}</p>` : "";
    return `<p class="flex items-center gap-1 text-sm ${s.state === "met" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}" ${lim}><i data-lucide="${s.state === "met" ? "check" : "alarm-clock-off"}" class="h-3.5 w-3.5"></i>${t(s.state === "met" ? "sla_met" : "sla_missed")}</p>${at}`;
  }
  const rec = `<p class="mt-1 text-xs text-muted-foreground">${t("received_at", { t: NeuroData.whenHtml(NOW - e.receivedMin * 60000, state.lang) })}</p>`;
  if (s.state === "ok") return `<p class="text-sm" ${lim}>${t("sla_due", { t: fmtDuration(s.left) })}</p>${rec}`;
  const late = s.state === "late";
  return `<span class="badge ${late ? "border-red-300 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300" : "border-amber-200 bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"} text-[13px]" ${lim}><i data-lucide="${late ? "alarm-clock-off" : "alarm-clock"}" class="h-3.5 w-3.5"></i>${late ? t("sla_late", { t: fmtDuration(-s.left) }) : t("sla_warn", { t: fmtDuration(s.left) })}</span>${rec}`;
}

function rowHtml(e) {
  const st = STATUS_STYLE[e.status];
  const pr = PRIORITY_STYLE[e.priority];
  const urgentOpen = e.priority === "urgent" && e.status !== "reported";
  // Recepção e técnico não laudam: só abrem o exame para consulta
  const clinic = !isDoctor() && e.status !== "reported";
  const me = window.NeuroSession?.user()?.name;
  const reviewMine = e.status === "review" && e.review?.reviewer === me;
  const actionCls = urgentOpen && !clinic ? "btn-primary" : "btn-outline";
  const actionIcon = clinic ? "eye" : { pending: "pen-line", in_progress: "arrow-right", review: "user-round-check", reported: "file-check" }[e.status];
  // segunda opinião: pedida a mim (destaque) ou pedida por alguém neste exame
  const opMine = (e.opinions || []).filter((o) => o.to === me && !o.answeredAt).length;
  const opOpen = (e.opinions || []).filter((o) => !o.answeredAt).length;
  const opDone = (e.opinions || []).filter((o) => o.answeredAt).length;
  const opBadge = opMine ? `<span class="badge mt-1 border-violet-300 bg-violet-600 text-white"><i data-lucide="message-circle-question" class="h-3 w-3"></i>${t("opinion_for_me")}</span>`
    : opOpen ? `<span class="badge mt-1 border-violet-200 text-violet-700 dark:text-violet-300"><i data-lucide="message-circle-question" class="h-3 w-3"></i>${t("opinion_waiting")}</span>`
    : opDone ? `<span class="badge mt-1 border-border text-muted-foreground"><i data-lucide="message-circle-reply" class="h-3 w-3"></i>${t("opinion_done")}</span>` : "";

  return `
    <tr class="group cursor-pointer border-b border-border last:border-0 transition-colors hover:bg-primary-soft/40" data-row="${e.id}">
      <td class="relative px-4 py-3">
        ${urgentOpen ? '<span class="absolute inset-y-2 left-0 w-0.5 rounded-full bg-red-500"></span>' : ""}
        <div class="flex items-center gap-3">
          <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary">${initials(e.patient)}</div>
          <div class="min-w-0">
            <p class="truncate font-medium">${esc(e.patient)}</p>
            <p class="truncate text-xs text-muted-foreground">${e.age} ${t("years")} · ${e.sex} · ${e.mrn}</p>
          </div>
        </div>
      </td>
      <td class="px-4 py-3">
        <div class="flex items-center gap-2">
          <i data-lucide="${TYPE_ICON[e.type]}" class="h-4 w-4 text-muted-foreground"></i>
          <span class="whitespace-nowrap font-medium">${t("type_" + e.type)}</span>
          <span title="${t(e.questionnaire ? "q_ok" : "q_missing")}" class="${e.questionnaire ? "text-emerald-500" : "text-amber-500"}">
            <i data-lucide="${e.questionnaire ? "clipboard-check" : "clipboard-x"}" class="h-3.5 w-3.5"></i>
          </span>
          ${e.edf
            ? `<span title="${esc(t("edf_ok", { name: decodeURIComponent(e.edf.split("/").pop()) }))}" class="text-emerald-500" data-edf="ok"><i data-lucide="audio-waveform" class="h-3.5 w-3.5"></i></span>`
            : `<span title="${t("edf_missing_title")}" class="badge border-amber-200 bg-amber-50 px-1.5 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300" data-edf="missing"><i data-lucide="file-x" class="h-3 w-3"></i>${t("edf_missing")}</span>`}
        </div>
        <p class="mt-0.5 whitespace-nowrap pl-6 text-xs text-muted-foreground">${e.edf ? `${esc(e.duration)} · ${e.channels} ${t("channels")}` : "—"}</p>
        <p class="max-w-[190px] truncate pl-6 text-xs text-muted-foreground" title="${esc(e.device || "")}">${esc(e.device || "—")}</p>
      </td>
      <td class="px-4 py-3">
        <div class="flex flex-col items-start gap-1">
          ${e.priority === "urgent" ? `<span class="badge ${pr.cls}"><i data-lucide="${pr.icon}" class="h-3 w-3"></i>${t("prio_urgent")}</span>` : ""}
          <span class="badge ${st.cls}"><span class="h-1.5 w-1.5 rounded-full ${st.dot}"></span>${t("status_" + e.status)}</span>
          ${e.review?.status === "returned" && e.status !== "reported" ? `<span class="badge mt-1 border-amber-200 text-amber-700 dark:text-amber-300"><i data-lucide="undo-2" class="h-3 w-3"></i>${t("returned")}</span>` : ""}
          ${opBadge}
          ${e.critical ? `<span class="badge mt-1 ${e.critical.ack ? "border-amber-200 text-amber-700 dark:text-amber-300" : "border-red-300 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300"}" title="${esc(e.critical.note)}"><i data-lucide="${e.critical.ack ? "shield-check" : "siren"}" class="h-3 w-3"></i>${t(e.critical.ack ? "crit_acked" : "crit_pending")}</span>` : ""}
        </div>
      </td>
      <td class="px-4 py-3 whitespace-nowrap">${dueHtml(e)}</td>
      <td class="px-4 py-3 whitespace-nowrap" data-label="${esc(t("col_doctor"))}">
        ${e.review && e.status !== "reported"
          ? `<p>${esc(e.review.author)}</p><p class="flex items-center gap-1 text-xs text-muted-foreground"><i data-lucide="corner-down-right" class="h-3 w-3"></i>${esc(e.review.reviewer)}</p>`
          : e.doctor
          ? `<span>${esc(e.doctor)}</span>`
          : `<span class="text-muted-foreground italic">${t("unassigned")}</span>`}
      </td>
      <td class="sticky-actions px-4 py-3">
        <div class="flex items-center justify-end gap-1">
          <button class="btn btn-sm ${actionCls}" data-open="${e.id}">
            <i data-lucide="${actionIcon}" class="h-3.5 w-3.5"></i>${clinic ? t("act_view") : t("act_" + e.status)}
          </button>
          <button class="btn btn-ghost btn-icon text-muted-foreground" data-menu="${e.id}" aria-label="Mais ações">
            <i data-lucide="ellipsis" class="h-4 w-4"></i>
          </button>
        </div>
      </td>
    </tr>`;
}

function emptyHtml() {
  const first = !exams.length;
  return `
    <tr><td colspan="6" class="px-4 py-16 text-center">
      <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <i data-lucide="${first ? "inbox" : "search-x"}" class="h-5 w-5"></i>
      </div>
      <p class="mt-3 font-medium">${t(first ? "first_title" : "empty_title")}</p>
      <p class="mt-1 text-sm text-muted-foreground">${t(first ? "first_desc" : "empty_desc")}</p>
      ${first && canRegister() ? `<a href="/exams/new" class="btn btn-primary mt-4"><i data-lucide="plus" class="h-4 w-4"></i>${t("new_exam")}</a>` : ""}
    </td></tr>`;
}

/* ========================= Render: paginação ========================= */
function renderPager(total) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  state.page = Math.min(state.page, pages);
  const from = total ? (state.page - 1) * PAGE_SIZE + 1 : 0;
  const to = Math.min(state.page * PAGE_SIZE, total);
  $("#showing").textContent = total ? t("showing", { from, to, total }) : t("showing_zero");

  let html = `<button class="btn btn-outline btn-icon" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""} aria-label="Anterior"><i data-lucide="chevron-left" class="h-4 w-4"></i></button>`;
  for (let p = 1; p <= pages; p++) {
    html += `<button class="btn btn-icon ${p === state.page ? "btn-outline border-primary text-primary" : "btn-ghost"}" data-page="${p}">${p}</button>`;
  }
  html += `<button class="btn btn-outline btn-icon" data-page="${state.page + 1}" ${state.page === pages ? "disabled" : ""} aria-label="Próxima"><i data-lucide="chevron-right" class="h-4 w-4"></i></button>`;
  $("#pager").innerHTML = html;
}

/* ========================= Render principal ========================= */
const visibleExams = (base = baseFiltered()) => sorted(base.filter(QUICK[state.quick] || QUICK.all));

function render() {
  const base = baseFiltered();
  renderQuick(base);
  const list = visibleExams(base);
  // seta no cabeçalho ordenado
  document.querySelectorAll("[data-sort]").forEach((b) => {
    const on = state.sort ? state.sort.key === b.dataset.sort : b.dataset.sort === "due";
    const dir = state.sort ? state.sort.dir : "asc";
    b.dataset.on = on;
    b.querySelector(".sort-ic").innerHTML = `<i data-lucide="${on ? (dir === "asc" ? "arrow-up" : "arrow-down") : "chevrons-up-down"}" class="h-3.5 w-3.5 ${on ? "" : "opacity-40"}"></i>`;
  });
  renderPager(list.length);
  const pageItems = list.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);
  $("#rows").innerHTML = pageItems.length ? pageItems.map(rowHtml).join("") : emptyHtml();

  const n = advCount(state.adv);
  $("#fl-count").textContent = n; $("#fl-count").classList.toggle("hidden", !n);
  const filtersOn = state.search || n || state.sort || state.quick !== "all";
  $("#clear").classList.toggle("hidden", !filtersOn);
  lucide.createIcons();
}

/* ========================= Exportar ========================= */
function toggleExport(open = $("#ex-menu").classList.contains("hidden")) {
  $("#ex-menu").classList.toggle("hidden", !open);
  $("#ex-open").setAttribute("aria-expanded", String(open));
}

function dueText(e) {
  const s = NeuroData.slaOf(e);
  if (s.done) return t(s.state === "met" ? "sla_met" : "sla_missed");
  return s.left < 0 ? t("sla_late", { t: fmtDuration(-s.left) }) : t("sla_due", { t: fmtDuration(s.left) });
}

function exportTable() {
  const head = [t("col_exam"), t("col_patient"), t("ex_mrn"), t("ex_type"), t("col_priority"), t("col_status"), t("col_doctor"), t("ex_received"), t("col_due"), t("ex_released")];
  const rows = visibleExams().map((e) => [
    e.id, e.patient, e.mrn, t("type_" + e.type), t("prio_" + e.priority), t("status_" + e.status),
    e.doctor || t("unassigned"), fmtDateTime(e.receivedMin), dueText(e), e.reportedMin != null ? fmtDateTime(e.reportedMin) : "",
  ]);
  return { head, rows };
}

function downloadFile(content, type, name) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportCsv({ head, rows }, name) {
  const sep = state.lang === "pt" ? ";" : ",";
  const cell = (value) => {
    const text = /^[=+\-@\t\r]/.test(String(value)) ? "'" + value : String(value);
    return /["\r\n]/.test(text) || text.includes(sep) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const csv = [head, ...rows].map((row) => row.map(cell).join(sep)).join("\r\n");
  downloadFile("\uFEFF" + csv, "text/csv;charset=utf-8", name + ".csv");
}

function exportPdf({ head, rows }, name) {
  const clinic = NeuroData.loadClinic()?.name || "";
  const generated = new Intl.DateTimeFormat(locale(), { dateStyle: "short", timeStyle: "short" }).format(new Date());
  const html = `<!DOCTYPE html><html lang="${locale()}"><head><meta charset="utf-8"><title>${esc(name)}</title><style>
    @page { size: A4 landscape; margin: 12mm; }
    body { font: 9pt/1.35 system-ui, -apple-system, "Segoe UI", sans-serif; color: #0f172a; margin: 0; }
    h1 { font-size: 14pt; margin: 0; } p { margin: 2pt 0 10pt; color: #475569; }
    table { width: 100%; border-collapse: collapse; }
    th { background: #f1f5f9; text-align: left; font-weight: 600; }
    th, td { border: 0.5pt solid #cbd5e1; padding: 3pt 5pt; vertical-align: top; }
    tr { break-inside: avoid; } thead { display: table-header-group; }
  </style></head><body>
    <h1>Worklist${clinic ? " · " + esc(clinic) : ""}</h1>
    <p>${esc(t("ex_generated", { t: generated, n: rows.length }))}</p>
    <table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>
  </body></html>`;
  const frame = Object.assign(document.createElement("iframe"), { srcdoc: html, title: name });
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
  frame.addEventListener("load", () => {
    const title = document.title;
    document.title = name;
    frame.contentWindow.addEventListener("afterprint", () => { document.title = title; frame.remove(); });
    frame.contentWindow.focus();
    frame.contentWindow.print();
  }, { once: true });
  document.body.append(frame);
}

function exportWorklist(format) {
  const table = exportTable();
  if (!table.rows.length) { toast(t("ex_empty")); return; }
  const name = `worklist-${isoDay(new Date())}`;
  if (format === "csv") exportCsv(table, name); else exportPdf(table, name);
}

/* ========================= Toast ========================= */
function toast(msg, icon = "info") {
  const el = document.createElement("div");
  el.className = "card flex items-center gap-3 px-4 py-3 text-sm shadow-lg transition-all duration-300 translate-y-2 opacity-0";
  el.innerHTML = `<i data-lucide="${icon}" class="h-4 w-4 text-primary"></i><span>${esc(msg)}</span>`;
  $("#toasts").appendChild(el);
  lucide.createIcons();
  requestAnimationFrame(() => el.classList.remove("translate-y-2", "opacity-0"));
  setTimeout(() => {
    el.classList.add("opacity-0");
    setTimeout(() => el.remove(), 300);
  }, 2600);
}

/* ========================= Menu de ações ========================= */
const menu = $("#menu");
let menuExamId = null;

function openMenu(btn, id) {
  const e = exams.find((x) => x.id === id);
  menuExamId = id;
  const item = (action, icon, label) =>
    `<button class="menu-item" data-menu-action="${action}"><i data-lucide="${icon}" class="h-4 w-4 text-muted-foreground"></i>${label}</button>`;
  menu.innerHTML =
    item("open", "monitor", t("menu_open")) +
    item("questionnaire", "clipboard-list", t("menu_questionnaire")) +
    (e.edf ? item("download", "download", t("menu_download")) : canRegister() ? item("attach", "file-up", t("menu_attach")) : "") +
    (canSeeLog() ? item("log", "scroll-text", t("menu_log")) : "") +
    (canTake(e) ? item("take", "hand", t("menu_take")) : "") +
    (canAssign(e) ? item("assign", "arrow-left-right", t("menu_assign")) : "") +
    `<div class="-mx-1 my-1 h-px bg-border"></div>` +
    (e.priority === "urgent"
      ? item("priority", "flag-off", t("menu_make_routine"))
      : item("priority", "flag", t("menu_make_urgent"))) +
    `<div class="-mx-1 my-1 h-px bg-border"></div>` +
    `<button class="menu-item menu-item-danger" data-menu-action="delete"><i data-lucide="trash-2" class="h-4 w-4"></i>${t("menu_delete")}</button>`;
  lucide.createIcons();

  const r = btn.getBoundingClientRect();
  menu.classList.remove("hidden");
  const mh = menu.offsetHeight;
  const top = r.bottom + 4 + mh > window.innerHeight ? r.top - mh - 4 : r.bottom + 4;
  menu.style.top = `${top}px`;
  menu.style.left = `${Math.max(8, r.right - menu.offsetWidth)}px`;
}
const closeMenu = () => { menu.classList.add("hidden"); menuExamId = null; };

/* ========================= Atribuir / redistribuir ========================= */
const myName = () => window.NeuroSession?.user()?.name || "";
const isDoctor = () => (window.NeuroSession?.user()?.profile || "doctor") === "doctor";
const isOpen = (e) => e.status === "pending" || e.status === "in_progress";
// permissões do perfil (data.js ROLES): a recepção não vê o log do exame
const roleOf = () => ({ doctor: "doctor", technician: "technician" })[window.NeuroSession?.user()?.profile] || "reception";
const canSeeLog = () => NeuroData.ROLES[roleOf()].perms.includes("log");
const canRegister = () => !window.NeuroSession?.user()?.resident && NeuroData.ROLES[roleOf()].perms.includes("exams");
function attachEdf(e) {
  const input = Object.assign(document.createElement("input"), { type: "file", accept: ".edf,.EDF" });
  input.addEventListener("change", async () => {
    const file = input.files[0];
    if (!file) return;
    toast(t("attach_sending", { id: e.id }), "file-up");
    const body = new FormData();
    body.append("file", file);
    const res = await fetch(`/api/exams/${encodeURIComponent(e.id)}/files`, {
      method: "POST", body,
      headers: { Accept: "application/json", "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').content },
    });
    if (!res.ok) { toast(t(res.status === 422 ? "attach_invalid" : "attach_failed"), "circle-alert"); return; }
    const { url, channels, duration } = await res.json();
    Object.assign(e, { edf: url, channels, duration });
    render();
    toast(t("attach_done", { id: e.id }), "file-check");
  });
  input.click();
}
// coordenador redistribui qualquer exame em aberto; médico (não residente) assume exame sem dono
const canAssign = (e) => isOpen(e) && NeuroData.isCoordinator(myName());
const canTake = (e) => isOpen(e) && isDoctor() && !window.NeuroSession?.user()?.resident && !e.doctor;
const escA = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const asModal = $("#as-modal");
let asExam = null;

function assignTo(e, doctor, note, action = "reassigned") {
  const from = e.doctor || t("unassigned");
  NeuroData.assignExam(e.id, doctor);
  e.doctor = doctor || null;
  NeuroData.logAction(e.id, action, action === "assigned" ? "" : `${from} → ${doctor || t("unassigned")}${note ? " · " + note : ""}`);
  render();
}
function openAssign(e) {
  asExam = e;
  $("#as-exam").textContent = `${e.id} · ${e.patient} · ${t("type_" + e.type)}`;
  $("#as-from").textContent = e.doctor || t("unassigned");
  const load = (n) => exams.filter((x) => x.doctor === n && isOpen(x)).length;
  const docs = NeuroData.loadUsers().filter((u) => u.role === "doctor" && u.active);
  $("#as-doctors").innerHTML = docs.map((u) => `
    <label class="reason-opt ${u.name === e.doctor ? "opacity-50" : ""}">
      <input type="radio" name="as-doc" value="${escA(u.name)}" ${u.name === e.doctor ? "disabled" : ""}>
      <span class="flex flex-1 items-center justify-between gap-2"><span>${escA(u.name)}${u.resident ? ` <span class="text-xs text-muted-foreground">· ${t("as_resident")}</span>` : ""}</span>
      <span class="text-xs text-muted-foreground">${u.name === e.doctor ? t("as_same") : t("as_load", { n: load(u.name) })}</span></span>
    </label>`).join("") + (e.doctor ? `
    <label class="reason-opt"><input type="radio" name="as-doc" value=""><span class="text-muted-foreground">${t("as_queue")}</span></label>` : "");
  $("#as-note").value = "";
  $("#as-error").classList.add("hidden");
  asModal.classList.replace("hidden", "flex");
  lucide.createIcons();
}
const closeAssign = () => { asModal.classList.replace("flex", "hidden"); asExam = null; };
$("#as-doctors").addEventListener("change", () => $("#as-error").classList.add("hidden"));
$("#as-confirm").addEventListener("click", () => {
  const sel = $("#as-doctors input:checked");
  if (!sel) { $("#as-error").classList.remove("hidden"); return; }
  const e = asExam, to = sel.value;
  assignTo(e, to, $("#as-note").value.trim());
  closeAssign();
  toast(to ? t("toast_assigned", { id: e.id, name: to }) : t("toast_queue", { id: e.id }), "arrow-left-right");
});
asModal.addEventListener("mousedown", (ev) => { if (ev.target === asModal) closeAssign(); });
asModal.addEventListener("click", (ev) => { if (ev.target.closest("[data-as-close]")) closeAssign(); });

/* ========================= Excluir exame ========================= */
const delModal = $("#del-modal");
let delExamId = null;

function openDelete(e) {
  delExamId = e.id;
  $("#del-exam").textContent = `${e.id} · ${e.patient} · ${t("type_" + e.type)}`;
  $("#del-warn").classList.toggle("hidden", e.status !== "reported");
  $("#del-warn").classList.toggle("flex", e.status === "reported");
  $("#del-reasons").innerHTML = DELETE_REASONS.map((r) =>
    `<label class="reason-opt"><input type="radio" name="del-reason" value="${r}"><span>${t("reason_" + r)}</span></label>`).join("");
  $("#del-note").value = "";
  $("#del-count").textContent = "0/500";
  setDelError(false);
  delModal.classList.replace("hidden", "flex");
  lucide.createIcons();
  $("#del-reasons input").focus();
}
function closeDelete() { delModal.classList.replace("flex", "hidden"); delExamId = null; }
function setDelError(on) {
  $("#del-error").classList.toggle("hidden", !on);
  $("#del-reasons-wrap").dataset.invalid = on;
}
function confirmDelete() {
  const reason = $("#del-reasons input:checked")?.value;
  if (!reason) { setDelError(true); return; }
  const i = exams.findIndex((x) => x.id === delExamId);
  const e = exams[i];
  deletedExams[e.id] = {
    reason, note: $("#del-note").value.trim() || null,
    deletedBy: myName(), deletedAt: Date.now(),
    exam: { id: e.id, patient: e.patient, mrn: e.mrn, type: e.type, status: e.status },
  };
  NeuroStore.setItem(DELETED_KEY, JSON.stringify(deletedExams));
  exams.splice(i, 1);
  closeDelete();
  const total = baseFiltered().length;
  state.page = Math.min(state.page, Math.max(1, Math.ceil(total / PAGE_SIZE)));
  render();
  toast(t("toast_deleted", { id: e.id, name: e.patient }), "trash-2");
}

$("#del-confirm").addEventListener("click", confirmDelete);
$("#del-reasons").addEventListener("change", () => setDelError(false));
$("#del-note").addEventListener("input", (ev) => ($("#del-count").textContent = `${ev.target.value.length}/500`));
delModal.addEventListener("mousedown", (ev) => { if (ev.target === delModal) closeDelete(); });
delModal.addEventListener("click", (ev) => { if (ev.target.closest("[data-del-close]")) closeDelete(); });

/* ========================= Eventos ========================= */
document.addEventListener("click", (ev) => {
  const target = ev.target;
  if (!target.closest("#ex-wrap")) toggleExport(false);
  const exportBtn = target.closest("[data-export]");
  if (exportBtn) { toggleExport(false); exportWorklist(exportBtn.dataset.export); return; }
  if (target.closest("#ex-open")) { toggleExport(); return; }

  const langBtn = target.closest("[data-lang]");
  if (langBtn) { state.lang = langBtn.dataset.lang; NeuroStore.setItem("neuroopen-lang", state.lang); renderStatic(); render(); return; }


  const qf = target.closest("[data-quick]");
  if (qf) { state.quick = qf.dataset.quick; state.page = 1; render(); return; }
  const sortBtn = target.closest("[data-sort]");
  if (sortBtn) {
    // 1º clique: ordem natural da coluna · 2º: inverte · 3º: volta à triagem padrão
    const k = sortBtn.dataset.sort, first = ["received", "released"].includes(k) ? "desc" : "asc";
    const cur = state.sort?.key === k ? state.sort.dir : null;
    state.sort = !cur ? { key: k, dir: first } : cur === first ? { key: k, dir: first === "asc" ? "desc" : "asc" } : null;
    state.page = 1; render(); return;
  }

  const pageBtn = target.closest("[data-page]");
  if (pageBtn && !pageBtn.disabled) { state.page = Number(pageBtn.dataset.page); render(); return; }

  const menuAction = target.closest("[data-menu-action]");
  if (menuAction) {
    const e = exams.find((x) => x.id === menuExamId);
    const action = menuAction.dataset.menuAction;
    closeMenu();
    if (action === "priority") {
      e.priority = e.priority === "urgent" ? "routine" : "urgent";
      render();
      toast(t("toast_prio", { name: e.patient }), "flag");
    } else if (action === "log") {
      NeuroLog.open(e.id);
    } else if (action === "assign") {
      openAssign(e);
    } else if (action === "take") {
      assignTo(e, myName(), "", "assigned");
      toast(t("toast_taken", { id: e.id }), "hand");
    } else if (action === "open") {
      openExam(e);
    } else if (action === "delete") {
      openDelete(e);
    } else if (action === "attach") {
      attachEdf(e);
    } else if (action === "download") {
      const a = Object.assign(document.createElement("a"), { href: e.edf, download: "" });
      a.click();
    } else {
      toast(t("toast_generic", { action: t("menu_" + action), name: e.patient }), "clipboard-list");
    }
    return;
  }

  const menuBtn = target.closest("[data-menu]");
  if (menuBtn) {
    ev.stopPropagation();
    if (menuExamId === menuBtn.dataset.menu) closeMenu();
    else openMenu(menuBtn, menuBtn.dataset.menu);
    return;
  }
  if (!target.closest("#menu")) closeMenu();

  const row = target.closest("[data-row]");
  if (row) {
    openExam(exams.find((x) => x.id === row.dataset.row));
  }
});

$("#theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  NeuroStore.setItem("neuroopen-theme", dark ? "dark" : "light");
});

document.addEventListener("keydown", (ev) => {
  if (ev.key !== "Escape") return;
  toggleExport(false);
  if (delModal.classList.contains("flex")) closeDelete(); else closeMenu();
});
window.addEventListener("scroll", closeMenu, true);
window.addEventListener("resize", closeMenu);

$("#search").addEventListener("input", (ev) => { state.search = ev.target.value; state.page = 1; render(); });
$("#clear").addEventListener("click", () => {
  Object.assign(state, { search: "", sort: null, page: 1, adv: emptyAdv(), quick: "all" });
  $("#search").value = "";
  renderStatic(); render();
});

/* ========================= Modal: filtros ========================= */
const flModal = $("#fl-modal");
let draft = emptyAdv();
const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function openFilters() {
  draft = { ...state.adv, status: [...state.adv.status] };
  const doctors = [...new Set(exams.map((e) => e.doctor).filter(Boolean))].sort();
  $("#fl-doctor").innerHTML = [["", t("fl_doctor_all")], ["__none", t("unassigned")], ...doctors.map((d) => [d, d])]
    .map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("");
  $("#fl-type").innerHTML = [["", t("fl_type_all")], ...["routine", "prolonged", "sleep", "video"].map((k) => [k, t("type_" + k)])]
    .map(([v, l]) => `<option value="${v}">${l}</option>`).join("");
  renderFilters();
  flModal.classList.replace("hidden", "flex");
}
const closeFilters = () => flModal.classList.replace("flex", "hidden");
function renderFilters() {
  ["field", "from", "to"].forEach((k) => ($("#fl-" + k).value = draft[k]));
  $("#fl-released-hint").classList.toggle("hidden", draft.field !== "released");
  $("#fl-doctor").value = draft.doctor;
  $("#fl-type").value = draft.type;
  document.querySelectorAll("[data-fl-prio]").forEach((b) => (b.dataset.on = draft.priority === b.dataset.flPrio));
  document.querySelectorAll("[data-fl-status]").forEach((b) => (b.dataset.on = draft.status.includes(b.dataset.flStatus)));
  const today = isoDay(new Date(NOW));
  document.querySelectorAll("[data-fl-preset]").forEach((b) => {
    const d = new Date(NOW); d.setDate(d.getDate() - +b.dataset.flPreset);
    b.dataset.on = draft.from === isoDay(d) && draft.to === today;
  });
  $("#fl-error").classList.add("hidden");
}
$("#fl-open").addEventListener("click", openFilters);
flModal.addEventListener("mousedown", (ev) => { if (ev.target === flModal) closeFilters(); });
flModal.addEventListener("input", (ev) => {
  const k = ev.target.id.replace("fl-", "");
  if (k in draft && k !== "status") { draft[k] = ev.target.value; renderFilters(); }
});
flModal.addEventListener("click", (ev) => {
  if (ev.target.closest("[data-fl-close]")) { closeFilters(); return; }
  const pb = ev.target.closest("[data-fl-prio]");
  if (pb) { draft.priority = draft.priority === pb.dataset.flPrio ? "" : pb.dataset.flPrio; renderFilters(); return; }
  const st = ev.target.closest("[data-fl-status]");
  if (st) { const k = st.dataset.flStatus; draft.status = draft.status.includes(k) ? draft.status.filter((x) => x !== k) : [...draft.status, k]; renderFilters(); return; }
  const pr = ev.target.closest("[data-fl-preset]");
  if (pr) {
    const d = new Date(NOW); d.setDate(d.getDate() - +pr.dataset.flPreset);
    const on = pr.dataset.on === "true";
    Object.assign(draft, on ? { from: "", to: "" } : { from: isoDay(d), to: isoDay(new Date(NOW)) });
    renderFilters();
  }
});
$("#fl-reset").addEventListener("click", () => { draft = emptyAdv(); renderFilters(); });
$("#fl-apply").addEventListener("click", () => {
  if (draft.from && draft.to && draft.from > draft.to) {
    $("#fl-error").classList.remove("hidden"); return;
  }
  state.adv = draft; state.page = 1;
  closeFilters(); render();
});
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && flModal.classList.contains("flex")) closeFilters(); });

renderStatic();
render();
