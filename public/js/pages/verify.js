const I18N = {
  pt: {
    title: "Verificar autenticidade do laudo", subtitle: "Digite o código de verificação impresso no rodapé do laudo ou leia o QR code com a câmera do celular.",
    code: "Código de verificação", verify: "Verificar", where: "O código tem 8 caracteres e fica no rodapé do laudo, ao lado do QR code.",
    ok_title: "Laudo autêntico", ok_desc: "Este código corresponde a um laudo assinado e registrado no NeuroOpen. Confira se os dados abaixo batem com o documento que você tem em mãos.",
    no_title: "Código não encontrado", no_desc: "Não há laudo com este código. Confira se digitou corretamente. Se o código estiver certo, o documento pode ter sido alterado: entre em contato com a clínica que emitiu o laudo.",
    bad_code: "O código deve ter 8 caracteres (letras A–F e números).",
    s_exam: "Exame", s_signature: "Assinatura", s_integrity: "Integridade",
    f_clinic: "Clínica", f_id: "Número do exame", f_type: "Tipo", f_date: "Realizado em", f_patient: "Paciente", f_age: "Idade",
    f_doctor: "Médico responsável", f_crm: "Registro", f_specialty: "Especialidade", f_signed: "Assinado em", f_method: "Método",
    method: "Assinatura eletrônica com hash SHA-256", f_hash: "Hash do documento", copy: "Copiar", copied: "Copiado",
    years: "anos", privacy: "Por privacidade, o nome do paciente aparece só com as iniciais e o conteúdo do laudo não é exibido. Para ver o laudo completo, use o link enviado pela clínica.",
    type_routine: "EEG de rotina", type_prolonged: "EEG prolongado", type_sleep: "EEG com sono", type_video: "Vídeo-EEG",
    demo: "Laudo de demonstração", footer: "NeuroOpen · software livre para laudos de EEG · MIT",
    f_version: "Versão", version_n: "Versão {n} (em vigor)", amends: "Retifica a versão {prev}. Motivo: {reason}",
    s_addenda: "Adendos", addendum_row: "{date} · {name} · Motivo: {reason}",
    old_title: "Versão substituída", old_desc: "Este código é da versão {n} do laudo, assinada em {signed} por {name}. Ela foi substituída pela versão {cur} em {date}.",
    old_reason: "Motivo da substituição: {reason}", old_warn: "O documento que você tem não é a versão em vigor. Peça a versão atual à clínica.",
    old_current: "Código da versão em vigor", see_current: "Ver versão em vigor",
    add_title: "Adendo autêntico", add_desc: "Este código é de um adendo assinado e anexado a um laudo registrado no NeuroOpen.",
    add_parent: "Laudo ao qual pertence", f_reason: "Motivo",
  },
  en: {
    title: "Verify report authenticity", subtitle: "Enter the verification code printed in the report footer or scan the QR code with your phone camera.",
    code: "Verification code", verify: "Verify", where: "The code has 8 characters and sits in the report footer, next to the QR code.",
    ok_title: "Authentic report", ok_desc: "This code matches a report signed and registered in NeuroOpen. Check that the details below match the document you have.",
    no_title: "Code not found", no_desc: "There is no report with this code. Check that you typed it correctly. If the code is right, the document may have been altered: contact the clinic that issued it.",
    bad_code: "The code must have 8 characters (letters A–F and digits).",
    s_exam: "Exam", s_signature: "Signature", s_integrity: "Integrity",
    f_clinic: "Clinic", f_id: "Exam number", f_type: "Type", f_date: "Performed on", f_patient: "Patient", f_age: "Age",
    f_doctor: "Responsible physician", f_crm: "License", f_specialty: "Specialty", f_signed: "Signed on", f_method: "Method",
    method: "Electronic signature with SHA-256 hash", f_hash: "Document hash", copy: "Copy", copied: "Copied",
    years: "y/o", privacy: "For privacy, the patient's name shows only initials and the report content is not displayed. To see the full report, use the link sent by the clinic.",
    type_routine: "Routine EEG", type_prolonged: "Prolonged EEG", type_sleep: "Sleep EEG", type_video: "Video-EEG",
    demo: "Demo report", footer: "NeuroOpen · open-source software for EEG reports · MIT",
    f_version: "Version", version_n: "Version {n} (in force)", amends: "Amends version {prev}. Reason: {reason}",
    s_addenda: "Addenda", addendum_row: "{date} · {name} · Reason: {reason}",
    old_title: "Superseded version", old_desc: "This code belongs to version {n} of the report, signed on {signed} by {name}. It was superseded by version {cur} on {date}.",
    old_reason: "Reason: {reason}", old_warn: "The document you have is not the version in force. Ask the clinic for the current version.",
    old_current: "Code of the version in force", see_current: "See version in force",
    add_title: "Authentic addendum", add_desc: "This code belongs to an addendum signed and attached to a report registered in NeuroOpen.",
    add_parent: "Report it belongs to", f_reason: "Reason",
  },
};
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
let lang = NeuroStore.getItem("neuroopen-lang") || (navigator.language.startsWith("pt") ? "pt" : "en");
const t = (k, v = {}) => String(I18N[lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (ms) => new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-US", { dateStyle: "long", timeStyle: "short" }).format(new Date(ms));
const initials = (name) => String(name || "").split(" ").filter(Boolean).map((p) => p[0].toUpperCase() + ".").join(" ");
const clean = (v) => v.toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 8);
let lastCode = new URLSearchParams(location.search).get("c") || "";

function renderResult() {
  const box = $("#result");
  if (!lastCode) { box.innerHTML = ""; return; }
  const code = clean(lastCode);
  if (code.length !== 8) {
    box.innerHTML = `<p class="text-center text-sm font-medium text-red-600">${t("bad_code")}</p>`; return;
  }
  const hit = NeuroData.lookupCode(code);
  const r = hit?.record;
  if (hit) NeuroData.logAction(r.exam.id, "verified", `${code.replace(/(.{4})/, "$1-")} · ${hit.kind === "current" ? "OK" : hit.kind}`, { user: "Visitante (sem login)", role: "public" });
  if (!r) {
    box.innerHTML = `
      <div class="rounded-xl border border-red-200 bg-white p-6 shadow-sm">
        <div class="flex items-start gap-4">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600"><i data-lucide="shield-x" class="h-5 w-5"></i></div>
          <div><h2 class="text-lg font-semibold">${t("no_title")}</h2><p class="mt-1 text-sm text-slate-600">${t("no_desc")}</p>
          <p class="mt-3 font-mono text-sm text-slate-500">${code.replace(/(.{4})/, "$1-")}</p></div>
        </div>
      </div>`;
    lucide.createIcons(); return;
  }
  const e = r.exam, clinic = NeuroData.loadClinic();
  const docOf = (v) => ({ ...NeuroData.loadDoctor(v.signedBy), ...(v.doctor || {}) });
  const d = docOf(r);
  const row = (k, v) => `<div class="row"><dt>${k}</dt><dd>${v || "—"}</dd></div>`;
  const curCode = NeuroData.codeOf(r.hash);

  if (hit.kind === "superseded") {
    const v = hit.entry, vd = docOf(v);
    box.innerHTML = `
      <div class="overflow-hidden rounded-xl border border-amber-300 bg-white shadow-sm">
        <div class="flex items-start gap-4 bg-amber-50 p-6">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white"><i data-lucide="history" class="h-5 w-5"></i></div>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2"><h2 class="text-lg font-semibold text-amber-900">${t("old_title")}</h2>
              <span class="rounded-full bg-white px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider text-amber-800 ring-1 ring-amber-200">${NeuroData.codeOf(v.hash)}</span></div>
            <p class="mt-1 text-sm text-amber-900/90">${t("old_desc", { n: v.version, signed: fmt(v.signedAt), name: esc(vd.name), cur: v.supersededBy, date: fmt(v.supersededAt) })}</p>
            <p class="mt-2 text-sm font-medium text-amber-900">${t("old_reason", { reason: esc(v.supersedeReason) })}</p>
            <p class="mt-3 flex items-start gap-2 text-sm text-amber-900"><i data-lucide="triangle-alert" class="mt-0.5 h-4 w-4 shrink-0"></i>${t("old_warn")}</p>
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3 p-6">
          <div><p class="text-xs font-semibold uppercase tracking-wider text-slate-500">${t("old_current")}</p><p class="mt-1 font-mono text-lg font-semibold tracking-wider">${curCode}</p></div>
          <a href="?c=${curCode.replace("-", "")}" class="btn border border-slate-300 bg-white hover:bg-slate-50"><i data-lucide="arrow-right" class="h-4 w-4"></i>${t("see_current")}</a>
        </div>
      </div>`;
    lucide.createIcons(); return;
  }

  if (hit.kind === "addendum") {
    const a = hit.entry, ad = docOf(a);
    box.innerHTML = `
      <div class="overflow-hidden rounded-xl border border-emerald-200 bg-white shadow-sm">
        <div class="flex items-start gap-4 bg-emerald-50 p-6">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white"><i data-lucide="file-plus-2" class="h-5 w-5"></i></div>
          <div><div class="flex flex-wrap items-center gap-2"><h2 class="text-lg font-semibold text-emerald-900">${t("add_title")}</h2>
            <span class="rounded-full bg-white px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider text-emerald-800 ring-1 ring-emerald-200">${NeuroData.codeOf(a.hash)}</span></div>
            <p class="mt-1 text-sm text-emerald-900/80">${t("add_desc")}</p></div>
        </div>
        <dl class="divide-y divide-slate-100 px-6 py-3">
          ${row(t("f_doctor"), esc(ad.name))}
          ${row(t("f_crm"), esc([NeuroData.crmOf(ad) || a.crm, ad.rqe && `RQE ${ad.rqe}`].filter(Boolean).join(" · ")))}
          ${row(t("f_signed"), fmt(a.signedAt))}
          ${row(t("f_reason"), esc(a.reason))}
          ${row(t("add_parent"), `<a class="font-mono text-blue-700 hover:underline" href="?c=${curCode.replace("-", "")}">${esc(e.id)} · ${curCode}</a>`)}
        </dl>
      </div>`;
    lucide.createIcons(); return;
  }
  const prev = (r.history || []).find((v) => v.version === (r.version || 1) - 1);
  box.innerHTML = `
    <div class="overflow-hidden rounded-xl border border-emerald-200 bg-white shadow-sm">
      <div class="flex items-start gap-4 bg-emerald-50 p-6">
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white"><i data-lucide="badge-check" class="h-5 w-5"></i></div>
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2"><h2 class="text-lg font-semibold text-emerald-900">${t("ok_title")}</h2>
            <span class="rounded-full bg-white px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider text-emerald-800 ring-1 ring-emerald-200">${NeuroData.codeOf(r.hash)}</span>
            ${r.demo ? `<span class="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">${t("demo")}</span>` : ""}</div>
          <p class="mt-1 text-sm text-emerald-900/80">${t("ok_desc")}</p>
        </div>
      </div>
      <div class="grid gap-x-10 p-6 sm:grid-cols-2">
        <section>
          <h3 class="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">${t("s_exam")}</h3>
          <dl class="divide-y divide-slate-100">
            ${row(t("f_clinic"), esc(clinic.name))}
            ${row(t("f_id"), `<span class="font-mono">${esc(e.id)}</span>`)}
            ${row(t("f_type"), t("type_" + e.type))}
            ${row(t("f_date"), e.examDate ? fmt(e.examDate) : "")}
            ${row(t("f_patient"), esc(initials(e.patient)))}
            ${row(t("f_age"), e.age != null ? `${e.age} ${t("years")}` : "")}
          </dl>
        </section>
        <section class="mt-6 sm:mt-0">
          <h3 class="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">${t("s_signature")}</h3>
          <dl class="divide-y divide-slate-100">
            ${row(t("f_doctor"), esc(d.name))}
            ${row(t("f_crm"), esc([NeuroData.crmOf(d) || r.crm, d.rqe && `RQE ${d.rqe}`].filter(Boolean).join(" · ")))}
            ${row(t("f_specialty"), esc(d.specialty))}
            ${row(t("f_signed"), fmt(r.signedAt))}
            ${row(t("f_method"), t("method"))}
            ${row(t("f_version"), t("version_n", { n: r.version || 1 }))}
          </dl>
        </section>
      </div>
      ${prev ? `<p class="mx-6 mb-2 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-600"><i data-lucide="file-pen-line" class="mr-1.5 inline h-4 w-4 align-[-3px]"></i>${t("amends", { prev: prev.version, reason: esc(r.reason) })}</p>` : ""}
      ${(r.addenda || []).length ? `
      <div class="border-t border-slate-100 px-6 py-5">
        <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500">${t("s_addenda")}</h3>
        <ul class="mt-2 space-y-1.5 text-sm text-slate-700">${r.addenda.map((a, i) => `<li class="flex gap-2"><span class="font-mono text-xs text-slate-400">${NeuroData.codeOf(a.hash)}</span>${t("addendum_row", { date: fmt(a.signedAt), name: esc(docOf(a).name), reason: esc(a.reason) })}</li>`).join("")}</ul>
      </div>` : ""}
      <div class="border-t border-slate-100 px-6 py-5">
        <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500">${t("f_hash")}</h3>
        <div class="mt-2 flex items-center gap-2">
          <code class="min-w-0 flex-1 truncate rounded-md bg-slate-50 px-3 py-2 font-mono text-xs text-slate-600" title="${r.hash}">${r.hash}</code>
          <button class="h-8 shrink-0 rounded-md border border-slate-200 px-3 text-xs font-medium hover:bg-slate-50" data-copy="${r.hash}">${t("copy")}</button>
        </div>
        <p class="mt-4 flex items-start gap-2 text-xs text-slate-500"><i data-lucide="lock" class="mt-0.5 h-3.5 w-3.5 shrink-0"></i>${t("privacy")}</p>
      </div>
    </div>`;
  lucide.createIcons();
}

function renderStatic() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$(".lang-btn").forEach((b) => (b.className = "lang-btn rounded px-2.5 py-1 " + (b.dataset.lang === lang ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900")));
  document.title = `${t("title")} · NeuroOpen`;
}

$("#code").value = lastCode ? clean(lastCode).replace(/(.{4})(?=.)/, "$1-") : "";
$("#code").addEventListener("input", (e) => {
  const v = clean(e.target.value);
  e.target.value = v.length > 4 ? v.slice(0, 4) + "-" + v.slice(4) : v;
});
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = clean($("#code").value);
  location.search = code ? `?c=${code}` : "";
});
document.addEventListener("click", async (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.lang) { lang = b.dataset.lang; NeuroStore.setItem("neuroopen-lang", lang); renderStatic(); renderResult(); }
  if (b.dataset.copy) { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = t("copied"); } catch {} }
});

renderStatic(); renderResult(); lucide.createIcons();
