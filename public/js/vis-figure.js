/* =====================================================================
   NeuroOpen · visualizador: seleção de trecho, "Foto do trecho" para o laudo e recorte do exame (EDF+D)
   ---------------------------------------------------------------------
   Seleção: ferramenta "Selecionar" (S) ou Shift + arrastar no traçado.
   Foto: figura limpa (fundo branco, rótulos, escala de tempo, barra de µV e legenda técnica) inserida no laudo
   como figura numerada com legenda editável. Imagem PNG ou JPEG de até ~150 KB (o laudo fica no localStorage).
   Recorte: trechos a manter (seleção, eventos ± margem, detecções da IA) -> EDF+D com o tempo original
   de cada registro preservado; o arquivo é relido com NeuroEDF.parse antes do download.
   ===================================================================== */
(() => {
  Object.assign(I18N.pt, {
    sel_btn: "Selecionar", sel_hint: "Selecionar um trecho do traçado para foto ou recorte (S · ou Shift + arrastar)",
    sel_on: "Seleção ativa: arraste no traçado para marcar o trecho.", sel_photo: "Foto do trecho", sel_keep: "Manter no recorte", sel_clear: "Limpar seleção",
    fg_title: "Foto do trecho para o laudo", fg_from: "Início", fg_to: "Fim", fg_channels: "Canais", fg_all: "Todos", fg_none: "Nenhum",
    fg_caption: "Legenda da figura", fg_insert: "Inserir no laudo", fg_size: "{w} × {h} px · {fmt} · {kb} KB",
    fg_default: "Trecho do traçado", fg_cap: "{fig} {n} — {desc} às {t}", fg_err_range: "Escolha um trecho entre 0,5 s e 60 s dentro do registro.",
    fg_err_ch: "Escolha pelo menos um canal.", fg_inserted: "Figura {n} inserida no laudo.",
    fg_meta_sens: "{v} µV/mm na tela", fg_meta_hp: "PA {v} Hz", fg_meta_lp: "PB {v} Hz", fg_meta_notch: "notch 60 Hz", fg_meta_off: "sem filtro",
    cl_open: "Recortar exame", cl_title: "Recortar o exame", cl_keep: "Trechos mantidos", cl_empty: "Nenhum trecho ainda. Adicione pela seleção no traçado, pelos eventos ou pelas detecções da IA.",
    cl_add: "Adicionar trecho", cl_from_sel: "Da seleção", cl_from_page: "Página atual", cl_manual: "Manual", cl_add_btn: "Adicionar",
    cl_events: "Eventos e marcações", cl_margin: "Margem", cl_ai: "Detecções da IA", cl_ai_min: "com confiança ≥ {p}%", cl_ai_add: "Adicionar {n}",
    cl_ai_none: "Rode a detecção por IA para usar as sugestões.", cl_no_events: "Nenhum evento no registro.",
    cl_src_sel: "Seleção", cl_src_page: "Página", cl_src_manual: "Manual", cl_src_ai: "IA · {p}%",
    cl_orig: "Original", cl_clip: "Recorte", cl_saved: "{p}% menor", cl_size: "{mb} MB", cl_segs: "{n} trechos",
    cl_generate: "Gerar EDF recortado", cl_generating: "Gerando e conferindo o arquivo…", cl_clear: "Limpar tudo",
    cl_ok_title: "EDF recortado gerado e conferido", cl_ok: "{fmt} · {ch} sinais · {dur} · {ann} anotações · {mb} MB",
    cl_ok_dl: "Arquivo baixado: {file}", cl_reopen: "Abrir o recorte no visualizador", cl_fail: "Falha ao gerar o recorte: {err}",
    cl_format_note: "Formato EDF+D: cada registro guarda o seu horário no exame original, e cada trecho recebe uma anotação com o intervalo original.",
    cl_invalid: "Trecho inválido (use hh:mm:ss).", cl_removed: "Trecho removido.", cl_added: "{n} trecho(s) adicionados ao recorte.",
    cl_ann_seg: "NeuroOpen: trecho do exame original {a}–{b}", cl_goto: "Ir ao trecho", cl_remove: "Remover", cl_total: "Total",
  });
  Object.assign(I18N.en, {
    sel_btn: "Select", sel_hint: "Select a segment of the trace for a snapshot or clip (S · or Shift + drag)",
    sel_on: "Selection on: drag on the trace to mark the segment.", sel_photo: "Trace snapshot", sel_keep: "Keep in clip", sel_clear: "Clear selection",
    fg_title: "Trace snapshot for the report", fg_from: "Start", fg_to: "End", fg_channels: "Channels", fg_all: "All", fg_none: "None",
    fg_caption: "Figure caption", fg_insert: "Insert into report", fg_size: "{w} × {h} px · {fmt} · {kb} KB",
    fg_default: "Trace segment", fg_cap: "{fig} {n} — {desc} at {t}", fg_err_range: "Choose a segment between 0.5 s and 60 s within the recording.",
    fg_err_ch: "Choose at least one channel.", fg_inserted: "Figure {n} inserted into the report.",
    fg_meta_sens: "{v} µV/mm on screen", fg_meta_hp: "HP {v} Hz", fg_meta_lp: "LP {v} Hz", fg_meta_notch: "60 Hz notch", fg_meta_off: "no filter",
    cl_open: "Clip the exam", cl_title: "Clip the exam", cl_keep: "Segments to keep", cl_empty: "No segments yet. Add them from a selection on the trace, from events or from AI detections.",
    cl_add: "Add segment", cl_from_sel: "From selection", cl_from_page: "Current page", cl_manual: "Manual", cl_add_btn: "Add",
    cl_events: "Events and marks", cl_margin: "Margin", cl_ai: "AI detections", cl_ai_min: "with confidence ≥ {p}%", cl_ai_add: "Add {n}",
    cl_ai_none: "Run the AI detection to use its suggestions.", cl_no_events: "No events in the recording.",
    cl_src_sel: "Selection", cl_src_page: "Page", cl_src_manual: "Manual", cl_src_ai: "AI · {p}%",
    cl_orig: "Original", cl_clip: "Clip", cl_saved: "{p}% smaller", cl_size: "{mb} MB", cl_segs: "{n} segments",
    cl_generate: "Generate clipped EDF", cl_generating: "Generating and checking the file…", cl_clear: "Clear all",
    cl_ok_title: "Clipped EDF generated and checked", cl_ok: "{fmt} · {ch} signals · {dur} · {ann} annotations · {mb} MB",
    cl_ok_dl: "File downloaded: {file}", cl_reopen: "Open the clip in the viewer", cl_fail: "Could not generate the clip: {err}",
    cl_format_note: "EDF+D format: each data record keeps its time in the original exam, and each segment gets an annotation with its original interval.",
    cl_invalid: "Invalid segment (use hh:mm:ss).", cl_removed: "Segment removed.", cl_added: "{n} segment(s) added to the clip.",
    cl_ann_seg: "NeuroOpen: segment of the original exam {a}–{b}", cl_goto: "Go to segment", cl_remove: "Remove", cl_total: "Total",
  });

  const { insertReportHtml, nextFigureNo } = window.NeuroReportInsert;
  const SEL_COLOR = "#0284c7";
  view.sel = null; view.selTool = false;
  const fmtTs = (s) => `${fmtT(s)}${s % 1 ? "." + Math.floor((s % 1) * 10) : ""}`;
  const parseTs = (str) => {
    const m = /^\s*(?:(\d+):)?(\d{1,2}):(\d{1,2}(?:[.,]\d+)?)\s*$/.exec(str || "");
    return m ? (+(m[1] || 0)) * 3600 + +m[2] * 60 + parseFloat(m[3].replace(",", ".")) : null;
  };

  /* ========================= Seleção no traçado ========================= */
  function setSelTool(on) {
    view.selTool = on; $("#t-select").dataset.on = on;
    if (on) { setRuler(false); closeAnnPopover(); canvas.style.cursor = "col-resize"; toast(t("sel_on"), "scan"); }
    else { canvas.style.cursor = ""; }
    draw();
  }
  $("#t-select").addEventListener("click", () => setSelTool(!view.selTool));
  let selDrag = null, justSelected = false;
  canvas.addEventListener("mousedown", (e) => {
    if (view.ruler || !(view.selTool || e.shiftKey) || e.button !== 0) return;
    const s = timeAt(e.clientX); if (s == null) return;
    e.stopImmediatePropagation(); e.preventDefault();
    hideSelBar(); selDrag = { a: s }; view.sel = { t1: s, t2: s }; draw();
  }, true);
  window.addEventListener("mousemove", (e) => {
    if (!selDrag) return;
    const r = canvas.getBoundingClientRect(), x = Math.max(LABEL_W, Math.min(r.width, e.clientX - r.left));
    view.sel.t2 = Math.max(0, Math.min(DUR, view.t0 + ((x - LABEL_W) / (r.width - LABEL_W)) * view.page)); draw();
  });
  window.addEventListener("mouseup", (e) => {
    if (!selDrag) return;
    selDrag = null; justSelected = true; setTimeout(() => (justSelected = false), 0);
    const a = Math.min(view.sel.t1, view.sel.t2), b = Math.max(view.sel.t1, view.sel.t2);
    if (b - a < 0.2) { view.sel = null; draw(); return; }
    view.sel = { t1: +a.toFixed(2), t2: +b.toFixed(2) }; draw(); showSelBar(e.clientX, e.clientY);
  });
  // o clique que termina a seleção (ou com a ferramenta ligada) não cria marcação
  canvas.addEventListener("click", (e) => { if (justSelected || view.selTool) { e.stopImmediatePropagation(); } }, true);

  HOOKS.draw.push((c, xOf, g) => {
    if (!view.sel) return;
    const x1 = Math.max(LABEL_W, xOf(view.sel.t1)), x2 = Math.min(g.W, xOf(view.sel.t2));
    if (x2 <= LABEL_W || x1 >= g.W) return;
    c.fillStyle = "rgba(2,132,199,0.10)"; c.fillRect(Math.min(x1, x2), TOP, Math.abs(x2 - x1), g.H - TOP - BOTTOM);
    c.strokeStyle = SEL_COLOR; c.lineWidth = 1.5;
    for (const x of [x1, x2]) { c.beginPath(); c.moveTo(Math.round(x) + 0.5, TOP); c.lineTo(Math.round(x) + 0.5, g.H - BOTTOM); c.stroke(); }
    c.lineWidth = 1;
    const d = Math.abs(view.sel.t2 - view.sel.t1), label = `${fmtTs(Math.min(view.sel.t1, view.sel.t2))} · ${fmtNum(d, 1)} s`;
    c.font = "600 10px Inter, sans-serif"; c.textAlign = "left"; c.textBaseline = "middle";
    const tw = c.measureText(label).width + 10, lx = Math.min(Math.min(x1, x2), g.W - tw - 2);
    c.fillStyle = SEL_COLOR; roundRect(lx, g.H - BOTTOM - 40, tw, 16, 4); c.fill();
    c.fillStyle = "#fff"; c.fillText(label, lx + 5, g.H - BOTTOM - 32);
  });

  document.body.insertAdjacentHTML("beforeend", `<div id="sel-bar" class="absolute z-30 hidden items-center gap-1 rounded-lg border border-border bg-card p-1 shadow-xl">
    <button class="btn btn-ghost btn-sm h-8 px-2.5" data-sel="photo"><i data-lucide="camera" class="h-4 w-4 text-sky-600"></i><span data-i18n="sel_photo"></span></button>
    <button class="btn btn-ghost btn-sm h-8 px-2.5" data-sel="keep"><i data-lucide="scissors" class="h-4 w-4 text-amber-600"></i><span data-i18n="sel_keep"></span></button>
    <button class="btn btn-ghost btn-icon h-8 w-8 text-muted-foreground" data-sel="clear" data-i18n-title="sel_clear"><i data-lucide="x" class="h-4 w-4"></i></button>
  </div>`);
  $("#plot").appendChild($("#sel-bar"));
  function showSelBar(cx, cy) {
    const bar = $("#sel-bar"), r = $("#plot").getBoundingClientRect();
    bar.classList.replace("hidden", "flex"); lucide.createIcons({ nodes: [bar] });
    bar.style.left = `${Math.max(8, Math.min(cx - r.left - bar.offsetWidth / 2, r.width - bar.offsetWidth - 8))}px`;
    bar.style.top = `${Math.max(8, Math.min(cy - r.top + 14, r.height - bar.offsetHeight - 8))}px`;
  }
  const hideSelBar = () => $("#sel-bar").classList.replace("flex", "hidden");
  const clearSel = () => { view.sel = null; hideSelBar(); draw(); };
  $("#sel-bar").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.sel === "photo") { hideSelBar(); openFigure(); }
    else if (b.dataset.sel === "keep") { addSegs([{ a: selA(), b: selB(), src: "sel" }]); clearSel(); }
    else clearSel();
  });
  const selA = () => Math.min(view.sel.t1, view.sel.t2), selB = () => Math.max(view.sel.t1, view.sel.t2);
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea, select, .ql-editor") || anyModalOpen() || e.ctrlKey || e.metaKey || e.altKey) return;
    if ((e.key === "s" || e.key === "S") && !NeuroTrends.HY?.staging) { e.preventDefault(); setSelTool(!view.selTool); }
    if (e.key === "Escape" && (view.sel || view.selTool)) { if (view.sel) clearSel(); else setSelTool(false); }
  }, true);

  /* ========================= Foto do trecho ========================= */
  // eventos dentro do trecho: o primeiro descreve a figura ("Crise … às 49:56")
  const eventsIn = (a, b) => [
    ...allAnn().filter((x) => !x.stage && x.t <= b && x.t + (x.d || 0) >= a).map((x) => ({ t: x.t, label: annLabel(x) })),
    ...aiPending().filter((c) => c.t <= b && c.t + c.d >= a).map((c) => ({ t: c.t, label: aiLabel(c) })),
  ].sort((x, y) => Math.abs(x.t - a) - Math.abs(y.t - a));

  function filterMeta() {
    const f = [];
    f.push(view.hp ? t("fg_meta_hp", { v: fmtNum(view.hp, view.hp % 1 ? 1 : 0) }) : null);
    f.push(view.lp && view.lp < FS / 2 ? t("fg_meta_lp", { v: view.lp }) : null);
    if (view.notch && notchOk()) f.push(t("fg_meta_notch"));
    const list = f.filter(Boolean);
    return list.length ? list.join(", ") : t("fg_meta_off");
  }

  // desenha a figura (fundo branco) num canvas; escala: mesma proporção amplitude/altura da linha que na tela
  function renderFigure(a, b, labels, scale = 1) {
    const s0 = Math.floor(a * FS), len = Math.max(2, Math.floor((b - a) * FS));
    const rows = visibleRows(buildRows(curSource(), s0, len)).filter((r) => labels.includes(r.label));
    rows.forEach((r, i) => { if (i === 0) r.gapBefore = false; });
    const W = Math.round(1600 * scale), LW = Math.round(96 * scale), RM = Math.round(16 * scale), TOPF = Math.round(34 * scale), BOT = Math.round(58 * scale);
    const screenRowH = geom?.rowH || 24, rowH = Math.max(16, Math.min(42, screenRowH)) * scale;
    const H = Math.round(TOPF + rows.length * rowH + BOT), pw = W - LW - RM, dur = b - a, pxs = pw / dur;
    const k0 = (3.78 / view.sens) * (rowH / screenRowH);   // px por µV na figura
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const c = cv.getContext("2d"), xOf = (s) => LW + (s - a) * pxs, fs = (px) => `${Math.round(px * scale)}px Inter, Arial, sans-serif`;
    c.fillStyle = "#fff"; c.fillRect(0, 0, W, H);
    // grade de 1 s (0,2 s se o trecho for curto) e tempo no topo
    const minor = dur <= 4 ? 0.2 : null, step = dur <= 12 ? 1 : dur <= 30 ? 2 : 5;
    if (minor) { c.strokeStyle = "#f1f5f9"; for (let s = Math.ceil(a / minor) * minor; s <= b; s += minor) { const x = Math.round(xOf(s)) + 0.5; c.beginPath(); c.moveTo(x, TOPF); c.lineTo(x, H - BOT); c.stroke(); } }
    c.font = fs(11); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#64748b";
    for (let s = Math.ceil(a); s <= b; s++) {
      const x = Math.round(xOf(s)) + 0.5;
      c.strokeStyle = s % 5 === 0 ? "#cbd5e1" : "#e2e8f0"; c.beginPath(); c.moveTo(x, TOPF); c.lineTo(x, H - BOT); c.stroke();
      if (s % step === 0 && x > LW + 20 && x < W - RM - 20) c.fillText(fmtT(s), x, TOPF / 2 + 4);
    }
    // faixa dos eventos com duração do exame (ex.: crise)
    for (const e of TECH_ANN) if (e.src === "exam" && e.d > 0 && e.t < b && e.t + e.d > a) {
      const x1 = Math.max(LW, xOf(e.t)), x2 = Math.min(W - RM, xOf(e.t + e.d)); c.fillStyle = "rgba(245,158,11,0.10)"; c.fillRect(x1, TOPF, x2 - x1, H - TOPF - BOT);
    }
    // rótulos e separadores
    c.textAlign = "right"; c.font = fs(12);
    rows.forEach((r, i) => {
      const y = TOPF + rowH * (i + 0.5);
      if (r.gapBefore) { c.strokeStyle = "#cbd5e1"; c.beginPath(); c.moveTo(8, Math.round(TOPF + rowH * i) + 0.5); c.lineTo(W - RM, Math.round(TOPF + rowH * i) + 0.5); c.stroke(); }
      c.fillStyle = r.hl || (r.kind === "ecg" ? "#dc2626" : r.kind === "eeg" ? "#334155" : "#0e7490");
      c.font = r.hl ? `600 ${fs(12)}` : fs(12); c.fillText(r.label, LW - 10, y);
    });
    c.strokeStyle = "#94a3b8"; c.beginPath(); c.moveTo(LW + 0.5, TOPF - 6); c.lineTo(LW + 0.5, H - BOT); c.stroke();
    // traçados (negativo para cima)
    c.save(); c.beginPath(); c.rect(LW, TOPF - 2, pw, H - TOPF - BOT + 4); c.clip();
    c.lineJoin = "round";
    rows.forEach((r, i) => {
      const y0 = TOPF + rowH * (i + 0.5), x = r.x, n = x.length, k = (r.ecg ? k0 * 0.6 : k0) * (r.mult || 1), spp = n / pw;
      c.strokeStyle = r.hl || (r.kind === "ecg" ? "#dc2626" : r.kind === "eeg" ? "#0f172a" : "#0e7490"); c.lineWidth = (r.hl ? 1.8 : 1.1) * scale;
      c.beginPath();
      if (spp <= 1.5) for (let j = 0; j < n; j++) { const px = LW + (j / n) * pw, py = y0 + x[j] * k; j ? c.lineTo(px, py) : c.moveTo(px, py); }
      else for (let col = 0; col < pw; col++) {
        const p = Math.floor(col * spp), q = Math.max(p + 1, Math.min(n, Math.floor((col + 1) * spp)));
        let mn = Infinity, mx = -Infinity; for (let j = p; j < q; j++) { if (x[j] < mn) mn = x[j]; if (x[j] > mx) mx = x[j]; }
        const px = LW + col + 0.5; col ? c.lineTo(px, y0 + mn * k) : c.moveTo(px, y0 + mn * k); c.lineTo(px, y0 + mx * k);
      }
      c.stroke();
    });
    c.restore();
    // marcações no trecho
    c.font = `500 ${fs(10.5)}`; c.textAlign = "left"; let lastR = -1;
    for (const e of allAnn()) {
      if (e.stage || e.t < a || e.t > b) continue;
      const x = Math.round(xOf(e.t)) + 0.5, color = e.by === "doctor" ? "#1d64d8" : "#b45309", lbl = annLabel(e);
      c.strokeStyle = color; c.setLineDash([4 * scale, 3 * scale]); c.beginPath(); c.moveTo(x, TOPF); c.lineTo(x, H - BOT); c.stroke(); c.setLineDash([]);
      const tw = c.measureText(lbl).width + 8 * scale, lx = Math.min(x, W - RM - tw);
      if (lx <= lastR) continue; lastR = lx + tw;
      c.fillStyle = color; c.fillRect(lx, TOPF + 2, tw, 15 * scale); c.fillStyle = "#fff"; c.textBaseline = "middle"; c.fillText(lbl, lx + 4 * scale, TOPF + 2 + 7.5 * scale);
    }
    // calibração: barra vertical (µV) e horizontal (1 s)
    const uv = [20, 50, 100, 200, 500, 1000].find((v) => v * k0 >= 22 * scale) || 1000, barH = uv * k0;
    const sec = pxs >= 60 * scale ? 1 : pxs >= 30 * scale ? 2 : 5, bw = sec * pxs;
    const bx = W - RM - bw - 4 * scale, by = H - 14 * scale;
    c.strokeStyle = "#0f172a"; c.lineWidth = 2 * scale; c.beginPath(); c.moveTo(bx, by - barH); c.lineTo(bx, by); c.lineTo(bx + bw, by); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#0f172a"; c.font = `600 ${fs(11)}`; c.textBaseline = "middle";
    c.textAlign = "right"; c.fillText(`${uv} µV`, bx - 6 * scale, by - Math.min(barH, 30 * scale) / 2);
    c.textAlign = "center"; c.fillText(`${sec} s`, bx + bw / 2, by - 8 * scale);
    // legenda técnica
    const meta = [montageName(view.montage), filterMeta(), t("fg_meta_sens", { v: view.sens }), `${fmtTs(a)}–${fmtTs(b)} (${fmtNum(dur, 1)} s)`, `${exam.id}`].join(" · ");
    c.textAlign = "left"; c.fillStyle = "#475569"; c.font = fs(12); c.textBaseline = "middle";
    c.fillText(meta, 10 * scale, H - BOT / 2 + 6 * scale, bx - 80 * scale);
    return { cv, rows: rows.length };
  }
  // PNG se couber em ~150 KB; senão JPEG, reduzindo a imagem se precisar
  function encode(a, b, labels) {
    const LIMIT = 150 * 1024;
    let out = null;
    for (const scale of [1, 0.8, 0.65, 0.5]) {
      const { cv } = renderFigure(a, b, labels, scale);
      const png = cv.toDataURL("image/png");
      if (png.length * 0.75 <= LIMIT) return { url: png, fmt: "PNG", w: cv.width, h: cv.height };
      for (const q of [0.85, 0.72]) {
        const jpg = cv.toDataURL("image/jpeg", q);
        out = { url: jpg, fmt: "JPEG", w: cv.width, h: cv.height };
        if (jpg.length * 0.75 <= LIMIT) return out;
      }
    }
    return out;
  }

  document.body.insertAdjacentHTML("beforeend", `
  <div class="modal fixed inset-0 z-40 hidden items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6" data-modal="figure">
    <div class="card flex max-h-full w-full max-w-6xl flex-col overflow-hidden shadow-2xl">
      <div class="flex items-center gap-3 border-b border-border px-5 py-3">
        <i data-lucide="camera" class="h-4 w-4 shrink-0 text-primary"></i>
        <div class="min-w-0 flex-1 leading-tight"><h2 class="text-base font-semibold" data-i18n="fg_title"></h2><p id="fg-sub" class="truncate text-xs text-muted-foreground"></p></div>
        <button class="btn btn-ghost btn-icon text-muted-foreground" data-modal-close data-i18n-title="close"><i data-lucide="x" class="h-4 w-4"></i></button>
      </div>
      <div class="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside class="space-y-4 border-border p-4 lg:border-r">
          <div class="grid grid-cols-2 gap-2">
            <label class="text-xs text-muted-foreground"><span data-i18n="fg_from"></span><input id="fg-a" class="input mt-1 h-8 font-mono text-[13px]" /></label>
            <label class="text-xs text-muted-foreground"><span data-i18n="fg_to"></span><input id="fg-b" class="input mt-1 h-8 font-mono text-[13px]" /></label>
          </div>
          <div>
            <div class="flex items-center justify-between"><p class="side-title" data-i18n="fg_channels"></p>
              <div class="flex gap-2 text-xs"><button class="font-medium text-primary hover:underline" data-fg="all" data-i18n="fg_all"></button><button class="font-medium text-primary hover:underline" data-fg="none" data-i18n="fg_none"></button></div></div>
            <div id="fg-chs" class="mt-1.5 max-h-80 space-y-0.5 overflow-y-auto pr-1"></div>
          </div>
        </aside>
        <section class="min-w-0 p-4">
          <div class="overflow-hidden rounded-md bg-muted/60 p-3"><img id="fg-img" class="mx-auto block max-h-[52vh] max-w-full bg-white shadow-sm ring-1 ring-border" alt="" /></div>
          <p id="fg-size" class="mt-1.5 text-right text-[11px] tabular-nums text-muted-foreground"></p>
          <label class="label mt-2" for="fg-cap" data-i18n="fg_caption"></label>
          <input id="fg-cap" class="input" />
          <p id="fg-err" class="field-error"></p>
        </section>
      </div>
      <div class="flex justify-end gap-2 border-t border-border px-5 py-3">
        <button class="btn btn-outline" data-modal-close data-i18n="cancel"></button>
        <button class="btn btn-primary" data-fg="insert" data-role="doctor"><i data-lucide="image-plus" class="h-4 w-4"></i><span data-i18n="fg_insert"></span></button>
      </div>
    </div>
  </div>`);
  const fgModal = document.querySelector('[data-modal="figure"]');
  fgModal.addEventListener("mousedown", (e) => { if (e.target === fgModal) closeModals(); });
  const FG = { a: 0, b: 0, labels: [], all: [], img: null, n: 1 };

  function openFigure() {
    if (!MODEL?.ready) { toast(t("edf_wait"), "loader-circle"); return; }
    const a = view.sel ? selA() : view.t0, b = view.sel ? selB() : Math.min(DUR, view.t0 + view.page);
    FG.a = a; FG.b = b; FG.all = (geom?.rows || []).map((r) => r.label); FG.labels = [...FG.all]; FG.n = nextFigureNo();
    const ev = eventsIn(a, b)[0];
    $("#fg-cap").value = t("fg_cap", { fig: t("fig_word"), n: FG.n, desc: ev ? ev.label : t("fg_default"), t: fmtT(ev ? Math.max(a, ev.t) : a) });
    openModal("figure");
  }
  function renderFgChannels() {
    $("#fg-chs").innerHTML = FG.all.map((l) => `<label class="flex cursor-pointer items-center gap-2 rounded px-1.5 py-0.5 text-xs hover:bg-accent">
      <input type="checkbox" class="h-3.5 w-3.5 accent-[var(--primary)]" data-fg-ch="${esc(l)}" ${FG.labels.includes(l) ? "checked" : ""} />${esc(l)}</label>`).join("");
  }
  let fgTimer = 0;
  function renderFgPreview() {
    clearTimeout(fgTimer);
    fgTimer = setTimeout(() => {
      $("#fg-err").textContent = "";
      if (!(FG.b - FG.a >= 0.5 && FG.b - FG.a <= 60 && FG.a >= 0 && FG.b <= DUR + 0.01)) { $("#fg-err").textContent = t("fg_err_range"); FG.img = null; return; }
      if (!FG.labels.length) { $("#fg-err").textContent = t("fg_err_ch"); FG.img = null; return; }
      const t0 = performance.now();
      FG.img = encode(FG.a, FG.b, FG.labels);
      FG.ms = Math.round(performance.now() - t0);
      $("#fg-img").src = FG.img.url;
      $("#fg-size").textContent = t("fg_size", { w: FG.img.w, h: FG.img.h, fmt: FG.img.fmt, kb: Math.round(FG.img.url.length * 0.75 / 1024) });
    }, 60);
  }
  HOOKS.modal.figure = () => {
    $("#fg-sub").textContent = `${montageName(view.montage)} · ${filterMeta()} · ${t("fg_meta_sens", { v: view.sens })}`;
    $("#fg-a").value = fmtTs(FG.a); $("#fg-b").value = fmtTs(FG.b);
    renderFgChannels(); renderFgPreview();
  };
  fgModal.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.fgCh) { FG.labels = FG.all.filter((l) => l === el.dataset.fgCh ? el.checked : FG.labels.includes(l)); renderFgPreview(); }
    if (el.id === "fg-a" || el.id === "fg-b") { const v = parseTs(el.value); if (v == null) { $("#fg-err").textContent = t("fg_err_range"); return; } FG[el.id === "fg-a" ? "a" : "b"] = v; renderFgPreview(); }
  });
  fgModal.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.fg === "all") { FG.labels = [...FG.all]; renderFgChannels(); renderFgPreview(); }
    if (b.dataset.fg === "none") { FG.labels = []; renderFgChannels(); renderFgPreview(); }
    if (b.dataset.fg === "insert") insertFigure();
  });
  function insertFigure() {
    clearTimeout(fgTimer);
    if (!FG.img) { FG.img = FG.labels.length && FG.b - FG.a >= 0.5 ? encode(FG.a, FG.b, FG.labels) : null; }
    if (!FG.img) { $("#fg-err").textContent = t(FG.labels.length ? "fg_err_range" : "fg_err_ch"); return; }
    const cap = $("#fg-cap").value.trim() || t("fg_cap", { fig: t("fig_word"), n: FG.n, desc: t("fg_default"), t: fmtT(FG.a) });
    insertReportHtml(`<p class="ql-align-center"><img src="${FG.img.url}"></p><p class="ql-align-center"><em>${esc(cap)}</em></p><p><br></p>`);
    console.info(`[NeuroOpen] figura ${FG.n}: ${FG.img.w}×${FG.img.h} ${FG.img.fmt} ${Math.round(FG.img.url.length * 0.75 / 1024)} KB (${FG.ms} ms)`);
    const n = FG.n; view.sel = null; draw();
    closeModals(); openModal("write");
    toast(t("fg_inserted", { n }), "image-plus");
  }

  /* ========================= Recorte do exame ========================= */
  const CLIP_KEY = `neuroopen-clip-${exam.id}`;
  let CL = { segs: [], margin: 120, aiMin: 70, result: null };
  const saveClip = () => { if (persist()) NeuroStore.setItem(CLIP_KEY, JSON.stringify({ segs: CL.segs, margin: CL.margin, aiMin: CL.aiMin })); renderClipCount(); };
  HOOKS.model.push((m) => {
    if (!m.ready) return;
    let saved = null;
    if (!m.adhoc) try { saved = JSON.parse(NeuroStore.getItem(CLIP_KEY) || "null"); } catch {}
    CL = { segs: (saved?.segs || []).filter((s) => s.b <= m.dur + 1), margin: saved?.margin ?? 120, aiMin: saved?.aiMin ?? 70, result: null };
    renderClipCount();
  });
  function renderClipCount() { const n = CL.segs.length, el = $("#clip-count"); if (el) { el.textContent = n; el.classList.toggle("hidden", !n); } }
  // trechos unidos (os que se sobrepõem viram um só)
  function merged() {
    const out = [];
    for (const s of [...CL.segs].sort((x, y) => x.a - y.a)) {
      const last = out[out.length - 1];
      if (last && s.a <= last.b) last.b = Math.max(last.b, s.b); else out.push({ a: s.a, b: s.b });
    }
    return out;
  }
  function addSegs(list) {
    const ok = list.map((s) => ({ ...s, a: Math.max(0, +s.a.toFixed(1)), b: Math.min(DUR, +s.b.toFixed(1)), id: Math.random().toString(36).slice(2, 9) })).filter((s) => s.b - s.a >= 0.5);
    if (!ok.length) return;
    CL.segs.push(...ok); CL.result = null; saveClip();
    toast(t("cl_added", { n: ok.length }), "scissors");
    if (modalOpen("clip")) renderClip();
  }

  // sinais que vão para o arquivo: todos os do EDF (inclusive os de outra amostragem) ou o sintético (19 EEG + ECG)
  function clipSignals() {
    if (MODEL.kind === "edf") return MODEL.rec.signals;
    return [...SYN_EEG, "ECG"].map((ch) => ({
      label: ch === "ECG" ? "ECG" : `EEG ${ch}-REF`, transducer: "AgAgCl electrode", unitRaw: "uV", prefilter: "",
      physMin: -3276.8, physMax: 3276.7, digMin: -32768, digMax: 32767, fs: FS, data: SIG.data[IDX[ch]], gain: 0.1, offset: 0,
    }));
  }
  const bytesPerSec = () => clipSignals().reduce((a, s) => a + s.fs * 2, 0);
  const origBytes = () => MODEL.kind === "edf" ? MODEL.rec.bytes : 256 * (SYN_EEG.length + 2) + DUR * bytesPerSec();
  function clipAnnotations(segs) {
    const out = [];
    for (const a of allAnn()) if (!a.stage && a.key !== "ev_seg") out.push({ onset: a.t, duration: a.d || 0, text: annLabel(a) });
    // estágios do sono (efetivos, já com as correções do médico) no padrão do Sleep-EDF
    const code = { W: "W", N1: "1", N2: "2", N3: "3", R: "R", U: "?" };
    for (const s of MODEL.stages || []) out.push({ onset: s.t, duration: s.d, text: `Sleep stage ${code[s.code] || "?"}` });
    for (const g of segs) out.push({ onset: g.a, duration: 0, text: t("cl_ann_seg", { a: fmtT(g.a), b: fmtT(g.b) }) });
    return out;
  }
  function estimate() {
    const segs = merged(), dur = segs.reduce((s, g) => s + Math.ceil(g.b) - Math.floor(g.a), 0), ns = clipSignals().length + 1;
    const bytes = 256 * (ns + 1) + dur * (bytesPerSec() + 120);
    return { segs, dur, bytes, orig: origBytes() };
  }

  async function generateClip() {
    const segs = merged(); if (!segs.length) return;
    $("#cl-result").innerHTML = `<p class="flex items-center gap-2 text-sm text-muted-foreground"><i data-lucide="loader-circle" class="h-4 w-4 animate-spin"></i>${t("cl_generating")}</p>`;
    lucide.createIcons({ nodes: [$("#cl-result")] });
    await new Promise((r) => setTimeout(r, 30));
    try {
      const t0 = performance.now();
      const sigs = clipSignals();
      const res = NeuroEDF.write({
        signals: sigs, segments: segs.map((g) => ({ from: g.a, to: g.b })), annotations: clipAnnotations(segs),
        start: MODEL.kind === "edf" ? MODEL.rec.start : examDate, patient: "X X X X",
        fallbackRecordDuration: MODEL.rec?.recordDuration,
      });
      const tw = performance.now();
      // confere o arquivo gerado relendo com o mesmo leitor do visualizador
      const back = NeuroEDF.parse(res.bytes, { name: "clip" });
      const expectDur = res.duration, okDur = Math.abs(back.duration - expectDur) < 1e-6 || back.gapsFilled;
      const okCh = back.signals.length === sigs.length && back.signals.every((s, i) => s.label.trim() === String(sigs[i].label).trim().slice(0, 16).trim());
      if (!okCh || !okDur || back.format !== "EDF+D") throw new Error(`conferência falhou (${back.format}, ${back.signals.length} sinais, ${back.duration} s)`);
      const base = (MODEL.kind === "edf" ? MODEL.file : exam.id).replace(/\.(edf|rec)$/i, "");
      const file = `${base}_recorte.edf`;
      const blob = new Blob([res.bytes], { type: "application/octet-stream" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      const pct = Math.round(100 * (1 - res.bytes.length / origBytes()));
      CL.result = { file, bytes: res.bytes, back, ms: Math.round(tw - t0), verifyMs: Math.round(performance.now() - tw), pct, segs: res.segments };
      window.NeuroFigure.lastClip = CL.result;
      if (persist()) NeuroData.logAction(exam.id, "clipped",
        `${t("cl_segs", { n: res.segments.length })} · ${fmtDur(res.duration)} / ${fmtDur(DUR)} · ${(res.bytes.length / 1048576).toFixed(1)} MB (−${pct}%) · ${file}`);
      console.info(`[NeuroOpen] recorte: ${res.records} registros, ${(res.bytes.length / 1048576).toFixed(2)} MB, gerado em ${CL.result.ms} ms, conferido em ${CL.result.verifyMs} ms`);
    } catch (err) {
      console.warn("[NeuroOpen] recorte", err);
      CL.result = { error: String(err.message || err) };
    }
    renderClip();
  }

  document.body.insertAdjacentHTML("beforeend", `
  <div class="modal fixed inset-0 z-40 hidden items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6" data-modal="clip">
    <div class="card flex max-h-full w-full max-w-5xl flex-col overflow-hidden shadow-2xl">
      <div class="flex items-center gap-3 border-b border-border px-5 py-3">
        <i data-lucide="scissors" class="h-4 w-4 shrink-0 text-primary"></i>
        <div class="min-w-0 flex-1 leading-tight"><h2 class="text-base font-semibold" data-i18n="cl_title"></h2><p id="cl-sub" class="truncate text-xs text-muted-foreground"></p></div>
        <button class="btn btn-ghost btn-icon text-muted-foreground" data-modal-close data-i18n-title="close"><i data-lucide="x" class="h-4 w-4"></i></button>
      </div>
      <div id="cl-body" class="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[minmax(0,1fr)_340px]"></div>
      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3">
        <p class="max-w-xl text-[11px] leading-snug text-muted-foreground" data-i18n="cl_format_note"></p>
        <button id="cl-gen" class="btn btn-primary" data-cl="generate"><i data-lucide="download" class="h-4 w-4"></i><span data-i18n="cl_generate"></span></button>
      </div>
    </div>
  </div>`);
  const clModal = document.querySelector('[data-modal="clip"]');
  clModal.addEventListener("mousedown", (e) => { if (e.target === clModal) closeModals(); });
  const MARGINS = [0, 10, 30, 60, 120, 300];
  const fmtMargin = (s) => s >= 60 ? `± ${s / 60} min` : s ? `± ${s} s` : "± 0";
  const mb = (b) => fmtNum(b / 1048576, b < 1048576 * 10 ? 2 : 1);
  const srcLabel = (s) => s.src === "sel" ? t("cl_src_sel") : s.src === "page" ? t("cl_src_page") : s.src === "manual" ? t("cl_src_manual")
    : s.src === "ai" ? t("cl_src_ai", { p: s.score }) : s.label || "";

  function renderClip() {
    if (!modalOpen("clip")) return;
    const E = estimate(), evs = allAnn().filter((a) => !a.stage && a.key !== "ev_seg");
    const ai = (aiState.cands || []).filter((c) => aiStatus(c) !== "dismissed" && c.score >= CL.aiMin);
    $("#cl-sub").textContent = `${MODEL.kind === "edf" ? MODEL.file : exam.id} · ${fmtDur(DUR)} · ${mb(E.orig)} MB`;
    const segList = [...CL.segs].sort((x, y) => x.a - y.a);
    const R = CL.result;
    $("#cl-body").innerHTML = `
      <section class="min-w-0 border-border p-5 md:border-r">
        <div class="flex items-center justify-between"><p class="side-title">${t("cl_keep")} <span class="normal-case tracking-normal">· ${segList.length}</span></p>
          ${segList.length ? `<button class="text-xs font-medium text-muted-foreground hover:text-foreground" data-cl="clear">${t("cl_clear")}</button>` : ""}</div>
        <div class="mt-2 space-y-1">${segList.length ? segList.map((s) => `
          <div class="group flex items-center gap-3 rounded-lg border border-border px-3 py-2">
            <button class="font-mono text-xs tabular-nums text-primary hover:underline" data-goto="${s.a}" data-dur="${s.b - s.a}" title="${esc(t("cl_goto"))}">${fmtT(s.a)}–${fmtT(s.b)}</button>
            <span class="text-xs tabular-nums text-muted-foreground">${fmtDur(s.b - s.a)}</span>
            <span class="min-w-0 flex-1 truncate text-xs">${esc(srcLabel(s))}</span>
            <button class="btn btn-ghost btn-icon h-7 w-7 text-muted-foreground" data-cl-del="${s.id}" title="${esc(t("cl_remove"))}"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i></button>
          </div>`).join("") : `<p class="rounded-lg border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">${t("cl_empty")}</p>`}</div>
        <div class="mt-5 grid grid-cols-2 gap-3">
          <div class="rounded-lg bg-muted/60 p-3"><p class="text-[11px] uppercase tracking-wide text-muted-foreground">${t("cl_orig")}</p>
            <p class="mt-1 text-lg font-semibold tabular-nums">${fmtDur(DUR)}</p><p class="text-xs tabular-nums text-muted-foreground">${t("cl_size", { mb: mb(E.orig) })}</p></div>
          <div class="rounded-lg bg-amber-50 p-3 dark:bg-amber-500/10"><p class="text-[11px] uppercase tracking-wide text-amber-700 dark:text-amber-300">${t("cl_clip")} · ${t("cl_segs", { n: E.segs.length })}</p>
            <p class="mt-1 text-lg font-semibold tabular-nums">${E.dur ? fmtDur(E.dur) : "—"}</p>
            <p class="text-xs tabular-nums text-muted-foreground">${E.dur ? `≈ ${t("cl_size", { mb: mb(E.bytes) })} · ${t("cl_saved", { p: Math.max(0, Math.round(100 * (1 - E.bytes / E.orig))) })}` : ""}</p></div>
        </div>
        <div id="cl-result" class="mt-4">${R ? R.error
          ? `<p class="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300"><i data-lucide="circle-alert" class="mt-0.5 h-4 w-4 shrink-0"></i>${esc(t("cl_fail", { err: R.error }))}</p>`
          : `<div class="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100">
              <p class="flex items-center gap-2 font-semibold"><i data-lucide="circle-check" class="h-4 w-4"></i>${t("cl_ok_title")}</p>
              <p class="mt-1 text-xs">${esc(t("cl_ok", { fmt: R.back.format, ch: R.back.signals.length, dur: fmtDur(R.back.duration), ann: R.back.annotations.length, mb: mb(R.bytes.length) }))} · −${R.pct}%</p>
              <p class="mt-0.5 break-all text-xs">${esc(t("cl_ok_dl", { file: R.file }))}</p>
              <button class="btn btn-outline btn-sm mt-2" data-cl="reopen"><i data-lucide="folder-open" class="h-3.5 w-3.5"></i>${t("cl_reopen")}</button>
            </div>` : ""}</div>
      </section>
      <section class="min-w-0 space-y-5 p-5">
        <div>
          <p class="side-title">${t("cl_add")}</p>
          <div class="mt-2 flex flex-wrap gap-1.5">
            <button class="chip" data-cl="sel" ${view.sel ? "" : "disabled"}><i data-lucide="scan" class="h-3 w-3"></i>${t("cl_from_sel")}</button>
            <button class="chip" data-cl="page"><i data-lucide="file" class="h-3 w-3"></i>${t("cl_from_page")} (${fmtT(view.t0)})</button>
          </div>
          <div class="mt-2 flex items-center gap-1.5">
            <input id="cl-a" class="input h-8 w-24 font-mono text-[13px]" placeholder="00:00:00" />
            <span class="text-muted-foreground">–</span>
            <input id="cl-b" class="input h-8 w-24 font-mono text-[13px]" placeholder="00:00:00" />
            <button class="btn btn-outline btn-sm" data-cl="manual">${t("cl_add_btn")}</button>
          </div>
          <p id="cl-err" class="field-error"></p>
        </div>
        <div>
          <div class="flex items-center justify-between"><p class="side-title">${t("cl_events")}</p>
            <label class="tool-label">${t("cl_margin")} <span class="relative"><select id="cl-margin" class="select h-7 text-xs">${MARGINS.map((m) => `<option value="${m}" ${m === CL.margin ? "selected" : ""}>${fmtMargin(m)}</option>`).join("")}</select></span></label></div>
          <div class="mt-2 max-h-56 space-y-0.5 overflow-y-auto">${evs.length ? evs.map((a, i) => `
            <div class="flex items-center gap-2 rounded px-1.5 py-1 text-xs hover:bg-accent">
              <span class="w-14 shrink-0 font-mono tabular-nums text-muted-foreground">${fmtT(a.t)}</span>
              <span class="min-w-0 flex-1 truncate" title="${esc(annLabel(a))}">${esc(annLabel(a))}${a.d ? ` <span class="text-muted-foreground">(${fmtNum(a.d, 0)} s)</span>` : ""}</span>
              <button class="btn btn-ghost btn-icon h-6 w-6 text-primary" data-cl-ev="${i}"><i data-lucide="plus" class="h-3.5 w-3.5"></i></button>
            </div>`).join("") : `<p class="text-xs text-muted-foreground">${t("cl_no_events")}</p>`}</div>
        </div>
        <div>
          <p class="side-title">${t("cl_ai")}</p>
          ${aiState.ran ? `<div class="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <span class="relative"><select id="cl-aimin" class="select h-7 text-xs">${[50, 60, 70, 80, 90].map((p) => `<option value="${p}" ${p === CL.aiMin ? "selected" : ""}>${t("cl_ai_min", { p })}</option>`).join("")}</select></span>
            <button class="btn btn-outline btn-sm h-7 px-2 text-xs" data-cl="ai" ${ai.length ? "" : "disabled"}><i data-lucide="sparkles" class="h-3.5 w-3.5"></i>${t("cl_ai_add", { n: ai.length })}</button>
            <span class="text-muted-foreground">${fmtMargin(CL.margin)}</span></div>`
          : `<p class="mt-1 text-xs text-muted-foreground">${t("cl_ai_none")}</p>`}
        </div>
      </section>`;
    $("#cl-gen").disabled = !E.segs.length;
    lucide.createIcons({ nodes: [clModal] });
    renderClip.evs = evs; renderClip.ai = ai;
  }
  HOOKS.modal.clip = () => { if (!MODEL?.ready) { closeModals(); toast(t("edf_wait"), "loader-circle"); return; } renderClip(); };
  clModal.addEventListener("change", (e) => {
    if (e.target.id === "cl-margin") { CL.margin = +e.target.value; saveClip(); renderClip(); }
    if (e.target.id === "cl-aimin") { CL.aiMin = +e.target.value; saveClip(); renderClip(); }
  });
  clModal.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const m = CL.margin;
    if (b.dataset.clDel) { CL.segs = CL.segs.filter((s) => s.id !== b.dataset.clDel); CL.result = null; saveClip(); renderClip(); toast(t("cl_removed"), "trash-2"); return; }
    if (b.dataset.clEv) { const a = renderClip.evs[+b.dataset.clEv]; addSegs([{ a: a.t - m, b: a.t + (a.d || 0) + m, src: "ev", label: annLabel(a) }]); return; }
    const k = b.dataset.cl;
    if (k === "sel" && view.sel) { addSegs([{ a: selA(), b: selB(), src: "sel" }]); clearSel(); }
    else if (k === "page") addSegs([{ a: view.t0, b: Math.min(DUR, view.t0 + view.page), src: "page" }]);
    else if (k === "manual") {
      const a = parseTs($("#cl-a").value), bb = parseTs($("#cl-b").value);
      if (a == null || bb == null || bb <= a) { $("#cl-err").textContent = t("cl_invalid"); return; }
      addSegs([{ a, b: bb, src: "manual" }]);
    }
    else if (k === "ai") addSegs(renderClip.ai.map((c) => ({ a: c.t - m, b: c.t + c.d + m, src: "ai", score: c.score })));
    else if (k === "clear") { CL.segs = []; CL.result = null; saveClip(); renderClip(); }
    else if (k === "generate") generateClip();
    else if (k === "reopen" && CL.result?.bytes) { closeModals(); openFiles([new File([CL.result.bytes], CL.result.file)], true); }
  });

  window.NeuroFigure = { renderFigure, encode, openFigure, insertFigure, addSegs, merged, estimate, generateClip, setSelTool, get CL() { return CL; }, get FG() { return FG; }, lastClip: null };
})();
