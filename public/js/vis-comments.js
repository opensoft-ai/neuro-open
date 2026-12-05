/* =====================================================================
   NeuroOpen · visualizador: comentários da equipe (protótipo)
   ---------------------------------------------------------------------
   Conversas internas sobre o exame. Cada conversa pode ser:
     - geral (o exame todo)
     - presa a um instante do traçado          anchor = { kind: "time", t }
     - presa a uma marcação ou evento          anchor = { kind: "ann", t, label, aid }
   Conversas presas ao traçado aparecem como balões na parte de baixo do
   traçado. Têm respostas, menções (@Nome avisam pelo sino) e podem ser
   resolvidas. Nunca entram no laudo nem na prévia.
   Guardado em localStorage["neuroopen-comments"] = { [examId]: [conversa] }
     conversa = { id, anchor|null, msgs: [{ id, by, at, text, mentions: [perfil] }], resolved: { by, at }|null }
   Em produção: tabela de comentários no servidor, com as mesmas permissões do exame.
   Atalho de desenvolvimento: /viewer?id=EX-2503&panel=comments (&comment=<id>)
   ===================================================================== */
(() => {
  const KEY = "neuroopen-comments";
  const ME_KEY = window.NeuroSession?.user()?.name || "";
  if (!ME_KEY || window.NeuroSession.user().profile === "clinic") return; // recepção não vê os comentários da equipe

  Object.assign(I18N.pt, {
    cm_open: "Comentários", cm_title: "Comentários", cm_close: "Fechar",
    cm_open_f: "Abertos", cm_done_f: "Resolvidos",
    cm_ph: "Escreva um comentário… use @ para mencionar", cm_reply_ph: "Responder…", cm_send: "Comentar", cm_reply: "Responder",
    cm_resolve: "Resolver", cm_reopen: "Reabrir", cm_delete: "Excluir", cm_delete_q: "Excluir a conversa?",
    cm_resolved_by: "Resolvido por {b}", cm_general: "Exame todo", cm_at: "Em {t}", cm_link: "Vincular",
    cm_link_none: "Exame todo (sem vínculo)", cm_link_now: "Instante no centro da tela · {t}", cm_link_marks: "Marcações e eventos nesta página",
    cm_link_nomarks: "Nenhuma marcação nesta página.", cm_unlink: "Tirar vínculo",
    cm_empty_open: "Nenhum comentário aberto.", cm_empty_done: "Nenhum comentário resolvido.",
    cm_empty_hint: "Comentários são conversas da equipe sobre este exame. Não entram no laudo.",
    cm_private: "Só a equipe vê",
    cm_toast: "Comentário publicado.", cm_toast_mention: "Comentário publicado. {n} avisado(s).",
    cm_from_mark: "Comentar", cm_from_pop: "Comentar",
    cm_now: "agora", cm_ago: "há {t}", cm_ann: "Marcação", cm_event: "Evento",
  });
  Object.assign(I18N.en, {
    cm_open: "Comments", cm_title: "Comments", cm_close: "Close",
    cm_open_f: "Open", cm_done_f: "Resolved",
    cm_ph: "Write a comment… use @ to mention", cm_reply_ph: "Reply…", cm_send: "Comment", cm_reply: "Reply",
    cm_resolve: "Resolve", cm_reopen: "Reopen", cm_delete: "Delete", cm_delete_q: "Delete the thread?",
    cm_resolved_by: "Resolved by {b}", cm_general: "Whole exam", cm_at: "At {t}", cm_link: "Link",
    cm_link_none: "Whole exam (no link)", cm_link_now: "Time at screen center · {t}", cm_link_marks: "Marks and events on this page",
    cm_link_nomarks: "No marks on this page.", cm_unlink: "Remove link",
    cm_empty_open: "No open comments.", cm_empty_done: "No resolved comments.",
    cm_empty_hint: "Comments are team conversations about this exam. They never go into the report.",
    cm_private: "Team only",
    cm_toast: "Comment posted.", cm_toast_mention: "Comment posted. {n} notified.",
    cm_from_mark: "Comment", cm_from_pop: "Comment here",
    cm_now: "now", cm_ago: "{t} ago", cm_ann: "Mark", cm_event: "Event",
  });

  /* ---------- estilos ---------- */
  const CM = "#ea580c", CM_DARK = "#fb923c";
  const tone = () => (document.documentElement.classList.contains("dark") ? CM_DARK : CM);
  const css = document.createElement("style");
  css.textContent = `
    #cmt { width: 380px; }
    @media (max-width: 1279px) { #cmt { width: 340px; } }
    .side-btn[data-tone="orange"] { --tone: ${CM}; }
    .dark .side-btn[data-tone="orange"] { --tone: ${CM_DARK}; }
    .cm-card { border: 1px solid var(--border); border-radius: 12px; background: var(--card); transition: border-color .15s, box-shadow .15s; }
    .cm-card[data-focus="true"] { border-color: color-mix(in oklab, ${CM} 55%, transparent); box-shadow: 0 0 0 3px color-mix(in oklab, ${CM} 15%, transparent); }
    .cm-card[data-done="true"] { opacity: .8; }
    .cm-anchor { display: inline-flex; max-width: 100%; align-items: center; gap: 5px; border-radius: 9999px; padding: 2px 9px; font-size: 12px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      color: ${CM}; background: color-mix(in oklab, ${CM} 11%, transparent); }
    .dark .cm-anchor { color: ${CM_DARK}; }
    button.cm-anchor:hover { background: color-mix(in oklab, ${CM} 20%, transparent); }
    .cm-anchor.cm-gen { color: var(--muted-foreground); background: var(--muted); }
    .cm-anchor svg { height: 13px; width: 13px; flex-shrink: 0; }
    .cm-av { display: flex; height: 28px; width: 28px; flex-shrink: 0; align-items: center; justify-content: center; border-radius: 9999px; font-size: 11px; font-weight: 600; color: #fff; }
    .cm-text { font-size: 14px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
    .cm-at { font-weight: 600; color: var(--primary); }
    .cm-act { display: inline-flex; align-items: center; gap: 5px; border-radius: 6px; padding: 4px 8px; font-size: 13px; font-weight: 500; color: var(--muted-foreground); }
    .cm-act:hover { background: var(--accent); color: var(--foreground); }
    .cm-act svg { height: 14px; width: 14px; }
    .cm-act[data-confirm="true"] { color: #dc2626; background: color-mix(in oklab, #dc2626 10%, transparent); }
    .cm-box { border: 1px solid var(--border); border-radius: 14px; background: var(--card); padding: 8px 8px 8px 12px; transition: border-color .15s, box-shadow .15s; }
    .cm-box:focus-within { border-color: color-mix(in oklab, ${CM} 50%, transparent); box-shadow: 0 6px 20px -10px color-mix(in oklab, ${CM} 45%, transparent); }
    .cm-box textarea { display: block; width: 100%; max-height: 140px; resize: none; background: transparent; font-size: 14px; line-height: 1.5; outline: none; }
    .cm-send { display: inline-flex; height: 32px; align-items: center; gap: 6px; border-radius: 9999px; padding: 0 12px; background: ${CM}; color: #fff; font-size: 13px; font-weight: 600; }
    .cm-send:disabled { background: var(--muted); color: var(--muted-foreground); }
    .cm-menu { position: absolute; z-index: 30; min-width: 240px; max-width: 320px; border: 1px solid var(--border); border-radius: 10px; background: var(--card); padding: 4px; box-shadow: 0 12px 30px -8px rgb(15 23 42 / .25); }
    .cm-menu button { display: flex; width: 100%; align-items: center; gap: 8px; border-radius: 6px; padding: 7px 9px; text-align: left; font-size: 13px; }
    .cm-menu button:hover, .cm-menu button[data-on="true"] { background: var(--accent); }
    .cm-menu svg { height: 15px; width: 15px; flex-shrink: 0; color: var(--muted-foreground); }
    .cm-menu p { padding: 6px 9px 2px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--muted-foreground); }
    .cm-mk { opacity: 0; }
    .group:hover .cm-mk, .cm-mk[data-has="true"] { opacity: 1; }
    .cm-mk[data-has="true"] { color: ${CM}; }
  `;
  document.head.append(css);

  /* ---------- dados ---------- */
  const USERS = window.NeuroSession?.USERS || {};
  const TEAM = Object.entries(USERS).filter(([, u]) => u.kind !== "clinic")
    .map(([k, u]) => ({ key: k, name: u.name, short: u.name.replace(/^(Dra?\.)\s*/, ""), role: u.role, kind: u.kind }));
  const userOf = (k) => TEAM.find((u) => u.key === k) || { key: k, name: k, short: k, role: { pt: "", en: "" } };
  const initials = (n) => n.replace(/^(Dra?\.)\s*/, "").split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const AV = { doctor: "#1d64d8", resident: "#7c3aed", technician: "#d97706" };

  const loadAll = () => JSON.parse(NeuroStore.getItem(KEY) || "{}");
  const saveAll = (all) => NeuroStore.setItem(KEY, JSON.stringify(all));
  const list = () => loadAll()[exam.id] || [];
  function save(threads) { const all = loadAll(); all[exam.id] = threads; saveAll(all); window.dispatchEvent(new Event("neuro:notif")); }

  // exemplos na primeira visita (uma vez por navegador)
  if (!NeuroStore.getItem(KEY + "-seeded")) {
    const now = Date.now(), m = 60000, all = loadAll();
    const msg = (by, ago, text, mentions = []) => ({ id: `m${now - ago}${by}`, by, at: now - ago, text, mentions });
    all["EX-2503"] ||= [
      { id: "c-2503-1", anchor: null, resolved: null, msgs: [
        msg("technician", 95 * m, "Mãe contou na recepção que ele dormiu só umas 3 horas ontem e esqueceu o anticonvulsivante de manhã. Não estava no pedido."),
        msg("doctor", 40 * m, "Obrigada, Carlos. Vou considerar na impressão."),
      ] },
      { id: "c-2503-2", anchor: { kind: "time", t: 14 }, resolved: null, msgs: [
        msg("technician", 90 * m, "Paciente tossiu e mexeu a cabeça aqui. É artefato de movimento, não precisa considerar."),
      ] },
      { id: "c-2503-3", anchor: { kind: "time", t: 62 }, resolved: { by: "technician", at: now - 20 * m }, msgs: [
        msg("doctor", 60 * m, "@Carlos Menezes a impedância de T8 parece alta neste trecho. Dá para conferir no próximo paciente se o eletrodo está bom?", ["technician"]),
        msg("technician", 25 * m, "Conferi. O eletrodo estava solto e já troquei."),
      ] },
    ];
    all["EX-2505"] ||= [
      { id: "c-2505-1", anchor: null, resolved: null, msgs: [
        msg("technician", 150 * m, "Criança chorou bastante na colocação dos eletrodos. Os primeiros 5 minutos têm bastante artefato muscular."),
      ] },
    ];
    saveAll(all);
    NeuroStore.setItem(KEY + "-seeded", "1");
  }

  /* ---------- utilitários ---------- */
  const L = (pt, en) => (lang === "en" ? en : pt);
  const ago = (ms) => {
    const mi = Math.max(0, Math.round((Date.now() - ms) / 60000));
    if (mi < 1) return t("cm_now");
    return t("cm_ago", { t: mi < 60 ? `${mi} min` : mi < 1440 ? `${Math.floor(mi / 60)} h` : `${Math.floor(mi / 1440)} d` });
  };
  const fullDate = (ms) => new Date(ms).toLocaleString(lang === "en" ? "en-US" : "pt-BR", { dateStyle: "short", timeStyle: "short" });
  const mentionRe = (u) => new RegExp(`@(${u.short.split(" ").map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("(?:\\s+")}${")?".repeat(u.short.split(" ").length - 1)})`, "i");
  const findMentions = (text) => TEAM.filter((u) => u.key !== ME_KEY && mentionRe(u).test(text)).map((u) => u.key);
  function fmtText(text) {
    let h = esc(text);
    for (const u of TEAM) h = h.replace(new RegExp(mentionRe(u).source, "gi"), (s) => `<span class="cm-at">${s}</span>`);
    return h;
  }
  const annOf = (a) => allAnn().find((x) => (a.aid != null && x.id === a.aid) || (Math.abs(x.t - a.t) < 0.01 && annLabel(x) === a.label));
  function anchorHtml(a, asButton = true) {
    if (!a) return `<span class="cm-anchor cm-gen"><i data-lucide="file-text"></i>${t("cm_general")}</span>`;
    const ic = a.kind === "ann" ? (a.src === "tech" ? "flag" : "bookmark") : "map-pin";
    const label = a.kind === "ann" ? `${fmtT(a.t)} · ${esc(a.label)}` : t("cm_at", { t: fmtT(a.t) });
    return asButton
      ? `<button type="button" class="cm-anchor" data-cm-jump="${a.t}"><i data-lucide="${ic}"></i>${label}</button>`
      : `<span class="cm-anchor"><i data-lucide="${ic}"></i>${label}</span>`;
  }
  const openCount = () => list().filter((c) => !c.resolved).length;

  /* ---------- painel ---------- */
  const pane = document.createElement("aside");
  pane.id = "cmt";
  pane.className = "hidden shrink-0 flex-col border-l border-border bg-background";
  pane.setAttribute("aria-label", "Comentários");
  ($("#asst") || $("#plot").closest("section")).insertAdjacentElement("afterend", pane);

  let filter = "open", focusId = null, draftAnchor = null, replyOpen = null, confirmDel = null;

  pane.innerHTML = `
    <div class="flex h-14 shrink-0 items-center gap-2.5 border-b border-border px-4">
      <span class="flex h-8 w-8 items-center justify-center rounded-lg" style="background:color-mix(in oklab, ${CM} 13%, transparent); color:${CM}"><i data-lucide="message-square-text" class="h-[18px] w-[18px]"></i></span>
      <p class="flex-1 text-base font-semibold">${t("cm_title")}</p>
      <button type="button" class="btn btn-ghost btn-icon text-muted-foreground" data-cm-close aria-label="${t("cm_close")}"><i data-lucide="x" class="h-4 w-4"></i></button>
    </div>
    <div class="flex shrink-0 items-center gap-2 border-b border-border px-4 py-2.5">
      <div class="seg" id="cm-filter"></div>
      <span class="ml-auto flex items-center gap-1 text-xs text-muted-foreground"><i data-lucide="lock" class="h-3.5 w-3.5"></i><span data-i18n="cm_private"></span></span>
    </div>
    <div id="cm-list" class="min-h-0 flex-1 space-y-3 overflow-y-auto p-4"></div>
    <form id="cm-form" class="relative shrink-0 border-t border-border p-3">
      <div class="mb-2 flex items-center gap-1.5" id="cm-anchor-row"></div>
      <div class="cm-box">
        <textarea id="cm-input" rows="2"></textarea>
        <div class="mt-1 flex items-center justify-end gap-2">
          <button type="submit" class="cm-send" id="cm-send" disabled><i data-lucide="send-horizontal" class="h-4 w-4"></i><span data-i18n="cm_send"></span></button>
        </div>
      </div>
    </form>`;

  const input = pane.querySelector("#cm-input");
  const sendBtn = pane.querySelector("#cm-send");

  function renderFilter() {
    const all = list(), o = all.filter((c) => !c.resolved).length, d = all.length - o;
    $("#cm-filter").innerHTML =
      `<button type="button" class="seg-btn" data-cm-filter="open" data-on="${filter === "open"}">${t("cm_open_f")}<span class="tabular-nums opacity-70">${o}</span></button>` +
      `<button type="button" class="seg-btn" data-cm-filter="done" data-on="${filter === "done"}">${t("cm_done_f")}<span class="tabular-nums opacity-70">${d}</span></button>`;
  }

  function msgHtml(m) {
    const u = userOf(m.by);
    return `
      <div class="flex gap-2.5">
        <span class="cm-av" style="background:${AV[userOf(m.by).kind] || "#64748b"}">${initials(u.name)}</span>
        <div class="min-w-0 flex-1">
          <p class="flex flex-wrap items-baseline gap-x-1.5 text-[13px] leading-tight">
            <span class="font-semibold">${esc(u.name)}${m.by === ME_KEY ? ` <span class="font-normal text-muted-foreground">(${L("você", "you")})</span>` : ""}</span>
            <span class="text-muted-foreground" title="${fullDate(m.at)}">${ago(m.at)}</span>
          </p>
          <p class="cm-text mt-1">${fmtText(m.text)}</p>
        </div>
      </div>`;
  }

  function renderList() {
    const all = list();
    const rows = all.filter((c) => (filter === "open" ? !c.resolved : c.resolved))
      .sort((a, b) => (filter === "open" ? (a.anchor?.t ?? -1) - (b.anchor?.t ?? -1) : b.resolved.at - a.resolved.at));
    $("#cm-list").innerHTML = rows.length ? rows.map((c) => {
      const mine = c.msgs[0]?.by === ME_KEY;
      return `
      <article class="cm-card" data-cm-id="${c.id}" data-focus="${focusId === c.id}" data-done="${!!c.resolved}">
        <div class="flex items-center gap-2 px-3.5 pt-3">
          <div class="min-w-0 flex-1">${anchorHtml(c.anchor)}</div>
          ${c.resolved ? `<span class="flex shrink-0 items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400"><i data-lucide="circle-check" class="h-3.5 w-3.5"></i>${t("cm_resolved_by", { b: esc(userOf(c.resolved.by).short.split(" ")[0]) })}</span>` : ""}
        </div>
        <div class="space-y-3.5 px-3.5 py-3">${c.msgs.map(msgHtml).join("")}</div>
        ${replyOpen === c.id ? `
          <div class="px-3.5 pb-3">
            <div class="cm-box"><textarea rows="2" data-cm-reply-input="${c.id}" placeholder="${t("cm_reply_ph")}"></textarea>
              <div class="mt-1 flex justify-end gap-2">
                <button type="button" class="cm-act" data-cm-reply-cancel>${t("cancel")}</button>
                <button type="button" class="cm-send" data-cm-reply-send="${c.id}"><i data-lucide="send-horizontal" class="h-4 w-4"></i>${t("cm_reply")}</button>
              </div>
            </div>
          </div>` : ""}
        <div class="flex items-center gap-1 border-t border-border px-2 py-1.5">
          ${!c.resolved ? `<button type="button" class="cm-act" data-cm-reply="${c.id}"><i data-lucide="reply"></i>${t("cm_reply")}</button>` : ""}
          <button type="button" class="cm-act" data-cm-resolve="${c.id}"><i data-lucide="${c.resolved ? "rotate-ccw" : "check"}"></i>${t(c.resolved ? "cm_reopen" : "cm_resolve")}</button>
          ${mine ? `<button type="button" class="cm-act ml-auto" data-cm-del="${c.id}" data-confirm="${confirmDel === c.id}"><i data-lucide="trash-2"></i>${confirmDel === c.id ? t("cm_delete_q") : ""}</button>` : ""}
        </div>
      </article>`;
    }).join("") : `
      <div class="px-4 py-12 text-center">
        <span class="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-muted text-muted-foreground"><i data-lucide="message-square" class="h-5 w-5"></i></span>
        <p class="mt-3 text-sm font-medium">${t(filter === "open" ? "cm_empty_open" : "cm_empty_done")}</p>
        <p class="mt-1 text-[13px] text-muted-foreground">${t("cm_empty_hint")}</p>
      </div>`;
    const ta = pane.querySelector("[data-cm-reply-input]");
    if (ta) { ta.addEventListener("keydown", stopKeys); setTimeout(() => ta.focus(), 30); }
  }

  function renderAnchorRow() {
    $("#cm-anchor-row").innerHTML = `
      ${anchorHtml(draftAnchor, false)}
      ${draftAnchor ? `<button type="button" class="cm-act !p-1" data-cm-unlink title="${t("cm_unlink")}" aria-label="${t("cm_unlink")}"><i data-lucide="x"></i></button>` : ""}
      <button type="button" class="cm-act ml-auto" data-cm-linkmenu><i data-lucide="link-2"></i>${t("cm_link")}</button>`;
  }

  function render() {
    if (pane.classList.contains("hidden")) return;
    renderFilter(); renderList(); renderAnchorRow();
    input.placeholder = t("cm_ph");
    pane.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    lucide.createIcons();
  }

  function renderBadge() {
    const n = openCount();
    const b = $("#cm-count");
    if (b) { b.textContent = n; b.classList.toggle("hidden", !n); }
  }

  /* ---------- abrir / fechar ---------- */
  function setOpen(on) {
    if (on && $("#asst") && !$("#asst").classList.contains("hidden")) $("#as-side-btn")?.click(); // um painel por vez
    pane.classList.toggle("hidden", !on); pane.classList.toggle("flex", on);
    $("#cm-side-btn")?.setAttribute("data-on", String(on));
    if (on) render();
    window.dispatchEvent(new Event("resize")); // o traçado se ajusta à nova largura
  }
  // o assistente abriu: fecha os comentários
  if ($("#asst")) new MutationObserver(() => {
    if (!$("#asst").classList.contains("hidden") && !pane.classList.contains("hidden")) setOpen(false);
  }).observe($("#asst"), { attributes: true, attributeFilter: ["class"] });

  /** Abre o painel pronto para comentar (vínculo opcional). */
  function startComment(anchor) {
    draftAnchor = anchor || null; filter = "open"; focusId = null;
    setOpen(true);
    setTimeout(() => input.focus(), 40);
  }
  function focusThread(id) {
    const c = list().find((x) => x.id === id); if (!c) return;
    filter = c.resolved ? "done" : "open"; focusId = id; replyOpen = null;
    setOpen(true);
    pane.querySelector(`[data-cm-id="${id}"]`)?.scrollIntoView({ block: "nearest" });
    if (c.anchor && typeof gotoEvent === "function") gotoEvent(c.anchor.t, 0);
  }

  /* ---------- menu "Vincular" ---------- */
  let menu = null;
  const closeMenu = () => { menu?.remove(); menu = null; };
  function openLinkMenu(btn) {
    closeMenu();
    const mid = view.t0 + view.page / 2;
    const marks = allAnn().filter((a) => a.t >= view.t0 && a.t <= view.t0 + view.page).slice(0, 8);
    menu = document.createElement("div");
    menu.className = "cm-menu";
    menu.innerHTML = `
      <button type="button" data-cm-pick="none"><i data-lucide="file-text"></i>${t("cm_link_none")}</button>
      <button type="button" data-cm-pick="time" data-t="${mid}"><i data-lucide="map-pin"></i>${t("cm_link_now", { t: fmtT(mid) })}</button>
      <p>${t("cm_link_marks")}</p>
      ${marks.length ? marks.map((a, i) => `<button type="button" data-cm-pick="ann" data-i="${i}"><i data-lucide="${a.by === "tech" ? "flag" : "bookmark"}"></i><span class="font-mono text-xs tabular-nums text-muted-foreground">${fmtT(a.t)}</span><span class="truncate">${esc(annLabel(a))}</span></button>`).join("")
        : `<span class="block px-2.5 py-1.5 text-[13px] text-muted-foreground">${t("cm_link_nomarks")}</span>`}`;
    menu._marks = marks;
    $("#cm-form").append(menu);
    const fr = $("#cm-form").getBoundingClientRect(), br = btn.getBoundingClientRect();
    menu.style.right = `${fr.right - br.right}px`;
    menu.style.bottom = `${fr.bottom - br.top + 4}px`;
    lucide.createIcons();
  }
  const annAnchor = (a) => ({ kind: "ann", t: a.t, label: annLabel(a), aid: a.id ?? null, src: a.by === "tech" ? "tech" : "doctor" });

  /* ---------- menções (@) ---------- */
  let mention = null; // { start, items, i }
  function mentionMenu() {
    const v = input.value, pos = input.selectionStart;
    const m = /(^|\s)@([\p{L} ]{0,20})$/u.exec(v.slice(0, pos));
    if (!m) { if (mention) { mention = null; closeMenu(); } return; }
    const q = m[2].toLowerCase().trim();
    const items = TEAM.filter((u) => u.key !== ME_KEY && (!q || u.short.toLowerCase().includes(q) || u.name.toLowerCase().includes(q)));
    if (!items.length) { mention = null; closeMenu(); return; }
    mention = { start: pos - m[2].length - 1, items, i: Math.min(mention?.i || 0, items.length - 1) };
    closeMenu();
    menu = document.createElement("div");
    menu.className = "cm-menu";
    menu.innerHTML = items.map((u, i) => `
      <button type="button" data-cm-mention="${u.key}" data-on="${i === mention.i}">
        <span class="cm-av !h-6 !w-6 !text-[10px]" style="background:${AV[u.kind] || "#64748b"}">${initials(u.name)}</span>
        <span class="min-w-0"><span class="block truncate font-medium">${esc(u.name)}</span><span class="block truncate text-xs text-muted-foreground">${esc(u.role[lang] || "")}</span></span>
      </button>`).join("");
    $("#cm-form").append(menu);
    menu.style.left = "12px"; menu.style.bottom = `${$("#cm-form").offsetHeight - 6}px`;
  }
  function pickMention(key) {
    const u = userOf(key), pos = input.selectionStart;
    input.value = input.value.slice(0, mention.start) + "@" + u.short + " " + input.value.slice(pos);
    const c = mention.start + u.short.length + 2;
    input.setSelectionRange(c, c);
    mention = null; closeMenu(); autosize(); updateSend(); input.focus();
  }

  /* ---------- publicar ---------- */
  const autosize = () => { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 140) + "px"; };
  const updateSend = () => { sendBtn.disabled = !input.value.trim(); };
  const newMsg = (text) => ({ id: "m" + Date.now(), by: ME_KEY, at: Date.now(), text, mentions: findMentions(text) });
  function notifyToast(m) {
    toast(m.mentions.length ? t("cm_toast_mention", { n: m.mentions.map((k) => userOf(k).short.split(" ")[0]).join(", ") }) : t("cm_toast"), "message-square-text");
  }
  function post() {
    const text = input.value.trim(); if (!text) return;
    const m = newMsg(text);
    const c = { id: "c" + Date.now(), anchor: draftAnchor, resolved: null, msgs: [m] };
    save([...list(), c]);
    NeuroData.logAction?.(exam.id, "comment_added", (draftAnchor ? fmtT(draftAnchor.t) + " · " : "") + text.slice(0, 80));
    input.value = ""; draftAnchor = null; focusId = c.id; filter = "open";
    autosize(); updateSend(); render(); renderBadge(); draw();
    pane.querySelector(`[data-cm-id="${c.id}"]`)?.scrollIntoView({ block: "nearest" });
    notifyToast(m);
  }
  function reply(id) {
    const ta = pane.querySelector(`[data-cm-reply-input="${id}"]`), text = ta?.value.trim();
    if (!text) return;
    const m = newMsg(text);
    save(list().map((c) => (c.id === id ? { ...c, msgs: [...c.msgs, m] } : c)));
    replyOpen = null; focusId = id; render(); notifyToast(m);
  }

  // atalhos do traçado não disparam enquanto se escreve
  function stopKeys(e) {
    e.stopPropagation();
    if (e.key === "Escape") { replyOpen = null; render(); }
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); reply(e.target.dataset.cmReplyInput); }
  }
  input.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (mention && menu) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); mention.i = (mention.i + (e.key === "ArrowDown" ? 1 : -1) + mention.items.length) % mention.items.length;
        menu.querySelectorAll("[data-cm-mention]").forEach((b, i) => b.setAttribute("data-on", String(i === mention.i))); return;
      }
      if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); pickMention(mention.items[mention.i].key); return; }
      if (e.key === "Escape") { e.preventDefault(); mention = null; closeMenu(); return; }
    }
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); post(); }
    if (e.key === "Escape") input.blur();
  });
  input.addEventListener("input", () => { autosize(); updateSend(); mentionMenu(); });
  input.addEventListener("click", mentionMenu);
  $("#cm-form").addEventListener("submit", (e) => { e.preventDefault(); post(); });

  pane.addEventListener("click", (e) => {
    const el = e.target.closest("button"); if (!el) { if (menu && !e.target.closest(".cm-menu")) closeMenu(); return; }
    const d = el.dataset;
    if (el.hasAttribute("data-cm-close")) { setOpen(false); return; }
    if (d.cmFilter) { filter = d.cmFilter; focusId = null; confirmDel = null; render(); return; }
    if (d.cmJump != null) {
      const id = el.closest("[data-cm-id]")?.dataset.cmId; focusId = id || null;
      gotoEvent(+d.cmJump, 0); render(); return;
    }
    if (el.hasAttribute("data-cm-linkmenu")) { if (menu) closeMenu(); else openLinkMenu(el); return; }
    if (d.cmPick) {
      draftAnchor = d.cmPick === "none" ? null : d.cmPick === "time" ? { kind: "time", t: +(+d.t).toFixed(2) } : annAnchor(menu._marks[+d.i]);
      closeMenu(); renderAnchorRow(); lucide.createIcons(); input.focus(); return;
    }
    if (el.hasAttribute("data-cm-unlink")) { draftAnchor = null; renderAnchorRow(); lucide.createIcons(); return; }
    if (d.cmMention) { pickMention(d.cmMention); return; }
    if (d.cmReply) { replyOpen = d.cmReply; focusId = d.cmReply; confirmDel = null; render(); return; }
    if (el.hasAttribute("data-cm-reply-cancel")) { replyOpen = null; render(); return; }
    if (d.cmReplySend) { reply(d.cmReplySend); return; }
    if (d.cmResolve) {
      const id = d.cmResolve;
      save(list().map((c) => (c.id === id ? { ...c, resolved: c.resolved ? null : { by: ME_KEY, at: Date.now() } } : c)));
      const now = list().find((c) => c.id === id);
      if (now?.resolved) NeuroData.logAction?.(exam.id, "comment_resolved", now.msgs[0]?.text.slice(0, 80) || "");
      focusId = null; render(); renderBadge(); draw();
      toast(L(now?.resolved ? "Conversa resolvida." : "Conversa reaberta.", now?.resolved ? "Thread resolved." : "Thread reopened."), now?.resolved ? "circle-check" : "rotate-ccw");
      return;
    }
    if (d.cmDel) {
      if (confirmDel !== d.cmDel) { confirmDel = d.cmDel; render(); return; }
      save(list().filter((c) => c.id !== d.cmDel)); confirmDel = null; render(); renderBadge(); draw();
      return;
    }
  });
  document.addEventListener("mousedown", (e) => { if (menu && !e.target.closest(".cm-menu, [data-cm-linkmenu]") && e.target !== input) closeMenu(); });

  /* ---------- botão no painel lateral (depois de "Marcações") ---------- */
  const sideBtn = document.createElement("button");
  sideBtn.id = "cm-side-btn"; sideBtn.type = "button"; sideBtn.className = "side-btn"; sideBtn.dataset.tone = "orange";
  sideBtn.innerHTML = `<i data-lucide="message-square-text"></i><span data-i18n="cm_open"></span>
    <span id="cm-count" class="ml-auto hidden rounded-full px-1.5 text-[11px] font-semibold tabular-nums text-white" style="background:${CM}"></span>`;
  sideBtn.addEventListener("click", () => setOpen(pane.classList.contains("hidden")));
  const anchorBtn = document.querySelector('#side-main [data-modal-open="marks"]');
  anchorBtn?.insertAdjacentElement("afterend", sideBtn);

  /* ---------- "Comentar aqui" no balão de nova marcação ---------- */
  const popFooter = $("#ann-pop [data-action='ann-cancel']")?.parentElement;
  if (popFooter) {
    popFooter.classList.remove("justify-end");
    $("#ann-pop").classList.replace("w-72", "w-80");
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn btn-ghost btn-sm mr-auto"; b.dataset.cmHere = "";
    b.style.color = CM;
    b.innerHTML = `<i data-lucide="message-square-plus" class="h-4 w-4"></i><span data-i18n="cm_from_pop"></span>`;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const s = pendingAnnT; closeAnnPopover();
      if (s != null) startComment({ kind: "time", t: +s.toFixed(2) });
    });
    popFooter.prepend(b);
  }

  /* ---------- "Comentar" em cada marcação/evento da lista ---------- */
  const countFor = (a) => list().filter((c) => c.anchor?.kind === "ann" && ((c.anchor.aid != null && c.anchor.aid === a.id) || (Math.abs(c.anchor.t - a.t) < 0.01 && c.anchor.label === annLabel(a)))).length;
  function decorateMarks() {
    const all = allAnn();
    const shown = marksFilter === "all" ? all : all.filter((a) => annKind(a) === marksFilter);
    $("#marks-list").querySelectorAll("[data-goto]").forEach((row, i) => {
      const a = shown[i]; if (!a || row.querySelector("[data-cm-mark]")) return;
      const n = countFor(a);
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn btn-ghost btn-icon cm-mk shrink-0"; b.dataset.cmMark = String(i); b.dataset.has = String(n > 0);
      b.title = t("cm_from_mark"); b.setAttribute("aria-label", t("cm_from_mark"));
      b.innerHTML = `<i data-lucide="${n ? "message-square-text" : "message-square-plus"}" class="h-4 w-4"></i>${n > 1 ? `<span class="text-[11px] font-semibold tabular-nums">${n}</span>` : ""}`;
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        closeModals();
        const th = list().find((c) => c.anchor?.kind === "ann" && countFor(a) && ((c.anchor.aid != null && c.anchor.aid === a.id) || (Math.abs(c.anchor.t - a.t) < 0.01 && c.anchor.label === annLabel(a))));
        if (th) focusThread(th.id); else { gotoEvent(a.t, a.d || 0); startComment(annAnchor(a)); }
      });
      const first = row.querySelector("[data-insert-one], [data-del-ann]");
      first ? row.insertBefore(b, first) : row.append(b);
    });
    lucide.createIcons();
  }
  const _renderMarks = renderMarks;
  renderMarks = function () { _renderMarks(); decorateMarks(); };

  /* ---------- balões no traçado ---------- */
  let pins = [];
  HOOKS.draw.push((c, xOf) => {
    pins = [];
    const W = canvas.clientWidth, H = canvas.clientHeight;
    const vis = list().filter((x) => !x.resolved && x.anchor && x.anchor.t >= view.t0 && x.anchor.t <= view.t0 + view.page)
      .sort((a, b) => a.anchor.t - b.anchor.t);
    if (!vis.length) return;
    const col = tone(), base = H - 8 - 34;
    const lanes = [];
    c.save();
    c.font = "600 12px Inter, sans-serif"; c.textBaseline = "middle"; c.textAlign = "left";
    for (const th of vis) {
      const x = Math.round(xOf(th.anchor.t)) + 0.5;
      const first = th.msgs[0], u = userOf(first?.by);
      const label = initials(u.name) + (th.msgs.length > 1 ? ` · ${th.msgs.length}` : "");
      const w = c.measureText(label).width + 30, h = 22;
      let lx = Math.min(Math.max(x - 8, 0), W - w - 2);
      let lane = lanes.findIndex((r) => lx > r + 4);
      if (lane < 0) lane = lanes.length < 3 ? lanes.length : lanes.length - 1;
      lanes[lane] = lx + w;
      const ly = base - lane * (h + 8);
      // linha discreta até o topo do traçado
      c.strokeStyle = col; c.globalAlpha = 0.45; c.setLineDash([2, 4]);
      c.beginPath(); c.moveTo(x, 28); c.lineTo(x, ly + h); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
      // balão com "rabinho"
      c.fillStyle = col;
      roundRect(lx, ly, w, h, 6); c.fill();
      c.beginPath(); c.moveTo(x - 4, ly + h - 1); c.lineTo(x, ly + h + 6); c.lineTo(x + 4, ly + h - 1); c.closePath(); c.fill();
      // ícone de conversa
      c.strokeStyle = "#fff"; c.lineWidth = 1.5; c.lineJoin = "round";
      const ix = lx + 7, iy = ly + 6;
      c.beginPath(); c.moveTo(ix + 2, iy); c.lineTo(ix + 10, iy); c.quadraticCurveTo(ix + 12, iy, ix + 12, iy + 2); c.lineTo(ix + 12, iy + 7);
      c.quadraticCurveTo(ix + 12, iy + 9, ix + 10, iy + 9); c.lineTo(ix + 5, iy + 9); c.lineTo(ix + 2, iy + 11.5); c.lineTo(ix + 2, iy + 9);
      c.quadraticCurveTo(ix, iy + 9, ix, iy + 7); c.lineTo(ix, iy + 2); c.quadraticCurveTo(ix, iy, ix + 2, iy); c.stroke();
      c.lineWidth = 1;
      c.fillStyle = "#fff"; c.fillText(label, lx + 22, ly + h / 2 + 0.5);
      if (focusId === th.id && !pane.classList.contains("hidden")) {
        c.strokeStyle = col; c.lineWidth = 2; roundRect(lx - 3, ly - 3, w + 6, h + 6, 8); c.stroke(); c.lineWidth = 1;
      }
      pins.push({ id: th.id, x: lx, y: ly, w, h: h + 6 });
    }
    c.restore();
  });
  const pinAt = (e) => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    return pins.find((p) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h);
  };
  // captura antes do clique do traçado (que abriria uma nova marcação)
  canvas.addEventListener("click", (e) => {
    const p = pinAt(e); if (!p) return;
    e.stopImmediatePropagation(); focusThread(p.id); draw();
  }, true);
  canvas.addEventListener("mousedown", (e) => { if (pinAt(e)) e.stopImmediatePropagation(); }, true);
  canvas.addEventListener("mousemove", (e) => { const on = !!pinAt(e); if (on !== canvas._cmHover) { canvas._cmHover = on; canvas.style.cursor = on ? "pointer" : ""; } });

  /* ---------- ganchos ---------- */
  HOOKS.render.push(() => { renderBadge(); render(); });
  HOOKS.model.push((m) => {
    if (!m.ready) return;
    const q = new URLSearchParams(location.search);
    if (q.get("comment")) focusThread(q.get("comment"));
    else if (q.get("panel") === "comments") setOpen(true);
  });
  window.addEventListener("storage", (e) => { if (e.key === KEY) { renderBadge(); render(); draw(); } });
  renderBadge();
})();
