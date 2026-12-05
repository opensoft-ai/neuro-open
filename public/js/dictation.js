/* =====================================================================
   NeuroOpen · ditado por voz no laudo (protótipo)
   ---------------------------------------------------------------------
   Usa o reconhecimento de voz nativo do navegador (Web Speech API),
   sem biblioteca nem serviço próprio. Funciona no Chrome e no Edge;
   Firefox não tem a API. Atenção: no Chrome e no Edge o áudio é
   processado nos servidores do Google/Microsoft, não no computador.

   Além do texto reconhecido, o NeuroOpen aplica:
     1. Vocabulário "de → para" (editável): troca o que o navegador
        escreveu pelo termo técnico certo. Ex.: "hiper ventilação" →
        "hiperventilação", "micro volts" → "µV".
     2. Comandos de voz: "vírgula", "ponto", "nova linha", "apagar isso"…
     3. Nomes de eletrodos do 10-20 (fp1 → Fp1, cz → Cz), espaçamento e
        maiúscula no início das frases.

   Uso:
     const d = NeuroDictation.attach(quillOuTextarea, {
       button: el,        // botão que liga/desliga (ganha o estado "ouvindo")
       settings: el,      // botão que abre o vocabulário (opcional)
       lang: () => "pt",  // idioma do laudo: "pt" → pt-BR, "en" → en-US
       toast: (msg, icon, danger) => {},
     });
     d.toggle(); d.stop();          NeuroDictation.openVocab();
   ===================================================================== */
(() => {
  const VOCAB_KEY = "neuroopen-dictation-vocab";
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  const TXT = {
    pt: {
      dictate: "Ditar", listening: "Ouvindo…", stop: "Parar ditado", start_hint: "Ditar por voz (F2)",
      unsupported: "Este navegador não tem ditado por voz. Use o Chrome ou o Edge.",
      denied: "O microfone foi bloqueado. Libere o acesso ao microfone na barra de endereço.",
      network: "Sem conexão com o serviço de voz do navegador.", no_mic: "Nenhum microfone encontrado.",
      started: "Ditado ligado. Fale normalmente; diga \"parar ditado\" para encerrar.", stopped: "Ditado desligado.",
      undone: "Último trecho apagado.", speak_now: "Fale agora…",
      vocab: "Vocabulário do ditado", vocab_hint: "Ajustar vocabulário do ditado",
      vocab_desc: "Quando o navegador escrever o texto da esquerda, o NeuroOpen troca pelo da direita. Use para termos técnicos, siglas e nomes que o reconhecimento erra.",
      heard: "Reconhecido como", write: "Escrever", add: "Adicionar", search: "Buscar no vocabulário",
      empty: "Nenhuma regra encontrada.", count: "{n} regras", remove: "Remover", restore: "Restaurar padrões",
      restored: "Vocabulário padrão restaurado.", added: "Regra adicionada: \"{from}\" → \"{to}\".", exists: "Já existe uma regra para \"{from}\". Ela foi atualizada.",
      err_from: "Preencha o que foi reconhecido.", err_to: "Preencha o que deve ser escrito.",
      tab_rules: "De → para", tab_commands: "Comandos de voz", tab_recent: "Últimos trechos",
      recent_desc: "O que o navegador entendeu e o que foi escrito no laudo, nesta sessão. Clique em \"Corrigir\" para criar uma regra a partir de um erro.",
      recent_empty: "Ainda não há trechos ditados nesta sessão.", fix: "Corrigir", raw: "Navegador", final: "No laudo",
      cmd_desc: "Diga o comando como uma palavra solta, no meio do ditado.",
      privacy: "No Chrome e no Edge o áudio é enviado ao serviço de voz do Google ou da Microsoft para virar texto. Evite ditar nome ou documento do paciente.",
      close: "Fechar", say: "Diga", does: "Resultado",
    },
    en: {
      dictate: "Dictate", listening: "Listening…", stop: "Stop dictation", start_hint: "Voice dictation (F2)",
      unsupported: "This browser has no voice dictation. Use Chrome or Edge.",
      denied: "Microphone access is blocked. Allow it in the address bar.",
      network: "No connection to the browser speech service.", no_mic: "No microphone found.",
      started: "Dictation on. Speak normally; say \"stop dictation\" to finish.", stopped: "Dictation off.",
      undone: "Last segment deleted.", speak_now: "Speak now…",
      vocab: "Dictation vocabulary", vocab_hint: "Adjust dictation vocabulary",
      vocab_desc: "When the browser writes the text on the left, NeuroOpen replaces it with the text on the right. Use it for technical terms, acronyms and names the recognizer gets wrong.",
      heard: "Recognized as", write: "Write", add: "Add", search: "Search vocabulary",
      empty: "No rules found.", count: "{n} rules", remove: "Remove", restore: "Restore defaults",
      restored: "Default vocabulary restored.", added: "Rule added: \"{from}\" → \"{to}\".", exists: "A rule for \"{from}\" already existed. It was updated.",
      err_from: "Fill in what was recognized.", err_to: "Fill in what should be written.",
      tab_rules: "From → to", tab_commands: "Voice commands", tab_recent: "Recent segments",
      recent_desc: "What the browser heard and what went into the report, in this session. Click \"Fix\" to create a rule from a mistake.",
      recent_empty: "No dictated segments in this session yet.", fix: "Fix", raw: "Browser", final: "In report",
      cmd_desc: "Say the command as a separate word while dictating.",
      privacy: "In Chrome and Edge the audio is sent to Google's or Microsoft's speech service to be transcribed. Avoid dictating patient names or IDs.",
      close: "Close", say: "Say", does: "Result",
    },
  };
  const lang = () => NeuroStore.getItem("neuroopen-lang") || "pt";
  const t = (k, v = {}) => (TXT[lang()][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Vocabulário (de → para) ---------------- */
  const DEFAULT_VOCAB = [
    ["hertz", "Hz"], ["herts", "Hz"], ["micro volts", "µV"], ["microvolts", "µV"], ["micro volt", "µV"], ["microvolt", "µV"],
    ["hiper ventilação", "hiperventilação"], ["hiperventilacão", "hiperventilação"], ["foto estimulação", "fotoestimulação"],
    ["foto estimulação intermitente", "fotoestimulação intermitente"],
    ["espícula onda", "espícula-onda"], ["espícula e onda", "espícula-onda"], ["espículas ondas", "espículas-ondas"],
    ["poli espícula", "poliespícula"], ["poli espículas", "poliespículas"], ["onda aguda onda lenta", "onda aguda-onda lenta"],
    ["epilepti formes", "epileptiformes"], ["epilepti forme", "epileptiforme"], ["para sagital", "parassagital"],
    ["e e g", "EEG"], ["eeg", "EEG"], ["vídeo eeg", "vídeo-EEG"], ["vídeo e e g", "vídeo-EEG"], ["ecg", "ECG"], ["e c g", "ECG"],
    ["c i d", "CID"], ["f e i", "FEI"], ["h v", "HV"], ["polis sonografia", "polissonografia"],
    ["complexo k", "complexo K"], ["complexos k", "complexos K"], ["pontas do vértex", "ondas agudas do vértex"],
    ["tetta", "teta"], ["deltta", "delta"],
    ["tirss", "TIRDA"], ["tirda", "TIRDA"], ["firda", "FIRDA"], ["ofirda", "OIRDA"], ["oirda", "OIRDA"], ["pleds", "PLEDs"], ["lpds", "LPDs"], ["gpds", "GPDs"],
  ].map(([from, to]) => ({ from, to }));
  const loadVocab = () => { try { return JSON.parse(NeuroStore.getItem(VOCAB_KEY)) || DEFAULT_VOCAB.map((r) => ({ ...r })); } catch { return DEFAULT_VOCAB.map((r) => ({ ...r })); } };
  const saveVocab = (list) => NeuroStore.setItem(VOCAB_KEY, JSON.stringify(list));

  /* ---------------- Comandos de voz ---------------- */
  // ordem importa: os mais longos primeiro ("ponto e vírgula" antes de "ponto")
  const COMMANDS = {
    pt: [
      [["ponto e vírgula"], ";"], [["dois pontos"], ":"], [["ponto de interrogação", "interrogação"], "?"],
      [["ponto de exclamação", "exclamação"], "!"], [["ponto final", "ponto"], "."], [["vírgula"], ","],
      [["nova linha", "próxima linha", "novo parágrafo", "parágrafo"], "\n"],
      [["abre parênteses", "abrir parênteses", "abre parêntese"], "("], [["fecha parênteses", "fechar parênteses", "fecha parêntese"], ")"],
      [["travessão"], "—"], [["hífen"], "-"], [["barra"], "/"], [["por cento"], "%"],
    ],
    en: [
      [["semicolon"], ";"], [["colon"], ":"], [["question mark"], "?"], [["exclamation mark", "exclamation point"], "!"],
      [["full stop", "period"], "."], [["comma"], ","], [["new line", "new paragraph", "next line"], "\n"],
      [["open parenthesis", "open paren"], "("], [["close parenthesis", "close paren"], ")"], [["dash"], "—"], [["hyphen"], "-"], [["slash"], "/"], [["percent"], "%"],
    ],
  };
  const ACTIONS = {
    pt: { undo: ["apagar isso", "apague isso", "apagar último", "desfazer"], stop: ["parar ditado", "pare o ditado", "encerrar ditado", "fim do ditado"] },
    en: { undo: ["delete that", "scratch that", "undo"], stop: ["stop dictation", "end dictation"] },
  };
  const CMD_HELP = {
    pt: [["vírgula", ","], ["ponto  ·  ponto final", "."], ["ponto e vírgula", ";"], ["dois pontos", ":"], ["interrogação", "?"],
         ["nova linha  ·  novo parágrafo", "↵"], ["abre / fecha parênteses", "( )"], ["hífen  ·  travessão", "-  —"], ["por cento", "%"],
         ["apagar isso", "apaga o último trecho ditado"], ["parar ditado", "desliga o microfone"]],
    en: [["comma", ","], ["period  ·  full stop", "."], ["semicolon", ";"], ["colon", ":"], ["question mark", "?"],
         ["new line  ·  new paragraph", "↵"], ["open / close parenthesis", "( )"], ["hyphen  ·  dash", "-  —"], ["percent", "%"],
         ["scratch that", "deletes the last dictated segment"], ["stop dictation", "turns the microphone off"]],
  };

  const B = "(?<![\\p{L}\\p{N}])", E = "(?![\\p{L}\\p{N}])";
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  const norm = (s) => s.toLowerCase().normalize("NFC").replace(/[.,;:!?]+$/g, "").trim();

  /** Converte o texto bruto do navegador no texto do laudo. */
  function transform(raw, L) {
    let s = " " + raw.trim() + " ";
    // 1. vocabulário do usuário (frases mais longas primeiro)
    loadVocab().filter((r) => r.from.trim()).sort((a, b) => b.from.length - a.from.length).forEach((r) => {
      s = s.replace(new RegExp(B + reEsc(r.from.trim()) + E, "giu"), r.to);
    });
    // 2. comandos de pontuação
    (COMMANDS[L] || COMMANDS.pt).forEach(([words, sym]) => words.forEach((w) => {
      s = s.replace(new RegExp("\\s*" + B + reEsc(w) + E + "\\s*", "giu"), sym === "\n" ? "\n" : sym === "(" ? " (" : sym + " ");
    }));
    // 3. eletrodos 10-20: fp1 → Fp1, cz → Cz, t3 → T3
    s = s.replace(new RegExp(B + "(fp)\\s?([12z])" + E, "giu"), (_, a, n) => "Fp" + n.toLowerCase())
         .replace(new RegExp(B + "([fctpoa])([1-8z])" + E, "giu"), (_, a, n) => a.toUpperCase() + n.toLowerCase());
    // 4. espaços: nada antes de pontuação, nada depois de "(", nada em volta de quebra de linha
    s = s.replace(/[ \t]+([,.;:!?)%])/g, "$1").replace(/\(\s+/g, "(").replace(/[ \t]*\n[ \t]*/g, "\n").replace(/[ \t]{2,}/g, " ");
    s = s.replace(/^[ \t]+/, "").replace(/[ \t]+$/, "");
    // 5. maiúscula depois de ponto final, interrogação ou quebra de linha
    s = s.replace(/([.!?]\s+|\n)(\p{Ll})/gu, (_, a, c) => a + c.toUpperCase());
    return s;
  }

  /* ---------------- Adaptadores: Quill ou textarea ---------------- */
  function adapter(target) {
    if (target && target.root && target.getSelection) {
      const q = target;
      return {
        focus: () => q.focus(),
        range: () => q.getSelection(true) || { index: q.getLength() - 1, length: 0 },
        before: (i, n) => q.getText(Math.max(0, i - n), Math.min(n, i)),
        insert: (i, text) => { q.insertText(i, text, "user"); q.setSelection(i + text.length, 0, "user"); },
        remove: (i, n) => q.deleteText(i, n, "user"),
        setCursor: (i) => q.setSelection(i, 0, "user"),
        selectedText: () => { const r = q.getSelection(); return r && r.length ? q.getText(r.index, r.length) : ""; },
      };
    }
    const el = target;
    const fire = () => el.dispatchEvent(new Event("input", { bubbles: true }));
    return {
      focus: () => el.focus(),
      range: () => ({ index: el.selectionStart ?? el.value.length, length: (el.selectionEnd ?? 0) - (el.selectionStart ?? 0) }),
      before: (i, n) => el.value.slice(Math.max(0, i - n), i),
      insert: (i, text) => { el.value = el.value.slice(0, i) + text + el.value.slice(i); el.selectionStart = el.selectionEnd = i + text.length; fire(); },
      remove: (i, n) => { el.value = el.value.slice(0, i) + el.value.slice(i + n); el.selectionStart = el.selectionEnd = i; fire(); },
      setCursor: (i) => { el.selectionStart = el.selectionEnd = i; },
      selectedText: () => el.value.slice(el.selectionStart, el.selectionEnd),
    };
  }

  /* ---------------- Faixa "ouvindo" com o texto parcial ---------------- */
  let pill;
  function showPill(text, on = true) {
    if (!pill) {
      pill = document.createElement("div");
      pill.className = "pointer-events-none fixed bottom-24 left-1/2 z-[70] hidden max-w-[min(680px,90vw)] -translate-x-1/2 items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-sm shadow-xl";
      document.body.appendChild(pill);
    }
    pill.innerHTML = `<span class="relative flex h-2.5 w-2.5 shrink-0"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span><span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500"></span></span>
      <span class="truncate ${text ? "italic text-foreground/80" : "text-muted-foreground"}">${esc(text || t("speak_now"))}</span>`;
    pill.classList.toggle("hidden", !on); pill.classList.toggle("flex", on);
  }

  /* ---------------- Sessão de ditado ---------------- */
  const history = [];      // últimos trechos (só na memória da página)
  let active = null;       // controlador que está ouvindo agora

  function attach(target, opts = {}) {
    const ed = adapter(target);
    const L = () => (opts.lang ? opts.lang() : lang());
    const toast = opts.toast || (() => {});
    let rec = null, want = false, last = null;

    function paint() {
      const b = opts.button; if (!b) return;
      const on = want;
      b.dataset.listening = on;
      b.title = SR ? (on ? t("stop") : t("start_hint")) : t("unsupported");
      b.setAttribute("aria-pressed", on);
      b.innerHTML = on
        ? `<span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span></span><span>${t("listening")}</span>`
        : `<i data-lucide="${SR ? "mic" : "mic-off"}" class="h-3.5 w-3.5"></i><span>${t("dictate")}</span>`;
      b.classList.toggle("text-red-600", on); b.classList.toggle("border-red-300", on); b.classList.toggle("dark:text-red-400", on);
      window.lucide?.createIcons();
    }

    function write(raw) {
      const text = norm(raw);
      const acts = ACTIONS[L()] || ACTIONS.pt;
      if (acts.stop.includes(text)) { stop(); return; }
      if (acts.undo.includes(text)) {
        if (last) { ed.remove(last.index, last.length); last = null; history.shift(); toast(t("undone"), "undo-2"); }
        return;
      }
      let out = transform(raw, L());
      if (!out) return;
      const r = ed.range();
      if (r.length) ed.remove(r.index, r.length);
      let at = r.index;
      const prev = ed.before(at, 3);
      const p1 = prev.slice(-1);
      // pontuação gruda no texto anterior; palavra nova ganha espaço
      if (/^[,.;:!?)%]/.test(out)) {
        if (p1 === " ") { ed.remove(at - 1, 1); at -= 1; }
      } else if (p1 && !/[\s(\n]/.test(p1) && out[0] !== "\n") out = " " + out;
      // maiúscula no começo do texto, de um parágrafo ou de uma frase
      const ctx = ed.before(at, 3).replace(/[ \t]+$/, "");
      if (!ctx || /[.!?\n]$/.test(ctx)) out = out.replace(/^(\s*)(\p{Ll})/u, (_, s, c) => s + c.toUpperCase());
      ed.insert(at, out);
      last = { index: at, length: out.length };
      history.unshift({ raw: raw.trim(), final: out.trim(), at: Date.now() });
      history.length = Math.min(history.length, 30);
    }

    function start() {
      if (!SR) { toast(t("unsupported"), "mic-off", true); return; }
      if (active && active !== ctl) active.stop();
      active = ctl; want = true;
      rec = new SR();
      rec.lang = L() === "en" ? "en-US" : "pt-BR";
      rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
      rec.onresult = (e) => {
        let interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i];
          if (res.isFinal) write(res[0].transcript); else interim += res[0].transcript;
        }
        if (want) showPill(interim.trim());
      };
      rec.onerror = (e) => {
        if (e.error === "no-speech" || e.error === "aborted") return;
        want = false;
        toast(t({ "not-allowed": "denied", "service-not-allowed": "denied", network: "network", "audio-capture": "no_mic" }[e.error] || "unsupported"), "mic-off", true);
      };
      // o Chrome encerra a sessão depois de alguns segundos de silêncio: religa enquanto o ditado estiver ligado
      rec.onend = () => { if (want) { try { rec.start(); } catch { want = false; } } if (!want) { showPill("", false); paint(); } };
      try { rec.start(); } catch {}
      ed.focus(); showPill(""); paint();
      toast(t("started"), "mic");
    }
    function stop() {
      if (!want && !rec) return;
      want = false;
      try { rec?.stop(); } catch {}
      rec = null; if (active === ctl) active = null;
      showPill("", false); paint();
    }
    const toggle = () => (want ? stop() : start());

    opts.button?.addEventListener("mousedown", (e) => e.preventDefault()); // não tira o cursor do editor
    opts.button?.addEventListener("click", toggle);
    opts.settings?.addEventListener("mousedown", (e) => e.preventDefault());
    opts.settings?.addEventListener("click", () => openVocab(ed.selectedText()));
    if (opts.settings) opts.settings.title = t("vocab_hint");
    paint();

    const ctl = { start, stop, toggle, listening: () => want, refresh: paint };
    return ctl;
  }

  /* ---------------- Janela do vocabulário ---------------- */
  let root, tab = "rules", q = "";
  function build() {
    root = document.createElement("div");
    root.className = "fixed inset-0 z-[60] hidden items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm";
    root.innerHTML = `
      <div class="card flex max-h-[88vh] w-full max-w-2xl flex-col shadow-2xl" role="dialog" aria-modal="true">
        <div class="flex items-start justify-between gap-4 border-b border-border p-5">
          <div class="flex items-start gap-3">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary"><i data-lucide="book-a" class="h-5 w-5"></i></div>
            <div><h2 class="text-base font-semibold" data-v="vocab"></h2><p class="mt-0.5 text-sm text-muted-foreground" data-v="vocab_desc"></p></div>
          </div>
          <button class="btn btn-ghost btn-icon text-muted-foreground" data-vx="close" aria-label="Fechar"><i data-lucide="x" class="h-4 w-4"></i></button>
        </div>
        <div class="flex gap-1 border-b border-border px-5 pt-3" data-tabs></div>
        <div class="min-h-0 flex-1 overflow-y-auto p-5" data-body></div>
        <div class="flex items-center justify-between gap-3 border-t border-border px-5 py-3">
          <p class="flex items-start gap-1.5 text-xs text-muted-foreground"><i data-lucide="shield-alert" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"></i><span data-v="privacy"></span></p>
          <button class="btn btn-outline shrink-0" data-vx="close" data-v="close"></button>
        </div>
      </div>`;
    document.body.appendChild(root);
    root.addEventListener("mousedown", (e) => { if (e.target === root) close(); });
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-vx]"); if (!b) return;
      const a = b.dataset.vx;
      if (a === "close") close();
      if (a === "tab") { tab = b.dataset.tab; render(); }
      if (a === "add") addRule();
      if (a === "del") { const list = loadVocab(); list.splice(+b.dataset.i, 1); saveVocab(list); render(); }
      if (a === "restore") { saveVocab(DEFAULT_VOCAB.map((r) => ({ ...r }))); render(); flash(t("restored")); }
      if (a === "fix") { tab = "rules"; render(history[+b.dataset.i].raw); }
    });
    root.addEventListener("input", (e) => { if (e.target.matches("[data-vq]")) { q = e.target.value; renderRules(); } });
    root.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.stopPropagation(); close(); }
      if (e.key === "Enter" && e.target.matches("[data-vfrom],[data-vto]")) { e.preventDefault(); addRule(); }
    });
  }
  function flash(msg, bad = false) {
    const el = root.querySelector("[data-vmsg]"); if (!el) return;
    el.textContent = msg; el.className = `text-xs font-medium ${bad ? "text-destructive" : "text-emerald-600 dark:text-emerald-400"}`;
  }
  function addRule() {
    const from = root.querySelector("[data-vfrom]").value.trim(), to = root.querySelector("[data-vto]").value.trim();
    if (!from) return flash(t("err_from"), true);
    if (!to) return flash(t("err_to"), true);
    const list = loadVocab();
    const i = list.findIndex((r) => norm(r.from) === norm(from));
    if (i >= 0) list[i].to = to; else list.unshift({ from, to });
    saveVocab(list); q = ""; renderRules();
    root.querySelector("[data-vfrom]").value = ""; root.querySelector("[data-vto]").value = "";
    root.querySelector("[data-vfrom]").focus();
    flash(i >= 0 ? t("exists", { from }) : t("added", { from, to }));
  }
  function renderRules() {
    const list = loadVocab().map((r, i) => ({ ...r, i }));
    const s = q.trim().toLowerCase();
    const shown = list.filter((r) => !s || `${r.from} ${r.to}`.toLowerCase().includes(s));
    root.querySelector("[data-rows]").innerHTML = shown.length ? shown.map((r) => `
      <tr class="border-b border-border last:border-0">
        <td class="py-2 pr-3 text-muted-foreground">${esc(r.from)}</td>
        <td class="px-2 py-2 text-muted-foreground"><i data-lucide="arrow-right" class="h-3.5 w-3.5"></i></td>
        <td class="py-2 pl-1 font-medium">${esc(r.to)}</td>
        <td class="py-2 text-right"><button class="btn btn-ghost btn-icon h-7 w-7 text-muted-foreground hover:text-destructive" data-vx="del" data-i="${r.i}" title="${t("remove")}"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i></button></td>
      </tr>`).join("") : `<tr><td colspan="4" class="py-8 text-center text-sm text-muted-foreground">${t("empty")}</td></tr>`;
    root.querySelector("[data-vcount]").textContent = t("count", { n: list.length });
    window.lucide?.createIcons();
  }
  function render(prefill = "") {
    root.querySelectorAll("[data-v]").forEach((el) => (el.textContent = t(el.dataset.v)));
    root.querySelector("[data-tabs]").innerHTML = ["rules", "commands", "recent"].map((k) => `
      <button class="-mb-px border-b-2 px-3 pb-2.5 text-sm font-medium ${k === tab ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}" data-vx="tab" data-tab="${k}">${t("tab_" + k)}${k === "recent" && history.length ? ` <span class="ml-1 rounded-full bg-muted px-1.5 text-[11px]">${history.length}</span>` : ""}</button>`).join("");
    const body = root.querySelector("[data-body]");
    if (tab === "rules") {
      body.innerHTML = `
        <div class="grid grid-cols-[1fr_auto_1fr_auto] items-end gap-2">
          <div><label class="label" data-v="heard"></label><input data-vfrom class="input" placeholder="hiper ventilação" /></div>
          <i data-lucide="arrow-right" class="mb-2.5 h-4 w-4 text-muted-foreground"></i>
          <div><label class="label" data-v="write"></label><input data-vto class="input" placeholder="hiperventilação" /></div>
          <button class="btn btn-primary" data-vx="add"><i data-lucide="plus" class="h-4 w-4"></i><span data-v="add"></span></button>
        </div>
        <p data-vmsg class="mt-2 min-h-4 text-xs"></p>
        <div class="mt-3 flex items-center gap-2">
          <div class="relative flex-1"><i data-lucide="search" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"></i><input data-vq class="input pl-9" placeholder="${esc(t("search"))}" value="${esc(q)}" /></div>
          <span data-vcount class="text-xs text-muted-foreground"></span>
          <button class="btn btn-ghost btn-sm text-muted-foreground" data-vx="restore"><i data-lucide="rotate-ccw" class="h-3.5 w-3.5"></i><span data-v="restore"></span></button>
        </div>
        <table class="mt-2 w-full text-sm"><tbody data-rows></tbody></table>`;
      body.querySelectorAll("[data-v]").forEach((el) => (el.textContent = t(el.dataset.v)));
      renderRules();
      const from = body.querySelector("[data-vfrom]");
      if (prefill) { from.value = prefill; body.querySelector("[data-vto]").value = prefill; body.querySelector("[data-vto]").focus(); body.querySelector("[data-vto]").select(); }
    } else if (tab === "commands") {
      body.innerHTML = `<p class="mb-3 text-sm text-muted-foreground">${t("cmd_desc")}</p>
        <table class="w-full text-sm"><thead><tr class="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground"><th class="py-2 font-medium">${t("say")}</th><th class="py-2 font-medium">${t("does")}</th></tr></thead>
        <tbody>${(CMD_HELP[lang()] || CMD_HELP.pt).map(([say, does]) => `<tr class="border-b border-border last:border-0"><td class="py-2 pr-4">“${esc(say)}”</td><td class="py-2 font-mono text-muted-foreground">${esc(does)}</td></tr>`).join("")}</tbody></table>`;
    } else {
      body.innerHTML = `<p class="mb-3 text-sm text-muted-foreground">${t("recent_desc")}</p>` + (history.length ? `
        <ol class="space-y-2">${history.map((h, i) => `
          <li class="flex items-start gap-3 rounded-lg border border-border p-3 text-sm">
            <div class="min-w-0 flex-1 space-y-1">
              <p><span class="mr-1.5 text-xs uppercase tracking-wide text-muted-foreground">${t("raw")}</span>${esc(h.raw)}</p>
              <p><span class="mr-1.5 text-xs uppercase tracking-wide text-muted-foreground">${t("final")}</span><span class="font-medium">${esc(h.final)}</span></p>
            </div>
            <button class="btn btn-outline btn-sm shrink-0" data-vx="fix" data-i="${i}"><i data-lucide="wand-sparkles" class="h-3.5 w-3.5"></i>${t("fix")}</button>
          </li>`).join("")}</ol>` : `<p class="py-8 text-center text-sm text-muted-foreground">${t("recent_empty")}</p>`);
    }
    window.lucide?.createIcons();
  }
  /** Abre o vocabulário. Com texto selecionado no editor, já abre pronto para corrigir aquele trecho. */
  function openVocab(prefill = "") {
    if (!root) build();
    tab = "rules"; q = "";
    render(prefill.trim());
    root.classList.replace("hidden", "flex");
    if (!prefill) setTimeout(() => root.querySelector("[data-vfrom]")?.focus(), 0);
  }
  function close() { root?.classList.replace("flex", "hidden"); }

  window.NeuroDictation = { supported: !!SR, attach, openVocab, transform, loadVocab, saveVocab };
})();
