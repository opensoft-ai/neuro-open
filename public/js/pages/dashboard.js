/* ========================= i18n ========================= */
const I18N = {
  pt: {
    nav_section_main: "Fluxo", nav_section_system: "Sistema", nav_dashboard: "Dashboard", nav_patients: "Pacientes",
    nav_worklist: "Worklist", nav_new: "Novo exame", nav_templates: "Modelos de laudo", nav_phrases: "Modelos de frase", nav_settings: "Configurações", nav_assistant: "Assistente IA",
    role_doctor: "Médica", theme_toggle: "Alternar tema claro/escuro",
    title: "Dashboard", subtitle: "Visão geral da clínica · {date}",
    go_worklist: "Abrir worklist", new_exam: "Novo exame",
    stat_pending: "Aguardando laudo", stat_pending_sub: "Espera média de {t}",
    stat_urgent: "Urgentes na fila", stat_urgent_sub: "Priorize estes exames", stat_urgent_none: "Nenhum urgente agora",
    stat_progress: "Em laudo", stat_progress_sub: "Sendo analisados agora",
    stat_done: "Laudados hoje", stat_done_sub: "Últimas 24 horas",
    daily_title: "Exames recebidos", daily_total: "{n} exames · média de {avg}/dia",
    today: "Hoje", exams_n: "{n} exames", exam_1: "1 exame",
    type_title: "Por tipo de exame", period: "Últimos {n} dias", period_range: "{from} a {to}", fl_custom: "Personalizado", fl_from: "De", fl_to: "Até", fl_range_error: "Escolha as duas datas, com o início antes do fim, nos últimos 90 dias.",
    fl_btn: "Filtros", fl_title: "Filtros", fl_period: "Período", fl_days: "{n} dias", fl_priority: "Prioridade", fl_urgent: "Urgente", fl_routine: "Rotina",
    fl_type: "Tipo de exame", fl_type_all: "Todos os tipos", fl_reset: "Limpar filtros", fl_apply: "Aplicar", close: "Fechar",
    fl_hint: "O período vale para gráficos, prazo e produtividade. Tipo e prioridade valem também para a fila atual.",
    doctor_title: "Laudos por médico", tat: "Tempo médio até o laudo: {t}",
    urgent_title: "Urgentes aguardando", urgent_sub: "Ordenados pelo tempo de espera", see_all: "Ver na worklist",
    urgent_empty: "Nenhum exame urgente na fila.",
    status_pending: "Aguardando", status_in_progress: "Em laudo",
    act_pending: "Laudar", act_in_progress: "Continuar",
    type_routine: "EEG de rotina", type_prolonged: "EEG prolongado", type_sleep: "EEG com sono", type_video: "Vídeo-EEG",
    years: "anos", waiting: "há {t}", unassigned: "Não atribuído",
    sla_title: "Prazo do laudo", sla_edit: "Prazos", sla_rate: "dos laudos saíram no prazo", sla_of: "{a} de {b} laudos",
    prio_urgent: "Urgentes", prio_routine: "Rotina", sla_table: "Prazo por tipo", sla_cell: "{r} · urgente {u}",
    prod_title: "Produtividade por médico", prod_sub: "Laudos assinados e fila atual · {period}",
    col_doctor: "Médico", col_reports: "Laudos", col_per_day: "{n}/dia útil", col_avg: "Tempo médio", col_median: "mediana {t}",
    col_sla: "No prazo", col_open: "Em aberto", col_late: "{n} atrasado(s)", col_risk: "{n} perto do prazo",
    risk_title: "Prazo vencendo", risk_sub: "Exames em aberto perto ou além do prazo", risk_empty: "Nenhum exame perto do prazo.",
    sla_warn: "Vence em {t}", sla_late: "Atrasado {t}",
    sla_modal: "Prazos do laudo", sla_modal_sub: "Tempo máximo, em horas, entre o recebimento do exame e a assinatura do laudo. O alerta aparece com 75% do prazo.",
    col_type: "Tipo de exame", sla_reset: "Restaurar padrão", cancel: "Cancelar", save: "Salvar", hours: "h", err_hours: "Use de 1 a 720 horas.",
  },
  en: {
    nav_section_main: "Workflow", nav_section_system: "System", nav_dashboard: "Dashboard", nav_patients: "Patients",
    nav_worklist: "Worklist", nav_new: "New exam", nav_templates: "Report templates", nav_phrases: "Phrase templates", nav_settings: "Settings", nav_assistant: "AI assistant",
    role_doctor: "Physician", theme_toggle: "Toggle light/dark theme",
    title: "Dashboard", subtitle: "Clinic overview · {date}",
    go_worklist: "Open worklist", new_exam: "New exam",
    stat_pending: "Awaiting report", stat_pending_sub: "Average wait {t}",
    stat_urgent: "Urgent in queue", stat_urgent_sub: "Prioritize these exams", stat_urgent_none: "No urgent exams now",
    stat_progress: "In review", stat_progress_sub: "Being analyzed now",
    stat_done: "Reported today", stat_done_sub: "Last 24 hours",
    daily_title: "Exams received", daily_total: "{n} exams · {avg}/day on average",
    today: "Today", exams_n: "{n} exams", exam_1: "1 exam",
    type_title: "By exam type", period: "Last {n} days", period_range: "{from} to {to}", fl_custom: "Custom", fl_from: "From", fl_to: "To", fl_range_error: "Pick both dates, start before end, within the last 90 days.",
    fl_btn: "Filters", fl_title: "Filters", fl_period: "Period", fl_days: "{n} days", fl_priority: "Priority", fl_urgent: "Urgent", fl_routine: "Routine",
    fl_type: "Exam type", fl_type_all: "All types", fl_reset: "Clear filters", fl_apply: "Apply", close: "Close",
    fl_hint: "The period applies to charts, deadlines and productivity. Type and priority also apply to the current queue.",
    doctor_title: "Reports by physician", tat: "Average turnaround: {t}",
    urgent_title: "Urgent and waiting", urgent_sub: "Sorted by waiting time", see_all: "See in worklist",
    urgent_empty: "No urgent exams in the queue.",
    status_pending: "Pending", status_in_progress: "In review",
    act_pending: "Report", act_in_progress: "Continue",
    type_routine: "Routine EEG", type_prolonged: "Prolonged EEG", type_sleep: "Sleep EEG", type_video: "Video-EEG",
    years: "y/o", waiting: "{t} ago", unassigned: "Unassigned",
    sla_title: "Report deadline", sla_edit: "Deadlines", sla_rate: "of reports were on time", sla_of: "{a} of {b} reports",
    prio_urgent: "Urgent", prio_routine: "Routine", sla_table: "Deadline by type", sla_cell: "{r} · urgent {u}",
    prod_title: "Productivity by physician", prod_sub: "Reports signed and current queue · {period}",
    col_doctor: "Physician", col_reports: "Reports", col_per_day: "{n}/workday", col_avg: "Average time", col_median: "median {t}",
    col_sla: "On time", col_open: "Open", col_late: "{n} overdue", col_risk: "{n} near deadline",
    risk_title: "Deadlines due", risk_sub: "Open exams near or past the deadline", risk_empty: "No exams near the deadline.",
    sla_warn: "Due in {t}", sla_late: "Overdue {t}",
    sla_modal: "Report deadlines", sla_modal_sub: "Maximum time, in hours, from receiving the exam to signing the report. The alert shows at 75% of the deadline.",
    col_type: "Exam type", sla_reset: "Restore defaults", cancel: "Cancel", save: "Save", hours: "h", err_hours: "Use 1 to 720 hours.",
  },
};

/* ========================= Dados ========================= */
const exams = NeuroData.loadExams();     // fila atual
const past = NeuroData.history();
const NOW = Date.now();
const TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
const minSinceMidnight = Math.floor((NOW - TODAY.getTime()) / 60000);
const TYPES = ["routine", "prolonged", "sleep", "video"];
const TYPE_ICON = { routine: "activity", prolonged: "timer", sleep: "moon", video: "video" };

const DAY = 86400000;
const HISTORY_DAYS = 90;
const DEFAULT_FILTERS = { days: 30, from: "", to: "", type: "", priority: "" };
const state = { lang: NeuroStore.getItem("neuroopen-lang") || "pt", f: { ...DEFAULT_FILTERS } };
const $ = (s) => document.querySelector(s);
const t = (key, vars = {}) => (I18N[state.lang][key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
const locale = () => (state.lang === "pt" ? "pt-BR" : "en-US");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const initials = (name) => name.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
const matches = (e) => (!state.f.type || e.type === state.f.type) && (!state.f.priority || e.priority === state.f.priority);
const queue = () => exams.filter(matches);
const isoDay = (ms) => { const d = new Date(ms); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-"); };
const parseDay = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).getTime(); };
const rangeOf = (f) => (f.days ? { start: TODAY.getTime() - (f.days - 1) * DAY, end: TODAY.getTime() } : { start: parseDay(f.from), end: parseDay(f.to) });
const inPeriod = (ms) => { const { start, end } = rangeOf(state.f); return ms >= start && ms < end + DAY; };
const queueInPeriod = () => queue().filter((e) => inPeriod(e.receivedAt));
const pastInPeriod = () => past.filter((p) => matches(p) && inPeriod(p.day));
const periodText = () => {
  if (state.f.days) return t("period", { n: state.f.days });
  const fmt = new Intl.DateTimeFormat(locale(), { day: "2-digit", month: "2-digit" });
  const { start, end } = rangeOf(state.f);
  return t("period_range", { from: fmt.format(start), to: fmt.format(end) });
};
const nExams = (n) => (n === 1 ? t("exam_1") : t("exams_n", { n }));

function fmtDuration(min) {
  if (min < 60) return `${min} min`;
  if (min < 1440) { const h = Math.floor(min / 60), m = min % 60; return m ? `${h} h ${m} min` : `${h} h`; }
  const d = Math.floor(min / 1440);
  return state.lang === "pt" ? `${d} ${d > 1 ? "dias" : "dia"}` : `${d} ${d > 1 ? "days" : "day"}`;
}

function openExam(e) {
  sessionStorage.setItem("neuroopen-current-exam", JSON.stringify(e));
  location.href = `${e.status === "reported" ? "/report" : "/viewer"}?id=${encodeURIComponent(e.id)}`;
}

/* ========================= Textos estáticos ========================= */
function renderStatic() {
  document.documentElement.lang = locale();
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", el.title); });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.className = "lang-btn rounded px-2.5 py-1 transition-colors " +
      (b.dataset.lang === state.lang ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground");
  });
  document.querySelectorAll("[data-period]").forEach((el) => (el.textContent = periodText()));
  $("#prod-sub").textContent = t("prod_sub", { period: periodText() });
  $("#subtitle").textContent = t("subtitle", {
    date: new Intl.DateTimeFormat(locale(), { weekday: "long", day: "numeric", month: "long" }).format(new Date()),
  });
}

/* ========================= Indicadores ========================= */
function renderStats() {
  const exams = queue();
  const pending = exams.filter((e) => e.status === "pending");
  const urgent = exams.filter((e) => e.status !== "reported" && e.priority === "urgent");
  const progress = exams.filter((e) => e.status === "in_progress");
  const doneToday = exams.filter((e) => e.status === "reported" && e.reportedMin < 1440);
  const avgWait = pending.length ? Math.round(pending.reduce((s, e) => s + e.receivedMin, 0) / pending.length) : 0;

  const card = (icon, iconCls, label, value, sub, subCls = "text-muted-foreground") => `
    <div class="card p-5">
      <div class="flex items-start justify-between">
        <p class="text-sm font-medium text-muted-foreground">${label}</p>
        <div class="flex h-9 w-9 items-center justify-center rounded-lg ${iconCls}"><i data-lucide="${icon}" class="h-[18px] w-[18px]"></i></div>
      </div>
      <p class="mt-2 text-3xl font-semibold tracking-tight tabular-nums">${value}</p>
      <p class="mt-1 text-xs ${subCls}">${sub}</p>
    </div>`;

  $("#stats").innerHTML =
    card("inbox", "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400", t("stat_pending"), pending.length, t("stat_pending_sub", { t: fmtDuration(avgWait) })) +
    card("siren", "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400", t("stat_urgent"), urgent.length,
      urgent.length ? t("stat_urgent_sub") : t("stat_urgent_none"), urgent.length ? "font-medium text-red-600 dark:text-red-400" : "text-muted-foreground") +
    card("stethoscope", "bg-primary-soft text-primary dark:text-blue-300", t("stat_progress"), progress.length, t("stat_progress_sub")) +
    card("circle-check-big", "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400", t("stat_done"), doneToday.length, t("stat_done_sub"));
}

/* ========================= Gráfico: exames por dia (barras, 1 série) ========================= */
let dailyData = [];
function computeDaily() {
  const days = [];
  const list = queue(), history = pastInPeriod();
  const { start, end } = rangeOf(state.f);
  for (const day = new Date(start); day.getTime() <= end; day.setDate(day.getDate() + 1)) {
    const today = day.getTime() === TODAY.getTime();
    const n = today
      ? list.filter((e) => e.receivedMin <= minSinceMidnight).length
      : history.filter((p) => p.day === day.getTime()).length;
    days.push({ date: new Date(day), n, today });
  }
  return days;
}

function renderDaily() {
  dailyData = computeDaily();
  const box = $("#daily");
  const W = box.clientWidth, H = box.clientHeight;
  const padL = 28, padB = 22, padT = 6;
  const plotW = W - padL, plotH = H - padB - padT;
  const max = Math.max(...dailyData.map((d) => d.n));
  const step = max > 20 ? 10 : 5;
  const yMax = Math.max(step, Math.ceil(max / step) * step);
  const y = (v) => padT + plotH - (v / yMax) * plotH;
  const band = plotW / dailyData.length;
  const barW = Math.max(4, Math.min(28, band - Math.max(2, band * 0.35)));
  const fmtTick = new Intl.DateTimeFormat(locale(), { day: "2-digit", month: "2-digit" });

  let grid = "";
  for (let v = 0; v <= yMax; v += step) {
    grid += `<line x1="${padL}" x2="${W}" y1="${y(v)}" y2="${y(v)}" style="stroke:var(--border)" stroke-width="1" ${v ? 'stroke-dasharray="3 3"' : ""}/>
             <text x="${padL - 8}" y="${y(v) + 3.5}" text-anchor="end" font-size="11" style="fill:var(--muted-foreground)">${v}</text>`;
  }

  const bars = dailyData.map((d, i) => {
    const cx = padL + band * i + band / 2;
    const x = cx - barW / 2, top = y(d.n), h = Math.max(0, padT + plotH - top);
    const r = Math.min(4, barW / 2, h);
    // barra com cantos superiores arredondados, ancorada na linha de base
    const path = h > 0
      ? `M${x},${top + h} V${top + r} Q${x},${top} ${x + r},${top} H${x + barW - r} Q${x + barW},${top} ${x + barW},${top + r} V${top + h} Z`
      : "";
    const label = d.today ? t("today") : fmtTick.format(d.date);
    const showLabel = (dailyData.length - 1 - i) % Math.ceil(dailyData.length / 8) === 0;
    return `
      <g class="bar" data-i="${i}">
        <rect class="bar-bg" x="${padL + band * i}" y="${padT}" width="${band}" height="${plotH}" fill="transparent"/>
        <path d="${path}" style="fill:var(--primary)"/>
        ${showLabel ? `<text x="${cx}" y="${H - 6}" text-anchor="middle" font-size="11" style="fill:var(--muted-foreground)" ${d.today ? 'font-weight="600"' : ""}>${label}</text>` : ""}
      </g>`;
  }).join("");

  box.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="${esc(t("daily_title"))}">${grid}${bars}</svg>`;

  const total = dailyData.reduce((s, d) => s + d.n, 0);
  $("#daily-total").textContent = t("daily_total", { n: total, avg: (total / dailyData.length).toFixed(1).replace(".", state.lang === "pt" ? "," : ".") });
}

// hover: destaca a coluna e mostra o tooltip
const tip = $("#tip");
$("#daily").addEventListener("mousemove", (ev) => {
  const g = ev.target.closest(".bar");
  document.querySelectorAll("#daily .bar-bg").forEach((r) => r.setAttribute("style", ""));
  if (!g) { tip.classList.add("hidden"); return; }
  g.querySelector(".bar-bg").setAttribute("style", "fill:var(--muted)");
  const d = dailyData[+g.dataset.i];
  const date = new Intl.DateTimeFormat(locale(), { weekday: "short", day: "numeric", month: "short" }).format(d.date);
  tip.innerHTML = `<p class="text-muted-foreground">${d.today ? t("today") + " · " : ""}${date}</p><p class="mt-0.5 font-semibold tabular-nums">${nExams(d.n)}</p>`;
  tip.classList.remove("hidden");
  const x = Math.min(ev.clientX + 14, window.innerWidth - tip.offsetWidth - 8);
  tip.style.left = `${x}px`;
  tip.style.top = `${ev.clientY - tip.offsetHeight - 10}px`;
});
$("#daily").addEventListener("mouseleave", () => {
  tip.classList.add("hidden");
  document.querySelectorAll("#daily .bar-bg").forEach((r) => r.setAttribute("style", ""));
});

/* ========================= Barras horizontais (tipo / médico) ========================= */
const hbar = (label, icon, value, max, right, sub = "") => `
  <div title="${esc(label)}: ${value}">
    <div class="flex items-center justify-between gap-3 text-sm">
      <span class="flex min-w-0 items-center gap-2">${icon ? `<i data-lucide="${icon}" class="h-4 w-4 shrink-0 text-muted-foreground"></i>` : ""}<span class="truncate">${esc(label)}</span></span>
      <span class="shrink-0 tabular-nums text-muted-foreground"><span class="font-semibold text-foreground">${value}</span>${right ? ` · ${right}` : ""}</span>
    </div>
    <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
      <div class="h-full rounded-full bg-primary" style="width:${max ? (value / max) * 100 : 0}%"></div>
    </div>
    ${sub ? `<p class="mt-1 text-xs text-muted-foreground">${sub}</p>` : ""}
  </div>`;

function renderByType() {
  const all = [...pastInPeriod(), ...queueInPeriod()];
  const counts = TYPES.map((k) => ({ k, n: all.filter((e) => e.type === k).length }));
  const total = counts.reduce((s, c) => s + c.n, 0);
  const max = Math.max(...counts.map((c) => c.n));
  $("#by-type").innerHTML = counts
    .sort((a, b) => b.n - a.n)
    .map((c) => hbar(t("type_" + c.k), TYPE_ICON[c.k], c.n, max, `${total ? Math.round((c.n / total) * 100) : 0}%`))
    .join("");
}

/* ========================= Prazo do laudo (SLA) ========================= */
const signedInPeriod = () => [
  ...pastInPeriod().map((p) => ({ ...p, tat: p.tatMin })),
  ...queueInPeriod().filter((e) => e.status === "reported" && e.doctor).map((e) => ({ ...e, tat: Math.max(0, e.receivedMin - e.reportedMin) })),
].map((e) => ({ ...e, sla: NeuroData.slaOf(e) }));
const pctTone = (p) => (p >= 0.9 ? ["bg-emerald-500", "text-emerald-600 dark:text-emerald-400"] : p >= 0.75 ? ["bg-amber-500", "text-amber-600 dark:text-amber-400"] : ["bg-red-500", "text-red-600 dark:text-red-400"]);
const pctFmt = (p) => `${Math.round(p * 100)}%`;

function renderSla() {
  const all = signedInPeriod(), met = all.filter((e) => e.sla.state === "met").length, rate = all.length ? met / all.length : 1;
  const bar = (label, list) => {
    const r = list.length ? list.filter((e) => e.sla.state === "met").length / list.length : 1, [bg, tx] = pctTone(r);
    return `<div><div class="flex items-center justify-between text-sm"><span>${label}</span><span class="font-semibold tabular-nums ${tx}">${pctFmt(r)}</span></div>
      <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-muted"><div class="h-full rounded-full ${bg}" style="width:${r * 100}%"></div></div>
      <p class="mt-1 text-xs text-muted-foreground">${t("sla_of", { a: list.filter((e) => e.sla.state === "met").length, b: list.length })}</p></div>`;
  };
  const sla = NeuroData.loadSla(), h = (v) => `${v} ${t("hours")}`;
  $("#sla-box").innerHTML = `
    <p class="text-3xl font-semibold tracking-tight tabular-nums ${pctTone(rate)[1]}">${pctFmt(rate)}</p>
    <p class="text-xs text-muted-foreground">${t("sla_rate")} · ${t("sla_of", { a: met, b: all.length })}</p>
    <div class="mt-5 space-y-4">${bar(t("prio_urgent"), all.filter((e) => e.priority === "urgent"))}${bar(t("prio_routine"), all.filter((e) => e.priority !== "urgent"))}</div>
    <p class="mt-5 text-xs font-medium uppercase tracking-wide text-muted-foreground">${t("sla_table")}</p>
    <ul class="mt-2 space-y-1.5 text-sm">${TYPES.map((k) => `<li class="flex items-center justify-between gap-3"><span class="flex items-center gap-2"><i data-lucide="${TYPE_ICON[k]}" class="h-3.5 w-3.5 text-muted-foreground"></i>${t("type_" + k)}</span><span class="tabular-nums text-muted-foreground">${t("sla_cell", { r: h(sla[k].routine), u: h(sla[k].urgent) })}</span></li>`).join("")}</ul>`;
  const me = window.NeuroSession?.user()?.name;
  $("#sla-edit").classList.toggle("hidden", !NeuroData.isCoordinator(me));
}

function renderProd() {
  const all = signedInPeriod(), map = {};
  const row = (name) => (map[name] ||= { name, tats: [], met: 0, open: 0, late: 0, risk: 0 });
  all.forEach((e) => { const r = row(e.doctor); r.tats.push(e.tat); if (e.sla.state === "met") r.met++; });
  queue().filter((e) => e.status !== "reported" && e.doctor).forEach((e) => {
    const r = row(e.doctor), st = NeuroData.slaOf(e).state; r.open++; if (st === "late") r.late++; if (st === "warn") r.risk++;
  });
  const workdays = new Set(pastInPeriod().filter((p) => ![0, 6].includes(new Date(p.day).getDay())).map((p) => p.day)).size || 1;
  const rows = Object.values(map).sort((a, b) => b.tats.length - a.tats.length);
  const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  const th = (k, right) => `<th class="px-5 py-2.5 font-medium ${right ? "text-right" : "text-left"}">${t(k)}</th>`;
  $("#prod").innerHTML = `
    <table class="w-full text-sm">
      <thead class="bg-muted/50 text-xs text-muted-foreground"><tr>${th("col_doctor")}${th("col_reports", 1)}${th("col_avg", 1)}${th("col_sla", 1)}${th("col_open", 1)}</tr></thead>
      <tbody>${rows.map((r) => {
        const n = r.tats.length, avg = n ? Math.round(r.tats.reduce((a, b) => a + b, 0) / n) : 0, rate = n ? r.met / n : 1, [bg, tx] = pctTone(rate);
        return `<tr class="border-t border-border">
          <td class="px-5 py-3"><div class="flex items-center gap-3"><span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary">${initials(r.name.replace(/^Dra?\.\s*/, ""))}</span><span class="font-medium">${esc(r.name)}</span></div></td>
          <td class="px-5 py-3 text-right tabular-nums"><p class="font-semibold">${n}</p><p class="text-xs text-muted-foreground">${t("col_per_day", { n: (n / workdays).toFixed(1).replace(".", state.lang === "pt" ? "," : ".") })}</p></td>
          <td class="px-5 py-3 text-right tabular-nums"><p class="font-semibold">${n ? fmtDuration(avg) : "—"}</p><p class="text-xs text-muted-foreground">${n ? t("col_median", { t: fmtDuration(median(r.tats)) }) : ""}</p></td>
          <td class="px-5 py-3 text-right"><div class="ml-auto flex w-28 items-center justify-end gap-2"><div class="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"><div class="h-full rounded-full ${bg}" style="width:${n ? rate * 100 : 0}%"></div></div><span class="w-10 font-semibold tabular-nums ${tx}">${n ? pctFmt(rate) : "—"}</span></div></td>
          <td class="px-5 py-3 text-right tabular-nums"><p class="font-semibold">${r.open}</p>${r.late ? `<p class="text-xs font-medium text-red-600 dark:text-red-400">${t("col_late", { n: r.late })}</p>` : r.risk ? `<p class="text-xs font-medium text-amber-600 dark:text-amber-400">${t("col_risk", { n: r.risk })}</p>` : ""}</td>
        </tr>`; }).join("")}</tbody>
    </table>`;
}

function renderRisk() {
  const list = queue().filter((e) => e.status !== "reported").map((e) => ({ e, s: NeuroData.slaOf(e) }))
    .filter((x) => x.s.state === "warn" || x.s.state === "late").sort((a, b) => b.s.pct - a.s.pct);
  $("#risk-list").innerHTML = list.length ? list.map(({ e, s }) => `
    <div class="flex cursor-pointer items-center gap-3 border-b border-border px-5 py-3 last:border-0 hover:bg-accent/60" data-row="${e.id}">
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-medium">${esc(e.patient)}</p>
        <p class="truncate text-xs text-muted-foreground">${e.id} · ${t("type_" + e.type)} · ${e.doctor ? esc(e.doctor) : t("unassigned")}</p>
      </div>
      <span class="badge ${s.state === "late" ? "border-red-300 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300" : "border-amber-200 bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}"><i data-lucide="${s.state === "late" ? "alarm-clock-off" : "alarm-clock"}" class="h-3 w-3"></i>${s.state === "late" ? t("sla_late", { t: fmtDuration(-s.left) }) : t("sla_warn", { t: fmtDuration(s.left) })}</span>
    </div>`).join("")
    : `<div class="px-5 py-10 text-center text-sm text-muted-foreground"><i data-lucide="circle-check" class="mx-auto mb-2 h-5 w-5 text-emerald-500"></i>${t("risk_empty")}</div>`;
}

// edição dos prazos (só o médico coordenador)
function openSlaModal(sla = NeuroData.loadSla()) {
  const inp = (k, p) => `<input type="number" min="1" max="720" value="${sla[k][p]}" data-k="${k}" data-p="${p}" class="h-9 w-20 rounded-md border border-input bg-card px-2 text-right text-sm tabular-nums outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25">`;
  $("#sla-form").innerHTML = `
    <table class="w-full text-sm">
      <thead class="text-xs text-muted-foreground"><tr><th class="pb-2 text-left font-medium">${t("col_type")}</th><th class="pb-2 text-right font-medium">${t("prio_routine")} (${t("hours")})</th><th class="pb-2 text-right font-medium">${t("prio_urgent")} (${t("hours")})</th></tr></thead>
      <tbody>${TYPES.map((k) => `<tr class="border-t border-border"><td class="py-2">${t("type_" + k)}</td><td class="py-2 text-right">${inp(k, "routine")}</td><td class="py-2 text-right">${inp(k, "urgent")}</td></tr>`).join("")}</tbody>
    </table>
    <p id="sla-err" class="mt-2 hidden text-xs font-medium text-red-600"></p>`;
  $("#sla-modal").classList.replace("hidden", "flex");
}
$("#sla-edit").addEventListener("click", () => openSlaModal());
$("#sla-modal").addEventListener("click", (ev) => {
  const a = ev.target.closest("[data-sla]")?.dataset.sla;
  if (ev.target.id === "sla-modal" || a === "close") $("#sla-modal").classList.replace("flex", "hidden");
  if (a === "reset") openSlaModal(NeuroData.DEFAULT_SLA);
  if (a === "save") {
    const sla = NeuroData.loadSla(); let bad = false;
    document.querySelectorAll("#sla-form input").forEach((i) => { const v = +i.value; if (!(v >= 1 && v <= 720)) { bad = true; i.setAttribute("aria-invalid", "true"); } else sla[i.dataset.k][i.dataset.p] = v; });
    if (bad) { $("#sla-err").textContent = t("err_hours"); $("#sla-err").classList.remove("hidden"); return; }
    NeuroData.saveSla(sla); $("#sla-modal").classList.replace("flex", "hidden"); renderAll();
  }
});

/* ========================= Lista de urgentes ========================= */
function renderUrgent() {
  const list = queue()
    .filter((e) => e.status !== "reported" && e.priority === "urgent")
    .sort((a, b) => b.receivedMin - a.receivedMin);
  if (!list.length) {
    $("#urgent-list").innerHTML = `
      <div class="px-5 py-10 text-center text-sm text-muted-foreground">
        <i data-lucide="circle-check" class="mx-auto mb-2 h-5 w-5 text-emerald-500"></i>${t("urgent_empty")}
      </div>`;
    return;
  }
  const STATUS = {
    pending: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300",
    in_progress: "border-blue-200 bg-primary-soft text-primary dark:border-blue-500/30 dark:text-blue-300",
  };
  $("#urgent-list").innerHTML = list.map((e) => `
    <div class="flex cursor-pointer items-center gap-3 border-b border-border px-5 py-3 last:border-0 hover:bg-accent/60" data-row="${e.id}">
      <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-xs font-semibold text-red-600 dark:bg-red-500/10 dark:text-red-400">${initials(e.patient)}</span>
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-medium">${esc(e.patient)} <span class="font-normal text-muted-foreground">· ${e.age} ${t("years")}</span></p>
        <p class="truncate text-xs text-muted-foreground">${e.id} · ${t("type_" + e.type)} · ${e.doctor ? esc(e.doctor) : t("unassigned")}</p>
      </div>
      <span class="hidden items-center gap-1 text-xs font-medium text-red-600 tabular-nums sm:flex dark:text-red-400"><i data-lucide="clock" class="h-3.5 w-3.5"></i>${t("waiting", { t: fmtDuration(e.receivedMin) })}</span>
      <span class="badge ${STATUS[e.status]}">${t("status_" + e.status)}</span>
      <button class="btn btn-sm ${e.status === "pending" ? "btn-primary" : "btn-outline"}" data-row="${e.id}">${t("act_" + e.status)}</button>
    </div>`).join("");
}

/* ========================= Filtros ========================= */
const flModal = $("#fl-modal");
let draft = { ...state.f };
const filterCount = () => [state.f.days !== DEFAULT_FILTERS.days, state.f.type, state.f.priority].filter(Boolean).length;

function renderFilters() {
  document.querySelectorAll("[data-fl-days]").forEach((b) => {
    b.textContent = +b.dataset.flDays ? t("fl_days", { n: b.dataset.flDays }) : t("fl_custom");
    b.dataset.on = String(+b.dataset.flDays === draft.days);
  });
  document.querySelectorAll("[data-fl-prio]").forEach((b) => (b.dataset.on = String(b.dataset.flPrio === draft.priority)));
  $("#fl-type").innerHTML = ['<option value="">' + t("fl_type_all") + "</option>", ...TYPES.map((k) => `<option value="${k}">${t("type_" + k)}</option>`)].join("");
  $("#fl-type").value = draft.type;
  $("#fl-range").classList.toggle("hidden", draft.days !== 0); $("#fl-range").classList.toggle("grid", draft.days === 0);
  $("#fl-from").value = draft.from; $("#fl-to").value = draft.to;
  $("#fl-range-error").classList.add("hidden");
}
function validRange(f) {
  if (f.days) return true;
  if (!f.from || !f.to) return false;
  const start = parseDay(f.from), end = parseDay(f.to);
  return start <= end && start >= TODAY.getTime() - (HISTORY_DAYS - 1) * DAY && end <= TODAY.getTime();
}
function openFilters() { draft = { ...state.f }; renderFilters(); flModal.classList.replace("hidden", "flex"); }
const closeFilters = () => flModal.classList.replace("flex", "hidden");

$("#fl-open").addEventListener("click", openFilters);
$("#fl-type").addEventListener("change", (ev) => (draft.type = ev.target.value));
$("#fl-from").addEventListener("change", (ev) => (draft.from = ev.target.value));
$("#fl-to").addEventListener("change", (ev) => (draft.to = ev.target.value));
$("#fl-from").min = $("#fl-to").min = isoDay(TODAY.getTime() - (HISTORY_DAYS - 1) * DAY);
$("#fl-from").max = $("#fl-to").max = isoDay(TODAY.getTime());
flModal.addEventListener("click", (ev) => {
  if (ev.target === flModal || ev.target.closest("[data-fl-close]")) return closeFilters();
  const days = ev.target.closest("[data-fl-days]");
  if (days) {
    if (!+days.dataset.flDays && draft.days) {
      const { start, end } = rangeOf(draft);
      Object.assign(draft, { from: isoDay(start), to: isoDay(end) });
    }
    draft.days = +days.dataset.flDays; renderFilters(); return;
  }
  const prio = ev.target.closest("[data-fl-prio]");
  if (prio) { draft.priority = draft.priority === prio.dataset.flPrio ? "" : prio.dataset.flPrio; renderFilters(); return; }
  if (ev.target.closest("#fl-reset")) { draft = { ...DEFAULT_FILTERS }; renderFilters(); return; }
  if (ev.target.closest("#fl-apply")) {
    if (!validRange(draft)) return $("#fl-range-error").classList.remove("hidden");
    state.f = { ...draft }; closeFilters(); renderAll();
  }
});
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && flModal.classList.contains("flex")) closeFilters(); });

/* ========================= Render ========================= */
function renderAll() {
  const n = filterCount();
  $("#fl-count").textContent = n; $("#fl-count").classList.toggle("hidden", !n);
  renderStatic(); renderStats(); renderDaily(); renderByType(); renderSla(); renderProd(); renderRisk(); renderUrgent();
  lucide.createIcons();
}

document.addEventListener("click", (ev) => {
  const lang = ev.target.closest("[data-lang]");
  if (lang) { state.lang = lang.dataset.lang; NeuroStore.setItem("neuroopen-lang", state.lang); renderAll(); return; }
  const row = ev.target.closest("[data-row]");
  if (row) openExam(exams.find((e) => e.id === row.dataset.row));
});
$("#theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  NeuroStore.setItem("neuroopen-theme", dark ? "dark" : "light");
});
let rz; window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(renderDaily, 100); });

renderAll();
