/* =====================================================================
   NeuroOpen · Assistente IA (protótipo)
   ---------------------------------------------------------------------
   Conversa no estilo dos assistentes de IA: saudação, caixa de mensagem,
   sugestões, resposta "pensando" e texto aparecendo aos poucos.
   As respostas são simuladas por regras sobre os dados do protótipo
   (data.js): fila, exames, prazos, termos de EEG e ajuda das telas.
   Em produção: um modelo de linguagem no servidor, com acesso só ao que
   o perfil do usuário pode ver (as mesmas permissões de NeuroData.ROLES).
   Conversa guardada em localStorage["neuroopen-assistant"].
   ===================================================================== */
const $ = (s) => document.querySelector(s);
const KEY = "neuroopen-assistant";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let lang = NeuroStore.getItem("neuroopen-lang") || "pt";

const I18N = {
  pt: {
    nav_section_main: "Fluxo", nav_section_system: "Sistema",
    nav_dashboard: "Dashboard", nav_patients: "Pacientes", nav_worklist: "Worklist", nav_new: "Novo exame", nav_assistant: "Assistente IA",
    nav_templates: "Modelos de laudo", nav_phrases: "Modelos de frase", nav_settings: "Configurações", theme_toggle: "Alternar tema claro/escuro",
    title: "Assistente IA", demo: "Demonstração", back: "Voltar",
    demo_hint: "Respostas simuladas com os dados do protótipo. Em produção, um modelo de linguagem com acesso só ao que o seu perfil pode ver.",
    new_chat: "Nova conversa", hello: "Olá, {name}", hello_anon: "Olá", hello_sub: "Como posso ajudar hoje?",
    placeholder: "Pergunte ao assistente do NeuroOpen", scope: "Vê só o que o seu perfil pode ver",
    send: "Enviar", stop: "Parar", mic: "Falar", disclaimer: "O assistente pode errar. Confira as respostas: a decisão clínica é sempre do médico.",
    copy: "Copiar", copied: "Copiado", good: "Boa resposta", bad: "Resposta ruim", retry: "Gerar de novo",
    hist_title: "Conversas", hist_open: "Mostrar conversas", hist_close: "Ocultar conversas", hist_search: "Buscar conversas",
    hist_empty: "Suas conversas aparecem aqui.", hist_none: "Nenhuma conversa encontrada.",
    hist_today: "Hoje", hist_yesterday: "Ontem", hist_7: "Últimos 7 dias", hist_30: "Últimos 30 dias", hist_older: "Mais antigas",
    hist_del: "Excluir conversa", hist_del_confirm: "Clique de novo para excluir",
  },
  en: {
    nav_section_main: "Workflow", nav_section_system: "System",
    nav_dashboard: "Dashboard", nav_patients: "Patients", nav_worklist: "Worklist", nav_new: "New exam", nav_assistant: "AI assistant",
    nav_templates: "Report templates", nav_phrases: "Phrase templates", nav_settings: "Settings", theme_toggle: "Toggle light/dark theme",
    title: "AI assistant", demo: "Demo", back: "Back",
    demo_hint: "Simulated answers from the prototype data. In production, a language model that only sees what your profile can see.",
    new_chat: "New chat", hello: "Hello, {name}", hello_anon: "Hello", hello_sub: "How can I help today?",
    placeholder: "Ask the NeuroOpen assistant", scope: "Only sees what your profile can see",
    send: "Send", stop: "Stop", mic: "Speak", disclaimer: "The assistant can make mistakes. Check the answers: the clinical decision is always the physician's.",
    copy: "Copy", copied: "Copied", good: "Good answer", bad: "Bad answer", retry: "Regenerate",
    hist_title: "Chats", hist_open: "Show chats", hist_close: "Hide chats", hist_search: "Search chats",
    hist_empty: "Your chats show up here.", hist_none: "No chats found.",
    hist_today: "Today", hist_yesterday: "Yesterday", hist_7: "Previous 7 days", hist_30: "Previous 30 days", hist_older: "Older",
    hist_del: "Delete chat", hist_del_confirm: "Click again to delete",
  },
};
Object.assign(I18N.pt, {
  ai_error: "O assistente está indisponível no momento. Tente de novo em instantes.",
  ...(NeuroAI.enabled() && { demo: "Experimental", demo_hint: "Respostas geradas por IA com os dados que o seu perfil pode ver. Confira sempre: a decisão clínica é do médico." }),
});
Object.assign(I18N.en, {
  ai_error: "The assistant is unavailable right now. Try again in a moment.",
  ...(NeuroAI.enabled() && { demo: "Experimental", demo_hint: "AI-generated answers using only what your profile can see. Always check them: the clinical decision is the physician's." }),
});
const t = (k, p = {}) => (I18N[lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => p[x] ?? "");
const L = (pt, en) => (lang === "en" ? en : pt);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const user = window.NeuroSession?.user() || { name: "", profile: "doctor" };
const isDoctor = user.profile === "doctor";
const firstName = user.name.replace(/^(Dra?\.)\s*/, "").split(" ")[0];

/* ========================= Dados ========================= */
const TYPE = {
  pt: { routine: "EEG de rotina", prolonged: "EEG prolongado", sleep: "EEG com sono", video: "Vídeo-EEG" },
  en: { routine: "Routine EEG", prolonged: "Prolonged EEG", sleep: "Sleep EEG", video: "Video-EEG" },
};
const STATUS = {
  pt: { pending: "Aguardando", in_progress: "Em laudo", review: "Em revisão", reported: "Laudado" },
  en: { pending: "Waiting", in_progress: "Reporting", review: "In review", reported: "Reported" },
};
const exams = () => NeuroData.loadExams();
const openOnes = () => exams().filter((e) => e.status !== "reported");
function fmtDur(min) {
  min = Math.max(0, Math.round(min));
  if (min < 60) return `${min} min`;
  if (min < 48 * 60) { const h = Math.floor(min / 60), m = min % 60; return m ? `${h} h ${m} min` : `${h} h`; }
  return `${Math.round(min / 1440)} d`;
}
// mais urgente primeiro: prioridade, depois quanto do prazo já foi usado
const byUrgency = (a, b) => (a.priority === "urgent" ? 0 : 1) - (b.priority === "urgent" ? 0 : 1) || NeuroData.slaOf(b).pct - NeuroData.slaOf(a).pct;

function slaLabel(e) {
  const s = NeuroData.slaOf(e);
  if (s.done) return { cls: "text-emerald-600 dark:text-emerald-400", text: L("laudado", "reported") };
  if (s.state === "late") return { cls: "font-medium text-red-600 dark:text-red-400", text: L(`atrasado ${fmtDur(-s.left)}`, `${fmtDur(-s.left)} late`) };
  if (s.state === "warn") return { cls: "font-medium text-amber-600 dark:text-amber-400", text: L(`vence em ${fmtDur(s.left)}`, `due in ${fmtDur(s.left)}`) };
  return { cls: "text-muted-foreground", text: L(`prazo em ${fmtDur(s.left)}`, `due in ${fmtDur(s.left)}`) };
}
function examCard(e) {
  const href = `${e.status === "reported" ? "/report" : "/viewer"}?id=${encodeURIComponent(e.id)}`;
  const s = slaLabel(e), urgent = e.priority === "urgent";
  return `<a class="exam-card" href="${href}">
    <span class="exam-ic ${urgent ? "urgent" : ""}"><i data-lucide="${urgent ? "siren" : "activity"}" class="h-4 w-4"></i></span>
    <span class="min-w-0 flex-1 leading-tight">
      <span class="block truncate text-sm font-medium">${esc(e.patient)} <span class="font-normal text-muted-foreground">· ${esc(e.id)}</span></span>
      <span class="mt-0.5 block truncate text-xs text-muted-foreground">${TYPE[lang][e.type] || ""} · ${STATUS[lang][e.status] || ""}${e.doctor ? " · " + esc(e.doctor) : ""}</span>
    </span>
    <span class="shrink-0 text-xs ${s.cls}">${s.text}</span>
    <i data-lucide="chevron-right" class="h-4 w-4 shrink-0 text-muted-foreground"></i>
  </a>`;
}
const cards = (list) => ({ k: "card", html: `<div class="space-y-2">${list.map(examCard).join("")}</div>` });
const P = (html) => ({ k: "p", html: `<p>${html}</p>` });
const UL = (items, tag = "ul") => ({ k: "p", html: `<${tag}>${items.map((i) => `<li>${i}</li>`).join("")}</${tag}>` });
const ASK = (list) => ({ k: "card", html: `<div class="flex flex-wrap gap-2">${list.map((q) => `<button type="button" class="chip" data-ask="${esc(q)}"><i data-lucide="corner-down-right"></i>${esc(q)}</button>`).join("")}</div>` });

/* ========================= Respostas (simuladas) ========================= */
function answer(q) {
  const n = norm(q);
  const all = exams();
  const id = q.match(/EX-?\s?(\d{3,5})/i);
  if (id) {
    const e = all.find((x) => x.id === `EX-${id[1]}`);
    return e ? examAnswer(e) : [P(L(`Não encontrei o exame <strong>EX-${esc(id[1])}</strong> na fila.`, `I couldn't find exam <strong>EX-${esc(id[1])}</strong> in the queue.`))];
  }
  const byName = all.find((e) => { const p = norm(e.patient).split(" "); return n.includes(p.slice(0, 2).join(" ")) || n.includes(norm(e.patient)); });
  if (byName) return examAnswer(byName);

  if (/^(oi|ola|bom dia|boa tarde|boa noite|hello|hi|hey)\b/.test(n)) return greetAnswer();
  if (/urgen/.test(n)) return urgentAnswer();
  if (/prazo|atras|vencid|sla|late|due|deadline/.test(n)) return slaAnswer();
  if (/fila|resum|hoje|pendente|panorama|queue|summar|today/.test(n)) return queueAnswer();
  if (/conclus|laudo normal|escrev|redij|redig|texto|write|report text|normal eeg/.test(n)) return writeAnswer();
  if (/ponta.?onda|3 ?hz|ausencia|spike.?and.?wave|absence/.test(n)) return termAnswer("sw");
  if (/lentific|slowing|tirda/.test(n)) return termAnswer("slow");
  if (/hipsarr|hypsarr|west/.test(n)) return termAnswer("hyps");
  if (/fuso|complexo k|vertex|grafoelement|sleep|sono/.test(n)) return termAnswer("sleep");
  if (/cadastr|novo exame|new exam|register/.test(n)) return helpNew();
  if (/status|significa|etapa|mean/.test(n)) return helpStatus();
  return fallbackAnswer();
}

function greetAnswer() {
  return [
    P(L(`Olá${firstName ? ", " + esc(firstName) : ""}! Posso <strong>resumir a fila</strong>, procurar um exame pelo nome do paciente ou pelo código (como EX-2505), explicar <strong>achados de EEG</strong>${isDoctor ? " e sugerir <strong>texto para o laudo</strong>" : ""}.`,
        `Hi${firstName ? " " + esc(firstName) : ""}! I can <strong>summarize the queue</strong>, look up an exam by patient name or code (like EX-2505), explain <strong>EEG findings</strong>${isDoctor ? " and suggest <strong>report text</strong>" : ""}.`)),
    ASK(suggestions().slice(0, 3)),
  ];
}

function queueAnswer() {
  const o = openOnes();
  const c = (s) => o.filter((e) => e.status === s).length;
  const urgent = o.filter((e) => e.priority === "urgent").length;
  const late = o.filter((e) => NeuroData.slaOf(e).state === "late").length;
  const warn = o.filter((e) => NeuroData.slaOf(e).state === "warn").length;
  const tile = (v, label, cls = "") => `<div class="tile"><b class="${cls}">${v}</b><span>${label}</span></div>`;
  const out = [
    P(L(`A fila tem <strong>${o.length} exames abertos</strong>: ${c("pending")} aguardando, ${c("in_progress")} em laudo e ${c("review")} em revisão.`,
        `The queue has <strong>${o.length} open exams</strong>: ${c("pending")} waiting, ${c("in_progress")} being reported and ${c("review")} in review.`)),
    { k: "card", html: `<div class="grid grid-cols-2 gap-2 sm:grid-cols-4">${tile(o.length, L("abertos", "open"))}${tile(urgent, L("urgentes", "urgent"), urgent ? "text-red-600 dark:text-red-400" : "")}${tile(late, L("atrasados", "late"), late ? "text-red-600 dark:text-red-400" : "")}${tile(warn, L("perto do prazo", "near deadline"), warn ? "text-amber-600 dark:text-amber-400" : "")}</div>` },
  ];
  const top = [...o].sort(byUrgency).slice(0, 3);
  if (top.length) out.push(P(L("Eu começaria por estes:", "I'd start with these:")), cards(top));
  if (isDoctor) {
    const mine = o.filter((e) => e.doctor === user.name).length;
    if (mine) out.push(P(L(`Você tem <strong>${mine}</strong> ${mine === 1 ? "exame atribuído" : "exames atribuídos"} a você.`, `You have <strong>${mine}</strong> exam${mine === 1 ? "" : "s"} assigned to you.`)));
  }
  return out;
}

function urgentAnswer() {
  const list = openOnes().filter((e) => e.priority === "urgent").sort(byUrgency);
  if (!list.length) return [P(L("Nenhum exame urgente aberto agora. 🎉", "No open urgent exams right now. 🎉"))];
  return [
    P(L(`${list.length === 1 ? "Há <strong>1 exame urgente</strong>" : `Há <strong>${list.length} exames urgentes</strong>`} sem laudo liberado:`,
        `There ${list.length === 1 ? "is <strong>1 urgent exam</strong>" : `are <strong>${list.length} urgent exams</strong>`} without a released report:`)),
    cards(list),
    P(L("Os urgentes ficam no topo da Worklist e têm prazo de laudo mais curto.", "Urgent exams stay at the top of the Worklist and have a shorter report deadline.")),
  ];
}

function slaAnswer() {
  const o = openOnes();
  const late = o.filter((e) => NeuroData.slaOf(e).state === "late").sort(byUrgency);
  const warn = o.filter((e) => NeuroData.slaOf(e).state === "warn").sort(byUrgency);
  if (!late.length && !warn.length) return [P(L("Todos os exames abertos estão dentro do prazo. 👍", "All open exams are within the deadline. 👍"))];
  const out = [];
  if (late.length) out.push(P(L(`<strong>${late.length} ${late.length === 1 ? "exame passou" : "exames passaram"} do prazo:</strong>`, `<strong>${late.length} exam${late.length === 1 ? " is" : "s are"} past the deadline:</strong>`)), cards(late));
  if (warn.length) out.push(P(L(`<strong>${warn.length} ${warn.length === 1 ? "vence" : "vencem"} em breve</strong> (já usaram 75% do prazo):`, `<strong>${warn.length} due soon</strong> (75% of the deadline used):`)), cards(warn));
  out.push(P(L(`O prazo depende do tipo de exame e da prioridade. O coordenador ajusta em <a href="/dashboard">Dashboard</a>.`, `The deadline depends on exam type and priority. The coordinator sets it on the <a href="/dashboard">Dashboard</a>.`)));
  return out;
}

function examAnswer(e) {
  const tech = (e.techEvents || []).map((ev) => { const m = Math.floor(ev.t / 60), s = String(ev.t % 60).padStart(2, "0"); return `${esc(ev.label)} (${m}:${s})`; });
  const out = [
    P(L(`<strong>${esc(e.patient)}</strong>, ${e.age} anos · ${TYPE.pt[e.type]}${e.duration ? `, ${esc(e.duration)}` : ""}${e.channels ? `, ${e.channels} canais` : ""}.`,
        `<strong>${esc(e.patient)}</strong>, ${e.age} y/o · ${TYPE.en[e.type]}${e.duration ? `, ${esc(e.duration)}` : ""}${e.channels ? `, ${e.channels} channels` : ""}.`)),
  ];
  if (e.indication) out.push(P(`${L("<strong>Indicação:</strong>", "<strong>Indication:</strong>")} ${esc(e.indication)}`));
  if (tech.length) out.push(P(`${L("<strong>Marcado pelo técnico:</strong>", "<strong>Marked by the technician:</strong>")} ${tech.join("; ")}.`));
  out.push(cards([e]));
  if (e.status !== "reported" && isDoctor) out.push(P(L("No visualizador, o painel de IA sugere espículas e possíveis crises para você revisar.", "In the viewer, the AI panel suggests spikes and possible seizures for you to review.")));
  return out;
}

function writeAnswer() {
  if (!isDoctor) return [P(L("Só médicos escrevem laudos. Posso ajudar com a fila, com os prazos ou explicar um termo de EEG.", "Only physicians write reports. I can help with the queue, deadlines or explain an EEG term."))];
  const text = L(
    ["<strong>Descrição:</strong> atividade de base organizada, com ritmo posterior dominante alfa de 9 a 10 Hz, simétrico e reativo à abertura ocular. Atividade beta de baixa amplitude nas regiões anteriores. Hiperventilação e fotoestimulação intermitente sem alterações significativas. Não foram registrados grafoelementos epileptiformes nem assimetrias.",
     "<strong>Conclusão:</strong> EEG em vigília dentro dos limites da normalidade para a idade."],
    ["<strong>Description:</strong> organized background with a 9–10 Hz posterior dominant alpha rhythm, symmetric and reactive to eye opening. Low-amplitude beta activity over anterior regions. Hyperventilation and intermittent photic stimulation without significant changes. No epileptiform discharges or asymmetries.",
     "<strong>Conclusion:</strong> normal awake EEG for age."]);
  return [
    P(L("Uma sugestão para EEG normal em vigília. Ajuste ao que você viu no traçado:", "A suggestion for a normal awake EEG. Adjust it to what you saw on the trace:")),
    { k: "card", html: `<div class="quote">${text.map((x) => `<p>${x}</p>`).join("")}<button type="button" class="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground" data-copy title="${t("copy")}"><i data-lucide="copy" class="h-4 w-4"></i></button></div>` },
    P(L(`Lembre que um EEG normal não exclui epilepsia. Se usa esse texto sempre, salve em <a href="/templates">Modelos de laudo</a>.`, `Remember that a normal EEG does not rule out epilepsy. If you use this text often, save it in <a href="/templates">Report templates</a>.`)),
  ];
}

const TERMS = {
  sw: {
    pt: ["<strong>Ponta-onda generalizada a 3 Hz</strong> são complexos de espícula seguida de onda lenta, bilaterais, síncronos e simétricos, que se repetem cerca de 3 vezes por segundo.",
         "É o padrão típico da <strong>epilepsia ausência da infância</strong>. Costuma ser provocado pela hiperventilação, e descargas mais longas podem vir com parada do comportamento (a ausência).",
         ["Duração e frequência das descargas", "Se houve correlação clínica (teste de resposta durante a descarga)", "Resposta à hiperventilação e à fotoestimulação", "Atividade de base, que costuma ser normal"],
         "No visualizador, a IA marca esses complexos como <em>Espícula-onda generalizada</em> para você revisar."],
    en: ["<strong>Generalized 3 Hz spike-and-wave</strong> complexes are a spike followed by a slow wave, bilateral, synchronous and symmetric, repeating about 3 times per second.",
         "It is the typical pattern of <strong>childhood absence epilepsy</strong>. It is often provoked by hyperventilation, and longer discharges may come with behavioral arrest (the absence).",
         ["Duration and frequency of the discharges", "Clinical correlation (responsiveness testing during the discharge)", "Response to hyperventilation and photic stimulation", "Background activity, usually normal"],
         "In the viewer, the AI marks these complexes as <em>Generalized spike-and-wave</em> for you to review."],
  },
  slow: {
    pt: ["<strong>Lentificação focal</strong> é atividade teta ou delta restrita a uma região.",
         "Sugere disfunção do córtex daquela região, como uma lesão estrutural, e também aparece depois de uma crise (lentificação pós-ictal). A <strong>TIRDA</strong> (delta rítmica intermitente temporal) tem associação com epilepsia do lobo temporal.",
         ["Localização e lateralidade", "Contínua ou intermitente", "Polimórfica ou rítmica", "Se muda com a abertura ocular ou com o alerta"],
         "Use a régua (tecla R) para medir a frequência e a amplitude no traçado."],
    en: ["<strong>Focal slowing</strong> is theta or delta activity restricted to one region.",
         "It suggests dysfunction of the underlying cortex, such as a structural lesion, and may also follow a seizure (postictal slowing). <strong>TIRDA</strong> (temporal intermittent rhythmic delta) is associated with temporal lobe epilepsy.",
         ["Location and side", "Continuous or intermittent", "Polymorphic or rhythmic", "Whether it changes with eye opening or alertness"],
         "Use the ruler (R key) to measure frequency and amplitude on the trace."],
  },
  hyps: {
    pt: ["<strong>Hipsarritmia</strong> é uma atividade de base desorganizada, de amplitude muito alta, com espículas e ondas agudas multifocais.",
         "É o padrão clássico da <strong>síndrome de West</strong>, junto com os espasmos epilépticos. No sono, o padrão pode ficar fragmentado em surtos.",
         ["Amplitude e organização da atividade de base", "Distribuição das descargas", "Correlação com os espasmos no vídeo, se houver"],
         "É um achado que pede comunicação rápida ao médico assistente. No laudo, use <em>Resultado crítico</em>."],
    en: ["<strong>Hypsarrhythmia</strong> is a disorganized, very high-amplitude background with multifocal spikes and sharp waves.",
         "It is the classic pattern of <strong>West syndrome</strong>, along with epileptic spasms. In sleep the pattern may fragment into bursts.",
         ["Amplitude and organization of the background", "Distribution of the discharges", "Correlation with spasms on video, if available"],
         "It calls for prompt communication with the referring physician. In the report, use <em>Critical result</em>."],
  },
  sleep: {
    pt: ["Os <strong>grafoelementos normais do sono</strong> mudam com o estágio: ondas agudas do vértex no N1, fusos e complexos K no N2, ondas lentas delta no N3.",
         "Eles podem parecer descargas epileptiformes, principalmente as ondas do vértex e os complexos K.",
         ["Simetria dos fusos e das ondas do vértex", "Se a arquitetura do sono está preservada", "Descargas que aparecem só no sono"],
         "Por isso a detecção de espículas por IA tem pouco valor em polissonografia. No visualizador, o <em>Hipnograma</em> mostra os estágios da noite."],
    en: ["<strong>Normal sleep graphoelements</strong> change with the stage: vertex sharp waves in N1, spindles and K-complexes in N2, delta slow waves in N3.",
         "They can look like epileptiform discharges, especially vertex waves and K-complexes.",
         ["Symmetry of spindles and vertex waves", "Whether sleep architecture is preserved", "Discharges that appear only in sleep"],
         "That's why AI spike detection has little value in polysomnography. In the viewer, the <em>Hypnogram</em> shows the night's stages."],
  },
};
function termAnswer(k) {
  const [a, b, list, tip] = TERMS[k][lang];
  return [P(a), P(b), P(L("<strong>O que descrever no laudo:</strong>", "<strong>What to describe in the report:</strong>")), UL(list), P(tip)];
}

function helpNew() {
  if (isDoctor) return [P(L("Cadastrar exames é tarefa da recepção ou do técnico de EEG. Os exames cadastrados por eles aparecem na sua <a href=\"/worklist\">Worklist</a>.", "Registering exams is done by reception or the EEG technician. The exams they register show up in your <a href=\"/worklist\">Worklist</a>."))];
  return [
    P(L("Para cadastrar um exame:", "To register an exam:")),
    UL(L(["Abra <a href=\"/exams/new\">Novo exame</a> no menu", "Busque o paciente ou cadastre um novo", "Envie o arquivo EDF do aparelho", "Preencha o pedido médico: CID-10, convênio e código TUSS", "Marque a prioridade e salve: o exame entra na fila"],
         ["Open <a href=\"/exams/new\">New exam</a> in the menu", "Find the patient or register a new one", "Upload the EDF file from the device", "Fill in the order: ICD-10, insurer and TUSS code", "Set the priority and save: the exam joins the queue"]), "ol"),
  ];
}

function helpStatus() {
  return [
    P(L("Cada exame passa por estas etapas na Worklist:", "Each exam goes through these steps in the Worklist:")),
    UL(L(["<strong>Aguardando:</strong> cadastrado, esperando um médico assumir", "<strong>Em laudo:</strong> um médico está analisando o traçado", "<strong>Em revisão:</strong> o residente escreveu e o preceptor precisa revisar e assinar", "<strong>Laudado:</strong> laudo assinado e liberado, com QR de verificação"],
         ["<strong>Waiting:</strong> registered, waiting for a physician", "<strong>Reporting:</strong> a physician is reviewing the trace", "<strong>In review:</strong> the resident wrote it and the preceptor must review and sign", "<strong>Reported:</strong> report signed and released, with a verification QR"])),
  ];
}

function fallbackAnswer() {
  return [
    P(L("Nesta versão de demonstração ainda não sei responder isso. Experimente uma destas:", "This demo version can't answer that yet. Try one of these:")),
    ASK(suggestions()),
  ];
}

function suggestions() {
  const o = openOnes().sort(byUrgency)[0];
  const ex = o ? L(`Me fale do exame ${o.id}`, `Tell me about exam ${o.id}`) : null;
  return (isDoctor
    ? [L("Resumir a fila de hoje", "Summarize today's queue"), L("Quais urgentes estão sem laudo?", "Which urgent exams have no report?"), L("Escrever a conclusão de um EEG normal", "Write the conclusion for a normal EEG"), L("O que é ponta-onda a 3 Hz?", "What is 3 Hz spike-and-wave?"), ex]
    : [L("Resumir a fila de hoje", "Summarize today's queue"), L("Quais exames estão perto do prazo?", "Which exams are near the deadline?"), L("Como cadastrar um exame?", "How do I register an exam?"), L("O que significa cada status?", "What does each status mean?"), ex]
  ).filter(Boolean);
}
const CHIP_ICONS = ["list-checks", "siren", "pen-line", "brain", "file-search"];

/* ========================= Conversas salvas ========================= */
// neuroopen-assistant-chats: [{ id, title, at, msgs: [{ role: "user", text } | { role: "ai", html, q }] }]
// a mais recente primeiro. A página sempre abre numa conversa nova.
const CHATS_KEY = "neuroopen-assistant-chats";
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const titleOf = (text) => { const s = text.trim().replace(/\s+/g, " "); return s.length > 52 ? s.slice(0, 50).trimEnd() + "…" : s; };
let chats = JSON.parse(NeuroStore.getItem(CHATS_KEY) || "null");
if (!Array.isArray(chats)) {
  chats = [];
  const old = JSON.parse(NeuroStore.getItem(KEY) || "[]"); // versão anterior: uma conversa só
  if (old.length) chats.push({ id: uid(), title: titleOf(old[0].text || ""), at: Date.now(), msgs: old });
  NeuroStore.removeItem(KEY);
  // conversas de exemplo, para o histórico não começar vazio
  const DAY = 864e5;
  const seed = isDoctor
    ? [[L("Quais exames estão perto do prazo?", "Which exams are near the deadline?"), 0.15], [L("O que é hipsarritmia?", "What is hypsarrhythmia?"), 1], [L("Me fale do exame EX-2504", "Tell me about exam EX-2504"), 4], [L("Escrever a conclusão de um EEG normal", "Write the conclusion for a normal EEG"), 12], [L("O que é lentificação focal?", "What is focal slowing?"), 40]]
    : [[L("Quais exames estão perto do prazo?", "Which exams are near the deadline?"), 0.15], [L("Como cadastrar um exame?", "How do I register an exam?"), 2], [L("O que significa cada status?", "What does each status mean?"), 9]];
  if (!NeuroAI.enabled()) seed.forEach(([q, ago]) => chats.push({ id: uid(), title: titleOf(q), at: Date.now() - ago * DAY,
    msgs: [{ role: "user", text: q }, { role: "ai", html: blocksHtml(answer(q)), q }] }));
}
let cur = null; // conversa aberta; null = nova, ainda sem mensagens
const chatOf = (id) => chats.find((c) => c.id === id);
const msgs = () => chatOf(cur)?.msgs || [];
const save = () => NeuroStore.setItem(CHATS_KEY, JSON.stringify(chats.slice(0, 60)));

const thread = $("#thread"), scroller = $("#scroller"), input = $("#input"), sendBtn = $("#send");
let busy = false, stopNow = false, aborter = null;
const stop = () => { stopNow = true; aborter?.abort(); };

function setState(state) {
  const apply = () => {
    const chat = state === "chat";
    $("#chat").dataset.state = state;
    $("#chat").classList.toggle("justify-center", !chat);
    scroller.classList.toggle("flex-1", chat);
    $("#hero").classList.toggle("hidden", chat);
    $("#chips").classList.toggle("hidden", chat);
    thread.classList.toggle("hidden", !chat);
    $("#new-chat").classList.toggle("hidden", !chat);
  };
  if ($("#chat").dataset.state === state) return apply();
  if (document.startViewTransition && !reduce) document.startViewTransition(apply); else apply();
}

const nearBottom = () => scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 140;
const toBottom = (smooth) => scroller.scrollTo({ top: scroller.scrollHeight, behavior: smooth && !reduce ? "smooth" : "auto" });

function userBubble(text) {
  const d = document.createElement("div");
  d.className = "msg-user"; d.textContent = text;
  thread.append(d);
}
function aiShell() {
  const d = document.createElement("div");
  d.className = "flex gap-4";
  d.innerHTML = `<span class="ai-avatar busy"><i data-lucide="sparkles"></i></span>
    <div class="min-w-0 flex-1"><div class="ai-body"><div class="think" aria-label="…"><span class="w-11/12"></span><span class="w-4/5"></span><span class="w-3/5"></span></div></div></div>`;
  thread.append(d);
  lucide.createIcons();
  return d;
}
function actions(msgEl, idx) {
  const bar = document.createElement("div");
  bar.className = "msg-actions";
  bar.innerHTML = `
    <button type="button" data-act="good" title="${t("good")}"><i data-lucide="thumbs-up"></i></button>
    <button type="button" data-act="bad" title="${t("bad")}"><i data-lucide="thumbs-down"></i></button>
    <button type="button" data-act="retry" title="${t("retry")}" data-idx="${idx}"><i data-lucide="refresh-cw"></i></button>
    <button type="button" data-act="copy" title="${t("copy")}"><i data-lucide="copy"></i></button>`;
  msgEl.querySelector(".min-w-0").append(bar);
  lucide.createIcons();
}

// revela os blocos um a um; parágrafos aparecem palavra por palavra
async function reveal(body) {
  const blocks = [...body.children];
  blocks.forEach((b) => b.classList.add("pre"));
  for (const b of blocks) {
    b.classList.remove("pre");
    if (stopNow || reduce) continue;
    if (b.dataset.k === "p") await streamWords(b);
    else { b.classList.add("pop"); await wait(180); }
    if (nearBottom()) toBottom(false);
  }
}
function streamWords(el) {
  const nodes = [], walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const words = [];
  nodes.forEach((node) => {
    const frag = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.append(part); return; }
      const s = document.createElement("span"); s.className = "w"; s.textContent = part; frag.append(s); words.push(s);
    });
    node.replaceWith(frag);
  });
  return new Promise((done) => {
    let i = 0;
    const tick = () => {
      if (stopNow) { words.forEach((w) => w.classList.add("on")); return done(); }
      for (let k = 0; k < 2 && i < words.length; k++) words[i++].classList.add("on");
      if (nearBottom()) toBottom(false);
      i < words.length ? setTimeout(tick, 32) : done();
    };
    tick();
  });
}

function blocksHtml(blocks) { return blocks.map((b) => `<div data-k="${b.k}">${b.html}</div>`).join(""); }

function setBusy(v) {
  busy = v;
  sendBtn.innerHTML = `<i data-lucide="${v ? "square" : "arrow-up"}" class="h-5 w-5 ${v ? "fill-current" : ""}"></i>`;
  sendBtn.title = t(v ? "stop" : "send");
  sendBtn.setAttribute("aria-label", sendBtn.title);
  lucide.createIcons();
  updateSend();
}
function updateSend() { sendBtn.disabled = !busy && !input.value.trim(); }

async function ask(text) {
  text = text.trim();
  if (!text || busy) return;
  // primeira mensagem cria a conversa no histórico
  let c = chatOf(cur);
  if (!c) { c = { id: uid(), title: titleOf(text), at: Date.now(), msgs: [] }; cur = c.id; }
  chats = [c, ...chats.filter((x) => x !== c)];
  c.at = Date.now();
  setState("chat");
  userBubble(text);
  c.msgs.push({ role: "user", text });
  save(); renderList();
  input.value = ""; autosize();
  stopNow = false; setBusy(true);
  const shell = aiShell();
  toBottom(true);

  const body = shell.querySelector(".ai-body");
  if (NeuroAI.enabled()) {
    c.msgs.push({ role: "ai", q: text, ...(await live(c, shell, body)) });
    save();
  } else {
    const html = blocksHtml(answer(text));
    await wait(stopNow || reduce ? 0 : 650 + Math.random() * 650);
    body.innerHTML = html;
    lucide.createIcons();
    shell.querySelector(".ai-avatar").classList.remove("busy");
    c.msgs.push({ role: "ai", html, q: text });
    save();
    await reveal(body);
  }
  actions(shell, c.msgs.length - 1);
  setBusy(false);
  if (nearBottom()) toBottom(true);
}

function queueContext() {
  const line = (e) => [e.id, TYPE.en[e.type], e.priority, STATUS.en[e.status], slaLabel(e).text,
    e.doctor ? `doctor: ${e.doctor}` : "unassigned", `patient: ${e.patient}`,
    e.receivedAt ? `received: ${new Date(e.receivedAt).toLocaleString(lang === "en" ? "en-US" : "pt-BR")}` : ""].filter(Boolean).join(" | ");
  const open = openOnes().sort(byUrgency), done = exams().filter((e) => e.status === "reported");
  return [
    `User: ${user.name} (${isDoctor ? (user.resident ? "resident physician" : "physician") : user.profile === "clinic" ? "reception" : user.profile})`,
    `Now: ${new Date().toLocaleString(lang === "en" ? "en-US" : "pt-BR")}`,
    `Open exams (${open.length}), most urgent first:`, ...open.map(line),
    `Reported in the last days (${done.length}):`, ...done.slice(0, 30).map(line),
    "How the system works:", NeuroAI.textOf(blocksHtml([...helpStatus(), ...helpNew()])),
  ].join("\n");
}

async function live(c, shell, body) {
  const history = c.msgs.slice(-20)
    .map((m) => ({ role: m.role === "ai" ? "assistant" : "user", content: m.role === "ai" ? (m.text ?? NeuroAI.textOf(m.html || "")) : m.text }))
    .filter((m) => m.content);
  while (history[0]?.role === "assistant") history.shift();
  aborter = new AbortController();
  let text = "";
  const avatar = shell.querySelector(".ai-avatar");
  try {
    text = await NeuroAI.stream({ screen: "assistant", lang, context: queueContext(), messages: history }, (partial) => {
      avatar.classList.remove("busy");
      body.innerHTML = NeuroAI.md(partial);
      if (nearBottom()) toBottom(false);
    }, aborter.signal);
  } catch {
    body.innerHTML = blocksHtml([P(t("ai_error"))]);
  }
  avatar.classList.remove("busy");
  aborter = null;
  return { html: body.innerHTML, text };
}

function renderThread() {
  thread.innerHTML = "";
  msgs().forEach((m, i) => {
    if (m.role === "user") return userBubble(m.text);
    const d = aiShell();
    d.querySelector(".ai-avatar").classList.remove("busy");
    d.querySelector(".ai-body").innerHTML = m.html;
    actions(d, i);
  });
  lucide.createIcons();
  setState(msgs().length ? "chat" : "empty");
  toBottom(false);
}

/* ========================= Histórico (painel lateral) ========================= */
const hist = $("#hist");
const mobile = () => matchMedia("(max-width: 767px)").matches;
function setHist(open) {
  hist.dataset.open = String(open);
  hist.setAttribute("aria-hidden", String(!open));
  hist.inert = !open;
  $("#hist-backdrop").classList.toggle("hidden", !open);
  if (open && !mobile()) setTimeout(() => $("#hist-search").focus({ preventScroll: true }), 260);
}
setHist(false); // sempre começa oculto

function renderList() {
  const q = norm($("#hist-search").value.trim());
  const list = chats.filter((c) => !q || norm(c.title).includes(q) || c.msgs.some((m) => m.role === "user" && norm(m.text).includes(q)));
  if (!list.length) {
    $("#hist-list").innerHTML = `<p class="px-3 py-8 text-center text-sm text-muted-foreground">${t(q ? "hist_none" : "hist_empty")}</p>`;
    return;
  }
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const T = today.getTime(), D = 864e5;
  const groupOf = (at) => at >= T ? "hist_today" : at >= T - D ? "hist_yesterday" : at >= T - 7 * D ? "hist_7" : at >= T - 30 * D ? "hist_30" : "hist_older";
  let last = "", html = "";
  list.forEach((c) => {
    const g = groupOf(c.at);
    if (g !== last) { html += `<p class="hist-group">${t(g)}</p>`; last = g; }
    html += `<div class="hist-item" data-active="${c.id === cur}">
      <a href="#" data-chat="${c.id}" title="${esc(c.title)}">${esc(c.title)}</a>
      <button type="button" class="hist-del" data-del="${c.id}" title="${t("hist_del")}" aria-label="${t("hist_del")}"><i data-lucide="trash-2" class="h-4 w-4"></i></button>
    </div>`;
  });
  $("#hist-list").innerHTML = html;
  lucide.createIcons();
}

function newChat() {
  if (busy) stop();
  cur = null;
  renderThread(); renderList();
  if (mobile()) setHist(false);
  input.focus();
}
function openChat(id) {
  if (!chatOf(id)) return;
  if (busy) stop();
  cur = id;
  renderThread(); renderList();
  if (mobile()) setHist(false);
}
let delTimer = 0;
function deleteChat(btn) {
  // dois cliques: o primeiro pede confirmação (botão fica vermelho por 3 s)
  if (btn.dataset.confirm !== "true") {
    document.querySelectorAll('.hist-del[data-confirm="true"]').forEach((b) => (b.dataset.confirm = "false"));
    btn.dataset.confirm = "true"; btn.title = t("hist_del_confirm");
    clearTimeout(delTimer);
    delTimer = setTimeout(() => { btn.dataset.confirm = "false"; btn.title = t("hist_del"); }, 3000);
    return;
  }
  const id = btn.dataset.del;
  chats = chats.filter((c) => c.id !== id);
  save();
  if (cur === id) newChat(); else renderList();
}

document.querySelectorAll("[data-hist-toggle]").forEach((b) => b.addEventListener("click", () => setHist(hist.dataset.open !== "true")));
$("#hist-backdrop").addEventListener("click", () => setHist(false));
$("#hist-search").addEventListener("input", renderList);
$("#hist-list").addEventListener("click", (e) => {
  const del = e.target.closest("[data-del]");
  if (del) { e.preventDefault(); deleteChat(del); return; }
  const a = e.target.closest("[data-chat]");
  if (a) { e.preventDefault(); openChat(a.dataset.chat); }
});
document.querySelectorAll("[data-new-chat]").forEach((b) => b.addEventListener("click", newChat));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && hist.dataset.open === "true" && mobile()) setHist(false);
});

/* ========================= Caixa de mensagem ========================= */
function autosize() { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 208) + "px"; }
input.addEventListener("input", () => { autosize(); updateSend(); });
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("#composer").requestSubmit(); }
});
$("#composer").addEventListener("submit", (e) => {
  e.preventDefault();
  if (busy) { stop(); return; }
  ask(input.value);
});

// ditado pelo microfone (Web Speech API, quando o navegador tem)
(() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const mic = $("#mic");
  if (!SR) { mic.hidden = true; return; }
  let rec = null;
  mic.addEventListener("click", () => {
    if (rec) { rec.stop(); return; }
    rec = new SR();
    rec.lang = lang === "en" ? "en-US" : "pt-BR";
    rec.interimResults = true;
    const base = input.value.trim();
    rec.onresult = (ev) => {
      input.value = (base ? base + " " : "") + [...ev.results].map((r) => r[0].transcript).join("");
      autosize(); updateSend();
    };
    rec.onend = rec.onerror = () => { rec = null; mic.dataset.on = "false"; };
    rec.start();
    mic.dataset.on = "true";
  });
})();

// cliques dentro da conversa: sugestões, copiar, avaliar, gerar de novo
document.addEventListener("click", async (e) => {
  const askBtn = e.target.closest("[data-ask]");
  if (askBtn) { ask(askBtn.dataset.ask); return; }

  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) { flashCopy(copyBtn, copyBtn.closest(".quote").innerText); return; }

  const act = e.target.closest("[data-act]");
  if (!act) return;
  const msg = act.closest(".flex.gap-4");
  if (act.dataset.act === "copy") flashCopy(act, msg.querySelector(".ai-body").innerText);
  if (act.dataset.act === "good" || act.dataset.act === "bad") {
    const on = act.dataset.on !== "true";
    act.parentElement.querySelectorAll('[data-act="good"],[data-act="bad"]').forEach((b) => (b.dataset.on = "false"));
    act.dataset.on = String(on);
    act.querySelector("svg")?.classList.toggle("fill-current", on);
  }
  if (act.dataset.act === "retry" && !busy) {
    const m = msgs()[+act.dataset.idx];
    if (m?.q) ask(m.q);
  }
});
function flashCopy(btn, text) {
  navigator.clipboard?.writeText(text.trim());
  const old = btn.innerHTML;
  btn.innerHTML = `<i data-lucide="check" class="h-4 w-4 text-emerald-600"></i>`;
  btn.title = t("copied");
  lucide.createIcons();
  setTimeout(() => { btn.innerHTML = old; btn.title = t("copy"); }, 1400);
}

/* ========================= Textos, idioma e tema ========================= */
function renderStatic() {
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", el.title); });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    const active = b.dataset.lang === lang;
    b.className = "lang-btn rounded px-2.5 py-1 transition-colors " + (active ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground");
  });
  $("#hello").textContent = firstName ? t("hello", { name: firstName }) : t("hello_anon");
  $("#chips").innerHTML = suggestions().map((q, i) => `<button type="button" class="chip" data-ask="${esc(q)}"><i data-lucide="${CHIP_ICONS[i]}"></i>${esc(q)}</button>`).join("");
  sendBtn.title = t(busy ? "stop" : "send");
  lucide.createIcons();
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => {
  lang = b.dataset.lang; NeuroStore.setItem("neuroopen-lang", lang); renderStatic(); renderList();
}));
$("#theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  NeuroStore.setItem("neuroopen-theme", dark ? "dark" : "light");
});

save();
renderStatic();
renderThread();
renderList();
autosize();
input.focus();
