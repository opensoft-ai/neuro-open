/* =====================================================================
   NeuroOpen · visualizador: tendências do registro e hipnograma
   ---------------------------------------------------------------------
   Tendências: CSA (espectrograma 0,5–30 Hz), aEEG, espículas por minuto (IA) e eventos,
   no mesmo eixo de tempo da linha do tempo. Cálculo em pedaços (não trava a página), cache por registro.
   Hipnograma: gráfico, resumo, estagiamento manual de épocas de 30 s (salvo por exame) e inserção no laudo.
   Usa as variáveis e funções globais do script principal do visualizador.
   ===================================================================== */
(() => {
  Object.assign(I18N.pt, {
    tr_btn: "Tendências", tr_hint: "Tendências do registro inteiro: espectrograma, aEEG, espículas e eventos",
    tr_csa: "CSA", tr_aeeg: "aEEG", tr_spk: "Espículas/min", tr_ev: "Eventos", tr_left: "esq.", tr_right: "dir.", tr_all: "média",
    tr_abs: "dB", tr_rel: "Rel.", tr_abs_hint: "Potência absoluta (dB)", tr_rel_hint: "Potência relativa: dB acima da mediana de cada frequência no registro", tr_rel_scale: "−3…+12 dB vs. mediana",
    tr_calc: "Calcular", tr_no_ai: "Detecção por IA ainda não rodada", tr_running: "Calculando tendências… {p}%",
    tr_max: "máx. {n}/min", tr_capped: "lista da IA (até 150)", tr_click: "Clique ou arraste para ir ao trecho",
    hy_title: "Hipnograma", hy_src_file: "Estágios do arquivo {file}", hy_src_none: "Sem hipnograma no arquivo: estagie as épocas manualmente",
    hy_edited: "{n} épocas reestagiadas pelo médico", hy_view: "Mostrar", hy_orig: "Original", hy_edit: "Editado",
    hy_stage: "Estagiar épocas", hy_stage_stop: "Parar de estagiar", hy_restore: "Restaurar original", hy_restore_confirm: "Descartar as {n} correções e voltar ao hipnograma do arquivo?",
    hy_insert: "Inserir no laudo", hy_window: "Período analisado", hy_off: "Luzes apagadas", hy_on: "Luzes acesas",
    hy_whole: "Registro estagiado inteiro", hy_sleep_win: "Período de sono ± 30 min",
    hy_window_note: "O arquivo não marca o apagar e o acender das luzes: confira o período analisado. Tempo no formato hh:mm:ss desde o início do registro.",
    hy_trt: "Tempo total de registro (TRT)", hy_tst: "Tempo total de sono (TST)", hy_se: "Eficiência do sono",
    hy_sl: "Latência do sono", hy_rl: "Latência do REM", hy_waso: "Vigília após o início do sono (WASO)",
    hy_measure: "Medida", hy_value: "Valor", hy_stage_col: "Estágio", hy_min: "Minutos", hy_pct: "% do TST",
    hy_pct_trt: "% do TRT", hy_unscored: "Épocas não classificadas", hy_none: "—",
    hy_bar: "Época {i}/{n}", hy_bar_edit: "editado", hy_bar_keys: "W · 1 · 2 · 3 · R estagiam e avançam · ←/→ navegam · Esc sai",
    hy_toast_stage: "Modo estagiar: página de 30 s. Use W, 1, 2, 3 e R.", hy_inserted: "Hipnograma e resumo inseridos no laudo.",
    hy_fig: "Hipnograma ({a}–{b})", hy_fig_src: "Fonte: {src}.", hy_src_file_short: "hipnograma do arquivo", hy_src_manual: "estagiamento manual",
    hy_src_mixed: "hipnograma do arquivo com {n} épocas reestagiadas", hy_click: "Clique no gráfico para ir à época",
    hy_time_err: "Use o formato hh:mm:ss.", fig_word: "Figura",
  });
  Object.assign(I18N.en, {
    tr_btn: "Trends", tr_hint: "Trends of the whole recording: spectrogram, aEEG, spikes and events",
    tr_csa: "CSA", tr_aeeg: "aEEG", tr_spk: "Spikes/min", tr_ev: "Events", tr_left: "left", tr_right: "right", tr_all: "average",
    tr_abs: "dB", tr_rel: "Rel.", tr_abs_hint: "Absolute power (dB)", tr_rel_hint: "Relative power: dB above the median of each frequency over the recording", tr_rel_scale: "−3…+12 dB vs. median",
    tr_calc: "Compute", tr_no_ai: "AI detection has not run yet", tr_running: "Computing trends… {p}%",
    tr_max: "max {n}/min", tr_capped: "AI list (up to 150)", tr_click: "Click or drag to go to that time",
    hy_title: "Hypnogram", hy_src_file: "Stages from file {file}", hy_src_none: "No hypnogram in the file: score the epochs manually",
    hy_edited: "{n} epochs re-scored by the physician", hy_view: "Show", hy_orig: "Original", hy_edit: "Edited",
    hy_stage: "Score epochs", hy_stage_stop: "Stop scoring", hy_restore: "Restore original", hy_restore_confirm: "Discard the {n} corrections and go back to the file's hypnogram?",
    hy_insert: "Insert into report", hy_window: "Analysis period", hy_off: "Lights off", hy_on: "Lights on",
    hy_whole: "Whole scored recording", hy_sleep_win: "Sleep period ± 30 min",
    hy_window_note: "The file does not mark lights off and lights on: check the analysis period. Time as hh:mm:ss from the start of the recording.",
    hy_trt: "Total recording time (TRT)", hy_tst: "Total sleep time (TST)", hy_se: "Sleep efficiency",
    hy_sl: "Sleep latency", hy_rl: "REM latency", hy_waso: "Wake after sleep onset (WASO)",
    hy_measure: "Measure", hy_value: "Value", hy_stage_col: "Stage", hy_min: "Minutes", hy_pct: "% of TST",
    hy_pct_trt: "% of TRT", hy_unscored: "Unscored epochs", hy_none: "—",
    hy_bar: "Epoch {i}/{n}", hy_bar_edit: "edited", hy_bar_keys: "W · 1 · 2 · 3 · R score and advance · ←/→ navigate · Esc exits",
    hy_toast_stage: "Scoring mode: 30 s page. Use W, 1, 2, 3 and R.", hy_inserted: "Hypnogram and summary inserted into the report.",
    hy_fig: "Hypnogram ({a}–{b})", hy_fig_src: "Source: {src}.", hy_src_file_short: "file hypnogram", hy_src_manual: "manual scoring",
    hy_src_mixed: "file hypnogram with {n} re-scored epochs", hy_click: "Click the graph to go to the epoch",
    hy_time_err: "Use the hh:mm:ss format.", fig_word: "Figure",
  });

  /* ========================= Inserção no laudo (compartilhado com as figuras) ========================= */
  // cola HTML (figura, tabela) num parágrafo novo, na posição do cursor do editor ou no fim
  function insertReportHtml(html) {
    let at = lastRange ? Math.min(lastRange.index, quill.getLength() - 1) : quill.getLength() - 1;
    const before = at > 0 ? quill.getText(at - 1, 1) : "\n";
    if (before !== "\n") { quill.insertText(at, "\n", "user"); at++; }
    const len0 = quill.getLength();
    quill.clipboard.dangerouslyPasteHTML(at, html, "user");
    const end = at + quill.getLength() - len0;
    quill.setSelection(end, 0, "silent"); lastRange = { index: end, length: 0 };
    report.html = editorHtml(); autosave();
  }
  // próximo número de figura (conta as legendas "Figura N" / "Figure N" já no laudo)
  function nextFigureNo() {
    let mx = 0;
    for (const m of quill.getText().matchAll(/\b(?:Figura|Figure)\s+(\d+)\b/g)) mx = Math.max(mx, +m[1]);
    return mx + 1;
  }
  window.NeuroReportInsert = { insertReportHtml, nextFigureNo };

  /* ========================= Tendências ========================= */
  const TR = { mode: "rel", open: false, cache: new Map(), jobUid: null, progress: 0, baseKey: "", base: document.createElement("canvas"), lay: null, imgs: null };
  const SEG = 15;                 // aEEG: segmento de 15 s (mínimo e máximo)
  const L_COLOR = "#2563eb", R_COLOR = "#e11d48";

  // hemisfério pelo número do eletrodo (ímpar = esquerdo, par = direito, z = linha média)
  function sideOf(name) {
    const parts = String(name).split("-"), sides = parts.map((p) => { const d = /(\d+)$/.exec(p.trim()); return d ? (+d[1] % 2 ? "L" : "R") : "Z"; });
    return sides.every((s) => s === "L") ? "L" : sides.every((s) => s === "R") ? "R" : "Z";
  }
  function trendGroups(m) {
    const eeg = m.ach.filter((c) => (m.kinds?.[c] || "eeg") === "eeg" && c in m.idx);
    const L = eeg.filter((c) => sideOf(c) === "L"), R = eeg.filter((c) => sideOf(c) === "R");
    if (L.length && R.length) return [{ k: "L", chs: L }, { k: "R", chs: R }];
    return [{ k: "all", chs: eeg }];
  }

  // cálculo em pedaços, cedendo a vez ao navegador a cada ~30 ms
  async function computeTrends(m) {
    const t0 = performance.now(), fs = m.fs, ns = m.ns, groups = trendGroups(m);
    const win = Math.max(16, Math.round(4 * fs)); let nfft = 16; while (nfft < win) nfft <<= 1;
    const nW = Math.floor(ns / win), nCols = Math.max(1, Math.min(nW, 1600));
    const df = fs / nfft, k0 = Math.max(1, Math.ceil(0.5 / df)), k1 = Math.min(nfft / 2 - 1, Math.floor(30 / df)), nF = k1 - k0 + 1;
    const hann = new Float64Array(win); let U = 0;
    for (let k = 0; k < win; k++) { hann[k] = 0.5 - 0.5 * Math.cos(2 * Math.PI * k / (win - 1)); U += hann[k] * hann[k]; }
    const re = new Float64Array(nfft), im = new Float64Array(nfft);
    const nSec = Math.floor(ns / fs), nSeg = Math.ceil(nSec / SEG);
    const total = groups.reduce((a, g) => a + g.chs.length, 0) * 2; let done = 0, last = performance.now();
    const pause = async (frac) => {
      if (performance.now() - last < 30) return;
      TR.progress = (done + frac) / total; renderProgress();
      await new Promise((r) => setTimeout(r, 0)); last = performance.now();
      if (MODEL !== m) throw new Error("registro trocado");
    };
    const hp = biquad("hp", 2, undefined, fs), lp = biquad("lp", Math.min(15, fs * 0.45), undefined, fs);
    for (const g of groups) {
      g.csa = new Float32Array(nCols * nF); g.amp = new Float32Array(nSec);
      const cnt = new Float32Array(nCols);
      for (const ch of g.chs) {
        const x = m.sig.data[m.idx[ch]];
        // espectrograma: janelas Hann de 4 s sem sobreposição, somadas por coluna
        for (let w = 0; w < nW; w++) {
          const a = w * win; let mean = 0;
          for (let k = 0; k < win; k++) mean += x[a + k];
          mean /= win; re.fill(0); im.fill(0);
          for (let k = 0; k < win; k++) re[k] = (x[a + k] - mean) * hann[k];
          fft(re, im);
          const col = Math.floor(w * nCols / nW), o = col * nF;
          for (let k = k0; k <= k1; k++) g.csa[o + k - k0] += re[k] * re[k] + im[k] * im[k];
          cnt[col]++;
          if ((w & 31) === 0) await pause(w / nW);
        }
        done++;
        // aEEG: passa-faixa 2–15 Hz (4ª ordem), retificação e amplitude por segundo (equivalente pico a pico = π × média |x|)
        let y = applyBiquad(applyBiquad(x, hp), hp); y = applyBiquad(applyBiquad(y, lp), lp);
        for (let s = 0; s < nSec; s++) {
          const a = Math.round(s * fs), b = Math.min(ns, Math.round((s + 1) * fs)); let acc = 0;
          for (let n = a; n < b; n++) acc += Math.abs(y[n]);
          g.amp[s] += Math.PI * acc / Math.max(1, b - a) / g.chs.length;
        }
        done++; await pause(0);
      }
      const sc = 2 / (fs * U);
      for (let c = 0; c < nCols; c++) for (let f = 0; f < nF; f++) {
        const o = c * nF + f; g.csa[o] = 10 * Math.log10(g.csa[o] * sc / Math.max(1, cnt[c]) + 1e-4);
      }
      // mediana de cada frequência no registro inteiro (CSA relativa)
      g.med = new Float32Array(nF);
      const tmp = new Float32Array(nCols);
      for (let f = 0; f < nF; f++) { for (let c = 0; c < nCols; c++) tmp[c] = g.csa[c * nF + f]; tmp.sort(); g.med[f] = tmp[nCols >> 1]; }
      g.lo = new Float32Array(nSeg); g.hi = new Float32Array(nSeg);
      for (let s = 0; s < nSeg; s++) {
        let mn = Infinity, mx = 0;
        for (let k = s * SEG; k < Math.min(nSec, (s + 1) * SEG); k++) { mn = Math.min(mn, g.amp[k]); mx = Math.max(mx, g.amp[k]); }
        g.lo[s] = Number.isFinite(mn) ? mn : 0; g.hi[s] = mx;
      }
    }
    // escala de cores comum: percentis 2 e 99,5 de todas as células
    const sample = [];
    for (const g of groups) for (let i = 0; i < g.csa.length; i += Math.max(1, Math.floor(g.csa.length / 40000))) sample.push(g.csa[i]);
    sample.sort((a, b) => a - b);
    const dbLo = sample[Math.floor(sample.length * 0.02)], dbHi = sample[Math.floor(sample.length * 0.995)];
    return { groups, nCols, nF, df, k0, nSeg, nSec, dbLo, dbHi, ms: Math.round(performance.now() - t0), uid: m.uid };
  }

  function ensureTrends() {
    const m = MODEL;
    if (!m?.ready || TR.cache.has(m.uid) || TR.jobUid === m.uid) return;
    TR.jobUid = m.uid; TR.progress = 0; renderProgress();
    computeTrends(m).then((res) => {
      TR.cache.set(m.uid, res);
      console.info(`[NeuroOpen] tendências: ${res.groups.map((g) => `${g.k}:${g.chs.length}`).join(" ")} canais × ${fmtDur(m.dur)} em ${res.ms} ms`);
    }).catch((err) => { if (MODEL === m) console.warn("[NeuroOpen] tendências", err); })
      .finally(() => { if (TR.jobUid === m.uid) TR.jobUid = null; TR.baseKey = ""; renderProgress(); paintTrends(); });
  }

  function renderProgress() {
    const el = $("#tr-prog"); if (!el) return;
    const on = TR.jobUid === MODEL?.uid;
    el.classList.toggle("hidden", !on); el.classList.toggle("flex", on);
    if (on) el.innerHTML = `<div class="w-64 text-center"><p class="flex items-center justify-center gap-2 text-xs text-muted-foreground"><i data-lucide="loader-circle" class="h-3.5 w-3.5 animate-spin"></i>${t("tr_running", { p: Math.round(TR.progress * 100) })}</p>
      <div class="mt-1.5 h-1 overflow-hidden rounded-full bg-muted"><div class="h-full rounded-full bg-primary" style="width:${Math.round(TR.progress * 100)}%"></div></div></div>`;
    if (on) lucide.createIcons({ nodes: [el] });
  }

  // geometria das linhas (alinhada horizontalmente à linha do tempo)
  function layout(W) {
    const cv = $("#tr-cv"), tl = $("#timeline").getBoundingClientRect(), cr = cv.getBoundingClientRect();
    const X0 = tl.width ? Math.max(120, tl.left - cr.left) : 200, X1 = tl.width ? Math.min(W - 4, tl.right - cr.left) : W - 12;
    const groups = trendGroups(MODEL), two = groups.length === 2, rh = two ? 28 : 40, gap = 3;
    const rows = []; let y = 6;
    for (const g of groups) { rows.push({ kind: "csa", g: g.k, y, h: rh }); y += rh + gap; }
    y += 2;
    for (const g of groups) { rows.push({ kind: "aeeg", g: g.k, y, h: rh + 8 }); y += rh + 8 + gap; }
    y += 2;
    rows.push({ kind: "spk", y, h: 22 }); y += 22 + gap;
    rows.push({ kind: "ev", y, h: 14 }); y += 14;
    return { X0, X1, rows, H: y + 18, groups };
  }

  // aEEG semilogarítmico: 0–10 µV linear, 10–100 µV log; acima de 100 µV (comum em crianças e em crises) a escala log
  // continua até 200 µV numa faixa de folga, para não saturar
  const aeegY = (v, y, h) => { v = Math.max(0, v); const u = v <= 10 ? 0.42 * v / 10 : 0.42 + 0.58 * Math.log10(Math.min(200, v) / 10) / Math.log10(20); return y + h - u * h; };
  const sideLabel = (k) => t(k === "L" ? "tr_left" : k === "R" ? "tr_right" : "tr_all");
  function timeStep(span, px) {
    const steps = [60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 21600];
    return steps.find((s) => (s / span) * px >= 80) || 21600;
  }
  function spikeHist() {
    if (!aiState.ran) return null;
    if (aiState.hist?.length && Math.abs((aiState.dur || DUR) - DUR) < 1) return { counts: aiState.hist, capped: false };
    const counts = new Array(Math.max(1, Math.ceil(DUR / 60))).fill(0);
    for (const c of aiState.cands || []) counts[Math.min(counts.length - 1, Math.floor(c.t / 60))]++;
    return { counts, capped: true };
  }

  // desenha a parte fixa num canvas fora da tela; o cursor da página é desenhado por cima a cada mudança
  function paintBase(W, H) {
    const dpr = window.devicePixelRatio || 1, cvb = TR.base;
    cvb.width = Math.round(W * dpr); cvb.height = Math.round(H * dpr);
    const c = cvb.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const lay = TR.lay = layout(W), { X0, X1 } = lay, pw = X1 - X0, xOf = (s) => X0 + (s / DUR) * pw;
    const res = TR.cache.get(MODEL.uid), fg = css("--foreground"), mut = css("--muted-foreground"), grid = css("--grid-strong");
    c.fillStyle = css("--card"); c.fillRect(0, 0, W, H);
    c.font = "600 11px Inter, sans-serif"; c.textBaseline = "middle";
    for (const r of lay.rows) {
      c.fillStyle = css("--muted"); c.fillRect(X0, r.y, pw, r.h);
      const name = r.kind === "csa" ? `${t("tr_csa")} · ${sideLabel(r.g)}` : r.kind === "aeeg" ? `${t("tr_aeeg")} · ${sideLabel(r.g)}` : t(r.kind === "spk" ? "tr_spk" : "tr_ev");
      c.textAlign = "left"; c.fillStyle = r.g === "L" ? L_COLOR : r.g === "R" ? R_COLOR : fg; c.font = "600 11px Inter, sans-serif";
      c.fillText(name, 10, r.y + Math.min(r.h / 2, 8));
    }
    // eventos com duração do exame (ex.: crise): faixa âmbar atrás de todas as linhas
    const spans = TECH_ANN.filter((a) => a.src === "exam" && a.d > 0);
    for (const a of spans) {
      const x1 = xOf(a.t), x2 = Math.max(x1 + 3, xOf(a.t + a.d));
      c.fillStyle = "rgba(245,158,11,0.18)"; c.fillRect(x1 - 1, 2, x2 - x1 + 2, lay.rows[lay.rows.length - 1].y + 14);
    }
    if (res) {
      // CSA
      for (const r of lay.rows.filter((x) => x.kind === "csa")) {
        const g = res.groups.find((x) => x.k === r.g); if (!g) continue;
        if (!g.img || g.imgMode !== TR.mode) {
          const rel = TR.mode === "rel", lo = rel ? -3 : res.dbLo, hi = rel ? 12 : res.dbHi;
          const cv = document.createElement("canvas"); cv.width = res.nCols; cv.height = res.nF;
          const cc = cv.getContext("2d"), img = cc.createImageData(res.nCols, res.nF);
          for (let col = 0; col < res.nCols; col++) for (let f = 0; f < res.nF; f++) {
            const v = g.csa[col * res.nF + f] - (rel ? g.med[f] : 0);
            const [rr, gg, bb] = cmap((v - lo) / ((hi - lo) || 1)), o = ((res.nF - 1 - f) * res.nCols + col) * 4;
            img.data[o] = rr; img.data[o + 1] = gg; img.data[o + 2] = bb; img.data[o + 3] = 255;
          }
          cc.putImageData(img, 0, 0); g.img = cv; g.imgMode = TR.mode;
        }
        const span = (Math.floor(MODEL.ns / Math.max(16, Math.round(4 * MODEL.fs))) * Math.max(16, Math.round(4 * MODEL.fs)) / MODEL.fs);
        c.imageSmoothingEnabled = true; c.drawImage(g.img, X0, r.y, (span / DUR) * pw, r.h);
        c.font = "10.5px Inter, sans-serif"; c.fillStyle = mut; c.textAlign = "right";
        c.fillText("30 Hz", X0 - 4, r.y + 5); c.fillText("0,5", X0 - 4, r.y + r.h - 4);
      }
      // legenda de cores (dB) ao lado do nome da primeira linha da CSA
      const r0 = lay.rows[0], lx = 10, ly = r0.y + Math.min(r0.h / 2, 8) + 8;
      const grad = c.createLinearGradient(lx, 0, lx + 56, 0);
      COLORMAP.forEach((col, i) => grad.addColorStop(i / (COLORMAP.length - 1), col));
      c.fillStyle = grad; c.fillRect(lx, ly, 56, 5);
      c.font = "10.5px Inter, sans-serif"; c.fillStyle = mut; c.textAlign = "left";
      c.fillText(TR.mode === "rel" ? t("tr_rel_scale") : `${Math.round(res.dbLo)}…${Math.round(res.dbHi)} dB`, lx + 60, ly + 3);
      // aEEG: escala semilogarítmica (0–10 linear, 10–100 log); faixa entre o mínimo e o máximo de cada segmento
      for (const r of lay.rows.filter((x) => x.kind === "aeeg")) {
        const g = res.groups.find((x) => x.k === r.g); if (!g) continue;
        c.strokeStyle = grid; c.lineWidth = 1;
        for (const v of [5, 10, 25, 50, 100]) { const y = Math.round(aeegY(v, r.y, r.h)) + 0.5; c.globalAlpha = v === 10 || v === 100 ? 1 : 0.45; c.beginPath(); c.moveTo(X0, y); c.lineTo(X1, y); c.stroke(); }
        c.globalAlpha = 1;
        c.fillStyle = r.g === "R" ? R_COLOR : L_COLOR;
        const segPx = pw * SEG / DUR;
        for (let px = 0; px < pw; px++) {
          const s0 = Math.floor((px / pw) * DUR / SEG), s1 = Math.max(s0 + 1, Math.floor(((px + 1) / pw) * DUR / SEG));
          let lo = Infinity, hi = 0;
          for (let s = s0; s < Math.min(res.nSeg, s1); s++) { lo = Math.min(lo, g.lo[s]); hi = Math.max(hi, g.hi[s]); }
          if (!Number.isFinite(lo)) continue;
          const y1 = aeegY(hi, r.y, r.h), y2 = aeegY(lo, r.y, r.h);
          c.globalAlpha = 0.85; c.fillRect(X0 + px, y1, segPx > 1 ? Math.ceil(segPx) : 1, Math.max(1, y2 - y1));
        }
        c.globalAlpha = 1;
        c.font = "10.5px Inter, sans-serif"; c.fillStyle = mut; c.textAlign = "right";
        c.fillText("100", X0 - 4, aeegY(100, r.y, r.h)); c.fillText("10 µV", X0 - 4, aeegY(10, r.y, r.h));
      }
    }
    // espículas por minuto (resultado da IA)
    const rs = lay.rows.find((x) => x.kind === "spk"), hs = spikeHist();
    $("#tr-calc")?.classList.toggle("hidden", !!hs);
    const md = $("#tr-mode"); if (md) { md.style.left = `${X0 - 104}px`; md.style.top = `${lay.rows[0].y + 3}px`; md.classList.toggle("hidden", !res); }
    if ($("#tr-calc")) { $("#tr-calc").style.left = `${X0 + 8}px`; $("#tr-calc").style.top = `${rs.y + 1}px`; }
    if (hs) {
      const per = Math.max(1, Math.ceil((pw / DUR * 60) < 3 ? 3 / (pw / DUR * 60) : 1));   // minutos por barra (≥ 3 px)
      const bins = [];
      for (let i = 0; i < hs.counts.length; i += per) { let s = 0; for (let k = i; k < Math.min(hs.counts.length, i + per); k++) s += hs.counts[k]; bins.push(s / Math.min(per, hs.counts.length - i)); }
      const mx = Math.max(1, ...bins);
      c.fillStyle = AI_COLOR();
      bins.forEach((v, i) => { if (!v) return; const x = xOf(i * per * 60), w = Math.max(1, xOf((i + 1) * per * 60) - x - 0.5), h = Math.max(1.5, (v / mx) * (rs.h - 2)); c.fillRect(x, rs.y + rs.h - h, w, h); });
      c.font = "10.5px Inter, sans-serif"; c.fillStyle = mut; c.textAlign = "right";
      c.fillText(t("tr_max", { n: fmtNum(mx, mx % 1 ? 1 : 0) }), X0 - 4, rs.y + rs.h / 2);
      if (hs.capped) { c.textAlign = "left"; c.fillText(t("tr_capped"), 10, rs.y + rs.h - 3); }
    } else {
      c.font = "10px Inter, sans-serif"; c.fillStyle = mut; c.textAlign = "left";
      c.fillText(t("tr_no_ai"), X0 + 92, rs.y + rs.h / 2);
    }
    // eventos: estágios do sono (cor), eventos com duração (âmbar) e marcações pontuais
    const re = lay.rows.find((x) => x.kind === "ev");
    for (const s of MODEL.stages || []) {
      const x1 = xOf(s.t), x2 = xOf(s.t + s.d), depth = { W: 0.25, R: 0.5, N1: 0.55, N2: 0.8, N3: 1, U: 0.15 }[s.code] || 0.2;
      c.fillStyle = STAGE_COLOR[s.code]; c.fillRect(x1, re.y + re.h * (1 - depth), Math.max(0.5, x2 - x1), re.h * depth);
    }
    for (const a of spans) { c.fillStyle = "#d97706"; c.fillRect(xOf(a.t), re.y, Math.max(3, xOf(a.t + a.d) - xOf(a.t)), re.h); }
    for (const a of allAnn()) {
      if (a.stage || (a.src === "exam" && a.d > 0)) continue;
      c.fillStyle = a.by === "doctor" ? css("--primary") : "#d97706";
      c.fillRect(Math.round(xOf(a.t)), re.y + 2, 1.5, re.h - 4);
    }
    // eixo de tempo
    const step = timeStep(DUR, pw), ya = re.y + re.h + 3;
    c.font = "10.5px Inter, sans-serif"; c.fillStyle = mut; c.textAlign = "center"; c.textBaseline = "top";
    c.strokeStyle = grid;
    for (let s = 0; s <= DUR; s += step) {
      const x = Math.round(xOf(s)) + 0.5;
      c.beginPath(); c.moveTo(x, ya - 2); c.lineTo(x, ya + 1); c.stroke();
      if (x > X0 + 12 && x < X1 - 12) c.fillText(fmtT(s), x, ya + 2);
    }
  }

  function paintTrends() {
    if (!TR.open || !MODEL?.ready) return;
    const cv = $("#tr-cv"); if (!cv) return;
    const lay0 = layout(cv.clientWidth || 1000);
    const wrap = $("#tr-wrap");
    if (wrap && parseFloat(wrap.style.height) !== lay0.H) wrap.style.height = `${lay0.H}px`;
    const { c, W, H } = fitCanvas(cv); if (!W || !H) return;
    const key = [MODEL.uid, TR.mode, W, H, lang, TR.cache.has(MODEL.uid), aiState.at || 0, aiState.ran, MODEL.stagesVer || 0, allAnn().length,
      document.documentElement.classList.contains("dark"), $("#timeline").getBoundingClientRect().left].join("|");
    if (key !== TR.baseKey) { TR.baseKey = key; paintBase(W, H); }
    c.clearRect(0, 0, W, H); c.drawImage(TR.base, 0, 0, W, H);
    // página atual
    const { X0, X1 } = TR.lay, pw = X1 - X0, x1 = X0 + (view.t0 / DUR) * pw, x2 = X0 + ((view.t0 + view.page) / DUR) * pw;
    const bottom = TR.lay.rows[TR.lay.rows.length - 1].y + 14;
    c.fillStyle = css("--primary"); c.globalAlpha = 0.08; c.fillRect(x1, 2, Math.max(2, x2 - x1), bottom - 2);
    c.globalAlpha = 1; c.strokeStyle = css("--primary"); c.lineWidth = 1.5;
    c.strokeRect(Math.round(x1) + 0.5, 2.5, Math.max(2, x2 - x1), bottom - 3); c.lineWidth = 1;
  }

  function buildPanel() {
    $("#trends").innerHTML = `
      <div id="tr-wrap" class="relative" style="height:150px">
        <canvas id="tr-cv" class="absolute inset-0 h-full w-full cursor-pointer" title="${esc(t("tr_click"))}"></canvas>
        <div id="tr-prog" class="pointer-events-none absolute inset-0 hidden items-center justify-center bg-card/70"></div>
        <div id="tr-mode" class="seg absolute hidden p-0.5">${["abs", "rel"].map((k) => `<button class="seg-btn px-1.5 py-0 text-[10px]" data-tr-mode="${k}" data-on="${TR.mode === k}" title="${esc(t("tr_" + k + "_hint"))}">${t("tr_" + k)}</button>`).join("")}</div>
        <button id="tr-calc" class="btn btn-outline btn-sm absolute hidden h-5 gap-1 px-2 text-[11px]" data-action="tr-calc"><i data-lucide="sparkles" class="h-3 w-3"></i>${t("tr_calc")}</button>
      </div>`;
    lucide.createIcons({ nodes: [$("#trends")] });
    TR.baseKey = ""; renderProgress();
  }

  function setTrends(on) {
    TR.open = on && !!MODEL?.ready;
    $("#t-trends").dataset.on = TR.open;
    $("#trends").classList.toggle("hidden", !TR.open);
    if (TR.open) { if (!$("#tr-cv")) buildPanel(); ensureTrends(); requestAnimationFrame(paintTrends); }
  }
  $("#t-trends").addEventListener("click", () => setTrends(!TR.open));

  // clique ou arraste: leva o traçado àquele tempo
  let trDrag = false;
  const trSeek = (e) => {
    const cv = $("#tr-cv"), r = cv.getBoundingClientRect(), { X0, X1 } = TR.lay || {};
    if (X0 == null) return;
    const x = e.clientX - r.left; if (x < X0 - 4 || x > X1 + 4) return false;
    const s = Math.max(0, Math.min(DUR, ((x - X0) / (X1 - X0)) * DUR));
    setT0(s - view.page / 2); return true;
  };
  $("#trends").addEventListener("mousedown", (e) => { if (e.target.id === "tr-cv" && trSeek(e)) { trDrag = true; e.preventDefault(); } });
  window.addEventListener("mousemove", (e) => { if (trDrag) trSeek(e); });
  window.addEventListener("mouseup", () => { trDrag = false; });
  document.addEventListener("click", (e) => {
    if (e.target.closest('[data-action="tr-calc"]')) { setAiPane(true); if (!aiRunning) runAi(); }
    const md = e.target.closest("[data-tr-mode]");
    if (md) { TR.mode = md.dataset.trMode; $$("#tr-mode [data-tr-mode]").forEach((b) => (b.dataset.on = b.dataset.trMode === TR.mode)); paintTrends(); }
  });
  new ResizeObserver(() => { TR.baseKey = ""; paintTrends(); }).observe($("#trends"));

  HOOKS.view.push(paintTrends);
  HOOKS.render.push(() => { if ($("#tr-cv")) buildPanel(); paintTrends(); });
  HOOKS.model.push((m) => {
    if (!m.ready) { setTrends(false); return; }
    setTrends(m.dur >= 1800);     // aberto por padrão em registros de 30 min ou mais
  });

  /* ========================= Hipnograma ========================= */
  const CODES = ["U", "W", "R", "N1", "N2", "N3"];
  const ROWS = { W: 0, R: 1, N1: 2, N2: 3, N3: 4 };
  let HY = null;   // { e0, n, orig, edits, lightsOff, lightsOn, key, fromFile, staging, show }

  const eff = (i) => HY.edits[i] ?? CODES[HY.orig[i]];
  const origCode = (i) => CODES[HY.orig[i]];
  const nEdits = () => Object.keys(HY?.edits || {}).length;
  const epochT = (i) => HY.e0 + 30 * i;
  const curEpoch = () => Math.max(0, Math.min(HY.n - 1, Math.round((view.t0 - HY.e0) / 30)));

  function hypInit(m) {
    HY = null; $("#hyp-btn")?.classList.add("hidden");
    if (!m.ready) return;
    if (!m.stagesOrig) m.stagesOrig = m.stages || [];
    const st = m.stagesOrig;
    if (!st.length && !(exam.type === "sleep" && !m.adhoc)) return;
    const e0 = st.length ? ((st[0].t % 30) + 30) % 30 : 0, n = Math.floor((m.dur - e0) / 30);
    if (n < 1) return;
    const orig = new Uint8Array(n); let j = 0;
    for (let i = 0; i < n; i++) {
      const mid = e0 + 30 * i + 15;
      while (j < st.length && st[j].t + st[j].d <= mid) j++;
      if (j < st.length && st[j].t <= mid) orig[i] = Math.max(0, CODES.indexOf(st[j].code));
    }
    const key = m.adhoc ? null : `neuroopen-hypnogram-${exam.id}`;
    let saved = null; try { saved = key ? JSON.parse(NeuroStore.getItem(key) || "null") : null; } catch {}
    const ok = saved && saved.n === n;
    HY = { e0, n, orig, edits: ok ? saved.edits || {} : {}, lightsOff: ok ? saved.lightsOff ?? null : null, lightsOn: ok ? saved.lightsOn ?? null : null,
      key, fromFile: st.length > 0, file: m.hypFile, staging: false, show: "edit" };
    $("#hyp-btn").classList.remove("hidden");
    hypApply();
  }
  function hypSave() {
    if (!HY?.key) return;
    NeuroStore.setItem(HY.key, JSON.stringify({ n: HY.n, edits: HY.edits, lightsOff: HY.lightsOff, lightsOn: HY.lightsOn, updatedAt: Date.now(), by: sessionUser().name }));
  }
  // estágios efetivos (arquivo + correções) viram os estágios do registro (traçado, linha do tempo, tendências)
  function hypApply() {
    const out = [];
    for (let i = 0; i < HY.n; i++) {
      const c = eff(i), last = out[out.length - 1];
      if (last && last.code === c) last.d += 30; else out.push({ t: epochT(i), d: 30, code: c });
    }
    MODEL.stages = out.filter((s) => s.code !== "U" || HY.fromFile);
    MODEL.stagesVer = (MODEL.stagesVer || 0) + 1;
  }
  function setEpoch(i, code, advance) {
    if (code === origCode(i)) delete HY.edits[i]; else HY.edits[i] = code;
    hypSave(); hypApply();
    if (advance && i < HY.n - 1) setT0(epochT(i + 1)); else draw();
    if (modalOpen("hypno")) renderHypno();
  }

  /* ---------- resumo ---------- */
  function hypStats(edited = true) {
    const code = (i) => edited ? eff(i) : origCode(i);
    let first = -1, lastS = -1;
    for (let i = 0; i < HY.n; i++) if (code(i) !== "U") { if (first < 0) first = i; lastS = i; }
    const a = HY.lightsOff ?? Math.max(0, first), b = HY.lightsOn ?? lastS + 1;
    const cnt = { W: 0, R: 0, N1: 0, N2: 0, N3: 0, U: 0 };
    let onset = -1, rem = -1, lastSleep = -1;
    for (let i = a; i < b; i++) {
      const c = code(i); cnt[c]++;
      if (c !== "W" && c !== "U") { if (onset < 0) onset = i; lastSleep = i; if (c === "R" && rem < 0) rem = i; }
    }
    let waso = 0;
    if (onset >= 0) for (let i = onset; i <= lastSleep; i++) if (code(i) === "W") waso++;
    const tst = (cnt.N1 + cnt.N2 + cnt.N3 + cnt.R) * 0.5, trt = (b - a) * 0.5;
    return { a, b, cnt, trt, tst, se: trt ? tst / trt : 0, sl: onset >= 0 ? (onset - a) * 0.5 : null, rl: rem >= 0 ? (rem - onset) * 0.5 : null,
      waso: waso * 0.5, onset, lastSleep, first, lastScored: lastS };
  }
  const fmtMin = (min) => min == null ? t("hy_none") : min >= 60 ? `${Math.floor(min / 60)} h ${fmtNum(min % 60, min % 1 ? 1 : 0)} min` : `${fmtNum(min, min % 1 ? 1 : 0)} min`;
  const stageName = (c) => c === "R" ? "REM" : c === "W" ? t("st_W") : c;
  function statRows(S) {
    const pct = (v, d) => d ? `${fmtNum(100 * v / d, 1)}%` : t("hy_none");
    return {
      general: [
        [t("hy_trt"), fmtMin(S.trt)], [t("hy_tst"), fmtMin(S.tst)], [t("hy_se"), pct(S.tst, S.trt)],
        [t("hy_sl"), fmtMin(S.sl)], [t("hy_rl"), fmtMin(S.rl)], [t("hy_waso"), fmtMin(S.waso)],
      ],
      stages: [
        ...["N1", "N2", "N3", "R"].map((c) => [stageName(c), fmtNum(S.cnt[c] * 0.5, S.cnt[c] % 2 ? 1 : 0), pct(S.cnt[c] * 0.5, S.tst)]),
        [t("st_W"), fmtNum(S.cnt.W * 0.5, S.cnt.W % 2 ? 1 : 0), `${pct(S.cnt.W * 0.5, S.trt)} ${t("hy_pct_trt").replace(/^%\s*/, "")}`],
        ...(S.cnt.U ? [[t("hy_unscored"), fmtNum(S.cnt.U * 0.5, S.cnt.U % 2 ? 1 : 0), ""]] : []),
      ],
    };
  }

  /* ---------- gráfico ---------- */
  function drawHypno(c, W, H, o = {}) {
    const white = !!o.white, fg = white ? "#0f172a" : css("--foreground"), mut = white ? "#64748b" : css("--muted-foreground"), grid = white ? "#e2e8f0" : css("--grid-strong");
    const L = 46, R = 12, T = 10, B = 22, pw = W - L - R, ph = H - T - B, rowY = (k) => T + (k / 4) * ph;
    const S = hypStats(true), [r0, r1] = o.range || [0, HY.n];   // o.range: só o período analisado (figura do laudo)
    const xOf = (i) => L + ((i - r0) / (r1 - r0)) * pw;
    c.fillStyle = white ? "#fff" : css("--card"); c.fillRect(0, 0, W, H);
    // fora do período analisado
    c.fillStyle = white ? "#f1f5f9" : css("--muted");
    c.fillRect(L, T - 4, xOf(S.a) - L, ph + 8); c.fillRect(xOf(S.b), T - 4, L + pw - xOf(S.b), ph + 8);
    c.font = "600 11px Inter, sans-serif"; c.textAlign = "right"; c.textBaseline = "middle";
    for (const [code, k] of Object.entries(ROWS)) {
      const y = Math.round(rowY(k)) + 0.5;
      c.strokeStyle = grid; c.beginPath(); c.moveTo(L, y); c.lineTo(L + pw, y); c.stroke();
      c.fillStyle = code === "R" ? "#c026d3" : fg; c.fillText(stageName(code), L - 8, y);
    }
    // eixo: relógio se o início do registro é conhecido; senão, tempo decorrido
    // marcas em horas cheias do relógio (ou do tempo decorrido)
    const start = MODEL.rec?.start, span = (r1 - r0) * 30, step = [900, 1800, 3600, 7200, 10800].find((s) => (s / span) * pw >= 60) || 10800;
    const t0s = HY.e0 + 30 * r0, sod = start ? start.getHours() * 3600 + start.getMinutes() * 60 + start.getSeconds() + t0s : t0s;
    c.font = "9.5px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "top"; c.fillStyle = mut;
    for (let s = (step - (sod % step)) % step; s <= span; s += step) {
      const x = L + (s / span) * pw;
      c.strokeStyle = grid; c.beginPath(); c.moveTo(x, T + ph + 2); c.lineTo(x, T + ph + 5); c.stroke();
      const lbl = start ? fmtClock(new Date(start.getTime() + (t0s + s) * 1000)) : fmtT(t0s + s);
      if (x > L + 10 && x < L + pw - 10) c.fillText(lbl, x, T + ph + 7);
    }
    const line = (code, color, width, dash) => {
      c.strokeStyle = color; c.lineWidth = width; c.setLineDash(dash || []); c.beginPath();
      let prevY = null;
      for (let i = r0; i < r1; i++) {
        const k = ROWS[code(i)];
        if (k == null) { prevY = null; continue; }
        const y = rowY(k), x1 = xOf(i), x2 = xOf(i + 1);
        if (prevY == null) c.moveTo(x1, y); else if (prevY !== y) c.lineTo(x1, y);
        c.lineTo(x2, y); prevY = y;
      }
      c.stroke(); c.setLineDash([]); c.lineWidth = 1;
    };
    const edited = nEdits() > 0;
    if (edited && o.showOrig !== false && HY.show !== "orig") line(origCode, white ? "#cbd5e1" : css("--grid-strong"), 1.2, [3, 2]);
    const code = HY.show === "orig" && !white ? origCode : eff;
    line(code, fg, 1.2);
    // REM em barra grossa (convenção clínica)
    c.fillStyle = "#c026d3";
    for (let i = r0; i < r1; i++) if (code(i) === "R") c.fillRect(xOf(i), rowY(1) - 2.5, Math.max(1, xOf(i + 1) - xOf(i)), 5);
    // épocas corrigidas: traço violeta embaixo
    if (edited && HY.show !== "orig") { c.fillStyle = "#7c3aed"; for (const i of Object.keys(HY.edits)) if (+i >= r0 && +i < r1) c.fillRect(xOf(+i), T + ph + 1, Math.max(1.5, xOf(+i + 1) - xOf(+i)), 3); }
    // luzes apagadas / acesas
    c.strokeStyle = mut; c.setLineDash([2, 3]);
    if (!o.range) for (const i of [S.a, S.b]) { const x = Math.round(xOf(i)) + 0.5; c.beginPath(); c.moveTo(x, T - 4); c.lineTo(x, T + ph + 4); c.stroke(); }
    c.setLineDash([]);
    // época atual do traçado
    if (o.cursor) {
      const x = xOf(curEpoch()); c.strokeStyle = css("--primary"); c.lineWidth = 2;
      c.beginPath(); c.moveTo(x, T - 4); c.lineTo(x, T + ph + 4); c.stroke(); c.lineWidth = 1;
    }
    return { L, pw, T, ph };
  }

  /* ---------- modal ---------- */
  document.body.insertAdjacentHTML("beforeend", `
  <div class="modal fixed inset-0 z-40 hidden items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6" data-modal="hypno">
    <div class="card flex max-h-full w-full max-w-5xl flex-col overflow-hidden shadow-2xl">
      <div class="flex items-center gap-3 border-b border-border px-5 py-3">
        <i data-lucide="moon-star" class="h-4 w-4 shrink-0 text-primary"></i>
        <div class="min-w-0 flex-1 leading-tight"><h2 class="text-base font-semibold" data-i18n="hy_title"></h2><p id="hy-sub" class="truncate text-xs text-muted-foreground"></p></div>
        <div id="hy-show" class="seg p-0.5"></div>
        <button class="btn btn-ghost btn-icon text-muted-foreground" data-modal-close data-i18n-title="close"><i data-lucide="x" class="h-4 w-4"></i></button>
      </div>
      <div class="min-h-0 flex-1 overflow-y-auto p-5">
        <div class="relative h-56"><canvas id="hy-cv" class="absolute inset-0 h-full w-full cursor-pointer"></canvas></div>
        <p class="mt-1 text-[11px] text-muted-foreground" data-i18n="hy_click"></p>
        <div class="mt-4 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p class="side-title" data-i18n="hy_window"></p>
            <div class="mt-2 flex flex-wrap items-end gap-3">
              <label class="text-xs text-muted-foreground"><span data-i18n="hy_off"></span><input id="hy-off" class="input mt-1 h-8 w-28 font-mono text-[13px]" /></label>
              <label class="text-xs text-muted-foreground"><span data-i18n="hy_on"></span><input id="hy-on" class="input mt-1 h-8 w-28 font-mono text-[13px]" /></label>
            </div>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <button class="chip" data-hy-win="whole" data-i18n="hy_whole"></button>
              <button class="chip" data-hy-win="sleep" data-i18n="hy_sleep_win"></button>
            </div>
            <p id="hy-win-err" class="field-error"></p>
            <p class="mt-2 text-[11px] leading-snug text-muted-foreground" data-i18n="hy_window_note"></p>
            <table id="hy-general" class="mt-3 w-full text-sm"></table>
          </div>
          <div><table id="hy-stages" class="w-full text-sm"></table></div>
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3">
        <div class="flex gap-2">
          <button id="hy-stage" class="btn btn-outline" data-action="hy-stage"></button>
          <button id="hy-restore" class="btn btn-ghost text-muted-foreground" data-action="hy-restore"><i data-lucide="rotate-ccw" class="h-4 w-4"></i><span data-i18n="hy_restore"></span></button>
        </div>
        <button class="btn btn-primary" data-action="hy-insert" data-role="doctor"><i data-lucide="file-plus-2" class="h-4 w-4"></i><span data-i18n="hy_insert"></span></button>
      </div>
    </div>
  </div>
  <div id="stage-bar" class="pointer-events-auto absolute bottom-3 left-3 z-20 hidden items-center gap-2 rounded-lg border border-violet-200 bg-card px-2.5 py-1.5 text-xs shadow-lg dark:border-violet-500/30"></div>`);
  $("#plot").appendChild($("#stage-bar"));
  const hyModal = document.querySelector('[data-modal="hypno"]');
  hyModal.addEventListener("mousedown", (e) => { if (e.target === hyModal) closeModals(); });

  function renderHypno() {
    if (!HY || !modalOpen("hypno")) return;
    const ne = nEdits();
    $("#hy-sub").textContent = [HY.fromFile ? t("hy_src_file", { file: HY.file || MODEL.file }) : t("hy_src_none"), ne ? t("hy_edited", { n: ne }) : ""].filter(Boolean).join(" · ");
    $("#hy-show").innerHTML = ne ? `<span class="px-1.5 text-[11px] text-muted-foreground">${t("hy_view")}</span>` + ["orig", "edit"].map((k) =>
      `<button class="seg-btn px-2 py-0.5 text-xs" data-hy-show="${k}" data-on="${HY.show === k}">${t("hy_" + k)}</button>`).join("") : "";
    $("#hy-show").classList.toggle("hidden", !ne);
    $("#hy-restore").classList.toggle("hidden", !ne);
    $("#hy-stage").innerHTML = `<i data-lucide="${HY.staging ? "square" : "keyboard"}" class="h-4 w-4"></i>${t(HY.staging ? "hy_stage_stop" : "hy_stage")}`;
    const S = hypStats(HY.show !== "orig");
    if (document.activeElement !== $("#hy-off")) $("#hy-off").value = fmtT(epochT(S.a));
    if (document.activeElement !== $("#hy-on")) $("#hy-on").value = fmtT(epochT(S.b));
    const R = statRows(S);
    $("#hy-general").innerHTML = `<thead><tr class="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted-foreground"><th class="py-1.5 font-semibold">${t("hy_measure")}</th><th class="py-1.5 text-right font-semibold">${t("hy_value")}</th></tr></thead>` +
      R.general.map(([k, v]) => `<tr class="border-b border-border"><td class="py-1.5">${esc(k)}</td><td class="py-1.5 text-right font-medium tabular-nums">${esc(v)}</td></tr>`).join("");
    $("#hy-stages").innerHTML = `<thead><tr class="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted-foreground"><th class="py-1.5 font-semibold">${t("hy_stage_col")}</th><th class="py-1.5 text-right font-semibold">${t("hy_min")}</th><th class="py-1.5 text-right font-semibold">${t("hy_pct")}</th></tr></thead>` +
      R.stages.map(([k, m, p]) => `<tr class="border-b border-border"><td class="py-1.5">${esc(k)}</td><td class="py-1.5 text-right font-medium tabular-nums">${esc(m)}</td><td class="py-1.5 text-right tabular-nums text-muted-foreground">${esc(p)}</td></tr>`).join("");
    lucide.createIcons({ nodes: [hyModal] });
    requestAnimationFrame(() => { const { c, W, H } = fitCanvas($("#hy-cv")); if (W && H) HY.geo = drawHypno(c, W, H, { cursor: true }); });
  }
  HOOKS.modal.hypno = () => { if (!HY) { closeModals(); return; } renderHypno(); };

  $("#hy-cv").addEventListener("click", (e) => {
    if (!HY?.geo) return;
    const r = e.currentTarget.getBoundingClientRect(), i = Math.floor(((e.clientX - r.left - HY.geo.L) / HY.geo.pw) * HY.n);
    if (i < 0 || i >= HY.n) return;
    closeModals(); setT0(epochT(i) + (HY.staging ? 0 : 15 - view.page / 2));
  });
  const parseT = (s) => { const m = /^\s*(?:(\d+):)?(\d{1,2}):(\d{1,2})\s*$/.exec(s); return m ? (+(m[1] || 0)) * 3600 + +m[2] * 60 + +m[3] : null; };
  for (const id of ["hy-off", "hy-on"]) $("#" + id).addEventListener("change", (e) => {
    const s = parseT(e.target.value);
    if (s == null) { $("#hy-win-err").textContent = t("hy_time_err"); return; }
    $("#hy-win-err").textContent = "";
    const i = Math.max(0, Math.min(HY.n, Math.round((s - HY.e0) / 30)));
    if (id === "hy-off") HY.lightsOff = i; else HY.lightsOn = i;
    if (HY.lightsOff != null && HY.lightsOn != null && HY.lightsOn <= HY.lightsOff) HY.lightsOn = Math.min(HY.n, HY.lightsOff + 1);
    hypSave(); renderHypno();
  });

  function setStaging(on) {
    if (!HY) return;
    HY.staging = on;
    if (on) {
      closeModals(); setRuler(false);
      view.page = 30; renderToolbar();
      setT0(epochT(curEpoch()));
      toast(t("hy_toast_stage"), "keyboard");
    } else draw();
    renderStageBar();
  }
  function renderStageBar() {
    const bar = $("#stage-bar");
    const on = !!HY?.staging && MODEL?.ready;
    bar.classList.toggle("hidden", !on); bar.classList.toggle("flex", on);
    if (!on) return;
    const i = curEpoch(), c = eff(i), ed = HY.edits[i] != null;
    bar.innerHTML = `<i data-lucide="keyboard" class="h-3.5 w-3.5 text-violet-600 dark:text-violet-300"></i>
      <span class="font-mono tabular-nums text-muted-foreground">${t("hy_bar", { i: i + 1, n: HY.n })} · ${fmtT(epochT(i))}</span>
      <span class="rounded px-1.5 py-0.5 font-semibold" style="background:${STAGE_COLOR[c]};color:${c === "N1" || c === "W" || c === "U" ? "#0f172a" : "#fff"}">${esc(t("st_" + c))}</span>
      ${ed ? `<span class="text-violet-700 dark:text-violet-300">${t("hy_bar_edit")} (${esc(t("st_" + origCode(i)))} → ${esc(t("st_" + c))})</span>` : ""}
      <span class="flex gap-0.5">${["W", "N1", "N2", "N3", "R"].map((k) => `<button class="btn btn-outline h-6 px-1.5 text-[11px]" data-hy-set="${k}">${k === "R" ? "REM" : k}</button>`).join("")}</span>
      <span class="hidden text-[11px] text-muted-foreground xl:inline">${t("hy_bar_keys")}</span>
      <button class="btn btn-ghost btn-icon h-6 w-6" data-action="hy-stage-off" title="${esc(t("hy_stage_stop"))}"><i data-lucide="x" class="h-3.5 w-3.5"></i></button>`;
    lucide.createIcons({ nodes: [bar] });
  }
  let barKey = "";
  HOOKS.view.push(() => {
    if (!HY?.staging) { if (barKey) { barKey = ""; renderStageBar(); } return; }
    const k = [curEpoch(), MODEL.stagesVer, lang].join("|");
    if (k !== barKey) { barKey = k; renderStageBar(); }
  });
  // atalhos do modo estagiar (capturados antes dos atalhos do traçado: R aqui é REM, não a régua)
  document.addEventListener("keydown", (e) => {
    if (!HY?.staging || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest("input, textarea, select, .ql-editor") || anyModalOpen()) return;
    const map = { w: "W", W: "W", 0: "W", 1: "N1", 2: "N2", 3: "N3", 4: "N3", 5: "R", r: "R", R: "R" };
    if (map[e.key]) { e.preventDefault(); e.stopImmediatePropagation(); setEpoch(curEpoch(), map[e.key], true); }
    else if (e.key === "Escape") setStaging(false);
  }, true);

  // figura + tabela no laudo
  function hypInsert() {
    const S0 = hypStats(true), k = 1.6, cv = document.createElement("canvas"); cv.width = 1280; cv.height = 304;
    const c = cv.getContext("2d"); c.scale(k, k);
    const prev = HY.show; HY.show = "edit";
    drawHypno(c, 1280 / k, 304 / k, { white: true, showOrig: false, range: [S0.a, S0.b] }); HY.show = prev;
    const url = cv.toDataURL("image/png");
    const S = hypStats(true), R = statRows(S), ne = nEdits(), n = nextFigureNo();
    const src = !HY.fromFile ? t("hy_src_manual") : ne ? t("hy_src_mixed", { n: ne }) : t("hy_src_file_short");
    const cap = `${t("fig_word")} ${n} — ${t("hy_fig", { a: fmtT(epochT(S.a)), b: fmtT(epochT(S.b)) })}. ${t("hy_fig_src", { src })}`;
    const row = (cells, head) => `<tr>${cells.map((x) => `<td>${head && x ? `<strong>${esc(x)}</strong>` : esc(x)}</td>`).join("")}</tr>`;
    const html = `<p class="ql-align-center"><img src="${url}"></p><p class="ql-align-center"><em>${esc(cap)}</em></p>` +
      `<table><tbody>${row([t("hy_measure"), t("hy_value"), ""], true)}${R.general.map(([k, v]) => row([k, v, ""])).join("")}` +
      `${row([t("hy_stage_col"), t("hy_min"), t("hy_pct")], true)}${R.stages.map((x) => row(x)).join("")}</tbody></table><p><br></p>`;
    insertReportHtml(html);
    console.info(`[NeuroOpen] hipnograma no laudo: imagem ${Math.round(url.length * 0.75 / 1024)} KB`);
    closeModals(); openModal("write");
    toast(t("hy_inserted"), "moon-star");
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("button"); if (!el || !HY) return;
    if (el.dataset.action === "hy-stage") { setStaging(!HY.staging); return; }
    if (el.dataset.action === "hy-stage-off") { setStaging(false); return; }
    if (el.dataset.hySet) { setEpoch(curEpoch(), el.dataset.hySet, true); return; }
    if (el.dataset.hyShow) { HY.show = el.dataset.hyShow; renderHypno(); return; }
    if (el.dataset.action === "hy-restore") {
      if (!confirm(t("hy_restore_confirm", { n: nEdits() }))) return;
      HY.edits = {}; hypSave(); hypApply(); draw(); renderHypno(); return;
    }
    if (el.dataset.hyWin) {
      if (el.dataset.hyWin === "whole") { HY.lightsOff = null; HY.lightsOn = null; }
      else { const S = hypStats(true); if (S.onset >= 0) { HY.lightsOff = Math.max(0, S.onset - 60); HY.lightsOn = Math.min(HY.n, S.lastSleep + 61); } }
      hypSave(); renderHypno(); return;
    }
    if (el.dataset.action === "hy-insert") { hypInsert(); return; }
  });

  HOOKS.model.push((m) => { hypInit(m); renderStageBar(); });
  HOOKS.render.push(() => { if (HY) renderStageBar(); });

  // acesso para testes e outros módulos
  window.NeuroTrends = {
    get TR() { return TR; }, get HY() { return HY; }, trendGroups, setTrends, paintTrends, hypStats, statRows, setStaging, setEpoch, curEpoch, hypInsert, drawHypno,
  };
})();
