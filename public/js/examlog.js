/* =====================================================================
   NeuroOpen · log de ações do exame (protótipo)
   ---------------------------------------------------------------------
   Janela com tudo o que aconteceu num exame: quem cadastrou, abriu o
   traçado, laudou, assinou, visualizou, baixou ou compartilhou.
   Depende de data.js (NeuroData.examLog / LOG_ACTIONS) e de lucide.

   Uso:  NeuroLog.open(exam)   // objeto do exame ou id "EX-2501"
         <button data-open-log="EX-2501">  abre automaticamente
   ===================================================================== */
(() => {
  const TXT = {
    pt: {
      title: "Log do exame", subtitle: "Todas as ações registradas neste exame. O registro não pode ser alterado nem apagado.",
      search: "Buscar por pessoa ou detalhe", all_actions: "Todas as ações", all_users: "Todas as pessoas",
      when: "Quando", who: "Quem", what: "Ação", detail: "Detalhe", empty: "Nenhuma ação encontrada com esses filtros.",
      export: "Exportar CSV", close: "Fechar", count: "{n} ações",
      g_flow: "Cadastro e exame", g_report: "Laudo", g_access: "Acesso e compartilhamento",
      r_doctor: "Médico", r_technician: "Técnico", r_reception: "Recepção", r_admin: "Administrador", r_public: "Público", r_api: "Integração (API)", r_resident: "Médico residente",
    },
    en: {
      title: "Exam log", subtitle: "Every action recorded for this exam. Entries cannot be edited or deleted.",
      search: "Search by person or detail", all_actions: "All actions", all_users: "Everyone",
      when: "When", who: "Who", what: "Action", detail: "Detail", empty: "No actions match these filters.",
      export: "Export CSV", close: "Close", count: "{n} actions",
      g_flow: "Registration and exam", g_report: "Report", g_access: "Access and sharing",
      r_doctor: "Physician", r_technician: "Technician", r_reception: "Reception", r_admin: "Administrator", r_public: "Public", r_api: "Integration (API)", r_resident: "Resident physician",
    },
  };
  const GROUPS = {
    g_flow: ["created", "file_uploaded", "questionnaire", "assigned", "opened", "mark_added", "clipped"],
    g_report: ["draft_saved", "review_sent", "review_returned", "review_approved", "opinion_asked", "opinion_given", "signed", "addendum", "new_version", "critical_marked", "critical_ack"],
    g_access: ["report_viewed", "version_viewed", "downloaded", "link_created", "emailed", "verified"],
  };
  const TONE = {
    slate: "bg-muted text-muted-foreground",
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
    violet: "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
    red: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
  };

  const lang = () => NeuroStore.getItem("neuroopen-lang") || "pt";
  const t = (k, v = {}) => (TXT[lang()][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (ms) => new Intl.DateTimeFormat(lang() === "pt" ? "pt-BR" : "en-US", { dateStyle: "short", timeStyle: "medium" }).format(new Date(ms));
  const actionLabel = (a) => NeuroData.LOG_ACTIONS[a]?.[lang()] || a;

  let root, exam, filter = { q: "", group: "", user: "" };

  function build() {
    root = document.createElement("div");
    root.className = "fixed inset-0 z-[60] hidden items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm";
    root.innerHTML = `
      <div class="card flex max-h-[88vh] w-full max-w-4xl flex-col shadow-2xl" role="dialog" aria-modal="true">
        <div class="flex items-start justify-between gap-4 border-b border-border p-5">
          <div class="flex items-start gap-3">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary"><i data-lucide="scroll-text" class="h-5 w-5"></i></div>
            <div><h2 class="text-base font-semibold" data-l="title"></h2><p class="mt-0.5 text-sm text-muted-foreground" data-l="subtitle"></p></div>
          </div>
          <button class="btn btn-ghost btn-icon text-muted-foreground" data-log-close aria-label="Fechar"><i data-lucide="x" class="h-4 w-4"></i></button>
        </div>
        <div class="flex flex-wrap items-center gap-2 border-b border-border px-5 py-3">
          <div class="relative min-w-[200px] flex-1">
            <i data-lucide="search" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"></i>
            <input data-log-q class="input pl-9" />
          </div>
          <span class="relative"><select data-log-group class="select w-52"></select><i data-lucide="chevron-down" class="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"></i></span>
          <span class="relative"><select data-log-user class="select w-48"></select><i data-lucide="chevron-down" class="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"></i></span>
        </div>
        <div class="min-h-0 flex-1 overflow-y-auto">
          <table class="w-full text-sm">
            <thead class="sticky top-0 bg-card text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr class="border-b border-border"><th class="px-5 py-2.5 font-medium" data-l="when"></th><th class="px-3 py-2.5 font-medium" data-l="who"></th><th class="px-3 py-2.5 font-medium" data-l="what"></th><th class="px-5 py-2.5 font-medium" data-l="detail"></th></tr>
            </thead>
            <tbody data-log-rows></tbody>
          </table>
        </div>
        <div class="flex items-center justify-between gap-2 border-t border-border px-5 py-3">
          <p class="text-xs text-muted-foreground" data-log-count></p>
          <div class="flex gap-2">
            <button class="btn btn-outline" data-log-export><i data-lucide="download" class="h-4 w-4"></i><span data-l="export"></span></button>
            <button class="btn btn-outline" data-log-close data-l="close"></button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(root);
    root.addEventListener("click", (e) => {
      if (e.target === root || e.target.closest("[data-log-close]")) close();
      if (e.target.closest("[data-log-export]")) exportCsv();
    });
    root.querySelector("[data-log-q]").addEventListener("input", (e) => { filter.q = e.target.value; rows(); });
    root.querySelector("[data-log-group]").addEventListener("change", (e) => { filter.group = e.target.value; rows(); });
    root.querySelector("[data-log-user]").addEventListener("change", (e) => { filter.user = e.target.value; rows(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  const entries = () => NeuroData.examLog(exam);
  function filtered() {
    const q = filter.q.trim().toLowerCase();
    return entries().filter((e) =>
      (!filter.group || GROUPS[filter.group].includes(e.action)) &&
      (!filter.user || e.user === filter.user) &&
      (!q || `${e.user} ${e.detail} ${actionLabel(e.action)}`.toLowerCase().includes(q)));
  }

  function rows() {
    const list = filtered();
    root.querySelector("[data-log-rows]").innerHTML = list.length ? list.map((e) => {
      const a = NeuroData.LOG_ACTIONS[e.action] || { icon: "dot", tone: "slate" };
      return `
        <tr class="border-b border-border last:border-0 align-top">
          <td class="whitespace-nowrap px-5 py-3 font-mono text-xs text-muted-foreground">${fmt(e.at)}</td>
          <td class="px-3 py-3"><p class="font-medium leading-tight">${esc(e.user)}</p><p class="text-xs text-muted-foreground">${t("r_" + e.role)}</p></td>
          <td class="px-3 py-3"><span class="inline-flex items-center gap-2"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${TONE[a.tone]}"><i data-lucide="${a.icon}" class="h-3 w-3"></i></span>${esc(actionLabel(e.action))}</span></td>
          <td class="px-5 py-3 text-muted-foreground">${esc(e.detail) || "—"}</td>
        </tr>`;
    }).join("") : `<tr><td colspan="4" class="px-5 py-12 text-center text-sm text-muted-foreground">${t("empty")}</td></tr>`;
    root.querySelector("[data-log-count]").textContent = t("count", { n: list.length });
    lucide.createIcons();
  }

  function render() {
    root.querySelectorAll("[data-l]").forEach((el) => (el.textContent = t(el.dataset.l)));
    root.querySelector("[data-l='title']").textContent = `${t("title")} · ${exam.id || exam}`;
    root.querySelector("[data-log-q]").placeholder = t("search");
    root.querySelector("[data-log-group]").innerHTML = `<option value="">${t("all_actions")}</option>` +
      Object.keys(GROUPS).map((g) => `<option value="${g}" ${g === filter.group ? "selected" : ""}>${t(g)}</option>`).join("");
    const users = [...new Set(entries().map((e) => e.user))];
    root.querySelector("[data-log-user]").innerHTML = `<option value="">${t("all_users")}</option>` +
      users.map((u) => `<option ${u === filter.user ? "selected" : ""}>${esc(u)}</option>`).join("");
    rows();
  }

  function exportCsv() {
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [[t("when"), t("who"), "", t("what"), t("detail")].map(q).join(";")]
      .concat(filtered().map((e) => [new Date(e.at).toISOString(), e.user, t("r_" + e.role), actionLabel(e.action), e.detail].map(q).join(";")));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8" }));
    a.download = `log-${exam.id || exam}.csv`; a.click();
  }

  function open(examOrId) {
    if (!root) build();
    exam = examOrId; filter = { q: "", group: "", user: "" };
    root.querySelector("[data-log-q]").value = "";
    render();
    root.classList.replace("hidden", "flex");
  }
  function close() { root?.classList.replace("flex", "hidden"); }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open-log]");
    if (b) { e.preventDefault(); open(b.dataset.openLog); }
  });

  window.NeuroLog = { open, close };
})();
