/* =====================================================================
   NeuroOpen · visualizador: editor de montagens e exibição por canal
   ---------------------------------------------------------------------
   Montagens do usuário (localStorage "neuroopen-montages", por usuário): lista de derivações A-B, A-REF, A-AVG
   ou o canal como gravado, com separadores entre grupos. Só aparecem no seletor as válidas para o arquivo aberto.
   Por canal no traçado: ocultar, multiplicador de sensibilidade e destaque (cor), salvos por exame.
   ===================================================================== */
(() => {
  Object.assign(I18N.pt, {
    me_open: "Montagens e canais", me_title: "Editor de montagens e canais", me_mine: "Minhas montagens", me_builtin: "Montagens padrão",
    me_new: "Nova montagem", me_new_name: "Montagem {n}", me_copy: "{name} (cópia)", me_name: "Nome", me_derivs: "Derivações",
    me_add: "Derivação", me_gap: "Separador", me_gap_row: "separador entre grupos", me_save: "Salvar", me_save_use: "Salvar e usar",
    me_delete: "Excluir", me_dup: "Duplicar", me_dup_edit: "Duplicar para editar", me_readonly: "Montagem padrão: duplique para editar.",
    me_invalid: "Não serve para este arquivo: {list}", me_valid: "Válida para este arquivo", me_empty: "Nenhuma montagem sua ainda.",
    me_asrec: "(como gravado)", me_ref: "REF (referência do registro)", me_avg: "AVG (média comum)",
    me_err_name: "Dê um nome à montagem.", me_err_rows: "Inclua pelo menos uma derivação.", me_err_ch: "Escolha os canais de todas as derivações.",
    me_saved: "Montagem salva.", me_deleted: "Montagem excluída.", me_del_confirm: "Excluir a montagem “{name}”?", me_unsaved: "alterações não salvas",
    me_up: "Subir", me_down: "Descer", me_remove: "Remover",
    me_display: "Canais na tela", me_display_hint: "Vale para a montagem atual ({m}). Clique no nome de um canal no traçado para ajustar rapidamente.",
    me_visible: "Visível", me_mult: "Sensibilidade", me_color: "Destaque", me_reset: "Restaurar padrão", me_reset_done: "Exibição dos canais restaurada.",
    ch_hide: "Ocultar canal", ch_show: "Mostrar", ch_mult: "Ganho deste canal", ch_hl: "Destacar", ch_reset: "Restaurar canal", ch_editor: "Editor de montagens…",
    ch_last: "Pelo menos um canal precisa ficar visível.", ch_hidden_n: "{n} ocultos", ch_none: "Sem destaque",
  });
  Object.assign(I18N.en, {
    me_open: "Montages & channels", me_title: "Montage and channel editor", me_mine: "My montages", me_builtin: "Standard montages",
    me_new: "New montage", me_new_name: "Montage {n}", me_copy: "{name} (copy)", me_name: "Name", me_derivs: "Derivations",
    me_add: "Derivation", me_gap: "Separator", me_gap_row: "separator between groups", me_save: "Save", me_save_use: "Save and use",
    me_delete: "Delete", me_dup: "Duplicate", me_dup_edit: "Duplicate to edit", me_readonly: "Standard montage: duplicate it to edit.",
    me_invalid: "Not valid for this file: {list}", me_valid: "Valid for this file", me_empty: "No montages of yours yet.",
    me_asrec: "(as recorded)", me_ref: "REF (recording reference)", me_avg: "AVG (common average)",
    me_err_name: "Give the montage a name.", me_err_rows: "Add at least one derivation.", me_err_ch: "Choose the channels of every derivation.",
    me_saved: "Montage saved.", me_deleted: "Montage deleted.", me_del_confirm: "Delete the montage “{name}”?", me_unsaved: "unsaved changes",
    me_up: "Move up", me_down: "Move down", me_remove: "Remove",
    me_display: "Channels on screen", me_display_hint: "Applies to the current montage ({m}). Click a channel name on the trace for quick changes.",
    me_visible: "Visible", me_mult: "Sensitivity", me_color: "Highlight", me_reset: "Reset to default", me_reset_done: "Channel display reset.",
    ch_hide: "Hide channel", ch_show: "Show", ch_mult: "Gain of this channel", ch_hl: "Highlight", ch_reset: "Reset channel", ch_editor: "Montage editor…",
    ch_last: "At least one channel must stay visible.", ch_hidden_n: "{n} hidden", ch_none: "No highlight",
  });

  const STORE = "neuroopen-montages";
  const MULTS = [0.25, 0.5, 1, 2, 4];
  const COLORS = ["#dc2626", "#2563eb", "#059669", "#d97706", "#7c3aed"];
  const userKey = () => sessionUser().name || "default";
  const loadAll = () => { try { return JSON.parse(NeuroStore.getItem(STORE) || "{}"); } catch { return {}; } };
  const mine = () => loadAll()[userKey()] || [];
  const saveMine = (list) => { const all = loadAll(); all[userKey()] = list; NeuroStore.setItem(STORE, JSON.stringify(all)); };

  // canais disponíveis no registro atual (ordem do arquivo; no sintético, 10-20 + ECG)
  const channels = () => MODEL?.kind === "edf" ? MODEL.shownNames : Object.keys(IDX);
  // derivação válida para um registro: canais existentes; AVG só com média comum calculada
  function missing(rows, m) {
    const out = new Set();
    for (const d of rows) if (d) for (const c of d) {
      if (c === "REF") continue;
      if (c === "AVG") { if (!m.sig?.avg) out.add("AVG"); continue; }
      if (!(c in m.idx)) out.add(c);
    }
    return [...out];
  }
  HOOKS.montages.push((m) => {
    const res = {};
    if (!m.ready) return res;
    for (const mt of mine()) {
      if (!mt.rows.some(Boolean) || missing(mt.rows, m).length) continue;
      const arr = mt.rows.map((d) => d ? [...d] : null); arr.name = mt.name;
      res["c:" + mt.id] = arr;
    }
    return res;
  });
  window.montageName = (k) => k?.startsWith("c:") ? (MONTAGES[k]?.name || k) : t("m_" + k);
  const refreshMontages = () => { MONTAGES = buildMontages(MODEL); if (!MONTAGES[view.montage]) view.montage = MODEL.defaultMontage; segCache.key = ""; renderToolbar(); draw(); };

  /* ---------- exibição por canal (salva por exame) ---------- */
  const CHV_KEY = `neuroopen-chview-${exam.id}`;
  const saveChv = () => { if (persist()) NeuroStore.setItem(CHV_KEY, JSON.stringify(view.chv)); };
  function setChv(label, patch) {
    const cur = { ...(view.chv[label] || {}), ...patch };
    if (patch.hidden) {   // não deixa ocultar o último canal visível
      const left = segments().filter((r) => r.label !== label && !view.chv[r.label]?.hidden);
      if (!left.length) { toast(t("ch_last"), "info"); return false; }
    }
    for (const k of Object.keys(cur)) if (cur[k] == null || cur[k] === false || (k === "mult" && cur[k] === 1)) delete cur[k];
    if (Object.keys(cur).length) view.chv[label] = cur; else delete view.chv[label];
    saveChv(); draw(); return true;
  }
  HOOKS.model.push((m) => {
    if (!m.ready) return;
    if (m.adhoc) view.chv = {};
    else { try { view.chv = JSON.parse(NeuroStore.getItem(CHV_KEY) || "{}"); } catch { view.chv = {}; } }
  });

  /* ---------- popover do canal (clique no nome) ---------- */
  document.body.insertAdjacentHTML("beforeend", `<div id="ch-pop" class="absolute z-30 hidden w-60 rounded-lg border border-border bg-card p-3 text-sm shadow-xl"></div>`);
  $("#plot").appendChild($("#ch-pop"));
  let popLabel = null;
  function openChPop(label, x, y) {
    popLabel = label;
    const o = view.chv[label] || {}, pop = $("#ch-pop");
    pop.innerHTML = `
      <div class="flex items-center justify-between gap-2"><p class="font-semibold">${esc(label)}</p>
        <button class="btn btn-ghost btn-icon h-6 w-6 text-muted-foreground" data-chp="close"><i data-lucide="x" class="h-3.5 w-3.5"></i></button></div>
      <button class="btn btn-outline btn-sm mt-2 w-full justify-start" data-chp="hide"><i data-lucide="eye-off" class="h-3.5 w-3.5"></i>${t("ch_hide")}</button>
      <p class="mt-3 text-xs text-muted-foreground">${t("ch_mult")}</p>
      <div class="seg mt-1 w-full p-0.5">${MULTS.map((v) => `<button class="seg-btn flex-1 px-1 py-0.5 text-xs" data-chp-mult="${v}" data-on="${(o.mult || 1) === v}">×${fmtNum(v, v % 1 ? 2 : 0)}</button>`).join("")}</div>
      <p class="mt-3 text-xs text-muted-foreground">${t("ch_hl")}</p>
      <div class="mt-1 flex items-center gap-1.5">
        <button class="flex h-6 w-6 items-center justify-center rounded-full border border-input text-muted-foreground" data-chp-color="" title="${esc(t("ch_none"))}" ${!o.color ? 'style="outline:2px solid var(--primary);outline-offset:1px"' : ""}><i data-lucide="ban" class="h-3 w-3"></i></button>
        ${COLORS.map((c) => `<button class="h-6 w-6 rounded-full" data-chp-color="${c}" style="background:${c};${o.color === c ? "outline:2px solid var(--primary);outline-offset:1px" : ""}"></button>`).join("")}
      </div>
      <div class="mt-3 flex items-center justify-between border-t border-border pt-2 text-xs">
        <button class="font-medium text-muted-foreground hover:text-foreground" data-chp="reset">${t("ch_reset")}</button>
        <button class="font-medium text-primary hover:underline" data-action="montage-editor">${t("ch_editor")}</button>
      </div>`;
    pop.classList.remove("hidden");
    const r = $("#plot").getBoundingClientRect();
    pop.style.left = `${Math.max(8, Math.min(x - r.left + 6, r.width - pop.offsetWidth - 8))}px`;
    pop.style.top = `${Math.max(8, Math.min(y - r.top - 10, r.height - pop.offsetHeight - 8))}px`;
    lucide.createIcons({ nodes: [pop] });
  }
  const closeChPop = () => { $("#ch-pop").classList.add("hidden"); popLabel = null; };
  // clique na coluna dos nomes (o traçado em si continua criando marcações)
  canvas.addEventListener("click", (e) => {
    if (!geom || view.ruler) return;
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (x >= LABEL_W || y < TOP) { closeChPop(); return; }
    const i = Math.floor((y - TOP) / geom.rowH), row = geom.rows[i];
    if (row) openChPop(row.label, e.clientX, e.clientY);
  });
  canvas.addEventListener("mousemove", (e) => {
    const x = e.clientX - canvas.getBoundingClientRect().left;
    if (!view.ruler && !view.selTool) canvas.style.cursor = x < LABEL_W ? "pointer" : "";
  });
  $("#ch-pop").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || !popLabel) return;
    const L = popLabel;
    if (b.dataset.chp === "close") closeChPop();
    else if (b.dataset.chp === "hide") { if (setChv(L, { hidden: true })) closeChPop(); }
    else if (b.dataset.chp === "reset") { delete view.chv[L]; saveChv(); draw(); closeChPop(); }
    else if (b.dataset.chpMult) { setChv(L, { mult: +b.dataset.chpMult }); openChPop(L, ...popPos()); }
    else if (b.dataset.chpColor !== undefined) { setChv(L, { color: b.dataset.chpColor || null }); openChPop(L, ...popPos()); }
    else if (b.dataset.action === "montage-editor") closeChPop();
  });
  const popPos = () => { const r = $("#ch-pop").getBoundingClientRect(); return [r.left - 6, r.top + 10]; };
  document.addEventListener("mousedown", (e) => { if (popLabel && !e.target.closest("#ch-pop") && e.target !== canvas) closeChPop(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeChPop(); });

  /* ---------- modal do editor ---------- */
  document.body.insertAdjacentHTML("beforeend", `
  <div class="modal fixed inset-0 z-40 hidden items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6" data-modal="montage">
    <div class="card flex h-full max-h-[880px] w-full max-w-6xl flex-col overflow-hidden shadow-2xl">
      <div class="flex items-center gap-3 border-b border-border px-5 py-3">
        <i data-lucide="sliders-horizontal" class="h-4 w-4 shrink-0 text-primary"></i>
        <div class="min-w-0 flex-1 leading-tight"><h2 class="text-base font-semibold" data-i18n="me_title"></h2><p id="me-sub" class="truncate text-xs text-muted-foreground"></p></div>
        <button class="btn btn-ghost btn-icon text-muted-foreground" data-modal-close data-i18n-title="close"><i data-lucide="x" class="h-4 w-4"></i></button>
      </div>
      <div class="grid min-h-0 flex-1 lg:grid-cols-[230px_minmax(0,1fr)_300px]">
        <aside id="me-list" class="min-h-0 overflow-y-auto border-border p-3 lg:border-r"></aside>
        <section id="me-edit" class="flex min-h-0 flex-col border-border lg:border-r"></section>
        <section class="flex min-h-0 flex-col">
          <div class="border-b border-border px-4 py-3"><p class="text-sm font-semibold" data-i18n="me_display"></p><p id="me-disp-hint" class="mt-0.5 text-[11px] leading-snug text-muted-foreground"></p></div>
          <div id="me-disp" class="min-h-0 flex-1 overflow-y-auto px-2 py-1"></div>
          <div class="border-t border-border px-4 py-2.5"><button class="btn btn-outline btn-sm w-full" data-me="reset-disp"><i data-lucide="rotate-ccw" class="h-3.5 w-3.5"></i><span data-i18n="me_reset"></span></button></div>
        </section>
      </div>
    </div>
  </div>`);
  const meModal = document.querySelector('[data-modal="montage"]');
  meModal.addEventListener("mousedown", (e) => { if (e.target === meModal) closeModals(); });

  // seleção atual: { kind: "builtin", key } ou { kind: "custom", id, draft, dirty }
  let sel = null;
  const BUILTIN = () => Object.keys(MONTAGES).filter((k) => !k.startsWith("c:"));
  function pick(s) { sel = s; renderEditor(); }
  function startDraft(mt) { pick({ kind: "custom", id: mt.id, draft: { name: mt.name, rows: mt.rows.map((d) => d ? [...d] : null) }, dirty: false, isNew: !!mt.isNew }); }

  function renderList() {
    const list = mine();
    const item = (on, inner, attrs) => `<button class="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] ${on ? "bg-primary-soft font-medium text-primary" : "hover:bg-accent"}" ${attrs}>${inner}</button>`;
    $("#me-list").innerHTML = `
      <p class="side-title px-1">${t("me_builtin")}</p>
      <div class="mt-1.5 space-y-0.5">${BUILTIN().map((k) => item(sel?.kind === "builtin" && sel.key === k,
        `<i data-lucide="lock" class="h-3 w-3 shrink-0 text-muted-foreground"></i><span class="truncate">${esc(montageName(k))}</span>`, `data-me-builtin="${k}"`)).join("")}</div>
      <div class="mt-4 flex items-center justify-between px-1"><p class="side-title">${t("me_mine")}</p>
        <button class="btn btn-ghost btn-sm h-7 px-2 text-xs text-primary" data-me="new"><i data-lucide="plus" class="h-3.5 w-3.5"></i>${t("me_new")}</button></div>
      <div class="mt-1.5 space-y-0.5">${list.length ? list.map((mt) => {
        const miss = missing(mt.rows, MODEL);
        return item(sel?.kind === "custom" && sel.id === mt.id,
          `<span class="h-1.5 w-1.5 shrink-0 rounded-full ${miss.length ? "bg-amber-500" : "bg-emerald-500"}"></span><span class="min-w-0 flex-1 truncate">${esc(mt.name)}</span>${view.montage === "c:" + mt.id ? `<i data-lucide="eye" class="h-3 w-3 shrink-0"></i>` : ""}`,
          `data-me-custom="${esc(mt.id)}" title="${esc(miss.length ? t("me_invalid", { list: miss.join(", ") }) : t("me_valid"))}"`);
      }).join("") : `<p class="px-2 py-2 text-xs text-muted-foreground">${t("me_empty")}</p>`}</div>`;
  }

  function chanOptions(cur, extra) {
    const opts = [...extra, ...channels().map((c) => [c, c])];
    if (cur && !opts.some(([v]) => v === cur)) opts.push([cur, `${cur} ⚠`]);
    return opts.map(([v, l]) => `<option value="${esc(v)}" ${v === cur ? "selected" : ""}>${esc(l)}</option>`).join("");
  }
  function renderEditor() {
    renderList();
    const ed = $("#me-edit");
    if (!sel) { sel = { kind: "builtin", key: MONTAGES[view.montage] && !view.montage.startsWith("c:") ? view.montage : BUILTIN()[0] }; }
    const ro = sel.kind === "builtin";
    const rows = ro ? MONTAGES[sel.key] || [] : sel.draft.rows;
    const sel2 = (i, cur, extra, part) => `<span class="relative min-w-0 flex-1"><select class="select h-7 w-full text-xs" data-me-ch="${i}" data-part="${part}" ${ro ? "disabled" : ""}>${chanOptions(cur, extra)}</select></span>`;
    const avgOk = !!MODEL.sig?.avg;
    const bExtra = [["", t("me_asrec")], ["REF", t("me_ref")], ...(avgOk || rows.some((d) => d?.[1] === "AVG") ? [["AVG", t("me_avg")]] : [])];
    const miss = ro ? [] : missing(rows, MODEL);
    ed.innerHTML = `
      <div class="flex flex-wrap items-end gap-3 border-b border-border px-4 py-3">
        <label class="min-w-0 flex-1 text-xs text-muted-foreground"><span>${t("me_name")}</span>
          <input id="me-name" class="input mt-1 h-8 text-[13px]" value="${esc(ro ? montageName(sel.key) : sel.draft.name)}" ${ro ? "disabled" : ""} /></label>
        ${ro ? `<button class="btn btn-outline btn-sm" data-me="dup"><i data-lucide="copy" class="h-3.5 w-3.5"></i>${t("me_dup_edit")}</button>`
            : `<button class="btn btn-ghost btn-sm" data-me="dup"><i data-lucide="copy" class="h-3.5 w-3.5"></i>${t("me_dup")}</button>
               <button class="btn btn-ghost btn-sm text-destructive" data-me="del"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i>${t("me_delete")}</button>`}
      </div>
      <div class="flex items-center justify-between px-4 pb-1 pt-3">
        <p class="side-title">${t("me_derivs")} <span class="normal-case tracking-normal">· ${rows.filter(Boolean).length}</span></p>
        ${ro ? `<p class="text-[11px] text-muted-foreground">${t("me_readonly")}</p>` : `<div class="flex gap-1">
          <button class="btn btn-outline btn-sm h-7 px-2 text-xs" data-me="add"><i data-lucide="plus" class="h-3.5 w-3.5"></i>${t("me_add")}</button>
          <button class="btn btn-outline btn-sm h-7 px-2 text-xs" data-me="gap"><i data-lucide="separator-horizontal" class="h-3.5 w-3.5"></i>${t("me_gap")}</button></div>`}
      </div>
      <ol id="me-rows" class="min-h-0 flex-1 space-y-1 overflow-y-auto px-4 pb-3">${rows.map((d, i) => `
        <li class="flex items-center gap-1.5 ${d ? "" : "py-0.5"}">
          <span class="w-6 shrink-0 text-right font-mono text-[11px] text-muted-foreground">${d ? i + 1 : ""}</span>
          ${d ? `${sel2(i, d[0], [], 0)}<span class="text-muted-foreground">−</span>${sel2(i, d.length === 1 ? "" : d[1], bExtra, 1)}`
              : `<div class="flex flex-1 items-center gap-2 text-[11px] text-muted-foreground"><span class="h-px flex-1 bg-border"></span>${t("me_gap_row")}<span class="h-px flex-1 bg-border"></span></div>`}
          ${ro ? "" : `<button class="btn btn-ghost btn-icon h-7 w-7 text-muted-foreground" data-me-up="${i}" title="${esc(t("me_up"))}" ${i ? "" : "disabled"}><i data-lucide="arrow-up" class="h-3.5 w-3.5"></i></button>
            <button class="btn btn-ghost btn-icon h-7 w-7 text-muted-foreground" data-me-down="${i}" title="${esc(t("me_down"))}" ${i < rows.length - 1 ? "" : "disabled"}><i data-lucide="arrow-down" class="h-3.5 w-3.5"></i></button>
            <button class="btn btn-ghost btn-icon h-7 w-7 text-muted-foreground" data-me-del="${i}" title="${esc(t("me_remove"))}"><i data-lucide="x" class="h-3.5 w-3.5"></i></button>`}
        </li>`).join("")}</ol>
      ${ro ? "" : `<div class="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2.5">
        <p id="me-err" class="text-xs ${miss.length ? "text-amber-700 dark:text-amber-400" : "text-muted-foreground"}">${miss.length ? esc(t("me_invalid", { list: miss.join(", ") })) : sel.dirty ? t("me_unsaved") : ""}</p>
        <div class="flex gap-2"><button class="btn btn-outline btn-sm" data-me="save">${t("me_save")}</button><button class="btn btn-primary btn-sm" data-me="save-use"><i data-lucide="check" class="h-3.5 w-3.5"></i>${t("me_save_use")}</button></div>
      </div>`}`;
    renderDisplay();
    lucide.createIcons({ nodes: [meModal] });
  }

  function renderDisplay() {
    $("#me-disp-hint").textContent = t("me_display_hint", { m: montageName(view.montage) });
    const rows = segments();
    $("#me-disp").innerHTML = rows.map((r) => {
      const o = view.chv[r.label] || {};
      return `<div class="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-accent ${r.gapBefore ? "mt-2" : ""}">
        <input type="checkbox" class="h-3.5 w-3.5 accent-[var(--primary)]" data-disp-vis="${esc(r.label)}" ${o.hidden ? "" : "checked"} title="${esc(t("me_visible"))}" />
        <span class="min-w-0 flex-1 truncate text-xs ${o.hidden ? "text-muted-foreground line-through" : ""}" style="${o.color ? `color:${o.color};font-weight:600` : ""}">${esc(r.label)}</span>
        <span class="relative"><select class="select h-6 w-[62px] pl-1.5 pr-5 text-[11px]" data-disp-mult="${esc(r.label)}" title="${esc(t("me_mult"))}">${MULTS.map((v) => `<option value="${v}" ${(o.mult || 1) === v ? "selected" : ""}>×${fmtNum(v, v % 1 ? 2 : 0)}</option>`).join("")}</select></span>
        <span class="relative"><select class="select h-6 w-[38px] pl-1 pr-1 text-[11px]" data-disp-color="${esc(r.label)}" title="${esc(t("me_color"))}" style="${o.color ? `background:${o.color};color:#fff` : ""}">
          <option value="">–</option>${COLORS.map((c) => `<option value="${c}" ${o.color === c ? "selected" : ""} style="background:${c};color:#fff">■</option>`).join("")}</select></span>
      </div>`;
    }).join("");
  }

  const draft = () => sel?.kind === "custom" ? sel.draft : null;
  const touch = () => { sel.dirty = true; renderEditor(); };
  function saveDraft(use) {
    const d = draft(); if (!d) return;
    d.name = $("#me-name").value.trim();
    const err = !d.name ? "me_err_name" : !d.rows.some(Boolean) ? "me_err_rows" : d.rows.some((r) => r && !r[0]) ? "me_err_ch" : null;
    if (err) { $("#me-err").textContent = t(err); $("#me-err").className = "text-xs text-destructive"; return; }
    // remove separadores no começo, no fim e repetidos
    const rows = d.rows.filter((r, i, a) => r || (i > 0 && a[i - 1] && a.slice(i + 1).some(Boolean)));
    const list = mine(), mt = { id: sel.id, name: d.name, rows, updatedAt: Date.now() };
    const i = list.findIndex((x) => x.id === sel.id);
    if (i >= 0) list[i] = mt; else list.push(mt);
    saveMine(list);
    sel = { kind: "custom", id: mt.id, draft: { name: mt.name, rows: rows.map((r) => r ? [...r] : null) }, dirty: false };
    MONTAGES = buildMontages(MODEL);
    if (use && MONTAGES["c:" + mt.id]) view.montage = "c:" + mt.id;
    refreshMontages(); renderEditor();
    toast(t("me_saved"), "sliders-horizontal");
  }

  meModal.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const d = draft();
    if (b.dataset.meBuiltin) return pick({ kind: "builtin", key: b.dataset.meBuiltin });
    if (b.dataset.meCustom) { const mt = mine().find((x) => x.id === b.dataset.meCustom); if (mt) startDraft(mt); return; }
    if (d && b.dataset.meUp) { const i = +b.dataset.meUp; [d.rows[i - 1], d.rows[i]] = [d.rows[i], d.rows[i - 1]]; return touch(); }
    if (d && b.dataset.meDown) { const i = +b.dataset.meDown; [d.rows[i + 1], d.rows[i]] = [d.rows[i], d.rows[i + 1]]; return touch(); }
    if (d && b.dataset.meDel) { d.rows.splice(+b.dataset.meDel, 1); return touch(); }
    const a = b.dataset.me;
    if (a === "new") {
      const n = mine().length + 1, ch = channels();
      startDraft({ id: "m" + Date.now().toString(36), name: t("me_new_name", { n }), rows: [[ch[0], ...(ch[1] ? [ch[1]] : [])]] });
      sel.dirty = true; return renderEditor();
    }
    if (a === "dup") {
      const src = sel.kind === "builtin" ? { name: montageName(sel.key), rows: MONTAGES[sel.key] } : { name: $("#me-name").value, rows: d.rows };
      startDraft({ id: "m" + Date.now().toString(36), name: t("me_copy", { name: src.name }), rows: src.rows.map((r) => r ? [...r] : null) });
      sel.dirty = true; return renderEditor();
    }
    if (a === "del" && d) {
      if (!confirm(t("me_del_confirm", { name: d.name }))) return;
      saveMine(mine().filter((x) => x.id !== sel.id));
      if (view.montage === "c:" + sel.id) view.montage = MODEL.defaultMontage;
      sel = null; refreshMontages(); renderEditor(); toast(t("me_deleted"), "trash-2"); return;
    }
    if (a === "add" && d) { const last = [...d.rows].reverse().find(Boolean), ch = channels(); d.rows.push([last?.[1] && last[1] in IDX ? last[1] : ch[0], ch[1] || "REF"]); touch(); $("#me-rows").scrollTop = 1e6; return; }
    if (a === "gap" && d) { d.rows.push(null); return touch(); }
    if (a === "save") return saveDraft(false);
    if (a === "save-use") return saveDraft(true);
    if (a === "reset-disp") { view.chv = {}; saveChv(); draw(); renderDisplay(); toast(t("me_reset_done"), "rotate-ccw"); }
  });
  meModal.addEventListener("change", (e) => {
    const el = e.target, d = draft();
    if (el.dataset.meCh != null && d) {
      const i = +el.dataset.meCh, row = d.rows[i];
      if (+el.dataset.part === 0) row[0] = el.value;
      else d.rows[i] = el.value ? [row[0], el.value] : [row[0]];
      return touch();
    }
    if (el.dataset.dispVis) { if (!setChv(el.dataset.dispVis, { hidden: !el.checked })) el.checked = true; renderDisplay(); return; }
    if (el.dataset.dispMult) { setChv(el.dataset.dispMult, { mult: +el.value }); renderDisplay(); return; }
    if (el.dataset.dispColor) { setChv(el.dataset.dispColor, { color: el.value || null }); renderDisplay(); }
  });
  meModal.addEventListener("input", (e) => { if (e.target.id === "me-name" && draft()) { draft().name = e.target.value; sel.dirty = true; } });

  HOOKS.modal.montage = () => {
    if (!MODEL?.ready) { closeModals(); toast(t("edf_wait"), "loader-circle"); return; }
    $("#me-sub").textContent = `${MODEL.file || exam.id} · ${channels().length} ${t("i_channels").toLowerCase()}`;
    // abre na montagem em uso
    if (view.montage.startsWith("c:")) { const mt = mine().find((x) => "c:" + x.id === view.montage); if (mt) startDraft(mt); }
    else sel = { kind: "builtin", key: view.montage };
    renderEditor();
  };
  document.addEventListener("click", (e) => { if (e.target.closest('[data-action="montage-editor"]')) openModal("montage"); });
  // o rótulo do seletor mostra quantos canais estão ocultos
  HOOKS.render.push(() => { if (modalOpen("montage")) renderEditor(); });

  window.NeuroMontage = { mine, saveMine, missing, setChv, openChPop, refreshMontages };
})();
