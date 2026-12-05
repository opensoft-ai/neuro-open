/* ========================= i18n ========================= */
const I18N = {
  pt: {
    nav_section_main: "Fluxo", nav_section_system: "Sistema", nav_dashboard: "Dashboard", nav_patients: "Pacientes",
    nav_worklist: "Worklist", nav_new: "Novo exame", nav_templates: "Modelos de laudo", nav_phrases: "Modelos de frase", nav_settings: "Configurações", nav_assistant: "Assistente IA",
    theme_toggle: "Alternar tema claro/escuro",
    sub_tpl: "Laudos completos para começar a escrita do laudo a partir de um texto pronto.",
    sub_ph: "Frases prontas, organizadas por categoria, para inserir no laudo enquanto escreve.",
    n_tpl: "{n} modelos", n_tpl1: "1 modelo",
    tab_tpl: "Modelos de laudo", tab_ph: "Modelos de frase", new_tpl: "Novo modelo de laudo", new_ph: "Nova frase",
    search_tpl: "Buscar modelo…", search_ph: "Buscar frase ou categoria…",
    hint_tpl: "Os modelos aparecem em “Aplicar um modelo de laudo”, no editor do laudo, e substituem o texto inteiro.",
    hint_ph: "As frases aparecem em “Inserir frase”, no editor do laudo, e entram onde está o cursor.",
    all_types: "Todos os exames", type_routine: "EEG de rotina", type_prolonged: "EEG prolongado", type_sleep: "EEG com sono", type_video: "Vídeo-EEG",
    builtin: "Padrão", updated: "Editado em {d}", edit: "Editar", duplicate: "Duplicar", delete: "Excluir",
    empty_tpl: "Nenhum modelo encontrado.", empty_ph: "Nenhuma frase encontrada.",
    tm_new: "Novo modelo de laudo", tm_edit: "Editar modelo de laudo", tm_name_ph: "Nome do modelo (ex.: EEG normal em vigília)", tm_type: "Usar em",
    save_tpl: "Salvar modelo", cancel: "Cancelar", close: "Fechar",
    e_name: "Dê um nome ao modelo.", e_body: "Escreva o conteúdo do modelo.",
    pm_new: "Nova frase", pm_edit: "Editar frase", pm_group: "Categoria", pm_group_new: "+ Nova categoria…", pm_group_new_ph: "Nome da nova categoria",
    pm_text: "Frase", pm_text_ph: "Texto que será inserido no laudo…", save_ph: "Salvar frase",
    e_group: "Escolha ou crie uma categoria.", e_text: "Escreva a frase.",
    dm_tpl: "Excluir modelo?", dm_ph: "Excluir frase?", dm_text: "Esta ação não pode ser desfeita.",
    copy: "cópia", toast_tpl: "Modelo “{n}” salvo.", toast_ph: "Frase salva.", toast_del: "Excluído.", toast_dup: "Modelo duplicado.",
    n_ph: "{n} frases", n_ph1: "1 frase",
  },
  en: {
    nav_section_main: "Workflow", nav_section_system: "System", nav_dashboard: "Dashboard", nav_patients: "Patients",
    nav_worklist: "Worklist", nav_new: "New exam", nav_templates: "Report templates", nav_phrases: "Phrase templates", nav_settings: "Settings", nav_assistant: "AI assistant",
    theme_toggle: "Toggle light/dark theme",
    sub_tpl: "Full reports to start writing from ready-made text.",
    sub_ph: "Ready-made phrases, organized by category, to insert into the report as you write.",
    n_tpl: "{n} templates", n_tpl1: "1 template",
    tab_tpl: "Report templates", tab_ph: "Phrase templates", new_tpl: "New report template", new_ph: "New phrase",
    search_tpl: "Search template…", search_ph: "Search phrase or category…",
    hint_tpl: "Templates show up in “Apply a report template” in the report editor and replace the whole text.",
    hint_ph: "Phrases show up in “Insert phrase” in the report editor and go where the cursor is.",
    all_types: "All exams", type_routine: "Routine EEG", type_prolonged: "Prolonged EEG", type_sleep: "Sleep EEG", type_video: "Video-EEG",
    builtin: "Default", updated: "Edited {d}", edit: "Edit", duplicate: "Duplicate", delete: "Delete",
    empty_tpl: "No templates found.", empty_ph: "No phrases found.",
    tm_new: "New report template", tm_edit: "Edit report template", tm_name_ph: "Template name (e.g. Normal awake EEG)", tm_type: "Use for",
    save_tpl: "Save template", cancel: "Cancel", close: "Close",
    e_name: "Give the template a name.", e_body: "Write the template content.",
    pm_new: "New phrase", pm_edit: "Edit phrase", pm_group: "Category", pm_group_new: "+ New category…", pm_group_new_ph: "New category name",
    pm_text: "Phrase", pm_text_ph: "Text to be inserted in the report…", save_ph: "Save phrase",
    e_group: "Choose or create a category.", e_text: "Write the phrase.",
    dm_tpl: "Delete template?", dm_ph: "Delete phrase?", dm_text: "This action can't be undone.",
    copy: "copy", toast_tpl: "Template “{n}” saved.", toast_ph: "Phrase saved.", toast_del: "Deleted.", toast_dup: "Template duplicated.",
    n_ph: "{n} phrases", n_ph1: "1 phrase",
  },
};

/* ========================= Estado ========================= */
const state = { lang: NeuroStore.getItem("neuroopen-lang") || "pt", tab: new URLSearchParams(location.search).get("tab") === "ph" ? "ph" : "tpl", search: "" };
let templates = NeuroData.loadTemplates(state.lang);
let phrases = NeuroData.loadPhrases(state.lang);
const TYPES = ["routine", "prolonged", "sleep", "video"];

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const t = (k, v = {}) => (I18N[state.lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
const locale = () => (state.lang === "pt" ? "pt-BR" : "en-US");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const fmtDate = (ms) => new Intl.DateTimeFormat(locale(), { day: "2-digit", month: "short", year: "numeric" }).format(new Date(ms));
const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html; d.querySelectorAll("h2, h3").forEach((h) => h.remove()); return d.textContent.replace(/\s+/g, " ").trim(); };
const noWs = (x) => x.replace(/\s+/g, "");

/* ========================= Render ========================= */
function renderStatic() {
  document.documentElement.lang = locale();
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  $$("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", el.title); });
  $$(".lang-btn").forEach((b) => {
    b.className = "lang-btn rounded px-2.5 py-1 transition-colors " +
      (b.dataset.lang === state.lang ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground");
  });
  $("#tm-type").innerHTML = `<option value="">${t("all_types")}</option>` + TYPES.map((k) => `<option value="${k}">${t("type_" + k)}</option>`).join("");
}

const actions = (kind, id, dup) => `
  <div class="flex shrink-0 items-center gap-0.5">
    <button class="btn btn-ghost btn-icon text-muted-foreground" data-edit="${kind}:${id}" title="${t("edit")}" aria-label="${t("edit")}"><i data-lucide="pencil" class="h-4 w-4"></i></button>
    ${dup ? `<button class="btn btn-ghost btn-icon text-muted-foreground" data-dup="${id}" title="${t("duplicate")}" aria-label="${t("duplicate")}"><i data-lucide="copy" class="h-4 w-4"></i></button>` : ""}
    <button class="btn btn-ghost btn-icon text-muted-foreground hover:!text-destructive" data-del="${kind}:${id}" title="${t("delete")}" aria-label="${t("delete")}"><i data-lucide="trash-2" class="h-4 w-4"></i></button>
  </div>`;
const empty = (k) => `<div class="px-4 py-16 text-center"><div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground"><i data-lucide="search-x" class="h-5 w-5"></i></div><p class="mt-3 text-sm text-muted-foreground">${t(k)}</p></div>`;

function render() {
  // cada tipo é uma tela própria (/templates e /templates?tab=ph), com seu item na sidebar
  const tpl = state.tab === "tpl";
  $("#page-title").textContent = t(tpl ? "tab_tpl" : "tab_ph");
  $("#page-sub").textContent = t(tpl ? "sub_tpl" : "sub_ph");
  document.title = `${t(tpl ? "tab_tpl" : "tab_ph")} · NeuroOpen`;
  $$("[data-nav-tab]").forEach((a) => (a.dataset.active = String(a.dataset.navTab === state.tab)));
  const n = tpl ? templates.length : phrases.length;
  $("#count").textContent = n === 1 ? t(tpl ? "n_tpl1" : "n_ph1") : t(tpl ? "n_tpl" : "n_ph", { n });
  $("#new-label").textContent = t(state.tab === "tpl" ? "new_tpl" : "new_ph");
  $("#search").placeholder = t(state.tab === "tpl" ? "search_tpl" : "search_ph");
  $("#hint span").textContent = t(state.tab === "tpl" ? "hint_tpl" : "hint_ph");
  const q = norm(state.search.trim());

  if (state.tab === "tpl") {
    const list = templates.filter((x) => !q || norm(x.name).includes(q) || norm(plain(x.html)).includes(q));
    $("#list").innerHTML = list.length ? list.map((x) => `
      <div class="flex cursor-pointer items-center gap-4 border-b border-border px-4 py-3.5 last:border-0 hover:bg-accent/60" data-edit="tpl:${esc(x.id)}">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary"><i data-lucide="file-text" class="h-4 w-4"></i></span>
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-2">
            <p class="truncate font-medium">${esc(x.name)}</p>
            <span class="badge border-border bg-muted text-muted-foreground">${x.type ? t("type_" + x.type) : t("all_types")}</span>
          </div>
        </div>
        <span class="hidden shrink-0 text-xs text-muted-foreground md:block">${x.updatedAt ? t("updated", { d: fmtDate(x.updatedAt) }) : t("builtin")}</span>
        ${actions("tpl", esc(x.id), true)}
      </div>`).join("") : empty("empty_tpl");
  } else {
    const list = phrases.filter((p) => !q || norm(p.text).includes(q) || norm(p.group).includes(q));
    const groups = {};
    list.forEach((p) => (groups[p.group] ||= []).push(p));
    $("#list").innerHTML = list.length ? Object.entries(groups).map(([g, items]) => `
      <div class="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2">
        <p class="text-xs font-semibold uppercase tracking-wide text-muted-foreground">${esc(g)}</p>
        <span class="text-xs text-muted-foreground">${items.length === 1 ? t("n_ph1") : t("n_ph", { n: items.length })}</span>
      </div>
      ${items.map((p) => `
        <div class="flex cursor-pointer items-center gap-4 border-b border-border px-4 py-3 last:border-0 hover:bg-accent/60" data-edit="ph:${esc(p.id)}">
          <i data-lucide="text-quote" class="h-4 w-4 shrink-0 text-muted-foreground"></i>
          <p class="min-w-0 flex-1 text-sm">${esc(p.text)}</p>
          ${actions("ph", esc(p.id), false)}
        </div>`).join("")}`).join("") : empty("empty_ph");
  }
  lucide.createIcons();
}

/* ========================= Modal: modelo de laudo ========================= */
const quill = new Quill("#tm-editor", { theme: "snow", modules: { toolbar: "#tm-toolbar" } });
let editingTpl = null;
const skeletonLen = () => noWs((() => { const d = document.createElement("div"); d.innerHTML = NeuroData.skeletonHtml(state.lang); return d.textContent; })()).length;

function openTpl(id) {
  const x = templates.find((y) => y.id === id);
  editingTpl = x ? x.id : null;
  $("#tm-title").textContent = t(x ? "tm_edit" : "tm_new");
  $("#tm-name").value = x ? x.name : "";
  $("#tm-type").value = x ? x.type || "" : "";
  quill.clipboard.dangerouslyPasteHTML(x ? x.html : NeuroData.skeletonHtml(state.lang), "silent");
  quill.history.clear();
  $("#tm-err").textContent = ""; $("#tm-name").dataset.invalid = "false";
  show("#tm");
  setTimeout(() => (x ? quill.focus() : $("#tm-name").focus()), 0);
}
function saveTpl() {
  const name = $("#tm-name").value.trim().replace(/\s+/g, " ");
  const err = !name ? "e_name" : noWs(quill.getText()).length - skeletonLen() < 15 ? "e_body" : "";
  $("#tm-err").textContent = err ? t(err) : "";
  $("#tm-name").dataset.invalid = err === "e_name";
  if (err) { (err === "e_name" ? $("#tm-name") : quill).focus(); return; }
  const rec = { id: editingTpl || "tpl-" + Date.now(), name, type: $("#tm-type").value, builtin: false, updatedAt: Date.now(),
                html: quill.getSemanticHTML().replace(/&nbsp;/g, " ") };
  const i = templates.findIndex((y) => y.id === rec.id);
  if (i >= 0) templates[i] = rec; else templates.unshift(rec);
  NeuroData.saveTemplates(templates);
  hide("#tm"); render(); toast(t("toast_tpl", { n: name }), "check");
}

/* ========================= Modal: modelo de frase ========================= */
let editingPh = null;
function openPh(id) {
  const p = phrases.find((y) => y.id === id);
  editingPh = p ? p.id : null;
  $("#pm-title").textContent = t(p ? "pm_edit" : "pm_new");
  const groups = [...new Set(phrases.map((y) => y.group))];
  $("#pm-group").innerHTML = groups.map((g) => `<option value="${esc(g)}">${esc(g)}</option>`).join("") + `<option value="__new">${t("pm_group_new")}</option>`;
  $("#pm-group").value = p ? p.group : groups[0] || "__new";
  $("#pm-group-new").value = "";
  $("#pm-text").value = p ? p.text : "";
  syncPh(); setErr("group", ""); setErr("text", "");
  show("#pm");
  setTimeout(() => $("#pm-text").focus(), 0);
}
function syncPh() {
  $("#pm-group-new").classList.toggle("hidden", $("#pm-group").value !== "__new");
  $("#pm-count").textContent = `${$("#pm-text").value.length}/500`;
}
const setErr = (k, m) => { $(`[data-err="${k}"]`).textContent = m ? t(m) : ""; };
function savePh() {
  const sel = $("#pm-group").value;
  const group = (sel === "__new" ? $("#pm-group-new").value : sel).trim().replace(/\s+/g, " ");
  const text = $("#pm-text").value.trim().replace(/\s+/g, " ");
  setErr("group", group ? "" : "e_group"); setErr("text", text.length >= 5 ? "" : "e_text");
  if (!group || text.length < 5) return;
  const rec = { id: editingPh || "ph-" + Date.now(), group, text };
  const i = phrases.findIndex((y) => y.id === rec.id);
  if (i >= 0) phrases[i] = rec; else {
    // nova frase entra no fim da sua categoria
    const last = phrases.map((y) => y.group).lastIndexOf(group);
    phrases.splice(last >= 0 ? last + 1 : phrases.length, 0, rec);
  }
  NeuroData.savePhrases(phrases);
  hide("#pm"); render(); toast(t("toast_ph"), "check");
}

/* ========================= Excluir ========================= */
let pendingDel = null;
function askDelete(kind, id) {
  pendingDel = { kind, id };
  const item = kind === "tpl" ? templates.find((x) => x.id === id) : phrases.find((x) => x.id === id);
  $("#dm-title").textContent = t(kind === "tpl" ? "dm_tpl" : "dm_ph");
  $("#dm-name").textContent = kind === "tpl" ? item.name : item.text;
  show("#dm");
}
function doDelete() {
  const { kind, id } = pendingDel;
  // exclusão lógica: o item vai com deletedAt e some das listas
  const gone = (list) => [...list.filter((x) => x.id !== id), { ...list.find((x) => x.id === id), deletedAt: Date.now() }];
  if (kind === "tpl") { NeuroData.saveTemplates(gone(templates)); templates = templates.filter((x) => x.id !== id); }
  else { NeuroData.savePhrases(gone(phrases)); phrases = phrases.filter((x) => x.id !== id); }
  hide("#dm"); render(); toast(t("toast_del"), "trash-2");
}

/* ========================= Utilidades de UI ========================= */
const show = (s) => { $(s).classList.replace("hidden", "flex"); lucide.createIcons(); };
const hide = (s) => $(s).classList.replace("flex", "hidden");
function toast(msg, icon = "info") {
  const el = document.createElement("div");
  el.className = "card flex items-center gap-3 px-4 py-3 text-sm shadow-lg transition-all duration-300 translate-y-2 opacity-0";
  el.innerHTML = `<i data-lucide="${icon}" class="h-4 w-4 text-primary"></i><span>${esc(msg)}</span>`;
  $("#toasts").appendChild(el); lucide.createIcons();
  requestAnimationFrame(() => el.classList.remove("translate-y-2", "opacity-0"));
  setTimeout(() => { el.classList.add("opacity-0"); setTimeout(() => el.remove(), 300); }, 2600);
}

/* ========================= Eventos ========================= */
$("#search").addEventListener("input", (e) => { state.search = e.target.value; render(); });
$("#new-btn").addEventListener("click", () => (state.tab === "tpl" ? openTpl(null) : openPh(null)));
$("#tm-save").addEventListener("click", saveTpl);
$("#tm-name").addEventListener("input", () => { $("#tm-err").textContent = ""; $("#tm-name").dataset.invalid = "false"; });
$("#pm-save").addEventListener("click", savePh);
$("#pm-group").addEventListener("change", () => { syncPh(); setErr("group", ""); if ($("#pm-group").value === "__new") $("#pm-group-new").focus(); });
$("#pm-text").addEventListener("input", () => { syncPh(); setErr("text", ""); });
$("#dm-ok").addEventListener("click", doDelete);
["#tm", "#pm", "#dm"].forEach((s) => $(s).addEventListener("mousedown", (e) => { if (e.target === e.currentTarget) hide(s); }));

document.addEventListener("click", (e) => {
  const lang = e.target.closest("[data-lang]");
  if (lang) {
    state.lang = lang.dataset.lang; NeuroStore.setItem("neuroopen-lang", state.lang);
    templates = NeuroData.loadTemplates(state.lang); phrases = NeuroData.loadPhrases(state.lang);
    renderStatic(); render(); return;
  }
  const close = e.target.closest("[data-close]");
  if (close) { hide("#" + close.closest(".fixed").id); return; }
  const del = e.target.closest("[data-del]");
  if (del) { const [k, id] = del.dataset.del.split(/:(.*)/); askDelete(k, id); return; }
  const dup = e.target.closest("[data-dup]");
  if (dup) {
    const x = templates.find((y) => y.id === dup.dataset.dup);
    const copy = { ...x, id: "tpl-" + Date.now(), name: `${x.name} (${t("copy")})`, builtin: false, updatedAt: Date.now() };
    templates.splice(templates.indexOf(x) + 1, 0, copy);
    NeuroData.saveTemplates(templates); render(); toast(t("toast_dup"), "copy"); return;
  }
  const ed = e.target.closest("[data-edit]");
  if (ed && !e.target.closest("#tm, #pm, #dm")) { const [k, id] = ed.dataset.edit.split(/:(.*)/); k === "tpl" ? openTpl(id) : openPh(id); }
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const open = ["#dm", "#pm", "#tm"].find((s) => $(s).classList.contains("flex"));
  if (open) hide(open);
});
$("#theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  NeuroStore.setItem("neuroopen-theme", dark ? "dark" : "light");
});

renderStatic(); render();
