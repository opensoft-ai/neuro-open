/* ========================= i18n ========================= */
const I18N = {
  pt: {
    nav_section_main: "Fluxo", nav_section_system: "Sistema", nav_dashboard: "Dashboard", nav_patients: "Pacientes", nav_worklist: "Worklist", nav_new: "Novo exame",
    nav_templates: "Modelos de laudo", nav_phrases: "Modelos de frase", nav_settings: "Configurações", nav_assistant: "Assistente IA", role_doctor: "Médica", theme_toggle: "Alternar tema claro/escuro",
    crumb: "Laudo {id}", back_to_worklist: "Voltar para a worklist", title: "Laudo liberado", signed: "Assinado",
    signed_line: "Assinado por {name} · {crm} · {date}",
    doc: "Documento", full: "Completo", anon: "Anonimizado",
    anon_hint: "Nome, prontuário e data de nascimento são removidos. Útil para ensino, pesquisa e segunda opinião.",
    download: "Baixar PDF", print_tip: "Na janela de impressão, escolha “Salvar como PDF”.",
    share: "Compartilhar", share_desc: "Link somente leitura para o paciente ou o médico solicitante.",
    copy: "Copiar link", copied: "Link copiado.", new_link: "Gerar novo",
    v_1: "Válido por 24 horas", v_7: "Válido por 7 dias", v_30: "Válido por 30 dias",
    expires: "Expira em {date}", link_new: "Novo link gerado. O anterior deixou de funcionar.",
    email: "Enviar por e-mail", email_ph: "nome@email.com", send: "Enviar",
    email_invalid: "Informe um e-mail válido.", email_opened: "Abrindo seu programa de e-mail…",
    history: "Histórico", code: "Código de verificação",
    ev_received: "Exame recebido", ev_signed: "Laudo assinado por {name}", ev_link: "Link de compartilhamento gerado",
    ev_download: "PDF baixado ({v})", ev_email: "Enviado para {to}",
    report_title: "Laudo de Eletroencefalograma", r_patient: "Paciente", r_age: "Idade", r_sex: "Sexo", r_mrn: "Prontuário",
    r_exam: "Exame", r_date: "Realizado em", years: "anos",
    sec_technical: "Dados técnicos", sec_description: "Descrição dos achados", sec_impression: "Impressão diagnóstica",
    normal: "Normal", abnormal: "Anormal",
    sex_M: "Masculino", sex_F: "Feminino", sex_O: "Outro",
    type_routine: "EEG de rotina", type_prolonged: "EEG prolongado", type_sleep: "EEG com sono", type_video: "Vídeo-EEG",
    anon_banner: "Versão anonimizada · dados de identificação removidos",
    signed_digital: "Assinado eletronicamente em {date}", verify: "Verificação: {code}",
    generated_by: "Documento gerado pelo NeuroOpen · software livre",
    director: "Responsável técnico", r_requester: "Médico solicitante", r_cid: "CID-10", r_insurance: "Convênio", r_card: "Carteirinha",
    r_tuss: "Procedimento (TUSS)", verify_at: "Confira em", open_verify: "Abrir página de verificação",
    demo_note: "Exemplo: nenhum laudo assinado foi encontrado para este exame.",
    p_author: "Elaborado por {name} (médico residente) e revisado por {reviewer}", log: "Log do exame", log_full: "Ver log completo do exame", edit_report: "Editar laudo",
    versions: "Versões e adendos", v_current: "Versão {n} · atual", v_old: "Versão {n} · substituída", v_view: "Ver", v_viewing: "Vendo",
    v_original: "Laudo original", v_by: "{name} · {date}", v_back: "Voltar para a versão atual",
    a_item: "Adendo {n}", version_badge: "Versão {n}",
    ev_addendum: "Adendo assinado por {name}", ev_version: "Versão {n} assinada por {name}",
    edit_title: "Editar laudo assinado", edit_desc: "O laudo assinado não é apagado. Escolha como registrar a alteração: tudo fica no histórico e no log do exame.",
    k_addendum: "Adendo", k_addendum_desc: "Acrescenta uma informação ao final. O texto original continua igual e o código de verificação não muda.",
    k_version: "Nova versão (retificação)", k_version_desc: "Corrige o texto do laudo. A versão atual fica guardada no histórico e o código antigo passa a avisar que foi substituído.",
    reason: "Motivo", reason_ph: "Explique por que o laudo está sendo alterado", err_reason: "Descreva o motivo (pelo menos 10 caracteres).",
    reasons: ["Erro de digitação", "Informação clínica nova", "Correção de achado", "Revisão do traçado", "Dados do pedido médico"],
    addendum_text: "Texto do adendo", addendum_ph: "Ex.: Após revisão do vídeo, o evento às 05:01 corresponde a…", err_text: "Escreva o texto do adendo.",
    version_text: "Texto da nova versão", version_hint: "Os adendos da versão atual já foram incluídos no texto. Revise antes de assinar.",
    err_vtext: "A nova versão está igual à atual. Faça a correção antes de assinar.",
    e_confirm: "Revisei a alteração e confirmo o conteúdo.", err_confirm: "Confirme que revisou a alteração.",
    sign_addendum: "Assinar adendo", sign_version: "Assinar nova versão", no_crm: "Sem CRM no perfil",
    saved_addendum: "Adendo assinado e anexado ao laudo.", saved_version: "Versão {n} assinada. A anterior ficou no histórico.",
    p_version_line: "Versão {n} · retifica a versão {prev} ({code}) · Motivo: {reason}",
    p_superseded: "Versão {n} substituída em {date} pela versão {cur}. Motivo: {reason}", p_superseded_mark: "Substituída",
    p_addenda: "Adendos", p_addendum_head: "Adendo {n} · {date} · {name}", p_addendum_reason: "Motivo: {reason}", p_addendum_code: "Verificação do adendo: {code}",
  },
  en: {
    nav_section_main: "Workflow", nav_section_system: "System", nav_dashboard: "Dashboard", nav_patients: "Patients", nav_worklist: "Worklist", nav_new: "New exam",
    nav_templates: "Report templates", nav_phrases: "Phrase templates", nav_settings: "Settings", nav_assistant: "AI assistant", role_doctor: "Physician", theme_toggle: "Toggle light/dark theme",
    crumb: "Report {id}", back_to_worklist: "Back to worklist", title: "Report released", signed: "Signed",
    signed_line: "Signed by {name} · {crm} · {date}",
    doc: "Document", full: "Full", anon: "Anonymized",
    anon_hint: "Name, record number and date of birth are removed. Useful for teaching, research and second opinions.",
    download: "Download PDF", print_tip: "In the print dialog, choose “Save as PDF”.",
    share: "Share", share_desc: "Read-only link for the patient or the referring physician.",
    copy: "Copy link", copied: "Link copied.", new_link: "Regenerate",
    v_1: "Valid for 24 hours", v_7: "Valid for 7 days", v_30: "Valid for 30 days",
    expires: "Expires on {date}", link_new: "New link generated. The previous one no longer works.",
    email: "Send by e-mail", email_ph: "name@email.com", send: "Send",
    email_invalid: "Enter a valid e-mail.", email_opened: "Opening your e-mail app…",
    history: "History", code: "Verification code",
    ev_received: "Exam received", ev_signed: "Report signed by {name}", ev_link: "Share link generated",
    ev_download: "PDF downloaded ({v})", ev_email: "Sent to {to}",
    report_title: "Electroencephalogram Report", r_patient: "Patient", r_age: "Age", r_sex: "Sex", r_mrn: "Record no.",
    r_exam: "Exam", r_date: "Performed on", years: "y/o",
    sec_technical: "Technical data", sec_description: "Description of findings", sec_impression: "Diagnostic impression",
    normal: "Normal", abnormal: "Abnormal",
    sex_M: "Male", sex_F: "Female", sex_O: "Other",
    type_routine: "Routine EEG", type_prolonged: "Prolonged EEG", type_sleep: "Sleep EEG", type_video: "Video-EEG",
    anon_banner: "Anonymized version · identifying data removed",
    signed_digital: "Electronically signed on {date}", verify: "Verification: {code}",
    generated_by: "Document generated by NeuroOpen · open-source software",
    director: "Medical director", r_requester: "Referring physician", r_cid: "ICD-10", r_insurance: "Insurance", r_card: "Card",
    r_tuss: "Procedure (TUSS)", verify_at: "Verify at", open_verify: "Open verification page",
    demo_note: "Sample: no signed report was found for this exam.",
    p_author: "Written by {name} (resident) and reviewed by {reviewer}", log: "Exam log", log_full: "View the full exam log", edit_report: "Edit report",
    versions: "Versions and addenda", v_current: "Version {n} · current", v_old: "Version {n} · superseded", v_view: "View", v_viewing: "Viewing",
    v_original: "Original report", v_by: "{name} · {date}", v_back: "Back to current version",
    a_item: "Addendum {n}", version_badge: "Version {n}",
    ev_addendum: "Addendum signed by {name}", ev_version: "Version {n} signed by {name}",
    edit_title: "Edit signed report", edit_desc: "A signed report is never deleted. Choose how to record the change: everything stays in the history and the exam log.",
    k_addendum: "Addendum", k_addendum_desc: "Adds information at the end. The original text stays the same and the verification code does not change.",
    k_version: "New version (amendment)", k_version_desc: "Corrects the report text. The current version is kept in the history and its code will show it was superseded.",
    reason: "Reason", reason_ph: "Explain why the report is being changed", err_reason: "Describe the reason (at least 10 characters).",
    reasons: ["Typo", "New clinical information", "Finding corrected", "Trace reviewed", "Order details"],
    addendum_text: "Addendum text", addendum_ph: "E.g. After reviewing the video, the event at 05:01 corresponds to…", err_text: "Write the addendum text.",
    version_text: "New version text", version_hint: "Addenda from the current version were merged into the text. Review before signing.",
    err_vtext: "The new version is identical to the current one. Make the correction before signing.",
    e_confirm: "I reviewed the change and confirm its content.", err_confirm: "Confirm that you reviewed the change.",
    sign_addendum: "Sign addendum", sign_version: "Sign new version", no_crm: "No license number in profile",
    saved_addendum: "Addendum signed and attached to the report.", saved_version: "Version {n} signed. The previous one is kept in the history.",
    p_version_line: "Version {n} · amends version {prev} ({code}) · Reason: {reason}",
    p_superseded: "Version {n} superseded on {date} by version {cur}. Reason: {reason}", p_superseded_mark: "Superseded",
    p_addenda: "Addenda", p_addendum_head: "Addendum {n} · {date} · {name}", p_addendum_reason: "Reason: {reason}", p_addendum_code: "Addendum verification: {code}",
  },
};

/* ========================= Dados ========================= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
let lang = NeuroStore.getItem("neuroopen-lang") || "pt";
const t = (k, v = {}) => (I18N[lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
const locale = () => (lang === "pt" ? "pt-BR" : "en-US");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDateTime = (ms) => new Intl.DateTimeFormat(locale(), { dateStyle: "medium", timeStyle: "short" }).format(new Date(ms));

const qid = new URLSearchParams(location.search).get("id");
const current = (() => { try { return JSON.parse(sessionStorage.getItem("neuroopen-current-exam") || "null"); } catch { return null; } })();
const examId = qid || current?.id;
const allReports = JSON.parse(NeuroStore.getItem("neuroopen-reports") || "{}");
let record = allReports[examId];
let isDemo = false;

if (!record) {
  location.replace(!qid && current?.id ? `/report?id=${encodeURIComponent(current.id)}` : "/worklist");
  throw new Error("report not found");
}
record.events = record.events || [];
record.version = record.version || 1;
record.history = record.history || [];   // versões substituídas (mais antiga primeiro)
record.addenda = record.addenda || [];   // adendos da versão atual
const exam = record.exam;
const order = NeuroData.orderOf(exam);
const clinic = { ...NeuroData.loadClinic(), ...(record.clinic || {}) };

// versão exibida na folha: null = a atual; número = uma versão antiga do histórico
let viewing = null;
const shown = () => (viewing ? record.history.find((v) => v.version === viewing) : record) || record;
// perfil do médico salvo no laudo no momento da assinatura (ou o perfil atual, para laudos antigos)
const doctorOf = (v) => ({ ...NeuroData.loadDoctor(v.signedBy), ...(v.doctor || {}) });
const codeOfShown = () => NeuroData.codeOf(shown().hash);
const urlFor = (code) => new URL(`/verify?c=${code}`, location.href).href;
const me = () => NeuroSession.user();

const state = { version: "full", validity: 7, token: null, expiresAt: null };

function persist(force = false) {
  if (isDemo && !force) return;
  const all = JSON.parse(NeuroStore.getItem("neuroopen-reports") || "{}");
  all[examId] = record;
  NeuroStore.setItem("neuroopen-reports", JSON.stringify(all));
}
const LOG_OF = { download: "downloaded", link: "link_created", email: "emailed" };
function addEvent(type, extra = {}) {
  record.events.push({ type, at: Date.now(), ...extra });
  if (LOG_OF[type]) NeuroData.logAction(exam.id, LOG_OF[type], extra.to || (extra.v ? t(extra.v === "anon" ? "anon" : "full") : ""));
  persist(); renderEvents();
}

/* ========================= Folha do laudo ========================= */
function paperHtml(anon) {
  const S = shown(), rep = S.report, doctor = doctorOf(S);
  const verifyCode = codeOfShown(), verifyUrl = urlFor(verifyCode);
  const prev = S.version > 1 ? record.history.find((v) => v.version === S.version - 1) : null;
  const para = (txt) => esc(txt).replace(/\n/g, "<br>");
  const field = (label, value) => `<div><dt class="text-[10px] uppercase tracking-wide text-slate-500">${label}</dt><dd class="font-medium text-slate-900">${value || "—"}</dd></div>`;
  const section = (title, body, extra = "") => body ? `
    <section class="mt-6">
      <h3 class="mb-2 flex items-center gap-2 border-b border-slate-200 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#1d64d8]">${title}${extra}</h3>
      <p class="text-[13px] leading-relaxed text-slate-800">${body}</p>
    </section>` : "";
  const concl = rep.conclusion
    ? `<span class="rounded-full px-2 py-0.5 text-[10px] font-semibold ${rep.conclusion === "normal" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}">${t(rep.conclusion)}</span>` : "";
  const name = anon ? exam.patient.split(" ").filter(Boolean).map((p) => p[0] + ".").join(" ") : exam.patient;
  const mrn = anon ? "ANON-" + S.hash.slice(-6).toUpperCase() : exam.mrn;
  const addenda = (S.addenda || []).map((a, i) => {
    const d = doctorOf(a);
    return `
      <div class="mt-3 rounded-md border border-amber-200 bg-amber-50/50 p-3">
        <p class="text-[11px] font-semibold text-amber-800">${t("p_addendum_head", { n: i + 1, date: fmtDateTime(a.signedAt), name: esc(d.name) })} · ${esc(NeuroData.crmOf(d) || a.crm)}</p>
        <p class="mt-0.5 text-[11px] text-amber-700">${t("p_addendum_reason", { reason: esc(a.reason) })}</p>
        <p class="mt-2 text-[13px] leading-relaxed text-slate-800">${para(a.text)}</p>
        <p class="mt-2 font-mono text-[10px] text-slate-400">${t("p_addendum_code", { code: NeuroData.codeOf(a.hash) })}</p>
      </div>`;
  }).join("");

  return `
    <article id="paper" class="relative mx-auto flex min-h-[1000px] w-full max-w-[760px] flex-col bg-white px-12 py-10 text-slate-900 shadow-lg ring-1 ring-slate-200/80">
      ${anon ? `<div class="-mx-12 -mt-10 mb-8 flex items-center justify-center gap-2 bg-amber-50 py-2 text-[11px] font-medium text-amber-800"><i data-lucide="eye-off" class="h-3.5 w-3.5"></i>${t("anon_banner")}</div>` : ""}
      ${viewing ? `
        <div class="${anon ? "-mt-6" : "-mt-10"} -mx-12 mb-8 flex items-center justify-center gap-2 bg-red-50 px-6 py-2 text-center text-[11px] font-medium text-red-800"><i data-lucide="history" class="h-3.5 w-3.5 shrink-0"></i>${t("p_superseded", { n: S.version, date: fmtDateTime(S.supersededAt), cur: S.supersededBy, reason: esc(S.supersedeReason) })}</div>
        <div class="pointer-events-none absolute inset-x-0 top-[40%] -rotate-[20deg] select-none text-center text-7xl font-bold uppercase tracking-widest text-red-600/10">${t("p_superseded_mark")}</div>` : ""}
      <header class="flex items-start justify-between gap-4 border-b-2 pb-5" style="border-color:${esc(clinic.color)}">
        <div class="flex items-center gap-3">
          ${clinic.logo
            ? `<img src="${esc(clinic.logo)}" alt="" class="h-12 max-w-[140px] object-contain" />`
            : `<div class="flex h-10 w-10 items-center justify-center rounded-lg text-white" style="background:${esc(clinic.color)}"><i data-lucide="brain" class="h-5 w-5"></i></div>`}
          <div class="leading-tight">
            <p class="text-[15px] font-semibold">${esc(clinic.name)}</p>
            <p class="text-[11px] text-slate-500">${esc([clinic.address, `${clinic.city} · ${clinic.uf}`, clinic.phone].filter(Boolean).join(" · "))}</p>
            <p class="text-[10px] text-slate-400">${esc([clinic.cnpj && `CNPJ ${clinic.cnpj}`, clinic.cnes && `CNES ${clinic.cnes}`].filter(Boolean).join(" · "))}</p>
          </div>
        </div>
        <div class="text-right text-[11px] leading-snug text-slate-500">
          <p class="font-mono">${esc(exam.id)}</p>
          ${clinic.showDirector && clinic.director?.name ? `<p class="mt-1 text-[10px]">${t("director")}: ${esc(clinic.director.name)} · ${esc(clinic.director.crm)}</p>` : ""}
        </div>
      </header>

      <h2 class="mt-7 text-center text-lg font-semibold tracking-tight">${t("report_title")}</h2>
      ${S.version > 1 && prev ? `<p class="mt-1 text-center text-[11px] text-slate-500">${t("p_version_line", { n: S.version, prev: prev.version, code: NeuroData.codeOf(prev.hash), reason: esc(S.reason) })}</p>` : ""}

      <dl class="mt-6 grid grid-cols-3 gap-x-6 gap-y-3 rounded-md bg-slate-50 p-4 text-[12.5px]">
        ${field(t("r_patient"), esc(name))}
        ${field(t("r_age"), `${exam.age} ${t("years")}`)}
        ${field(t("r_sex"), t("sex_" + exam.sex))}
        ${field(t("r_exam"), t("type_" + exam.type))}
        ${field(t("r_date"), fmtDateTime(exam.examDate))}
        ${field(t("r_mrn"), esc(mrn))}
      </dl>

      <dl class="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 rounded-md border border-slate-200 p-4 text-[12.5px]">
        ${field(t("r_requester"), esc([order.requester?.name, order.requester?.crm].filter(Boolean).join(" · ")))}
        ${field(t("r_cid"), esc([order.cid?.code, order.cid?.label].filter(Boolean).join(" · ")))}
        ${field(t("r_insurance"), esc(anon ? order.insurance?.name : [order.insurance?.name, order.insurance?.plan, order.insurance?.card && `${t("r_card")} ${order.insurance.card}`].filter(Boolean).join(" · ")))}
        ${field(t("r_tuss"), esc([order.tuss?.code, order.tuss?.label].filter(Boolean).join(" · ")))}
      </dl>

      ${rep.html ? `<div class="rb mt-6">${rep.html}</div>` : `
      ${section(t("sec_technical"), para(rep.technical))}
      ${section(t("sec_description"), para(rep.description))}
      ${section(t("sec_impression"), `<span class="font-medium text-slate-900">${para(rep.impression)}</span>`, concl)}`}

      ${addenda ? `<section class="mt-7"><h3 class="mb-1 border-b border-slate-200 pb-1 text-[11px] font-semibold uppercase tracking-wider text-amber-700">${t("p_addenda")}</h3>${addenda}</section>` : ""}

      <footer class="mt-auto pt-14">
        <div class="flex items-end justify-between gap-6">
          <div class="flex items-end gap-3">
            ${clinic.showQr ? `<div class="h-[72px] w-[72px] shrink-0 [&_svg]:h-full [&_svg]:w-full">${qrSvg(verifyUrl)}</div>` : ""}
            <div class="max-w-[300px] text-[10px] leading-relaxed text-slate-400">
              <p>${t("signed_digital", { date: fmtDateTime(S.signedAt) })}</p>
              ${S.author && S.author !== doctor.name ? `<p class="text-slate-500">${t("p_author", { name: esc(S.author), reviewer: esc(doctor.name) })}</p>` : ""}
              <p class="font-mono text-slate-500">${t("verify", { code: verifyCode })}</p>
              <p>${t("verify_at")} ${esc(location.protocol === "file:" ? "/verify" : verifyUrl.replace(/^https?:\/\//, "").replace(/\?.*$/, ""))}</p>
              ${clinic.footerNote ? `<p class="mt-1">${esc(clinic.footerNote)}</p>` : ""}
              <p>${t("generated_by")}</p>
            </div>
          </div>
          <div class="w-60 shrink-0 text-center">
            ${doctor.signature
              ? `<img src="${esc(doctor.signature)}" alt="" class="mx-auto h-14 max-w-full object-contain" />`
              : `<p class="font-serif text-xl italic" style="color:${esc(clinic.color)}">${esc(doctor.name)}</p>`}
            <div class="mt-1 border-t border-slate-300 pt-1.5 text-[11px] leading-snug text-slate-600">
              <p class="font-semibold text-slate-800">${esc(doctor.name)}</p>
              <p>${esc([NeuroData.crmOf(doctor) || S.crm, doctor.rqe && `RQE ${doctor.rqe}`].filter(Boolean).join(" · "))}</p>
              ${doctor.specialty ? `<p>${esc(doctor.specialty)}${doctor.area ? ` · ${esc(doctor.area)}` : ""}</p>` : ""}
            </div>
          </div>
        </div>
      </footer>
    </article>`;
}

/** QR code (SVG) apontando para a página pública de verificação. */
function qrSvg(text) {
  if (typeof qrcode !== "function") return "";
  const qr = qrcode(0, "M"); qr.addData(text); qr.make();
  return qr.createSvgTag({ cellSize: 2, margin: 0, scalable: true });
}

/* ========================= Compartilhamento ========================= */
const randomToken = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => (b % 36).toString(36)).join("");
function newLink(log = true) {
  state.token = randomToken();
  state.expiresAt = Date.now() + state.validity * 86400000;
  if (log) addEvent("link");
  renderShare();
}
const shareUrl = () => `https://laudos.example.com/l/${state.token}${state.version === "anon" ? "?v=anon" : ""}`;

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
  document.title = `${t("crumb", { id: exam.id })} · NeuroOpen`;
  const cd = doctorOf(record);
  $("#signed-line").textContent = t("signed_line", { name: cd.name, crm: NeuroData.crmOf(cd) || record.crm, date: NeuroData.fmtShort(record.signedAt, lang) });
  $("#signed-line").title = `${NeuroData.credentialsOf(cd) || record.crm} · ${NeuroData.fmtFull(record.signedAt, lang)}`;
  $("#version-badge").textContent = t("version_badge", { n: record.version });
  $("#version-badge").classList.toggle("hidden", record.version < 2);
  $("#sign-edit-label").textContent = editKind === "version" ? t("sign_version") : t("sign_addendum");
  $("#validity").innerHTML = [1, 7, 30].map((d) => `<option value="${d}" ${d === state.validity ? "selected" : ""}>${t("v_" + d)}</option>`).join("");
  $("#code").textContent = codeOfShown();
  $("#hash").textContent = "SHA-256 · " + shown().hash;
  $("#hash").title = shown().hash;
  $("#verify-link").href = urlFor(codeOfShown());
}

function renderPaper() {
  $("#paper-wrap").innerHTML = paperHtml(state.version === "anon") +
    (isDemo ? `<p class="mt-3 text-center text-xs text-muted-foreground">${t("demo_note")}</p>` : "");
  $$("[data-version]").forEach((b) => (b.dataset.on = b.dataset.version === state.version));
  $("#anon-hint").classList.toggle("hidden", state.version !== "anon");
  lucide.createIcons();
}

/* Lista de versões e adendos (a atual primeiro) */
function renderVersions() {
  const item = (v, current) => {
    const d = doctorOf(v), on = (viewing || record.version) === v.version;
    return `
      <li class="rounded-lg border ${on ? "border-primary/40 bg-primary-soft/50" : "border-border"} p-3">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0 text-sm leading-tight">
            <p class="font-medium">${t(current ? "v_current" : "v_old", { n: v.version })}</p>
            <p class="mt-0.5 truncate text-xs text-muted-foreground">${esc(t("v_by", { name: d.name, date: NeuroData.fmtShort(v.signedAt, lang) }))}</p>
            <p class="mt-1 text-xs ${v.reason ? "text-foreground/80" : "text-muted-foreground"}">${v.reason ? esc(v.reason) : t("v_original")}</p>
            <p class="mt-1 font-mono text-[10px] text-muted-foreground">${NeuroData.codeOf(v.hash)}</p>
          </div>
          ${on ? `<span class="badge border-primary/30 text-primary">${t("v_viewing")}</span>`
               : `<button class="btn btn-outline btn-sm h-7 px-2.5 text-xs" data-view-version="${current ? 0 : v.version}">${t("v_view")}</button>`}
        </div>
        ${(v.addenda || []).map((a, i) => `
          <div class="mt-2 flex gap-2 border-t border-border pt-2 text-xs">
            <i data-lucide="file-plus-2" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600"></i>
            <div class="min-w-0"><p class="font-medium">${t("a_item", { n: i + 1 })} · ${esc(doctorOf(a).name)}</p>
            <p class="text-muted-foreground">${NeuroData.whenHtml(a.signedAt, lang, NeuroData.fmtShort(a.signedAt, lang))} · ${esc(a.reason)}</p></div>
          </div>`).join("")}
      </li>`;
  };
  $("#versions").innerHTML = item(record, true) + [...record.history].reverse().map((v) => item(v, false)).join("") +
    (viewing ? `<li><button class="btn btn-ghost btn-sm w-full text-primary" data-view-version="0"><i data-lucide="corner-up-left" class="h-3.5 w-3.5"></i>${t("v_back")}</button></li>` : "");
  lucide.createIcons();
}

function renderShare() {
  $("#share-link").value = shareUrl();
  $("#expires").textContent = t("expires", { date: NeuroData.fmtShort(state.expiresAt, lang) });
}

function renderEvents() {
  const ICON = { received: "inbox", signed: "signature", link: "link", download: "download", email: "mail", addendum: "file-plus-2", version: "file-pen-line" };
  const label = (e) => ({
    received: t("ev_received"), signed: t("ev_signed", { name: e.by || record.history[0]?.signedBy || record.signedBy }), link: t("ev_link"),
    addendum: t("ev_addendum", { name: e.by }), version: t("ev_version", { n: e.n, name: e.by }),
    download: t("ev_download", { v: e.v === "anon" ? t("anon").toLowerCase() : t("full").toLowerCase() }), email: t("ev_email", { to: e.to }),
  }[e.type]);
  $("#events").innerHTML = [...record.events].sort((a, b) => b.at - a.at).map((e) => `
    <li class="flex gap-3">
      <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${e.type === "signed" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" : "bg-muted text-muted-foreground"}">
        <i data-lucide="${ICON[e.type]}" class="h-3 w-3"></i>
      </span>
      <div class="min-w-0 text-sm leading-tight">
        <p class="truncate">${esc(label(e))}</p>
        <p class="mt-0.5 text-xs text-muted-foreground">${NeuroData.whenHtml(e.at, lang)}</p>
      </div>
    </li>`).join("");
  lucide.createIcons();
}

function renderAll() { renderStatic(); renderPaper(); renderVersions(); renderShare(); renderEvents(); lucide.createIcons(); }

/* ========================= Editar laudo assinado ========================= */
let editKind = "addendum", quill = null, editErrors = {};
const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent.replace(/\s+/g, " ").trim(); };
/** HTML do texto atual (laudos de exemplo guardam as seções separadas) + adendos, para a nova versão. */
function currentHtml() {
  const r = record.report, p = (x) => `<p>${esc(x).replace(/\n/g, "<br>")}</p>`;
  const body = r.html || `<h3>${t("sec_technical")}</h3>${p(r.technical)}<h3>${t("sec_description")}</h3>${p(r.description)}` +
    `<h3>${t("sec_impression")}</h3><p><strong>${t(r.conclusion || "normal")}.</strong> ${esc(r.impression)}</p>`;
  return body + record.addenda.map((a, i) => `<p><em>${t("a_item", { n: i + 1 })}:</em> ${esc(a.text)}</p>`).join("");
}
async function sha256(text) {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch { return NeuroData.fakeHash(text); }
}
function renderEditKind() {
  $$(".edit-kind").forEach((b) => {
    const on = b.dataset.kind === editKind;
    b.className = "edit-kind rounded-xl border p-4 text-left transition-colors " + (on ? "border-primary bg-primary-soft text-primary ring-1 ring-primary/30" : "border-input hover:bg-accent");
  });
  $$("[data-kind-panel]").forEach((p) => p.classList.toggle("hidden", p.dataset.kindPanel !== editKind));
  $("#sign-edit-label").textContent = editKind === "version" ? t("sign_version") : t("sign_addendum");
  if (editKind === "version" && !quill) {
    quill = new Quill("#v-editor", { theme: "snow", modules: { toolbar: "#v-toolbar", table: true } });   // table: preserva as tabelas do hipnograma
    quill.clipboard.dangerouslyPasteHTML(currentHtml(), "silent");
    dictVersion = NeuroDictation.attach(quill, { button: $("#dv-btn"), settings: $("#dv-vocab"), lang: () => lang, toast: (...a) => toast(...a) });
  }
  stopDictation();
}
function renderEditErrors() { $$("[data-err]").forEach((el) => (el.textContent = editErrors[el.dataset.err] ? t(editErrors[el.dataset.err]) : "")); }
function openEdit() {
  viewing = null; renderAll();
  editKind = "addendum"; editErrors = {};
  $("#e-reason").value = ""; $("#e-addendum").value = ""; $("#e-confirm").checked = false;
  if (quill) quill.clipboard.dangerouslyPasteHTML(currentHtml(), "silent");
  $("#reason-chips").innerHTML = I18N[lang].reasons.map((r) => `<button type="button" class="rounded-full border border-input px-2.5 py-1 text-xs hover:bg-accent" data-reason="${esc(r)}">${esc(r)}</button>`).join("");
  const d = NeuroData.loadDoctor(me()?.name);
  $("#e-signer").innerHTML = `
    <div class="flex h-11 w-24 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-slate-200">${d.signature ? `<img src="${esc(d.signature)}" alt="" class="max-h-9 max-w-[88px] object-contain" />` : `<span class="font-serif text-xs italic text-slate-500">${esc(d.name)}</span>`}</div>
    <div class="text-sm leading-tight"><p class="font-medium">${esc(d.name)}</p><p class="text-xs text-muted-foreground">${esc(NeuroData.credentialsOf(d) || t("no_crm"))}</p></div>`;
  renderEditKind(); renderEditErrors();
  $("#edit-modal").classList.replace("hidden", "flex");
}
const closeEdit = () => { stopDictation(); $("#edit-modal").classList.replace("flex", "hidden"); };
// ditado por voz no adendo e na nova versão (mesmo vocabulário do editor do visualizador)
let dictVersion = null;
const dictAddendum = NeuroDictation.attach($("#e-addendum"), { button: $("#da-btn"), settings: $("#da-vocab"), lang: () => lang, toast: (...a) => toast(...a) });
function stopDictation() { dictAddendum?.stop(); dictVersion?.stop(); }

async function signEdit() {
  const reason = $("#e-reason").value.trim(), signer = NeuroData.loadDoctor(me()?.name);
  editErrors = {};
  if (reason.length < 10) editErrors.reason = "err_reason";
  if (editKind === "addendum" && !$("#e-addendum").value.trim()) editErrors.text = "err_text";
  const newHtml = editKind === "version" ? quill.getSemanticHTML().replace(/&nbsp;/g, " ") : "";
  if (editKind === "version" && plain(newHtml) === plain(currentHtml())) editErrors.vtext = "err_vtext";
  if (!$("#e-confirm").checked) editErrors.confirm = "err_confirm";
  renderEditErrors();
  if (Object.keys(editErrors).length) return;

  const now = Date.now(), by = signer.name;
  if (editKind === "addendum") {
    const a = { text: $("#e-addendum").value.trim(), reason, signedBy: by, crm: NeuroData.crmOf(signer), doctor: signer, signedAt: now };
    a.hash = await sha256(JSON.stringify({ parent: record.hash, ...a }));
    record.addenda.push(a);
    record.events.push({ type: "addendum", at: now, by });
    NeuroData.logAction(exam.id, "addendum", `${reason} · ${NeuroData.codeOf(a.hash)}`);
    toast(t("saved_addendum"), "file-plus-2");
  } else {
    const { exam: _e, events: _ev, history: _h, demo: _d, ...snap } = record;
    record.history.push({ ...snap, supersededAt: now, supersededBy: record.version + 1, supersedeReason: reason });
    Object.assign(record, { report: { html: newHtml }, signedBy: by, crm: NeuroData.crmOf(signer), doctor: signer,
      signedAt: now, version: record.version + 1, reason, addenda: [], author: null });
    record.hash = await sha256(JSON.stringify({ id: exam.id, report: record.report, signedBy: by, signedAt: now, version: record.version, prev: snap.hash }));
    record.events.push({ type: "version", at: now, by, n: record.version });
    NeuroData.logAction(exam.id, "new_version", `v${record.version} · ${reason} · ${NeuroData.codeOf(record.hash)}`);
    toast(t("saved_version", { n: record.version }), "file-pen-line");
  }
  // laudo de exemplo editado passa a ser salvo no navegador
  if (isDemo) { isDemo = false; delete record.demo; }
  persist(true);
  closeEdit(); renderAll();
}

function toast(msg, icon = "info", danger = false) {
  const el = document.createElement("div");
  el.className = "card flex items-center gap-3 px-4 py-3 text-sm shadow-lg transition-all duration-300 translate-y-2 opacity-0";
  el.innerHTML = `<i data-lucide="${icon}" class="h-4 w-4 ${danger ? "text-destructive" : "text-primary"}"></i><span>${esc(msg)}</span>`;
  $("#toasts").appendChild(el); lucide.createIcons();
  requestAnimationFrame(() => el.classList.remove("translate-y-2", "opacity-0"));
  setTimeout(() => { el.classList.add("opacity-0"); setTimeout(() => el.remove(), 300); }, 2600);
}

/* ========================= Eventos ========================= */
$("#validity").addEventListener("change", (e) => { state.validity = +e.target.value; newLink(); });
$("#email").addEventListener("input", (e) => e.target.setAttribute("aria-invalid", "false"));
$("#theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  NeuroStore.setItem("neuroopen-theme", dark ? "dark" : "light");
});

document.addEventListener("click", async (e) => {
  const el = e.target.closest("button");
  if (!el) return;
  if (el.dataset.lang) { lang = el.dataset.lang; NeuroStore.setItem("neuroopen-lang", lang); renderAll(); return; }
  if (el.dataset.version) { state.version = el.dataset.version; renderPaper(); renderShare(); return; }
  if (el.dataset.viewVersion != null) {
    viewing = +el.dataset.viewVersion || null;
    if (viewing) NeuroData.logAction(exam.id, "version_viewed", `v${viewing}`);
    renderAll(); return;
  }
  if (el.dataset.kind) { editKind = el.dataset.kind; editErrors = {}; renderEditErrors(); renderEditKind(); return; }
  if (el.dataset.reason) { const r = $("#e-reason"); r.value = r.value ? `${r.value.replace(/\s+$/, "")}. ${el.dataset.reason}` : el.dataset.reason; r.focus(); return; }
  if (el.dataset.action === "open-log") { NeuroLog.open(exam.id); return; }
  if (el.dataset.action === "open-edit") { openEdit(); return; }
  if (el.dataset.action === "close-edit") { closeEdit(); return; }
  if (el.dataset.action === "sign-edit") { signEdit(); return; }
  if (el.dataset.action === "download") {
    addEvent("download", { v: state.version });
    toast(t("print_tip"), "printer");
    setTimeout(() => window.print(), 300);
    return;
  }
  if (el.dataset.action === "copy") {
    const input = $("#share-link");
    try { await navigator.clipboard.writeText(input.value); } catch { input.select(); document.execCommand("copy"); }
    toast(t("copied"), "check"); return;
  }
  if (el.dataset.action === "new-link") { newLink(); toast(t("link_new"), "refresh-cw"); return; }
  if (el.dataset.action === "send") {
    const input = $("#email"), to = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) { input.setAttribute("aria-invalid", "true"); toast(t("email_invalid"), "circle-alert", true); input.focus(); return; }
    addEvent("email", { to });
    const subject = `${t("report_title")} · ${exam.id}`;
    location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(shareUrl())}`;
    toast(t("email_opened"), "mail"); input.value = "";
  }
});

newLink(false);
NeuroData.logAction(exam.id, "report_viewed", "");
renderAll();
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeEdit(); });

// resultado crítico: faixa no topo + botão do médico
// menu "…": abre/fecha; some quando não sobra ação (crítico já comunicado)
{
  const btn = $("#more-btn"), menu = $("#more-menu"), crit = $("#crit-btn");
  const set = (on) => { menu.classList.toggle("hidden", !on); btn.setAttribute("aria-expanded", String(on)); };
  btn.addEventListener("click", (e) => { e.stopPropagation(); set(menu.classList.contains("hidden")); });
  menu.addEventListener("click", () => set(false));
  document.addEventListener("mousedown", (e) => { if (!e.target.closest("#more-wrap")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  const sync = () => $("#more-wrap").classList.toggle("hidden", crit.classList.contains("hidden"));
  new MutationObserver(sync).observe(crit, { attributes: true, attributeFilter: ["class"] });
  sync();
}
const critLabel = () => document.querySelectorAll(".crit-label").forEach((el) => (el.textContent = NeuroCritical.text("mark")));
critLabel();
NeuroCritical.mount(exam, { box: document.getElementById("crit-box"), button: document.getElementById("crit-btn"), toast,
  onChange: () => { renderEvents(); lucide.createIcons(); window.dispatchEvent(new Event("neuro:notif")); } });
document.addEventListener("click", (e) => { if (e.target.closest("[data-lang]")) setTimeout(() => { critLabel(); NeuroCritical.render(); }); });
