/* =====================================================================
   NeuroOpen · visualizador: assistente de IA ao lado do traçado (protótipo)
   ---------------------------------------------------------------------
   Painel de conversa entre o traçado e o painel lateral. Usa o que o
   exame já tem e mostra no topo o que está usando:
     - marcações do médico e eventos do técnico (doctorAnn, TECH_ANN)
     - sugestões da detecção por IA (aiState) — pendentes NÃO entram no rascunho
     - questionário / pedido (ANAMNESIS)
     - exame anterior do mesmo prontuário (previousExams)
     - espectro da página atual (spectra/peakOf) para o ritmo posterior
   Ações: montar rascunho do laudo (inserido no editor com um clique),
   comparar com o exame anterior, resumir marcações, IA e questionário.
   As respostas são montadas por regras (versão de demonstração). Em produção:
   modelo de linguagem no servidor, com o mesmo contexto e as permissões do perfil.
   Atalho de desenvolvimento: /viewer?id=EX-2501&panel=assist
   ===================================================================== */
(() => {
  Object.assign(I18N.pt, {
    as_open: "Assistente IA", as_title: "Assistente", as_demo: "Demonstração",
    as_off: "Assistente IA desativado: o servidor não tem uma chave de API de IA configurada. Peça ao administrador para configurar a chave no .env.",
    as_demo_hint: "Respostas montadas com os dados deste exame. Em produção, um modelo de linguagem com o mesmo contexto.",
    as_using: "Usando", as_ph: "Pergunte sobre este exame…", as_send: "Enviar", as_close: "Fechar",
    as_disclaimer: "Rascunho para revisão: confira no traçado antes de assinar.",
    as_hello: "Posso montar um rascunho do laudo com o que já está neste exame, comparar com o exame anterior ou resumir as marcações.",
    as_a_draft: "Montar rascunho do laudo", as_a_draft_d: "Com marcações, questionário e ativações",
    as_a_cmp: "O que mudou desde o exame anterior?", as_a_cmp_d: "Laudo anterior × achados de agora",
    as_a_sum: "Resumir as marcações", as_a_sum_d: "Eventos, achados e sugestões da IA",
    as_insert: "Inserir no laudo", as_replace: "Substituir o texto atual?", as_copy: "Copiar", as_copied: "Copiado",
    as_inserted: "Rascunho inserido no laudo. Revise antes de assinar.", as_inserted_phrase: "Frase inserida no laudo.",
    as_side_by_side: "Abrir lado a lado", as_review_ai: "Revisar sugestões", as_run_ai: "Rodar detecção",
    as_error: "O assistente está indisponível no momento. Tente de novo em instantes.",
    ...(NeuroAI.enabled() && { as_demo: "Experimental", as_demo_hint: "Respostas geradas por IA com os dados deste exame. Confira no traçado antes de usar no laudo." }),
  });
  Object.assign(I18N.en, {
    as_open: "AI assistant", as_title: "Assistant", as_demo: "Demo",
    as_off: "AI assistant is off: the server has no AI API key configured. Ask the administrator to set the key in .env.",
    as_demo_hint: "Answers built from this exam's data. In production, a language model with the same context.",
    as_using: "Using", as_ph: "Ask about this exam…", as_send: "Send", as_close: "Close",
    as_disclaimer: "Draft for review: check the trace before signing.",
    as_hello: "I can draft the report from what's already in this exam, compare it with the previous exam or summarize the marks.",
    as_a_draft: "Draft the report", as_a_draft_d: "From marks, questionnaire and activations",
    as_a_cmp: "What changed since the previous exam?", as_a_cmp_d: "Previous report × current findings",
    as_a_sum: "Summarize the marks", as_a_sum_d: "Events, findings and AI suggestions",
    as_insert: "Insert into report", as_replace: "Replace the current text?", as_copy: "Copy", as_copied: "Copied",
    as_inserted: "Draft inserted into the report. Review it before signing.", as_inserted_phrase: "Sentence inserted into the report.",
    as_side_by_side: "Open side by side", as_review_ai: "Review suggestions", as_run_ai: "Run detection",
  });

  /* ---------- estilos (CSS puro: o painel é montado por script) ---------- */
  const css = document.createElement("style");
  css.textContent = `
    #asst { width: 380px; }
    @media (max-width: 1279px) { #asst { width: 340px; } }
    @media (max-width: 1023px) { #asst { position: fixed; inset: 0; z-index: 50; width: auto; } }
    .as-av { position: relative; display: flex; height: 28px; width: 28px; flex-shrink: 0; align-items: center; justify-content: center; border-radius: 9999px; color: #fff;
      background: conic-gradient(from 200deg, #1d64d8, #7c3aed, #db2777, #1d64d8); }
    .as-av svg { height: 14px; width: 14px; }
    .as-av.busy { animation: as-spin 1.6s linear infinite; }
    @keyframes as-spin { to { transform: rotate(360deg); } }
    .as-user { margin-left: auto; width: fit-content; max-width: 88%; white-space: pre-wrap; border-radius: 18px 18px 6px 18px; background: var(--muted); padding: 7px 12px; font-size: 13.5px; line-height: 1.55; }
    .as-body { min-width: 0; flex: 1; font-size: 13.5px; line-height: 1.6; }
    .as-body > * + * { margin-top: 10px; }
    .as-body strong { font-weight: 600; }
    .as-body ul { list-style: disc; padding-left: 18px; } .as-body ol { list-style: decimal; padding-left: 18px; } .as-body li + li { margin-top: 3px; }
    .as-body .w { opacity: 0; transition: opacity .25s; } .as-body .w.on { opacity: 1; }
    .as-body .pre { display: none; } .as-body .pop { animation: as-pop .3s ease both; }
    @keyframes as-pop { from { opacity: 0; transform: translateY(5px); } }
    .as-think span { display: block; height: 10px; border-radius: 9999px; margin-top: 8px;
      background: linear-gradient(90deg, var(--primary-soft) 0%, color-mix(in oklab, #7c3aed 28%, transparent) 50%, var(--primary-soft) 100%);
      background-size: 200% 100%; animation: as-shimmer 1.3s linear infinite; }
    @keyframes as-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
    .as-act { display: flex; width: 100%; align-items: center; gap: 10px; border: 1px solid var(--border); border-radius: 12px; background: var(--card); padding: 9px 11px; text-align: left; transition: border-color .15s, background-color .15s, transform .15s; }
    .as-act:hover { border-color: color-mix(in oklab, var(--primary) 45%, transparent); background: color-mix(in oklab, var(--primary-soft) 45%, var(--card)); transform: translateY(-1px); }
    .as-act .ic { display: flex; height: 30px; width: 30px; flex-shrink: 0; align-items: center; justify-content: center; border-radius: 8px; background: var(--primary-soft); color: var(--primary); }
    .as-act .ic svg { height: 15px; width: 15px; }
    .as-draft { border: 1px solid var(--border); border-radius: 12px; background: var(--card); overflow: hidden; }
    .as-draft .doc { padding: 12px 14px; font-size: 12.5px; line-height: 1.6; max-height: 340px; overflow-y: auto; }
    .as-draft h4 { margin-top: 10px; font-size: 10.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--primary); }
    .as-draft h4:first-child { margin-top: 0; }
    .as-draft mark { background: color-mix(in oklab, #f59e0b 22%, transparent); color: inherit; border-radius: 3px; padding: 0 2px; }
    .as-draft .bar { display: flex; gap: 6px; border-top: 1px solid var(--border); background: var(--muted); padding: 8px; }
    .as-btn { display: inline-flex; height: 30px; align-items: center; gap: 6px; border-radius: 7px; padding: 0 10px; font-size: 12.5px; font-weight: 500; transition: background-color .15s; }
    .as-btn svg { height: 14px; width: 14px; }
    .as-btn.pri { background: var(--primary); color: #fff; } .as-btn.pri:hover { background: var(--primary-hover); }
    .as-btn.pri[data-confirm="true"] { background: #d97706; }
    .as-btn.out { border: 1px solid var(--input); background: var(--card); } .as-btn.out:hover { background: var(--accent); }
    .as-jump { border-radius: 4px; padding: 0 3px; font-family: ui-monospace, monospace; font-size: 12px; color: var(--primary); background: var(--primary-soft); }
    .as-jump:hover { text-decoration: underline; }
    .as-note { display: flex; gap: 7px; border-radius: 10px; padding: 8px 10px; font-size: 12px; line-height: 1.5; background: color-mix(in oklab, #f59e0b 12%, transparent); color: inherit; }
    .as-note svg { height: 14px; width: 14px; margin-top: 2px; flex-shrink: 0; color: #d97706; }
    .as-ctx { display: inline-flex; align-items: center; gap: 4px; border-radius: 9999px; border: 1px solid var(--border); background: var(--card); padding: 1px 8px; font-size: 11px; color: var(--muted-foreground); white-space: nowrap; }
    .as-ctx svg { height: 11px; width: 11px; }
    .as-composer { border: 1px solid var(--border); border-radius: 18px; background: var(--card); padding: 8px 8px 8px 14px; transition: border-color .15s, box-shadow .15s; }
    .as-composer:focus-within { border-color: color-mix(in oklab, var(--ring) 50%, transparent); box-shadow: 0 6px 20px -8px color-mix(in oklab, var(--primary) 35%, transparent); }
    .as-composer textarea { display: block; width: 100%; max-height: 120px; resize: none; background: transparent; font-size: 13.5px; line-height: 1.5; outline: none; }
    .as-send { display: flex; height: 30px; width: 30px; flex-shrink: 0; align-items: center; justify-content: center; border-radius: 9999px; background: var(--primary); color: #fff; }
    .as-send:disabled { background: var(--muted); color: var(--muted-foreground); }
    .side-btn .as-grad { color: #7c3aed; }
    @media (prefers-reduced-motion: reduce) { .as-av.busy, .as-think span { animation: none; } }
  `;
  document.head.append(css);

  /* ---------- utilitários ---------- */
  const L = (pt, en) => (lang === "en" ? en : pt);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const normTxt = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const isDoc = () => NeuroSession.user()?.profile === "doctor";
  const EPI = /espic|ponta|onda aguda|crise|epilept|descarga|paroxis|spike|sharp|seizure|discharge/;
  const fmtHz = (f) => (Math.round(f * 10) / 10).toLocaleString(lang === "en" ? "en-US" : "pt-BR");
  const jump = (s) => `<button type="button" class="as-jump" data-as-jump="${s}">${fmtT(s)}</button>`;
  const mark = (s) => `<mark>[${s}]</mark>`;
  const P = (html) => ({ k: "p", html: `<p>${html}</p>` });
  const CARD = (html) => ({ k: "card", html });
  const NOTE = (html, icon = "triangle-alert") => CARD(`<div class="as-note"><i data-lucide="${icon}"></i><div>${html}</div></div>`);
  const BTNS = (html) => CARD(`<div class="flex flex-wrap gap-1.5">${html}</div>`);

  const aiCounts = () => {
    const c = { pending: 0, accepted: 0, dismissed: 0 };
    (aiState.cands || []).forEach((x) => (c[aiStatus(x)] = (c[aiStatus(x)] || 0) + 1));
    return c;
  };
  const myMarks = () => [...doctorAnn].sort((a, b) => a.t - b.t);
  const prevList = () => { try { return previousExams() || []; } catch { return []; } };

  // marcações iguais viram um grupo: "Espícula-onda (4×, de 02:10 a 07:45)"
  function groups(list) {
    const m = new Map();
    list.forEach((a) => { const k = annLabel(a); if (!m.has(k)) m.set(k, []); m.get(k).push(a); });
    return [...m.entries()].map(([label, items]) => ({ label, items, epi: EPI.test(normTxt(label)) }));
  }
  const groupText = (g, html) => {
    const n = g.items.length, a = g.items[0].t, b = g.items[n - 1].t;
    const tt = (s) => (html ? jump(s) : fmtT(s));
    return n === 1
      ? `${html ? esc(g.label) : g.label} (${L("aos", "at")} ${tt(a)})`
      : `${html ? esc(g.label) : g.label} (${n} ${L("ocorrências", "occurrences")}, ${L("de", "from")} ${tt(a)} ${L("a", "to")} ${tt(b)})`;
  };

  // ritmo dominante posterior na página atual (espectro de Welch dos canais occipitais)
  function posteriorPeak() {
    if (!MODEL?.ready) return null;
    try {
      const S = spectra();
      const chans = ACH.filter((c) => /O1|O2/i.test(c));
      const use = chans.length ? chans : ACH;
      const avg = new Float64Array(S.psd[use[0]].length);
      use.forEach((c) => S.psd[c].forEach((v, k) => (avg[k] += v / use.length)));
      const p = peakOf(avg);
      return p ? { f: p.f, band: p.band, a: view.t0, b: Math.min(DUR, view.t0 + view.page), chans: chans.length ? chans : null } : null;
    } catch { return null; }
  }

  /* ---------- respostas ---------- */
  const drafts = {};
  let draftSeq = 0;

  function draftAnswer() {
    if (!isDoc()) return [P(L("Só médicos escrevem laudos. Posso resumir as marcações, o questionário ou comparar com o exame anterior.", "Only physicians write reports. I can summarize the marks, the questionnaire or compare with the previous exam."))];
    const pk = posteriorPeak();
    const gs = groups(myMarks());
    const techEpi = TECH_ANN.filter((a) => EPI.test(normTxt(annLabel(a))));
    const ai = aiCounts();
    const desc = [], used = [];

    // atividade de base
    if (pk && pk.f >= 7.5 && pk.f < 13.5) {
      desc.push(`${L("Atividade de base com ritmo posterior dominante alfa de", "Background with a posterior dominant alpha rhythm of")} ${fmtHz(pk.f)} Hz. ${mark(L("confirmar simetria e reatividade à abertura ocular", "confirm symmetry and reactivity to eye opening"))}`);
      used.push(L(`espectro de ${fmtT(pk.a)} a ${fmtT(pk.b)}${pk.chans ? ` (${pk.chans.join(", ")})` : ""}`, `spectrum from ${fmtT(pk.a)} to ${fmtT(pk.b)}${pk.chans ? ` (${pk.chans.join(", ")})` : ""}`));
    } else {
      desc.push(mark(L("descrever a atividade de base: ritmo posterior dominante, simetria e reatividade", "describe the background: posterior dominant rhythm, symmetry and reactivity")));
    }
    // ativações
    if (HV) desc.push(`${L("Hiperventilação", "Hyperventilation")} (${fmtT(HV[0])}–${fmtT(HV[1])}): ${mark(L("descrever a resposta", "describe the response"))}.`);
    if (IPS) desc.push(`${L("Fotoestimulação intermitente", "Intermittent photic stimulation")} (${fmtT(IPS[0])}–${fmtT(IPS[1])}): ${mark(L("descrever a resposta", "describe the response"))}.`);
    if (!HV && !IPS) desc.push(L("Ativações não informadas no registro.", "Activations not reported in the recording."));
    if (HV || IPS) used.push(L("ativações do registro", "activations in the recording"));
    // achados
    if (gs.length) {
      desc.push(`${L("Foram observados", "Findings")}: ${gs.map((g) => groupText(g, false)).join("; ")}.`);
      used.push(L(`${myMarks().length} ${myMarks().length === 1 ? "marcação sua" : "marcações suas"}`, `${myMarks().length} of your mark${myMarks().length === 1 ? "" : "s"}`));
    } else {
      desc.push(`${L("Não foram marcados grafoelementos anormais.", "No abnormal graphoelements were marked.")} ${mark(L("confirmar após a revisão completa do traçado", "confirm after reviewing the whole trace"))}`);
    }
    if (techEpi.length) {
      desc.push(`${L("Evento registrado pelo técnico", "Event recorded by the technician")}: ${techEpi.map((a) => `${annLabel(a)} (${fmtT(a.t)}${a.d ? "–" + fmtT(a.t + a.d) : ""})`).join("; ")}.`);
      used.push(L("eventos do técnico", "technician events"));
    }
    // impressão
    const epi = gs.some((g) => g.epi) || techEpi.length;
    const impr = epi
      ? `${L("EEG anormal", "Abnormal EEG")}: ${mark(L("tipo, localização e frequência da atividade epileptiforme", "type, location and frequency of the epileptiform activity"))}.`
      : gs.length
        ? mark(L("concluir: normal ou anormal, com base nos achados descritos", "conclude: normal or abnormal, based on the findings described"))
        : `${L("EEG dentro dos limites da normalidade para a idade.", "EEG within normal limits for age.")} ${mark(L("confirmar após a revisão completa", "confirm after the full review"))}`;
    if (exam.indication || ANAMNESIS.indication) used.push(L("indicação do pedido", "order indication"));

    const id = "d" + ++draftSeq;
    const sections = [[t("sec_technical"), [techLine()]], [t("sec_description"), desc], [t("sec_impression"), [impr]]];
    drafts[id] = sections.map(([h, ps]) => `<h3>${esc(h)}</h3>${ps.map((p) => `<p>${p.replace(/<mark>|<\/mark>/g, "")}</p>`).join("")}`).join("");
    const out = [
      P(L("Montei um rascunho com o que já está neste exame. Os trechos em destaque você completa no traçado:", "Here's a draft from what's already in this exam. Fill in the highlighted parts from the trace:")),
      CARD(`<div class="as-draft"><div class="doc">${sections.map(([h, ps]) => `<h4>${esc(h)}</h4>${ps.map((p) => `<p>${p}</p>`).join("")}`).join("")}</div>
        <div class="bar"><button type="button" class="as-btn pri" data-as-insert="${id}"><i data-lucide="file-input"></i>${t("as_insert")}</button>
        <button type="button" class="as-btn out" data-as-copy="${id}"><i data-lucide="copy"></i>${t("as_copy")}</button></div></div>`),
      P(`<span class="text-muted-foreground">${L("Usei", "Used")}: ${used.join(" · ")}.</span>`),
    ];
    if (ai.pending) out.push(NOTE(`${L(`<strong>${ai.pending} ${ai.pending === 1 ? "sugestão da IA ainda não revisada ficou" : "sugestões da IA ainda não revisadas ficaram"} de fora.</strong> Só entram no laudo depois que você aceita.`, `<strong>${ai.pending} unreviewed AI suggestion${ai.pending === 1 ? " was" : "s were"} left out.</strong> They only go into the report after you accept them.`)}
      <div class="mt-1.5"><button type="button" class="as-btn out" data-as-ai="review"><i data-lucide="sparkles"></i>${t("as_review_ai")}</button></div>`));
    else if (!aiState.ran && isDoc()) out.push(NOTE(`${L("A detecção por IA ainda não rodou neste exame.", "AI detection hasn't run on this exam yet.")}
      <div class="mt-1.5"><button type="button" class="as-btn out" data-as-ai="run"><i data-lucide="sparkles"></i>${t("as_run_ai")}</button></div>`, "info"));
    return out;
  }

  function compareAnswer() {
    const list = prevList();
    if (!list.length) return [P(L("Não há exame anterior deste paciente no NeuroOpen. Quando houver, comparo o laudo anterior com os achados deste.", "There is no previous exam for this patient in NeuroOpen. When there is one, I'll compare its report with the current findings."))];
    // compara com o anterior mais recente que já tem laudo liberado (sem laudo não há conclusão para comparar)
    const p = list.find((x) => x.status === "reported") || list[0], d = prevDate(p);
    const concl = p.status === "reported" ? prevConclusion(p) : null;
    const months = Math.max(1, Math.round((Date.now() - d) / (30.4 * 864e5)));
    const gs = groups(myMarks()), epiNow = gs.some((g) => g.epi) || TECH_ANN.some((a) => EPI.test(normTxt(annLabel(a))));
    const ai = aiCounts();
    const conclTxt = p.status !== "reported" ? L("ainda <strong>sem laudo liberado</strong>", "still <strong>without a released report</strong>")
      : concl === "abnormal" ? L("laudado como <strong>anormal</strong>", "reported as <strong>abnormal</strong>")
      : concl === "normal" ? L("laudado como <strong>normal</strong>", "reported as <strong>normal</strong>")
      : L("laudado, sem conclusão normal/anormal registrada", "reported, with no normal/abnormal conclusion recorded");
    const out = [
      P(`${L("<strong>Exame anterior:</strong>", "<strong>Previous exam:</strong>")} ${esc(p.id)} · ${t("type_" + p.type)} · ${fmtDate(d)} (${L(`há ${months} ${months === 1 ? "mês" : "meses"}`, `${months} month${months === 1 ? "" : "s"} ago`)})${p.doctor ? ` · ${esc(p.doctor)}` : ""} · ${conclTxt}.`),
      P(`${L("<strong>Neste exame:</strong>", "<strong>This exam:</strong>")} ${gs.length ? gs.map((g) => groupText(g, true)).join("; ") : L("nenhum achado marcado até agora", "no findings marked so far")}${ai.pending ? L(`; ${ai.pending} sugestões da IA para revisar`, `; ${ai.pending} AI suggestions to review`) : ""}.`),
    ];
    let verdict, phrase = "";
    const ref = L(`o exame de ${fmtDate(d)} (${p.id})`, `the exam of ${fmtDate(d)} (${p.id})`);
    if (!concl) {
      // sem conclusão para comparar: não arrisca dizer se mudou
      out.push(P(L("<strong>Não dá para dizer se mudou:</strong> o exame anterior não tem uma conclusão normal/anormal para comparar. Compare o traçado lado a lado.", "<strong>Can't tell if it changed:</strong> the previous exam has no normal/abnormal conclusion to compare with. Compare the trace side by side.")));
      out.push(BTNS(`<button type="button" class="as-btn out" data-as-open="compare"><i data-lucide="columns-2"></i>${t("as_side_by_side")}</button>`));
      return out;
    }
    if (concl === "normal" && epiNow) {
      verdict = L("<strong>Mudou:</strong> o anterior foi normal e neste há atividade epileptiforme marcada. É um achado novo, vale citar no laudo.", "<strong>Changed:</strong> the previous exam was normal and this one has marked epileptiform activity. It's a new finding worth stating in the report.");
      phrase = L(`Em comparação com ${ref}, que foi normal, surgiu atividade epileptiforme.`, `Compared with ${ref}, which was normal, epileptiform activity is now present.`);
    } else if (concl === "abnormal" && epiNow) {
      verdict = L("<strong>Persiste:</strong> havia achado anormal no anterior e há atividade epileptiforme marcada neste. Compare morfologia, localização e frequência lado a lado.", "<strong>Persists:</strong> the previous exam was abnormal and this one has marked epileptiform activity. Compare morphology, location and frequency side by side.");
      phrase = L(`Em comparação com ${ref}, persiste a atividade epileptiforme ${"[sem mudança / com aumento / com redução]"}.`, `Compared with ${ref}, epileptiform activity persists ${"[unchanged / increased / decreased]"}.`);
    } else if (concl === "abnormal" && !epiNow) {
      verdict = L("<strong>Possível melhora:</strong> o anterior foi anormal e neste ainda não há achado epileptiforme marcado. Se a revisão completa confirmar, cite a melhora.", "<strong>Possible improvement:</strong> the previous exam was abnormal and no epileptiform finding is marked here yet. If the full review confirms it, state the improvement.");
      phrase = L(`Em comparação com ${ref}, não foram observadas as alterações descritas anteriormente.`, `Compared with ${ref}, the previously described abnormalities were not observed.`);
    } else {
      verdict = L("<strong>Sem mudança até agora:</strong> o anterior foi normal e neste não há achado anormal marcado.", "<strong>No change so far:</strong> the previous exam was normal and nothing abnormal is marked here.");
      phrase = L(`Sem alterações significativas em comparação com ${ref}.`, `No significant change compared with ${ref}.`);
    }
    out.push(P(verdict));
    const id = "c" + ++draftSeq;
    drafts[id] = phrase;
    out.push(CARD(`<div class="as-draft"><div class="doc">${esc(phrase).replace(/\[([^\]]+)\]/g, "<mark>[$1]</mark>")}</div>
      <div class="bar"><button type="button" class="as-btn pri" data-as-phrase="${id}"><i data-lucide="text-cursor-input"></i>${t("as_insert")}</button>
      <button type="button" class="as-btn out" data-as-open="compare"><i data-lucide="columns-2"></i>${t("as_side_by_side")}</button></div></div>`));
    out.push(P(`<span class="text-muted-foreground">${L("Comparei pelo laudo anterior e pelas marcações deste exame, não pelo sinal. Para comparar o traçado, abra lado a lado.", "I compared the previous report with this exam's marks, not the signal. To compare the trace, open them side by side.")}</span>`));
    return out;
  }

  function summaryAnswer() {
    const gs = groups(myMarks()), ai = aiCounts();
    const tech = TECH_ANN.slice(0, 8);
    const out = [];
    out.push(P(gs.length
      ? `${L("<strong>Suas marcações</strong>", "<strong>Your marks</strong>")} (${myMarks().length}):`
      : L("Você ainda não fez marcações neste exame.", "You haven't marked anything in this exam yet.")));
    if (gs.length) out.push({ k: "p", html: `<ul>${gs.map((g) => `<li>${groupText(g, true)}</li>`).join("")}</ul>` });
    if (tech.length) {
      out.push(P(`${L("<strong>Eventos do registro</strong>", "<strong>Recording events</strong>")} (${TECH_ANN.length}):`));
      out.push({ k: "p", html: `<ul>${tech.map((a) => `<li>${jump(a.t)} ${esc(annLabel(a))}</li>`).join("")}${TECH_ANN.length > tech.length ? `<li class="text-muted-foreground">+ ${TECH_ANN.length - tech.length}</li>` : ""}</ul>` });
    }
    if (aiState.ran) {
      const top = (aiState.cands || []).filter((c) => aiStatus(c) === "pending").sort((a, b) => b.score - a.score).slice(0, 3);
      out.push(P(L(`<strong>Detecção por IA:</strong> ${ai.pending} para revisar, ${ai.accepted} aceitas e ${ai.dismissed} descartadas.`, `<strong>AI detection:</strong> ${ai.pending} to review, ${ai.accepted} accepted and ${ai.dismissed} dismissed.`)));
      if (top.length) out.push({ k: "p", html: `<ul>${top.map((c) => `<li>${jump(c.t)} ${esc(aiLabel(c))} · ${Math.round(c.score)}%</li>`).join("")}</ul>` });
    } else if (isDoc()) {
      out.push(BTNS(`<button type="button" class="as-btn out" data-as-ai="run"><i data-lucide="sparkles"></i>${t("as_run_ai")}</button>`));
    }
    out.push(P(`<span class="text-muted-foreground">${L("Clique num horário para ir ao trecho.", "Click a time to jump to it.")}</span>`));
    return out;
  }

  function anamnesisAnswer() {
    const ind = exam.indication || ANAMNESIS.indication;
    if (exam.edf) return [P(`${L("<strong>Indicação:</strong>", "<strong>Indication:</strong>")} ${esc(ind || L("não informada", "not reported"))}`), P(L("Os outros campos do questionário não foram informados neste exame.", "The other questionnaire fields were not filled in for this exam."))];
    return [
      P(`${L("<strong>Indicação:</strong>", "<strong>Indication:</strong>")} ${esc(ind)}`),
      { k: "p", html: `<ul>
        <li>${L("Histórico", "History")}: ${esc(ANAMNESIS.history)}</li>
        <li>${L("Medicações", "Medications")}: ${esc(ANAMNESIS.meds)}</li>
        <li>${L("Sono na noite anterior", "Sleep the night before")}: ${esc(ANAMNESIS.sleep)}</li>
        <li>${L("Ativações", "Activations")}: ${esc(ANAMNESIS.activations)}</li>
        <li>${L("Observações do técnico", "Technician notes")}: ${esc(ANAMNESIS.notes)}</li></ul>` },
    ];
  }

  function answer(q) {
    const n = normTxt(q);
    if (/anterior|mudou|compar|previous|changed|evolu/.test(n)) return compareAnswer();
    if (/rascunho|laudo|descri|draft|report|escrev|redig/.test(n)) return draftAnswer();
    if (/questionario|anamnese|indicac|medica|historico|questionnaire|indication|medication/.test(n)) return anamnesisAnswer();
    if (/marca|evento|resum|achado|ia\b|ai\b|sugest|espic|crise|mark|event|summar|finding|suggest|spike|seizure/.test(n)) return summaryAnswer();
    return [
      P(L("Nesta versão de demonstração eu sei fazer estas coisas com o exame aberto:", "In this demo version I can do these things with the open exam:")),
      CARD(actionsHtml()),
    ];
  }

  function examContext() {
    const a = exam.edf ? exam.anamnesis || {} : ANAMNESIS, ai = aiCounts(), pk = posteriorPeak(), prev = prevList();
    const top = (aiState.cands || []).filter((c) => aiStatus(c) === "pending").sort((x, y) => y.score - x.score).slice(0, 10);
    const draft = quill.getText().trim();
    return [
      `User: ${NeuroSession.user()?.name} (${isDoc() ? "physician" : "not a physician"})`,
      `Exam: ${exam.id} · ${t("type_" + exam.type)} · age ${exam.age ?? "?"} · sex ${exam.sex ?? "?"} · device ${exam.device || "?"}`,
      `Recording: ${techLine()} · total duration ${fmtT(DUR)} (times below are hh:mm:ss or mm:ss from the start)`,
      `Indication: ${a.indication || exam.indication || ANAMNESIS.indication || "not reported"}`,
      `History: ${a.history || "not reported"} · Medications: ${a.meds || "not reported"} · Sleep the night before: ${a.sleep || "not reported"} · Sedation: ${a.sedation || "not reported"}`,
      `Activations: ${a.activations || "not reported"}${HV ? ` · hyperventilation ${fmtT(HV[0])}-${fmtT(HV[1])}` : ""}${IPS ? ` · photic stimulation ${fmtT(IPS[0])}-${fmtT(IPS[1])}` : ""}`,
      `Technician notes: ${a.notes || "none"}`,
      `Physician marks (${myMarks().length}): ${groups(myMarks()).map((g) => groupText(g, false)).join("; ") || "none"}`,
      `Recording events (${TECH_ANN.length}): ${TECH_ANN.slice(0, 60).map((x) => `${fmtT(x.t)} ${annLabel(x)}`).join("; ") || "none"}`,
      aiState.ran
        ? `Automatic spike detection: ${ai.pending} pending review, ${ai.accepted} accepted, ${ai.dismissed} dismissed. Top pending: ${top.map((c) => `${fmtT(c.t)} ${aiLabel(c)} ${Math.round(c.score)}%`).join("; ") || "none"}`
        : "Automatic spike detection: not run",
      pk ? `Spectrum of the page on screen (${fmtT(pk.a)}-${fmtT(pk.b)}): posterior peak ${fmtHz(pk.f)} Hz${pk.chans ? ` on ${pk.chans.join(", ")}` : ""}` : "",
      `Previous exams: ${prev.map((p) => `${p.id} ${t("type_" + p.type)} ${fmtDate(prevDate(p))} ${p.status === "reported" ? "conclusion " + (prevConclusion(p) || "not stated") : "not reported yet"}`).join("; ") || "none"}`,
      `Report draft in the editor: ${draft ? draft.slice(0, 6000) : "(empty)"}`,
    ].filter(Boolean).join("\n");
  }

  const TIME = /(?<![\d:])(?:(\d{1,2}):)?(\d{1,2}):(\d{2})(?![\d:])/g;
  const withJumps = (html) => html.split(/(<[^>]+>)/).map((part) => part.startsWith("<") ? part
    : part.replace(TIME, (m, h, mm, ss) => { const s = (+h || 0) * 3600 + +mm * 60 + +ss; return s <= DUR ? jump(s) : m; })).join("");

  const chat = [];
  async function live(q, d) {
    const body = d.querySelector(".as-body"), av = d.querySelector(".as-av");
    chat.push({ role: "user", content: q });
    let text = "";
    try {
      text = await NeuroAI.stream({ screen: "viewer", lang, context: examContext(), messages: chat.slice(-20) }, (partial) => {
        av.classList.remove("busy");
        body.innerHTML = withJumps(NeuroAI.md(partial));
        scroller.scrollTop = scroller.scrollHeight;
      });
    } catch {
      body.innerHTML = `<p>${t("as_error")}</p>`;
    }
    av.classList.remove("busy");
    if (!text) { chat.pop(); return; }
    chat.push({ role: "assistant", content: text });
    const id = "l" + ++draftSeq;
    drafts[id] = NeuroAI.md(text);
    body.insertAdjacentHTML("beforeend", `<div class="mt-2 flex flex-wrap gap-1.5">${isDoc() ? `<button type="button" class="as-btn pri" data-as-insert="${id}"><i data-lucide="file-input"></i>${t("as_insert")}</button>` : ""}<button type="button" class="as-btn out" data-as-copy="${id}"><i data-lucide="copy"></i>${t("as_copy")}</button></div>`);
    lucide.createIcons();
    scroller.scrollTop = scroller.scrollHeight;
  }

  /* ---------- painel ---------- */
  const pane = $("#asst");
  if (!pane) return;
  pane.innerHTML = `
    <div class="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
      <span class="as-av"><i data-lucide="sparkles"></i></span>
      <p class="text-sm font-semibold" data-i18n="as_title"></p>
      <span class="badge border-violet-200 bg-violet-50 px-1.5 py-0 text-[10px] text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300" data-i18n="as_demo" data-i18n-title="as_demo_hint"></span>
      <button type="button" class="btn btn-ghost btn-icon ml-auto h-7 w-7 text-muted-foreground" data-as-close data-i18n-title="as_close"><i data-lucide="x" class="h-4 w-4"></i></button>
    </div>
    <div id="as-ctx" class="flex shrink-0 flex-wrap items-center gap-1 border-b border-border bg-muted/50 px-3 py-2"></div>
    <div id="as-scroll" class="min-h-0 flex-1 overflow-y-auto px-3 py-4"><div id="as-thread" class="space-y-5"></div></div>
    <div class="shrink-0 px-3 pb-2.5">
      <form id="as-form" class="as-composer flex items-end gap-2">
        <textarea id="as-input" rows="1" data-i18n-placeholder="as_ph"></textarea>
        <button type="submit" id="as-send" class="as-send" data-i18n-title="as_send" disabled><i data-lucide="arrow-up" class="h-4 w-4"></i></button>
      </form>
      <p class="mt-1.5 text-center text-[11px] text-muted-foreground" data-i18n="as_disclaimer"></p>
    </div>`;
  const thread = $("#as-thread"), scroller = $("#as-scroll"), input = $("#as-input"), send = $("#as-send");
  let busy = false, started = false;

  function actionsHtml() {
    const acts = [["draft", "file-pen-line", "as_a_draft"], ["cmp", "git-compare-arrows", "as_a_cmp"], ["sum", "list-checks", "as_a_sum"]]
      .filter(([k]) => k !== "draft" || isDoc());
    return `<div class="space-y-2">${acts.map(([k, ic, key]) => `
      <button type="button" class="as-act" data-as-ask="${esc(t(key))}"><span class="ic"><i data-lucide="${ic}"></i></span>
        <span class="min-w-0 leading-tight"><span class="block text-[13px] font-medium">${t(key)}</span><span class="block text-[11.5px] text-muted-foreground">${t(key + "_d")}</span></span></button>`).join("")}</div>`;
  }

  function renderCtx() {
    const ai = aiCounts(), prev = prevList().length, n = doctorAnn.length;
    const chip = (ic, txt) => `<span class="as-ctx"><i data-lucide="${ic}"></i>${txt}</span>`;
    $("#as-ctx").innerHTML = `<span class="mr-0.5 text-[11px] font-medium text-muted-foreground">${t("as_using")}:</span>` + [
      chip("bookmark", L(`${n} ${n === 1 ? "marcação" : "marcações"}`, `${n} mark${n === 1 ? "" : "s"}`)),
      chip("sparkles", aiState.ran ? L(`IA: ${ai.pending} pendentes`, `AI: ${ai.pending} pending`) : L("IA: não rodou", "AI: not run")),
      chip("clipboard-list", L("questionário", "questionnaire")),
      chip("history", prev ? L("exame anterior", "previous exam") : L("sem exame anterior", "no previous exam")),
    ].join("");
    lucide.createIcons();
  }

  function welcome() {
    thread.innerHTML = "";
    const d = msgShell();
    d.querySelector(".as-av").classList.remove("busy");
    d.querySelector(".as-body").innerHTML = `<p>${t("as_hello")}</p>${actionsHtml()}`;
    lucide.createIcons();
  }

  function msgShell() {
    const d = document.createElement("div");
    d.className = "flex gap-2.5";
    d.innerHTML = `<span class="as-av busy"><i data-lucide="sparkles"></i></span>
      <div class="as-body"><div class="as-think"><span style="width:92%"></span><span style="width:78%"></span><span style="width:56%"></span></div></div>`;
    thread.append(d);
    lucide.createIcons();
    return d;
  }
  const toBottom = () => scroller.scrollTo({ top: scroller.scrollHeight, behavior: reduce ? "auto" : "smooth" });

  async function reveal(body) {
    const blocks = [...body.children];
    blocks.forEach((b) => b.classList.add("pre"));
    for (const b of blocks) {
      b.classList.remove("pre");
      if (reduce) continue;
      if (b.dataset.k === "p") await stream(b); else { b.classList.add("pop"); await wait(160); }
      scroller.scrollTop = scroller.scrollHeight;
    }
  }
  function stream(el) {
    const nodes = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) if (!w.currentNode.parentElement.closest("button")) nodes.push(w.currentNode);
    const words = [];
    nodes.forEach((node) => {
      const f = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { f.append(part); return; }
        const s = document.createElement("span"); s.className = "w"; s.textContent = part; f.append(s); words.push(s);
      });
      node.replaceWith(f);
    });
    return new Promise((done) => {
      let i = 0;
      const tick = () => {
        for (let k = 0; k < 3 && i < words.length; k++) words[i++].classList.add("on");
        i < words.length ? setTimeout(tick, 26) : done();
      };
      tick();
    });
  }

  async function ask(q) {
    q = q.trim();
    if (!q || busy) return;
    busy = true; updateSend();
    const u = document.createElement("div"); u.className = "as-user"; u.textContent = q; thread.append(u);
    input.value = ""; autosize();
    const d = msgShell(); toBottom();
    if (NeuroAI.enabled()) { await live(q, d); busy = false; updateSend(); renderCtx(); return; }
    const html = answer(q).map((b) => `<div data-k="${b.k}">${b.html}</div>`).join("");
    await wait(reduce ? 0 : 600 + Math.random() * 500);
    const body = d.querySelector(".as-body");
    body.innerHTML = html;
    lucide.createIcons();
    d.querySelector(".as-av").classList.remove("busy");
    await reveal(body);
    busy = false; updateSend();
    renderCtx();
  }

  function setOpen(on) {
    if (on && !NeuroAI.enabled()) { toast(t("as_off"), "circle-alert"); return; }
    pane.classList.toggle("hidden", !on); pane.classList.toggle("flex", on);
    $("#as-side-btn")?.setAttribute("data-on", String(on));
    if (on) {
      renderCtx();
      if (!started) { started = true; welcome(); }
      setTimeout(() => input.focus(), 50);
    }
  }

  /* ---------- eventos ---------- */
  const autosize = () => { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 120) + "px"; };
  const updateSend = () => { send.disabled = busy || !input.value.trim(); };
  input.addEventListener("input", () => { autosize(); updateSend(); });
  input.addEventListener("keydown", (e) => {
    e.stopPropagation(); // não dispara os atalhos do traçado (setas, R, V…)
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("#as-form").requestSubmit(); }
  });
  $("#as-form").addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); });

  let confirmTimer = 0;
  pane.addEventListener("click", (e) => {
    const el = (s) => e.target.closest(s);
    if (el("[data-as-close]")) { setOpen(false); return; }
    const a = el("[data-as-ask]"); if (a) { ask(a.dataset.asAsk); return; }
    const j = el("[data-as-jump]"); if (j) { setT0(Math.max(0, +j.dataset.asJump - view.page / 3)); return; }
    const o = el("[data-as-open]"); if (o) { openModal(o.dataset.asOpen); return; }
    const ai = el("[data-as-ai]");
    if (ai) { setAiPane(true); if (ai.dataset.asAi === "run" && !aiRunning) runAi(); return; }
    const cp = el("[data-as-copy]");
    if (cp) {
      const div = document.createElement("div"); div.innerHTML = drafts[cp.dataset.asCopy];
      navigator.clipboard?.writeText([...div.children].map((x) => x.textContent).join("\n"));
      const old = cp.innerHTML; cp.innerHTML = `<i data-lucide="check"></i>${t("as_copied")}`; lucide.createIcons();
      setTimeout(() => { cp.innerHTML = old; lucide.createIcons(); }, 1400);
      return;
    }
    const ins = el("[data-as-insert]");
    if (ins) {
      // há texto escrito: pede confirmação antes de substituir (segundo clique)
      if (writtenLen() >= 20 && ins.dataset.confirm !== "true") {
        ins.dataset.confirm = "true"; ins.innerHTML = `<i data-lucide="triangle-alert"></i>${t("as_replace")}`; lucide.createIcons();
        clearTimeout(confirmTimer);
        confirmTimer = setTimeout(() => { ins.dataset.confirm = "false"; ins.innerHTML = `<i data-lucide="file-input"></i>${t("as_insert")}`; lucide.createIcons(); }, 4000);
        return;
      }
      quill.clipboard.dangerouslyPasteHTML(drafts[ins.dataset.asInsert], "user");
      openModal("write");
      toast(t("as_inserted"), "sparkles");
      ins.dataset.confirm = "false"; ins.innerHTML = `<i data-lucide="check"></i>${t("as_insert")}`; lucide.createIcons();
      return;
    }
    const ph = el("[data-as-phrase]");
    if (ph) {
      openModal("write");
      setTimeout(() => {
        // a frase de comparação vai para o fim da impressão diagnóstica
        quill.setSelection(quill.getLength() - 1, 0, "user");
        insertText(drafts[ph.dataset.asPhrase], true);
        toast(t("as_inserted_phrase"), "text-cursor-input");
      }, 30);
    }
  });

  // botão no painel lateral, logo no topo de "Análise"
  const sideBtn = document.createElement("button");
  sideBtn.id = "as-side-btn"; sideBtn.type = "button"; sideBtn.className = "side-btn"; sideBtn.dataset.tone = "violet";
  sideBtn.innerHTML = `<i data-lucide="sparkles"></i><span data-i18n="as_open"></span><span class="ml-auto rounded-full bg-gradient-to-r from-[#1d64d8] to-[#7c3aed] px-1.5 text-[10px] font-semibold leading-4 text-white">IA</span>`;
  if (!NeuroAI.enabled()) {
    sideBtn.classList.add("opacity-50", "grayscale", "cursor-not-allowed");
    sideBtn.setAttribute("aria-disabled", "true");
    sideBtn.dataset.i18nTitle = "as_off";
  }
  sideBtn.addEventListener("click", () => setOpen(pane.classList.contains("hidden")));
  // entre os botões de uso diário, logo depois de "Marcações"
  document.querySelector('#side-main [data-modal-open="marks"]')?.insertAdjacentElement("afterend", sideBtn);

  HOOKS.render.push(() => { if (!pane.classList.contains("hidden")) renderCtx(); });
  HOOKS.model.push((m) => {
    if (m.ready && new URLSearchParams(location.search).get("panel") === "assist") setOpen(true);
  });
})();
