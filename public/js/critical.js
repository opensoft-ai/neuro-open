/* =====================================================================
   NeuroOpen · resultado crítico (protótipo)
   ---------------------------------------------------------------------
   Achado grave (ex.: estado de mal epiléptico) precisa ser comunicado ao
   médico solicitante na hora, com registro de quem recebeu e quando.
     1. O médico marca o laudo como crítico: escolhe o achado e descreve.
        O aviso vai para as notificações do sistema e, no produto real,
        também por e-mail/SMS ao solicitante (aqui é simulado).
     2. Alguém da clínica (ou o próprio solicitante) registra a confirmação
        de leitura: quem recebeu, por qual canal e se repetiu o resultado
        (read-back). Até isso acontecer, o aviso continua aberto em vermelho.
   Tudo entra no log do exame. Depende de data.js e lucide.

   Uso:  NeuroCritical.mount(exam, { box: el, onChange })
         NeuroCritical.openMark(exam)   NeuroCritical.openAck(exam)
   ===================================================================== */
(() => {
  const TXT = {
    pt: {
      mark: "Resultado crítico", mark_title: "Comunicar resultado crítico",
      mark_desc: "Use para achados que exigem conduta imediata. O solicitante é avisado agora e a confirmação de leitura fica registrada no exame.",
      finding: "Achado crítico", detail: "Descrição para o solicitante", detail_ph: "Ex.: crises eletrográficas a cada 3–5 min no hemisfério direito, sem recuperação entre elas.",
      to: "Avisar", channels: "Canais do aviso", ch_system: "Notificação no NeuroOpen", ch_email: "E-mail ao solicitante", ch_sms: "SMS ao solicitante",
      sim: "No protótipo o e-mail e o SMS são simulados; a notificação aparece no sino de todos os usuários da clínica.",
      send: "Comunicar agora", cancel: "Cancelar", err_finding: "Escolha o achado.", err_detail: "Descreva o achado (mínimo de 10 caracteres).",
      f_status: "Estado de mal epiléptico (eletrográfico ou clínico)", f_seizures: "Crises eletrográficas frequentes",
      f_lpd: "Descargas periódicas lateralizadas (LPDs) ou generalizadas (GPDs)", f_suppr: "Supressão da atividade ou surto-supressão",
      f_new: "Crise registrada em paciente sem diagnóstico prévio", f_other: "Outro achado que exige conduta imediata",
      pending: "Resultado crítico · aguardando confirmação de leitura", acked: "Resultado crítico · leitura confirmada",
      sent_by: "Comunicado por {by} em {at} para {to}", ack_line: "Confirmado por {by} ({ch}) em {at}{rb}", rb: " · repetiu o resultado",
      ack_btn: "Registrar confirmação de leitura", ack_title: "Confirmação de leitura",
      ack_desc: "Registre quem recebeu o resultado crítico. Boa prática: peça para a pessoa repetir o achado (read-back).",
      ack_by: "Quem recebeu", ack_role: "Função", role_req: "Médico solicitante", role_duty: "Médico plantonista", role_nurse: "Enfermagem", role_other: "Outro",
      ack_ch: "Como foi comunicado", c_phone: "Telefone", c_person: "Pessoalmente", c_system: "Pelo sistema (link do aviso)", c_email: "E-mail respondido",
      ack_rb: "A pessoa repetiu o resultado e confirmou o entendimento", ack_note: "Observação", ack_note_ph: "Ex.: Dr. Marcos vai transferir a paciente para a UTI.",
      ack_ok: "Registrar confirmação", err_by: "Informe quem recebeu.", toast_sent: "Resultado crítico comunicado a {to}.", toast_ack: "Confirmação de leitura registrada.",
      waiting_for: "Aguardando há {t}", optional: "opcional", no_requester: "Solicitante não informado no pedido",
    },
    en: {
      mark: "Critical result", mark_title: "Report a critical result",
      mark_desc: "Use for findings that need immediate action. The referring physician is notified now and the receipt confirmation is recorded on the exam.",
      finding: "Critical finding", detail: "Description for the referring physician", detail_ph: "E.g. electrographic seizures every 3–5 min over the right hemisphere, without recovery in between.",
      to: "Notify", channels: "Notification channels", ch_system: "NeuroOpen notification", ch_email: "Email to referring physician", ch_sms: "SMS to referring physician",
      sim: "In the prototype email and SMS are simulated; the notification shows in every clinic user's bell.",
      send: "Report now", cancel: "Cancel", err_finding: "Choose the finding.", err_detail: "Describe the finding (at least 10 characters).",
      f_status: "Status epilepticus (electrographic or clinical)", f_seizures: "Frequent electrographic seizures",
      f_lpd: "Lateralized (LPDs) or generalized (GPDs) periodic discharges", f_suppr: "Suppressed background or burst-suppression",
      f_new: "Seizure recorded in a patient without prior diagnosis", f_other: "Other finding needing immediate action",
      pending: "Critical result · awaiting receipt confirmation", acked: "Critical result · receipt confirmed",
      sent_by: "Reported by {by} on {at} to {to}", ack_line: "Confirmed by {by} ({ch}) on {at}{rb}", rb: " · read back",
      ack_btn: "Record receipt confirmation", ack_title: "Receipt confirmation",
      ack_desc: "Record who received the critical result. Good practice: ask them to repeat the finding (read-back).",
      ack_by: "Received by", ack_role: "Role", role_req: "Referring physician", role_duty: "On-call physician", role_nurse: "Nursing", role_other: "Other",
      ack_ch: "How it was communicated", c_phone: "Phone", c_person: "In person", c_system: "Through the system (notification link)", c_email: "Email reply",
      ack_rb: "They repeated the result and confirmed understanding", ack_note: "Note", ack_note_ph: "E.g. Dr. Marcos will transfer the patient to the ICU.",
      ack_ok: "Record confirmation", err_by: "Enter who received it.", toast_sent: "Critical result reported to {to}.", toast_ack: "Receipt confirmation recorded.",
      waiting_for: "Waiting for {t}", optional: "optional", no_requester: "Referring physician not in the order",
    },
  };
  const FINDINGS = ["f_status", "f_seizures", "f_lpd", "f_suppr", "f_new", "f_other"];
  const lang = () => NeuroStore.getItem("neuroopen-lang") || "pt";
  const t = (k, v = {}) => (TXT[lang()][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (ms) => new Intl.DateTimeFormat(lang() === "pt" ? "pt-BR" : "en-US", { dateStyle: "short", timeStyle: "short" }).format(new Date(ms));
  const dur = (ms) => { const m = Math.max(1, Math.round(ms / 60000)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
  const me = () => window.NeuroSession?.user()?.name || "Dra. Helena Prado";
  const isDoctor = () => (window.NeuroSession?.user()?.profile || "doctor") === "doctor";
  const findingLabel = (c) => (FINDINGS.includes(c.finding) ? t(c.finding) : c.finding);

  let root, exam, mode, opts = {};
  function build() {
    root = document.createElement("div");
    root.className = "fixed inset-0 z-[60] hidden items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm";
    root.innerHTML = `<div class="card w-full max-w-lg p-6 shadow-2xl" role="dialog" aria-modal="true"></div>`;
    document.body.appendChild(root);
    root.addEventListener("mousedown", (e) => { if (e.target === root) close(); });
    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-cx=close]")) close();
      if (e.target.closest("[data-cx=ok]")) (mode === "mark" ? confirmMark : confirmAck)();
    });
    root.addEventListener("input", () => root.querySelectorAll("[data-cerr]").forEach((el) => (el.textContent = "")));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }
  const close = () => root?.classList.replace("flex", "hidden");
  const show = (html) => { if (!root) build(); root.firstElementChild.innerHTML = html; root.classList.replace("hidden", "flex"); window.lucide?.createIcons(); };
  const head = (icon, title, desc) => `
    <div class="flex items-start gap-3">
      <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"><i data-lucide="${icon}" class="h-5 w-5"></i></div>
      <div><h2 class="text-base font-semibold">${title}</h2><p class="mt-1 text-sm text-muted-foreground">${desc}</p></div>
    </div>`;
  const foot = (ok) => `
    <div class="mt-6 flex justify-end gap-2">
      <button class="btn btn-outline" data-cx="close">${t("cancel")}</button>
      <button class="btn bg-red-600 text-white hover:bg-red-700" data-cx="ok"><i data-lucide="siren" class="h-4 w-4"></i>${ok}</button>
    </div>`;
  const requester = (ex) => NeuroData.orderOf(ex)?.requester || null;

  function openMark(ex) {
    exam = ex; mode = "mark";
    const rq = requester(ex);
    show(head("siren", t("mark_title"), t("mark_desc")) + `
      <div class="mt-5 space-y-4">
        <div><label class="mb-1.5 block text-sm font-medium">${t("finding")} <span class="text-destructive">*</span></label>
          <div class="grid gap-1.5">${FINDINGS.map((f) => `<label class="flex cursor-pointer items-start gap-2.5 rounded-lg border border-input px-3 py-2 text-sm hover:bg-accent has-[:checked]:border-red-300 has-[:checked]:bg-red-50/60 dark:has-[:checked]:bg-red-500/10"><input type="radio" name="c-finding" value="${f}" class="mt-0.5 h-4 w-4 accent-red-600">${t(f)}</label>`).join("")}</div>
          <p class="mt-1 text-xs font-medium text-red-600 empty:hidden" data-cerr="finding"></p></div>
        <div><label class="mb-1.5 block text-sm font-medium" for="c-detail">${t("detail")} <span class="text-destructive">*</span></label>
          <textarea id="c-detail" rows="3" class="input h-auto py-2" placeholder="${esc(t("detail_ph"))}"></textarea><p class="mt-1 text-xs font-medium text-red-600 empty:hidden" data-cerr="detail"></p></div>
        <div class="rounded-lg border border-input p-3 text-sm">
          <p class="text-xs text-muted-foreground">${t("to")}</p>
          <p class="font-medium">${rq ? esc([rq.name, rq.crm].filter(Boolean).join(" · ")) : t("no_requester")}</p>
          <div class="mt-2 grid gap-1.5">${["ch_system", "ch_email", "ch_sms"].map((c) => `<label class="flex items-center gap-2"><input type="checkbox" checked data-ch="${c}" class="h-4 w-4 accent-[var(--primary)]" ${c === "ch_system" ? "disabled" : ""}>${t(c)}</label>`).join("")}</div>
          <p class="mt-2 text-xs text-muted-foreground">${t("sim")}</p>
        </div>
      </div>` + foot(t("send")));
  }
  function confirmMark() {
    const f = root.querySelector("[name=c-finding]:checked")?.value, d = root.querySelector("#c-detail").value.trim();
    const err = (k, v) => (root.querySelector(`[data-cerr=${k}]`).textContent = v);
    if (!f) err("finding", t("err_finding"));
    if (d.length < 10) err("detail", t("err_detail"));
    if (!f || d.length < 10) return;
    const rq = requester(exam), all = NeuroData.loadCritical();
    all[exam.id] = { finding: f, note: d, markedBy: me(), markedAt: Date.now(), requester: rq,
      channels: [...root.querySelectorAll("[data-ch]:checked")].map((c) => c.dataset.ch), ack: null };
    NeuroData.saveCritical(all);
    NeuroData.logAction(exam.id, "critical_marked", `${t(f)} · ${rq?.name || "—"} · ${d}`);
    close(); opts.toast?.(t("toast_sent", { to: rq?.name || "—" }), "siren"); render(); opts.onChange?.();
  }

  function openAck(ex) {
    exam = ex; mode = "ack";
    const c = NeuroData.criticalOf(ex.id), rq = c?.requester;
    show(head("phone-call", t("ack_title"), t("ack_desc")) + `
      <div class="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-900 dark:bg-red-500/10 dark:text-red-100"><p class="font-medium">${esc(findingLabel(c))}</p><p class="mt-0.5">${esc(c.note)}</p></div>
      <div class="mt-4 grid grid-cols-2 gap-3">
        <div class="col-span-2 sm:col-span-1"><label class="mb-1.5 block text-sm font-medium" for="a-by">${t("ack_by")} <span class="text-destructive">*</span></label><input id="a-by" class="input" value="${esc(rq?.name || "")}"><p class="mt-1 text-xs font-medium text-red-600 empty:hidden" data-cerr="by"></p></div>
        <div class="col-span-2 sm:col-span-1"><label class="mb-1.5 block text-sm font-medium" for="a-role">${t("ack_role")}</label><select id="a-role" class="select">${["role_req", "role_duty", "role_nurse", "role_other"].map((r) => `<option value="${r}">${t(r)}</option>`).join("")}</select></div>
        <div class="col-span-2"><label class="mb-1.5 block text-sm font-medium" for="a-ch">${t("ack_ch")}</label><select id="a-ch" class="select">${["c_phone", "c_person", "c_system", "c_email"].map((r) => `<option value="${r}">${t(r)}</option>`).join("")}</select></div>
        <label class="col-span-2 flex cursor-pointer items-start gap-2.5 rounded-lg border border-input p-3 text-sm"><input id="a-rb" type="checkbox" checked class="mt-0.5 h-4 w-4 accent-[var(--primary)]">${t("ack_rb")}</label>
        <div class="col-span-2"><label class="mb-1.5 block text-sm font-medium" for="a-note">${t("ack_note")} <span class="font-normal text-muted-foreground">(${t("optional")})</span></label><input id="a-note" class="input" placeholder="${esc(t("ack_note_ph"))}"></div>
      </div>` + foot(t("ack_ok")));
  }
  function confirmAck() {
    const by = root.querySelector("#a-by").value.trim();
    if (!by) { root.querySelector("[data-cerr=by]").textContent = t("err_by"); return; }
    const all = NeuroData.loadCritical(), c = all[exam.id];
    c.ack = { by, role: root.querySelector("#a-role").value, channel: root.querySelector("#a-ch").value,
      readBack: root.querySelector("#a-rb").checked, note: root.querySelector("#a-note").value.trim(), at: Date.now(), registeredBy: me() };
    NeuroData.saveCritical(all);
    NeuroData.logAction(exam.id, "critical_ack", `${by} (${t(c.ack.role)}) · ${t(c.ack.channel)}${c.ack.readBack ? " · read-back" : ""}${c.ack.note ? " · " + c.ack.note : ""}`);
    close(); opts.toast?.(t("toast_ack"), "phone-call"); render(); opts.onChange?.();
  }

  /** Faixa do resultado crítico no topo do laudo. */
  function render() {
    if (!opts.box || !exam) return;
    const c = NeuroData.criticalOf(exam.id);
    if (!c) { opts.box.innerHTML = ""; opts.box.classList.add("hidden"); return; }
    const ack = c.ack, to = c.requester?.name || "—";
    opts.box.classList.remove("hidden");
    opts.box.innerHTML = `
      <div class="flex flex-wrap items-start gap-3 rounded-xl border p-4 ${ack ? "border-amber-200 bg-amber-50/70 dark:border-amber-500/30 dark:bg-amber-500/10" : "border-red-300 bg-red-50 dark:border-red-500/40 dark:bg-red-500/10"}">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${ack ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300" : "bg-red-600 text-white"}"><i data-lucide="${ack ? "shield-check" : "siren"}" class="h-4 w-4"></i></span>
        <div class="min-w-0 flex-1 text-sm">
          <p class="font-semibold ${ack ? "text-amber-900 dark:text-amber-100" : "text-red-900 dark:text-red-100"}">${t(ack ? "acked" : "pending")}</p>
          <p class="mt-0.5"><span class="font-medium">${esc(findingLabel(c))}.</span> ${esc(c.note)}</p>
          <p class="mt-1 text-xs text-muted-foreground">${t("sent_by", { by: esc(c.markedBy), at: fmt(c.markedAt), to: esc(to) })}${ack ? "" : ` · <span class="font-medium text-red-700 dark:text-red-300">${t("waiting_for", { t: dur(Date.now() - c.markedAt) })}</span>`}</p>
          ${ack ? `<p class="mt-0.5 text-xs text-muted-foreground">${t("ack_line", { by: esc(ack.by), ch: t(ack.channel), at: fmt(ack.at), rb: ack.readBack ? t("rb") : "" })}${ack.note ? ` · ${esc(ack.note)}` : ""}</p>` : ""}
        </div>
        ${ack ? "" : `<button class="btn bg-red-600 text-white hover:bg-red-700" data-crit-ack><i data-lucide="phone-call" class="h-4 w-4"></i>${t("ack_btn")}</button>`}
      </div>`;
    window.lucide?.createIcons();
  }

  /** Liga a faixa e os botões da página ao exame. */
  function mount(ex, o = {}) {
    exam = ex; opts = o;
    render();
    o.button?.addEventListener("click", () => openMark(exam));
    document.addEventListener("click", (e) => { if (e.target.closest("[data-crit-ack]")) openAck(exam); });
    const refresh = () => { if (o.button) o.button.classList.toggle("hidden", !isDoctor() || !!NeuroData.criticalOf(exam.id)); };
    refresh(); o.onChange = ((f) => () => { refresh(); f?.(); })(o.onChange);
  }

  window.NeuroCritical = { mount, openMark, openAck, render, label: (c) => findingLabel(c), text: t };
})();
