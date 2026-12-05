/* =====================================================================
   NeuroOpen · notificações (sino da sidebar) — protótipo
   ---------------------------------------------------------------------
   Modal com os avisos. Gera os avisos a partir da fila (data.js):
     - exame urgente aguardando laudo
     - laudo liberado (últimas 48 h)
     - exame novo cadastrado na tela "Novo exame"
   "Lidas" = tudo antes de localStorage["neuroopen-notif-read"] (timestamp).
   Em produção: tabela de notificações + push/WebSocket.
   Requer: data.js, lucide, e o botão #notif-btn na página.
   ===================================================================== */
(() => {
  const READ_KEY = "neuroopen-notif-read";
  const I18N = {
    pt: {
      title: "Notificações", close: "Fechar", mark_all: "Marcar todas como lidas", empty: "Nenhuma notificação.",
      urgent: "Exame urgente aguardando laudo", reported: "Laudo liberado", created: "Novo exame cadastrado",
      critical: "Resultado crítico · confirmar leitura", critical_ack: "Resultado crítico · leitura confirmada", to: "para {r}", ack_by: "confirmado por {b}",
      by: "por {d}", ago: "há {t}", now: "agora", min: "min", h: "h", d: "d",
      type_routine: "EEG de rotina", type_prolonged: "EEG prolongado", type_sleep: "EEG com sono", type_video: "Vídeo-EEG",
      mention: "{who} mencionou você", reply: "{who} respondeu um comentário",
    },
    en: {
      title: "Notifications", close: "Close", mark_all: "Mark all as read", empty: "No notifications.",
      urgent: "Urgent exam awaiting report", reported: "Report released", created: "New exam registered",
      critical: "Critical result · confirm receipt", critical_ack: "Critical result · receipt confirmed", to: "to {r}", ack_by: "confirmed by {b}",
      by: "by {d}", ago: "{t} ago", now: "now", min: "min", h: "h", d: "d",
      type_routine: "Routine EEG", type_prolonged: "Prolonged EEG", type_sleep: "Sleep EEG", type_video: "Video-EEG",
      mention: "{who} mentioned you", reply: "{who} replied to a comment",
    },
  };
  const STYLE = {
    urgent:   { icon: "siren",      cls: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400" },
    reported: { icon: "file-check", cls: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" },
    created:  { icon: "file-plus",  cls: "bg-primary-soft text-primary dark:text-blue-300" },
    critical: { icon: "siren",      cls: "bg-red-600 text-white" },
    critical_ack: { icon: "phone-call", cls: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300" },
    mention:  { icon: "at-sign",             cls: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400" },
    reply:    { icon: "message-square-text", cls: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400" },
  };

  const btn = document.getElementById("notif-btn");
  if (!btn || !window.NeuroData) return;

  const lang = () => NeuroStore.getItem("neuroopen-lang") || "pt";
  const t = (k, v = {}) => (I18N[lang()][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ago = (ms) => {
    const m = Math.max(0, Math.round((Date.now() - ms) / 60000));
    if (m < 1) return t("now");
    const v = m < 60 ? `${m} ${t("min")}` : m < 1440 ? `${Math.floor(m / 60)} ${t("h")}` : `${Math.floor(m / 1440)} ${t("d")}`;
    return t("ago", { t: v });
  };

  function build() {
    const now = Date.now();
    const created = new Set(JSON.parse(NeuroStore.getItem("neuroopen-exams-extra") || "[]").map((e) => e.id));
    const items = [];
    NeuroData.loadExams().forEach((e) => {
      // resultado crítico: fica aberto (e no topo) até alguém registrar a confirmação de leitura
      if (e.critical) {
        const c = e.critical, rq = c.requester?.name || "—";
        if (!c.ack) items.push({ kind: "critical", pinned: true, at: c.markedAt, exam: e, sub: `${e.patient} · ${t("to", { r: rq })} · ${c.markedBy}` });
        else items.push({ kind: "critical_ack", at: c.ack.at, exam: e, sub: `${e.patient} · ${t("ack_by", { b: c.ack.by })}` });
      }
      const received = now - e.receivedMin * 60000;
      if (e.status === "reported" && e.reportedMin < 2880)
        items.push({ kind: "reported", at: now - e.reportedMin * 60000, exam: e, sub: `${e.patient} · ${t("by", { d: e.doctor })}` });
      else if (e.status !== "reported" && e.priority === "urgent")
        items.push({ kind: "urgent", at: received, exam: e, sub: `${e.patient} · ${t("type_" + e.type)}` });
      else if (created.has(e.id))
        items.push({ kind: "created", at: received, exam: e, sub: `${e.patient} · ${t("type_" + e.type)}` });
    });
    // comentários da equipe (vis-comments.js): menções a mim e respostas em conversas de que participei
    const me = window.NeuroSession?.user()?.name, users = window.NeuroSession?.USERS || {};
    if (me && window.NeuroSession.user().profile !== "clinic") {
      const byId = new Map(NeuroData.loadExams().map((e) => [e.id, e]));
      Object.entries(JSON.parse(NeuroStore.getItem("neuroopen-comments") || "{}")).forEach(([examId, threads]) => {
        const ex = byId.get(examId); if (!ex) return;
        threads.forEach((th) => th.msgs.forEach((m, i) => {
          if (m.by === me || now - m.at > 7 * 86400000) return;
          const mentioned = (m.mentions || []).includes(me);
          const inThread = th.msgs.slice(0, i).some((x) => x.by === me);
          if (!mentioned && !inThread) return;
          const who = (users[m.by]?.name || m.by);
          items.push({ kind: mentioned ? "mention" : "reply", who, at: m.at, exam: ex, thread: th.id,
            sub: `${ex.patient} · “${m.text.length > 70 ? m.text.slice(0, 70) + "…" : m.text}”` });
        }));
      });
    }
    return items.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.at - a.at);
  }

  // Modal centralizado
  const overlay = document.createElement("div");
  overlay.id = "notif-modal";
  overlay.className = "fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm";
  overlay.innerHTML = `<div class="w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-2xl" role="dialog" aria-modal="true"></div>`;
  document.body.appendChild(overlay);
  const panel = overlay.firstElementChild;

  let items = [];
  const lastRead = () => +NeuroStore.getItem(READ_KEY) || 0;

  function renderBadge() {
    items = build();
    const unread = items.filter((i) => i.pinned || i.at > lastRead()).length;
    const badge = btn.querySelector("[data-notif-count]");
    badge.textContent = unread > 9 ? "9+" : unread;
    badge.classList.toggle("hidden", !unread);
    // aviso crítico pendente deixa o contador vermelho e pulsando
    const crit = items.some((i) => i.pinned);
    badge.classList.toggle("bg-red-600", crit); badge.classList.toggle("animate-pulse", crit);
    btn.title = t("title");
    btn.setAttribute("aria-label", t("title"));
  }

  function renderPanel() {
    const read = lastRead();
    const unread = items.filter((i) => !i.pinned && i.at > read).length;
    panel.innerHTML = `
      <div class="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
        <h2 class="flex items-center gap-2 text-base font-semibold"><i data-lucide="bell" class="h-4 w-4 text-primary"></i>${t("title")}</h2>
        <div class="flex items-center gap-2">
          ${unread ? `<button class="text-xs font-medium text-primary hover:underline" data-notif-readall>${t("mark_all")}</button>` : ""}
          <button class="btn btn-ghost btn-icon text-muted-foreground" data-notif-close aria-label="${t("close")}"><i data-lucide="x" class="h-4 w-4"></i></button>
        </div>
      </div>
      <div class="max-h-[60vh] overflow-y-auto">
        ${items.length ? items.map((n, i) => `
          <button class="flex w-full items-start gap-3 border-b border-border px-4 py-3 text-left last:border-0 hover:bg-accent ${n.pinned ? "bg-red-50 dark:bg-red-500/10" : n.at > read ? "bg-primary-soft/40" : ""}" data-notif="${i}">
            <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${STYLE[n.kind].cls}"><i data-lucide="${STYLE[n.kind].icon}" class="h-4 w-4"></i></span>
            <span class="min-w-0 flex-1">
              <span class="block text-sm font-medium ${n.pinned ? "text-red-700 dark:text-red-300" : ""}">${esc(t(n.kind, { who: n.who || "" }))}</span>
              <span class="block truncate text-xs text-muted-foreground">${esc(n.sub)}</span>
              <span class="mt-0.5 block text-[11px] text-muted-foreground">${n.exam.id} · ${ago(n.at)}</span>
            </span>
            ${n.pinned ? `<span class="mt-2 h-2 w-2 shrink-0 animate-pulse rounded-full bg-red-600"></span>` : n.at > read ? `<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"></span>` : ""}
          </button>`).join("")
        : `<p class="px-4 py-10 text-center text-sm text-muted-foreground">${t("empty")}</p>`}
      </div>`;
    lucide.createIcons();
  }

  const isOpen = () => overlay.classList.contains("flex");
  function open() { renderBadge(); renderPanel(); overlay.classList.replace("hidden", "flex"); }
  const close = () => overlay.classList.replace("flex", "hidden");

  btn.addEventListener("click", open);
  overlay.addEventListener("mousedown", (e) => { if (e.target === overlay) close(); });
  panel.addEventListener("click", (e) => {
    if (e.target.closest("[data-notif-close]")) { close(); return; }
    if (e.target.closest("[data-notif-readall]")) {
      NeuroStore.setItem(READ_KEY, Date.now()); renderBadge(); renderPanel(); return;
    }
    const el = e.target.closest("[data-notif]");
    if (!el) return;
    const n = items[+el.dataset.notif], ex = n.exam;
    sessionStorage.setItem("neuroopen-current-exam", JSON.stringify(ex));
    if (n.thread) { location.href = `/viewer?id=${encodeURIComponent(ex.id)}&comment=${encodeURIComponent(n.thread)}`; return; }
    location.href = `${ex.status === "reported" || ex.critical ? "/report" : "/viewer"}?id=${encodeURIComponent(ex.id)}`;
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-lang]")) setTimeout(() => { renderBadge(); if (isOpen()) renderPanel(); });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) close(); });

  window.addEventListener("neuro:notif", () => { renderBadge(); if (isOpen()) renderPanel(); });
  // outra aba marcou resultado crítico: avisa na hora
  window.addEventListener("storage", (e) => { if (e.key === "neuroopen-critical" || e.key === "neuroopen-comments") renderBadge(); });
  renderBadge();
  // a fila pode mudar (exclusão, prioridade) — atualiza o contador periodicamente
  setInterval(renderBadge, 30000);
})();
