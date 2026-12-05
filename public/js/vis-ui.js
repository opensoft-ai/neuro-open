/* =====================================================================
   NeuroOpen · visualizador: ajustes de interface
   ---------------------------------------------------------------------
   - Filtros num botão só ("0,5–70 Hz · Notch"), com menu
   - Grupo "Ferramentas" recolhível no painel lateral (lembra a escolha)
   - Lista de atalhos de teclado (tecla ? ou botão do teclado na barra)
   ===================================================================== */
(() => {
  Object.assign(I18N.pt, {
    k_title: "Atalhos de teclado", k_nav: "Navegação", k_tools: "Ferramentas", k_report: "Laudo", k_sleep: "Hipnograma (modo estagiar)",
    k_page: "Página anterior / próxima", k_sens: "Mais / menos sensibilidade", k_ruler: "Régua", k_select: "Selecionar trecho",
    k_video: "Vídeo", k_play: "Tocar / pausar o vídeo", k_click: "Nova marcação ou comentário", k_click_key: "Clique no traçado",
    k_dict: "Ditado (com o editor aberto)", k_esc: "Fechar a janela aberta", k_help: "Esta lista", k_stage: "Vigília, N1, N2, N3, REM",
  });
  Object.assign(I18N.en, {
    k_title: "Keyboard shortcuts", k_nav: "Navigation", k_tools: "Tools", k_report: "Report", k_sleep: "Hypnogram (staging mode)",
    k_page: "Previous / next page", k_sens: "More / less sensitivity", k_ruler: "Ruler", k_select: "Select a segment",
    k_video: "Video", k_play: "Play / pause video", k_click: "New mark or comment", k_click_key: "Click the trace",
    k_dict: "Dictation (with the editor open)", k_esc: "Close the open window", k_help: "This list", k_stage: "Wake, N1, N2, N3, REM",
  });

  /* ---------- filtros ---------- */
  const btn = $("#t-filters"), menu = $("#filters-menu");
  const hz = (v) => String(v).replace(".", lang === "en" ? "." : ",");
  function filterLabel() {
    const band = !view.hp && !view.lp ? t("off") : `${view.hp ? hz(view.hp) : "0"}–${view.lp ? hz(view.lp) : "∞"} Hz`;
    $("#t-filters-label").textContent = band + (view.notch && notchOk() ? " · Notch" : "");
    btn.title = t("flt");
  }
  const setMenu = (on) => { menu.classList.toggle("hidden", !on); btn.setAttribute("aria-expanded", String(on)); btn.dataset.on = String(on); };
  btn.addEventListener("click", (e) => { e.stopPropagation(); setMenu(menu.classList.contains("hidden")); });
  document.addEventListener("mousedown", (e) => { if (!e.target.closest("#filters")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  ["#t-hp", "#t-lp"].forEach((id) => $(id).addEventListener("change", filterLabel));
  $("#t-notch").addEventListener("click", () => setTimeout(filterLabel));
  const _renderToolbar = renderToolbar;
  renderToolbar = function () { _renderToolbar(); filterLabel(); };

  /* ---------- painel lateral: Ferramentas recolhível ---------- */
  const TOOLS_KEY = "neuroopen-vis-tools";
  const toggle = $("#tools-toggle"), list = $("#tools-list");
  function setTools(open, save = true) {
    list.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector("svg:last-child, i:last-child")?.classList.toggle("rotate-180", open);
    if (save) NeuroStore.setItem(TOOLS_KEY, open ? "1" : "0");
  }
  toggle.addEventListener("click", () => setTools(list.classList.contains("hidden")));

  /* ---------- atalhos ---------- */
  const modal = document.createElement("div");
  modal.className = "modal fixed inset-0 z-40 hidden items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm";
  modal.dataset.modal = "keys";
  document.body.append(modal);
  const kbd = (k) => `<kbd class="inline-flex h-7 min-w-7 items-center justify-center rounded-md border border-border bg-muted px-2 font-mono text-xs font-semibold shadow-xs">${k}</kbd>`;
  function renderKeys() {
    const sec = (title, rows) => `
      <div>
        <p class="side-title mb-2">${title}</p>
        <dl class="divide-y divide-border">${rows.map(([keys, label]) => `
          <div class="flex items-center justify-between gap-4 py-2 text-sm"><dt>${label}</dt><dd class="flex shrink-0 items-center gap-1">${keys}</dd></div>`).join("")}</dl>
      </div>`;
    modal.innerHTML = `
      <div class="card flex max-h-[88vh] w-full max-w-lg flex-col shadow-2xl" role="dialog" aria-modal="true">
        <div class="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 class="flex items-center gap-2 text-base font-semibold"><i data-lucide="keyboard" class="h-4 w-4 text-primary"></i>${t("k_title")}</h2>
          <button class="btn btn-ghost btn-icon text-muted-foreground" data-modal-close aria-label="${t("close")}"><i data-lucide="x" class="h-4 w-4"></i></button>
        </div>
        <div class="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4">
          ${sec(t("k_nav"), [[kbd("←") + kbd("→"), t("k_page")], [kbd("↑") + kbd("↓"), t("k_sens")]])}
          ${sec(t("k_tools"), [[kbd("R"), t("k_ruler")], [kbd("S"), t("k_select")], [kbd("V"), t("k_video")], [kbd(lang === "en" ? "Space" : "Espaço"), t("k_play")],
            [`<span class="text-xs text-muted-foreground">${t("k_click_key")}</span>`, t("k_click")]])}
          ${sec(t("k_report"), [[kbd("F2"), t("k_dict")], [kbd("Esc"), t("k_esc")], [kbd("?"), t("k_help")]])}
          ${sec(t("k_sleep"), [[kbd("W") + kbd("1") + kbd("2") + kbd("3") + kbd("R"), t("k_stage")]])}
        </div>
      </div>`;
    lucide.createIcons();
  }
  HOOKS.modal.keys = renderKeys;
  $("#t-keys").addEventListener("click", () => openModal("keys"));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "?" || e.target.closest("input, textarea, select, .ql-editor") || anyModalOpen()) return;
    e.preventDefault(); openModal("keys");
  });

  HOOKS.render.push(filterLabel);
  setTools(NeuroStore.getItem(TOOLS_KEY) === "1", false);
})();
