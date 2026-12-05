/* ========================= i18n ========================= */
const I18N = {
  pt: {
    nav_section_main: "Fluxo", nav_section_system: "Sistema", nav_dashboard: "Dashboard", nav_patients: "Pacientes", nav_worklist: "Worklist", nav_new: "Novo exame",
    nav_templates: "Modelos de laudo", nav_phrases: "Modelos de frase", nav_settings: "Configurações", nav_assistant: "Assistente IA", theme_toggle: "Alternar tema claro/escuro",
    title: "Configurações", subtitle: "Seu perfil profissional, os dados da clínica que saem no laudo e quem tem acesso ao sistema.",
    tab_profile: "Meu perfil", tab_clinic: "Clínica e laudo", tab_users: "Usuários e perfis",
    profile_only_doctor: "O perfil profissional é só para médicos. Entre com um usuário médico para editar CRM, RQE e assinatura.",
    pro_data: "Dados profissionais", pro_data_desc: "Aparecem no rodapé de todo laudo que você assinar.",
    p_name: "Nome", p_name_hint: "O nome vem do cadastro do usuário. Peça ao coordenador para alterar.",
    p_crm: "CRM principal (número)", crm_other: "Outros CRMs", crm_other_desc: "Inscrições em outros estados. O CRM principal é o que aparece no laudo.",
    crm_add: "Adicionar CRM", crm_make_main: "Tornar principal", crm_remove: "Remover", p_specialty: "Especialidade", p_area: "Área de atuação",
    rqe_hint: "O RQE (Registro de Qualificação de Especialista) é exigido pelo CFM sempre que o médico divulga uma especialidade. Sem RQE, o laudo mostra apenas o CRM.",
    sig_title: "Imagem da assinatura", sig_desc: "Vai acima do seu nome no laudo. É só a imagem: a validade jurídica vem da assinatura eletrônica com certificado digital.",
    sig_draw: "Desenhar", sig_upload: "Enviar imagem", sig_clear: "Limpar", sig_use: "Usar este desenho",
    sig_upload_hint: "PNG ou JPG, de preferência com fundo transparente", sig_current: "Assinatura atual",
    sig_none: "Nenhuma imagem. O laudo mostra seu nome em letra cursiva.", sig_set: "Imagem pronta. Salve para aplicar.", sig_saved: "Em uso nos próximos laudos.",
    sig_empty: "Desenhe sua assinatura antes de usar.",
    preview_sig: "Prévia do rodapé do laudo", preview_sig_hint: "Laudos já assinados mantêm os dados da época da assinatura.",
    err_crm: "Informe o número do CRM.", profile_saved: "Perfil salvo.",
    admin_only: "Só o médico coordenador pode alterar esta área. Você está vendo em modo leitura.",
    clinic_data: "Dados da clínica", c_name: "Nome da clínica", c_legal: "Razão social", c_address: "Endereço", c_city: "Cidade", c_phone: "Telefone",
    err_c_name: "Informe o nome da clínica.",
    director_title: "Responsável técnico", director_desc: "Médico responsável técnico pela clínica perante o CRM. Pode aparecer no cabeçalho do laudo.",
    header_title: "Cabeçalho e rodapé do laudo", logo: "Logo", change: "Trocar", logo_hint: "PNG, JPG ou SVG, até 1 MB. Também aparece no menu lateral e na tela de login. Sem logo, fica o do NeuroOpen.", logo_big: "A imagem passa de 1 MB.",
    color: "Cor de destaque", footer_note: "Texto do rodapé", show_qr: "Mostrar QR code de verificação", show_director: "Mostrar o responsável técnico no cabeçalho",
    reset: "Restaurar padrão", clinic_saved: "Dados da clínica salvos.", clinic_reset: "Padrão restaurado. Salve para aplicar.",
    preview_header: "Prévia do laudo",
    u_search: "Buscar por nome ou e-mail", u_all: "Todos os perfis", u_new: "Novo usuário",
    u_user: "Usuário", u_role: "Perfil", u_status: "Situação", u_last: "Último acesso", u_active: "Ativo", u_inactive: "Inativo", u_admin: "Coordenador",
    u_edit: "Editar", u_empty: "Nenhum usuário encontrado.", u_new_title: "Novo usuário", u_edit_title: "Editar usuário",
    m_admin: "Médico coordenador", m_admin_desc: "Redistribui exames entre os médicos, altera os dados da clínica e gerencia os usuários.",
    m_active: "Usuário ativo", u_resident: "Residente", m_resident: "Médico residente",
    m_resident_desc: "Escreve laudos, mas só libera depois da revisão e assinatura do preceptor.", m_supervisor: "Preceptor", m_password: "Senha provisória", m_password_hint: "Mínimo de 8 caracteres. Ao editar, preencha só para redefinir a senha.", err_m_password: "A senha precisa ter pelo menos 8 caracteres.",
    err_m_name: "Informe o nome.", err_m_email: "Informe um e-mail válido.", err_m_dup: "Já existe um usuário com este e-mail.",
    user_saved: "Usuário salvo.", user_invited: "Usuário criado. Convite enviado para {email}.",
    perm_title: "O que cada perfil pode fazer", perm_desc: "Os perfis vêm prontos. O médico coordenador tem tudo o que o médico tem e também redistribui exames e administra a clínica.",
    perm_exams: "Cadastrar exames", perm_patients: "Cadastrar pacientes", perm_worklist: "Ver a worklist", perm_viewer: "Abrir o traçado", perm_marks: "Marcar eventos no traçado",
    perm_report: "Escrever laudos", perm_sign: "Assinar e liberar laudos", perm_templates: "Gerenciar modelos", perm_share: "Compartilhar laudos liberados",
    perm_clinic: "Alterar dados da clínica", perm_users: "Gerenciar usuários", perm_log: "Ver o log do exame", perm_assign: "Redistribuir exames", r_coordinator: "Coordenador",
    tab_api: "Integrações", change_password: "Alterar senha", tk_title: "Tokens da API pública", tk_desc: "Cada sistema externo usa o próprio token. O token é mostrado uma única vez, na criação.", tk_docs: "Ver a documentação da API",
    tk_new: "Novo token", tk_name: "Nome", tk_name_ph: "Ex.: Agenda da clínica", tk_duration: "Validade", tk_3m: "3 meses", tk_1y: "1 ano", tk_never: "Sem prazo",
    tk_create: "Criar token", tk_created: "Token criado", tk_once: "Copie e guarde agora em local seguro. Por segurança, ele não será mostrado de novo.", tk_copy: "Copiar", tk_copied: "Token copiado.", tk_done: "Concluir",
    tk_expires: "Validade", tk_last: "Último uso", tk_by: "criado por {name}", tk_active: "Ativo", tk_inactive: "Desativado", tk_expired: "Vencido",
    tk_off: "Desativar", tk_on: "Reativar", tk_confirm_off: "Desativar este token? Os sistemas que usam ele param de funcionar na hora.", tk_empty: "Nenhum token criado.", tk_loading: "Carregando…",
    tk_error: "Não foi possível carregar os tokens.", tk_saved: "Token atualizado.", err_tk_name: "Informe um nome com pelo menos 2 caracteres.", perm_api: "Gerenciar tokens da API",
    save: "Salvar", cancel: "Cancelar", remove: "Remover", just_now: "agora", min_ago: "há {n} min", h_ago: "há {n} h", d_ago: "há {n} dias",
    signed_digital: "Assinado eletronicamente em {date}", verify: "Verificação: {code}", director: "Responsável técnico", sample_text: "Corpo do laudo…",
    report_title: "Laudo de Eletroencefalograma",
  },
  en: {
    nav_section_main: "Workflow", nav_section_system: "System", nav_dashboard: "Dashboard", nav_patients: "Patients", nav_worklist: "Worklist", nav_new: "New exam",
    nav_templates: "Report templates", nav_phrases: "Phrase templates", nav_settings: "Settings", nav_assistant: "AI assistant", theme_toggle: "Toggle light/dark theme",
    title: "Settings", subtitle: "Your professional profile, the clinic details printed on reports and who can access the system.",
    tab_profile: "My profile", tab_clinic: "Clinic and report", tab_users: "Users and roles",
    profile_only_doctor: "The professional profile is for physicians only. Sign in as a physician to edit license, specialty and signature.",
    pro_data: "Professional details", pro_data_desc: "Printed in the footer of every report you sign.",
    p_name: "Name", p_name_hint: "The name comes from the user account. Ask the coordinator to change it.",
    p_crm: "Main CRM (license no.)", crm_other: "Other CRMs", crm_other_desc: "Licenses in other states. The main CRM is the one shown on reports.",
    crm_add: "Add CRM", crm_make_main: "Make main", crm_remove: "Remove", p_specialty: "Specialty", p_area: "Practice area",
    rqe_hint: "The RQE (specialist registration) is required by Brazil's Federal Council of Medicine whenever a physician advertises a specialty. Without it, the report shows only the license number.",
    sig_title: "Signature image", sig_desc: "Placed above your name on the report. It is only an image: legal validity comes from the electronic signature with a digital certificate.",
    sig_draw: "Draw", sig_upload: "Upload image", sig_clear: "Clear", sig_use: "Use this drawing",
    sig_upload_hint: "PNG or JPG, ideally with a transparent background", sig_current: "Current signature",
    sig_none: "No image. The report shows your name in cursive.", sig_set: "Image ready. Save to apply.", sig_saved: "Used on upcoming reports.",
    sig_empty: "Draw your signature first.",
    preview_sig: "Report footer preview", preview_sig_hint: "Reports already signed keep the details from the time of signing.",
    err_crm: "Enter your license number.", profile_saved: "Profile saved.",
    admin_only: "Only the coordinating physician can change this area. You are viewing it read-only.",
    clinic_data: "Clinic details", c_name: "Clinic name", c_legal: "Legal name", c_address: "Address", c_city: "City", c_phone: "Phone",
    err_c_name: "Enter the clinic name.",
    director_title: "Medical director", director_desc: "Physician legally responsible for the clinic. May appear in the report header.",
    header_title: "Report header and footer", logo: "Logo", change: "Change", logo_hint: "PNG, JPG or SVG, up to 1 MB. Also shown in the side menu and on the sign-in page. Without a logo, the NeuroOpen logo is used.", logo_big: "The image is over 1 MB.",
    color: "Accent color", footer_note: "Footer text", show_qr: "Show verification QR code", show_director: "Show the medical director in the header",
    reset: "Restore defaults", clinic_saved: "Clinic details saved.", clinic_reset: "Defaults restored. Save to apply.",
    preview_header: "Report preview",
    u_search: "Search by name or e-mail", u_all: "All roles", u_new: "New user",
    u_user: "User", u_role: "Role", u_status: "Status", u_last: "Last access", u_active: "Active", u_inactive: "Inactive", u_admin: "Coordinator",
    u_edit: "Edit", u_empty: "No users found.", u_new_title: "New user", u_edit_title: "Edit user",
    m_admin: "Coordinating physician", m_admin_desc: "Reassigns exams between physicians, changes clinic details and manages users.",
    m_active: "Active user", u_resident: "Resident", m_resident: "Resident physician",
    m_resident_desc: "Writes reports, but they are released only after the supervisor reviews and signs.", m_supervisor: "Supervisor", m_password: "Temporary password", m_password_hint: "At least 8 characters. When editing, fill in only to reset the password.", err_m_password: "The password needs at least 8 characters.",
    err_m_name: "Enter the name.", err_m_email: "Enter a valid e-mail.", err_m_dup: "A user with this e-mail already exists.",
    user_saved: "User saved.", user_invited: "User created. Invitation sent to {email}.",
    perm_title: "What each role can do", perm_desc: "Roles are predefined. The coordinating physician has every physician permission and also reassigns exams and manages the clinic.",
    perm_exams: "Register exams", perm_patients: "Register patients", perm_worklist: "View the worklist", perm_viewer: "Open the trace", perm_marks: "Mark events on the trace",
    perm_report: "Write reports", perm_sign: "Sign and release reports", perm_templates: "Manage templates", perm_share: "Share released reports",
    perm_clinic: "Change clinic details", perm_users: "Manage users", perm_log: "View the exam log", perm_assign: "Reassign exams", r_coordinator: "Coordinator",
    tab_api: "Integrations", change_password: "Change password", tk_title: "Public API tokens", tk_desc: "Each external system uses its own token. The token is shown only once, when it is created.", tk_docs: "See the API documentation",
    tk_new: "New token", tk_name: "Name", tk_name_ph: "E.g. Clinic scheduling", tk_duration: "Valid for", tk_3m: "3 months", tk_1y: "1 year", tk_never: "No expiry",
    tk_create: "Create token", tk_created: "Token created", tk_once: "Copy it now and keep it somewhere safe. For security, it will not be shown again.", tk_copy: "Copy", tk_copied: "Token copied.", tk_done: "Done",
    tk_expires: "Expires", tk_last: "Last used", tk_by: "created by {name}", tk_active: "Active", tk_inactive: "Deactivated", tk_expired: "Expired",
    tk_off: "Deactivate", tk_on: "Reactivate", tk_confirm_off: "Deactivate this token? Systems using it stop working immediately.", tk_empty: "No tokens yet.", tk_loading: "Loading…",
    tk_error: "Could not load the tokens.", tk_saved: "Token updated.", err_tk_name: "Enter a name with at least 2 characters.", perm_api: "Manage API tokens",
    save: "Save", cancel: "Cancel", remove: "Remove", just_now: "just now", min_ago: "{n} min ago", h_ago: "{n} h ago", d_ago: "{n} days ago",
    signed_digital: "Electronically signed on {date}", verify: "Verification: {code}", director: "Medical director", sample_text: "Report body…",
    report_title: "Electroencephalogram Report",
  },
};

/* ========================= Estado ========================= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
let lang = NeuroStore.getItem("neuroopen-lang") || "pt";
const t = (k, v = {}) => (I18N[lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
const locale = () => (lang === "pt" ? "pt-BR" : "en-US");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDateTime = (ms) => new Intl.DateTimeFormat(locale(), { dateStyle: "medium", timeStyle: "short" }).format(new Date(ms));
const ago = (ms) => {
  const m = Math.round((Date.now() - ms) / 60000);
  if (m < 1) return t("just_now"); if (m < 60) return t("min_ago", { n: m });
  if (m < 1440) return t("h_ago", { n: Math.round(m / 60) }); return t("d_ago", { n: Math.round(m / 1440) });
};

const me = NeuroSession.user() || { profile: "doctor", name: "Dra. Helena Prado" };
const isDoctor = me.profile === "doctor";
let users = NeuroData.loadUsers();
// não há perfil de administrador: o médico coordenador administra a clínica e os usuários
const isAdmin = () => !!users.find((u) => u.name === me.name && u.coordinator && u.active);

let profile = isDoctor ? NeuroData.loadDoctor(me.name) : null;
if (profile) profile.otherCrms ??= [];
let clinic = NeuroData.loadClinic();
let tab = (location.hash || "").slice(1) || (isDoctor ? "perfil" : "clinica");
let sigMode = "draw";
let userFilter = { q: "", role: "" };
let editing = null;
let errors = {};
const SWATCHES = ["#1d64d8", "#0f766e", "#7c3aed", "#be123c", "#b45309", "#334155"];

/* ========================= Perfil ========================= */
function readProfile() {
  if (!profile) return;
  profile.crmNumber = $("#p-crm").value.replace(/\D/g, "");
  profile.crmUf = $("#p-uf").value;
  profile.rqe = $("#p-rqe").value.replace(/\D/g, "");
  profile.specialty = $("#p-spec").value.trim();
  profile.area = $("#p-area").value.trim();
  profile.otherCrms = $$("[data-crm-row]").map((row) => ({
    number: row.querySelector("[data-crm=number]").value.replace(/\D/g, ""),
    uf: row.querySelector("[data-crm=uf]").value,
    rqe: row.querySelector("[data-crm=rqe]").value.replace(/\D/g, ""),
  }));
}
function renderCrms() {
  if (!profile) return;
  const ufs = (uf) => NeuroData.UFS.map((u) => `<option ${u === uf ? "selected" : ""}>${u}</option>`).join("");
  $("#crm-list").innerHTML = profile.otherCrms.map((c, i) => `
    <div class="flex items-center gap-2" data-crm-row>
      <input class="input flex-3" inputmode="numeric" placeholder="000000" aria-label="CRM" data-crm="number" value="${esc(c.number)}" />
      <span class="relative block flex-1"><select class="select" aria-label="UF" data-crm="uf">${ufs(c.uf)}</select><i data-lucide="chevron-down" class="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"></i></span>
      <input class="input flex-2" inputmode="numeric" placeholder="RQE" aria-label="RQE" data-crm="rqe" value="${esc(c.rqe)}" />
      <button type="button" class="btn btn-ghost btn-icon shrink-0" data-crm-main="${i}" title="${t("crm_make_main")}" aria-label="${t("crm_make_main")}"><i data-lucide="star" class="h-4 w-4"></i></button>
      <button type="button" class="btn btn-ghost btn-icon shrink-0 text-muted-foreground" data-crm-del="${i}" title="${t("crm_remove")}" aria-label="${t("crm_remove")}"><i data-lucide="trash-2" class="h-4 w-4"></i></button>
    </div>`).join("");
  lucide.createIcons();
}
function makeMainCrm(i) {
  readProfile();
  const other = profile.otherCrms[i];
  profile.otherCrms[i] = { number: profile.crmNumber, uf: profile.crmUf, rqe: profile.rqe };
  Object.assign(profile, { crmNumber: other.number, crmUf: other.uf, rqe: other.rqe });
  $("#p-crm").value = profile.crmNumber; $("#p-uf").value = profile.crmUf; $("#p-rqe").value = profile.rqe;
  renderCrms(); renderProfilePreview();
}
function fillProfile() {
  $("#profile-locked").classList.toggle("hidden", isDoctor); $("#profile-locked").classList.toggle("flex", !isDoctor);
  $("#profile-form").classList.toggle("hidden", !isDoctor);
  if (!profile) return;
  $("#p-name").value = profile.name;
  $("#p-crm").value = profile.crmNumber; $("#p-uf").value = profile.crmUf; $("#p-rqe").value = profile.rqe;
  $("#p-spec").value = profile.specialty; $("#p-area").value = profile.area;
  renderCrms();
}
function renderSig(saved = true) {
  if (!profile) return;
  $("#sig-current").innerHTML = profile.signature
    ? `<img src="${esc(profile.signature)}" alt="" class="max-h-14 max-w-[150px] object-contain" />`
    : `<span class="font-serif text-sm italic text-slate-400">${esc(profile.name)}</span>`;
  $("#sig-status").textContent = !profile.signature ? t("sig_none") : saved ? t("sig_saved") : t("sig_set");
  $$("[data-sigmode]").forEach((b) => (b.dataset.on = b.dataset.sigmode === sigMode));
  $$("[data-sigpanel]").forEach((p) => p.classList.toggle("hidden", p.dataset.sigpanel !== sigMode));
}
function signatureBlock(d, color, compact = false) {
  return `
    <div class="${compact ? "w-36 shrink-0" : "w-60"} text-center">
      ${d.signature ? `<img src="${esc(d.signature)}" alt="" class="mx-auto ${compact ? "h-8" : "h-14"} max-w-full object-contain" />`
                    : `<p class="font-serif ${compact ? "text-sm" : "text-xl"} italic" style="color:${esc(color)}">${esc(d.name)}</p>`}
      <div class="mt-1 border-t border-slate-300 pt-1 ${compact ? "text-[7px]" : "text-[11px]"} leading-snug text-slate-600">
        <p class="font-semibold text-slate-800">${esc(d.name)}</p>
        <p>${esc([NeuroData.crmOf(d), d.rqe && `RQE ${d.rqe}`].filter(Boolean).join(" · ")) || "—"}</p>
        ${d.specialty ? `<p>${esc(d.specialty)}${d.area ? ` · ${esc(d.area)}` : ""}</p>` : ""}
      </div>
    </div>`;
}
function renderProfilePreview() {
  if (!profile) return;
  readProfile();
  $("#profile-preview").innerHTML = `
    <div class="space-y-1.5 text-[10px] text-slate-300"><div class="h-2 w-full rounded bg-slate-100"></div><div class="h-2 w-5/6 rounded bg-slate-100"></div><div class="h-2 w-2/3 rounded bg-slate-100"></div></div>
    <div class="mt-8 flex justify-center">${signatureBlock(profile, clinic.color)}</div>`;
}

/* Desenho da assinatura no canvas */
const canvas = $("#sig-canvas"), ctx = canvas.getContext("2d");
let drawing = false, drawn = false;
function fitCanvas() {
  const r = canvas.getBoundingClientRect(); if (!r.width) return;
  canvas.width = r.width * devicePixelRatio; canvas.height = r.height * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#0f172a";
  drawn = false;
}
const pos = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
canvas.addEventListener("pointerdown", (e) => { drawing = true; canvas.setPointerCapture(e.pointerId); ctx.beginPath(); ctx.moveTo(...pos(e)); });
canvas.addEventListener("pointermove", (e) => { if (!drawing) return; ctx.lineTo(...pos(e)); ctx.stroke(); drawn = true; });
canvas.addEventListener("pointerup", () => (drawing = false));
/** Recorta o desenho ao redor do traço, para a imagem não ficar com sobra branca. */
function canvasToPng() {
  const { width: w, height: h } = canvas, data = ctx.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const pad = 8 * devicePixelRatio, out = document.createElement("canvas");
  out.width = x1 - x0 + pad * 2; out.height = y1 - y0 + pad * 2;
  out.getContext("2d").drawImage(canvas, x0 - pad, y0 - pad, out.width, out.height, 0, 0, out.width, out.height);
  return out.toDataURL("image/png");
}

/* ========================= Clínica ========================= */
function fillClinic() {
  $$("[data-c]").forEach((el) => (el.value = clinic[el.dataset.c] ?? ""));
  $("#c-dir").value = clinic.director?.name || ""; $("#c-dircrm").value = clinic.director?.crm || "";
  $("#c-color").value = clinic.color; $("#c-qr").checked = clinic.showQr; $("#c-showdir").checked = clinic.showDirector;
  renderLogo();
}
function readClinic() {
  $$("[data-c]").forEach((el) => (clinic[el.dataset.c] = el.value.trim()));
  clinic.director = { name: $("#c-dir").value.trim(), crm: $("#c-dircrm").value.trim() };
  clinic.color = $("#c-color").value; clinic.showQr = $("#c-qr").checked; clinic.showDirector = $("#c-showdir").checked;
}
function renderLogo() {
  $("#logo-box").innerHTML = clinic.logo
    ? `<img src="${esc(clinic.logo)}" alt="" class="max-h-20 max-w-[140px] object-contain" />`
    : `<div class="flex h-12 w-12 items-center justify-center rounded-lg text-white" style="background:${esc(clinic.color)}"><i data-lucide="brain" class="h-6 w-6"></i></div>`;
  $("#swatches").innerHTML = SWATCHES.map((c) => `<button type="button" class="h-7 w-7 rounded-full ring-offset-2 ring-offset-card ${c === clinic.color ? "ring-2 ring-ring" : ""}" style="background:${c}" data-swatch="${c}" aria-label="${c}"></button>`).join("");
  lucide.createIcons();
}
function renderClinicPreview() {
  readClinic();
  const c = clinic, d = profile || NeuroData.loadDoctor("Dra. Helena Prado");
  $("#clinic-preview").innerHTML = `
    <article class="mx-auto flex aspect-[210/297] w-full flex-col bg-white p-6 text-slate-900 shadow-md ring-1 ring-slate-200">
      <header class="flex items-start justify-between gap-3 border-b-2 pb-3" style="border-color:${esc(c.color)}">
        <div class="flex items-center gap-2.5">
          ${c.logo ? `<img src="${esc(c.logo)}" alt="" class="h-9 max-w-[90px] object-contain" />`
                   : `<div class="flex h-8 w-8 items-center justify-center rounded-md text-white" style="background:${esc(c.color)}"><i data-lucide="brain" class="h-4 w-4"></i></div>`}
          <div class="leading-tight">
            <p class="text-[11px] font-semibold">${esc(c.name || "—")}</p>
            <p class="text-[8px] text-slate-500">${esc([c.address, [c.city, c.uf].filter(Boolean).join(" · "), c.phone].filter(Boolean).join(" · "))}</p>
            <p class="text-[7px] text-slate-400">${esc([c.cnpj && `CNPJ ${c.cnpj}`, c.cnes && `CNES ${c.cnes}`].filter(Boolean).join(" · "))}</p>
          </div>
        </div>
        <div class="text-right text-[8px] text-slate-500"><p class="font-mono">EX-2501</p>
          ${c.showDirector && c.director?.name ? `<p class="mt-0.5 text-[7px]">${t("director")}: ${esc([c.director.name, c.director.crm].filter(Boolean).join(" · "))}</p>` : ""}</div>
      </header>
      <p class="mt-4 text-center text-[11px] font-semibold">${t("report_title")}</p>
      <div class="mt-3 h-10 rounded bg-slate-50"></div>
      <div class="mt-3 space-y-1.5"><div class="h-1.5 rounded bg-slate-100"></div><div class="h-1.5 w-11/12 rounded bg-slate-100"></div><div class="h-1.5 w-4/5 rounded bg-slate-100"></div><div class="h-1.5 w-2/3 rounded bg-slate-100"></div></div>
      <footer class="mt-auto flex items-end justify-between gap-3">
        <div class="flex items-end gap-2">
          ${c.showQr ? `<div class="grid h-10 w-10 shrink-0 grid-cols-5 gap-px bg-white p-0.5 ring-1 ring-slate-200">${Array.from({ length: 25 }, (_, i) => `<span class="${[0,1,2,4,5,7,10,12,14,16,18,20,21,22,24,9,13].includes(i) ? "bg-slate-800" : ""}"></span>`).join("")}</div>` : ""}
          <div class="max-w-[170px] text-[7px] leading-snug text-slate-400"><p>${t("signed_digital", { date: fmtDateTime(Date.now()) })}</p><p class="font-mono">${t("verify", { code: "9F2C-4E81" })}</p>${c.footerNote ? `<p class="mt-0.5">${esc(c.footerNote)}</p>` : ""}</div>
        </div>
        ${signatureBlock(d, c.color, true)}
      </footer>
    </article>`;
  lucide.createIcons();
}

/* ========================= Usuários ========================= */
const ROLE_BADGE = {
  violet: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300",
  blue: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300",
  amber: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300",
};
const roleBadge = (r) => `<span class="badge ${ROLE_BADGE[NeuroData.ROLES[r].color]}">${NeuroData.ROLES[r][lang]}</span>`;
const initials = (n) => n.replace(/^(Dra?\.)\s*/, "").split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

function renderUsers() {
  $("#u-role-filter").innerHTML = `<option value="">${t("u_all")}</option>` +
    Object.keys(NeuroData.ROLES).map((r) => `<option value="${r}" ${r === userFilter.role ? "selected" : ""}>${NeuroData.ROLES[r][lang]}</option>`).join("");
  const q = userFilter.q.toLowerCase();
  const list = users.filter((u) => (!userFilter.role || u.role === userFilter.role) && (!q || (u.name + " " + u.email).toLowerCase().includes(q)));
  const admin = isAdmin();
  $("#u-rows").innerHTML = list.length ? list.map((u) => `
    <tr class="border-b border-border last:border-0 ${u.active ? "" : "opacity-60"}">
      <td class="px-4 py-3">
        <div class="flex items-center gap-3">
          <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary">${esc(initials(u.name))}</div>
          <div class="min-w-0 leading-tight"><p class="truncate font-medium">${esc(u.name)}</p><p class="truncate text-xs text-muted-foreground">${esc(u.email)}</p></div>
        </div>
      </td>
      <td class="px-4 py-3"><div class="flex flex-wrap gap-1">${roleBadge(u.role)}${u.coordinator ? `<span class="badge border-border text-muted-foreground"><i data-lucide="shield" class="h-3 w-3"></i>${t("u_admin")}</span>` : ""}${u.resident ? `<span class="badge border-border text-muted-foreground" title="${esc(t("m_supervisor"))}: ${esc(u.supervisor || "—")}"><i data-lucide="graduation-cap" class="h-3 w-3"></i>${t("u_resident")}</span>` : ""}</div></td>
      <td class="px-4 py-3"><span class="inline-flex items-center gap-1.5 text-xs"><span class="h-1.5 w-1.5 rounded-full ${u.active ? "bg-emerald-500" : "bg-slate-400"}"></span>${u.active ? t("u_active") : t("u_inactive")}</span></td>
      <td class="px-4 py-3 text-xs text-muted-foreground">${u.lastAccess ? ago(u.lastAccess) : "—"}</td>
      <td class="px-4 py-3 text-right">${admin ? `<button class="btn btn-ghost btn-sm" data-user-edit="${u.id}"><i data-lucide="pencil" class="h-3.5 w-3.5"></i>${t("u_edit")}</button>` : ""}</td>
    </tr>`).join("") : `<tr><td colspan="5" class="px-4 py-10 text-center text-sm text-muted-foreground">${t("u_empty")}</td></tr>`;

  const PERMS = ["worklist", "exams", "patients", "viewer", "marks", "report", "sign", "templates", "share", "log", "assign", "clinic", "users", "api"];
  // coluna extra: médico coordenador = médico + redistribuir exames e administrar a clínica
  const cols = [...Object.keys(NeuroData.ROLES).map((r) => ({ head: roleBadge(r), perms: NeuroData.ROLES[r].perms })),
    { head: `<span class="badge border-border text-muted-foreground"><i data-lucide="shield" class="h-3 w-3"></i>${t("r_coordinator")}</span>`,
      perms: [...NeuroData.ROLES.doctor.perms, "assign", "clinic", "users", "api"] }];
  $("#perm-table").innerHTML = `
    <thead><tr class="border-b border-border text-xs text-muted-foreground"><th class="py-2 pr-4 text-left font-medium"></th>${cols.map((c) => `<th class="px-3 py-2 font-medium">${c.head}</th>`).join("")}</tr></thead>
    <tbody>${PERMS.map((p) => `<tr class="border-b border-border last:border-0"><td class="py-2.5 pr-4">${t("perm_" + p)}</td>${cols.map((c) => `<td class="px-3 py-2.5 text-center">${c.perms.includes(p) ? `<i data-lucide="check" class="mx-auto h-4 w-4 text-emerald-600"></i>` : `<span class="text-muted-foreground/50">—</span>`}</td>`).join("")}</tr>`).join("")}</tbody>`;
  lucide.createIcons();
}

/* ========================= Integrações (API) ========================= */
let tokens = null;
let tokensLoading = false;
const TOKEN_BADGE = { active: ROLE_BADGE.emerald, expired: ROLE_BADGE.amber, inactive: "border-border text-muted-foreground" };
const fmtDay = (iso) => new Intl.DateTimeFormat(locale(), { dateStyle: "medium" }).format(new Date(iso));

async function api(method, url, body) {
  const res = await fetch(url, {
    method, body: body ? JSON.stringify(body) : undefined,
    headers: { Accept: "application/json", "Content-Type": "application/json", "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').content },
  });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}
async function loadTokens() {
  if (!isAdmin() || tokensLoading) return;
  tokensLoading = true;
  try { tokens = (await api("GET", "/api/tokens")).tokens; } catch { tokens = []; toast(t("tk_error"), "circle-alert", true); }
  tokensLoading = false;
  renderTokens();
}
function renderTokens() {
  const rows = $("#tk-rows");
  if (!isAdmin()) { rows.innerHTML = ""; return; }
  const empty = (key) => `<tr><td colspan="6" class="px-4 py-10 text-center text-sm text-muted-foreground">${t(key)}</td></tr>`;
  if (!tokens) { rows.innerHTML = empty("tk_loading"); return; }
  rows.innerHTML = tokens.length ? tokens.map((k) => `
    <tr class="border-b border-border last:border-0 ${k.status === "active" ? "" : "opacity-60"}">
      <td class="px-4 py-3"><p class="font-medium">${esc(k.name)}</p><p class="text-xs text-muted-foreground">${esc(t("tk_by", { name: k.createdBy || "—" }))}</p></td>
      <td class="px-4 py-3 font-mono text-xs">${esc(k.prefix)}…</td>
      <td class="px-4 py-3 text-xs">${k.expiresAt ? fmtDay(k.expiresAt) : t("tk_never")}</td>
      <td class="px-4 py-3 text-xs text-muted-foreground">${k.lastUsedAt ? ago(Date.parse(k.lastUsedAt)) : "—"}</td>
      <td class="px-4 py-3"><span class="badge ${TOKEN_BADGE[k.status]}">${t("tk_" + k.status)}</span></td>
      <td class="px-4 py-3 text-right">${k.status === "expired" ? "" : `<button class="btn btn-ghost btn-sm" data-token-toggle="${k.id}"><i data-lucide="${k.status === "active" ? "power-off" : "power"}" class="h-3.5 w-3.5"></i>${t(k.status === "active" ? "tk_off" : "tk_on")}</button>`}</td>
    </tr>`).join("") : empty("tk_empty");
  lucide.createIcons();
}
function openToken() {
  $("#tk-name").value = ""; $("#tk-duration").value = "1y"; errors = {}; renderErrors();
  $("#tk-form").classList.remove("hidden"); $("#tk-secret-box").classList.add("hidden"); $("#tk-secret").textContent = "";
  $("#token-modal").classList.replace("hidden", "flex"); $("#tk-name").focus();
}
const closeToken = () => { $("#tk-secret").textContent = ""; $("#token-modal").classList.replace("flex", "hidden"); };
async function createToken() {
  const name = $("#tk-name").value.trim();
  errors = name.length < 2 ? { tk_name: "err_tk_name" } : {};
  renderErrors();
  if (errors.tk_name) return;
  try {
    const { token, secret } = await api("POST", "/api/tokens", { name, duration: $("#tk-duration").value });
    tokens = [token, ...(tokens || [])]; renderTokens();
    $("#tk-secret").textContent = secret;
    $("#tk-form").classList.add("hidden"); $("#tk-secret-box").classList.remove("hidden");
  } catch { toast(t("tk_error"), "circle-alert", true); }
}
async function toggleToken(id) {
  const current = tokens.find((k) => k.id === id);
  const active = current.status !== "active";
  if (!active && !confirm(t("tk_confirm_off"))) return;
  try {
    const { token } = await api("PATCH", `/api/tokens/${id}`, { active });
    tokens = tokens.map((k) => (k.id === id ? token : k)); renderTokens(); toast(t("tk_saved"), "check");
  } catch { toast(t("tk_error"), "circle-alert", true); }
}

function openUser(u) {
  editing = u ? { ...u } : { id: "u" + Date.now(), name: "", email: "", role: "doctor", coordinator: false, active: true, lastAccess: null, isNew: true };
  $("#user-modal-title").textContent = u ? t("u_edit_title") : t("u_new_title");
  $("#m-name").value = editing.name; $("#m-email").value = editing.email;
  $("#m-admin").checked = !!editing.coordinator; $("#m-active").checked = editing.active;
  $("#m-resident").checked = !!editing.resident;
  $("#m-supervisor").innerHTML = NeuroData.seniorDoctors().filter((n) => n !== editing.name).map((n) => `<option ${n === editing.supervisor ? "selected" : ""}>${esc(n)}</option>`).join("");
  syncResident();
  $("#m-password").value = "";
  renderRoleChoices();
  errors = {}; renderErrors();
  $("#user-modal").classList.replace("hidden", "flex");
  $("#m-name").focus();
}
function syncResident() {
  const doc = editing.role === "doctor";
  $("#m-resident-box").classList.toggle("hidden", !doc);
  $("#m-admin-box").classList.toggle("hidden", !doc || $("#m-resident").checked);
  $("#m-sup-wrap").classList.toggle("hidden", !(doc && $("#m-resident").checked));
}
function renderRoleChoices() {
  $("#m-roles").innerHTML = Object.keys(NeuroData.ROLES).map((r) => `
    <button type="button" data-role-pick="${r}" class="rounded-lg border p-2.5 text-left text-sm transition-colors ${editing.role === r ? "border-primary bg-primary-soft text-primary" : "border-input hover:bg-accent"}">${NeuroData.ROLES[r][lang]}</button>`).join("");
}
const closeUser = () => $("#user-modal").classList.replace("flex", "hidden");
function saveUser() {
  editing.name = $("#m-name").value.trim(); editing.email = $("#m-email").value.trim().toLowerCase();
  editing.active = $("#m-active").checked;
  editing.resident = editing.role === "doctor" && $("#m-resident").checked;
  editing.coordinator = editing.role === "doctor" && !editing.resident && $("#m-admin").checked;
  delete editing.admin;
  editing.supervisor = editing.resident ? $("#m-supervisor").value : undefined;
  errors = {};
  if (!editing.name) errors.m_name = "err_m_name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editing.email)) errors.m_email = "err_m_email";
  else if (users.some((u) => u.email === editing.email && u.id !== editing.id)) errors.m_email = "err_m_dup";
  const password = $("#m-password").value;
  if ((editing.isNew || password) && password.length < 8) errors.m_password = "err_m_password";
  renderErrors();
  if (Object.keys(errors).length) return;
  const isNew = editing.isNew; delete editing.isNew;
  users = isNew ? [...users, editing] : users.map((u) => (u.id === editing.id ? editing : u));
  if (password) editing.password = password;
  NeuroData.saveUsers(users);
  delete editing.password;
  (window.__NEURO__["neuroopen-users"] || []).forEach((u) => delete u.password);
  closeUser(); renderUsers();
  toast(t("user_saved"), "check");
}

/* ========================= Render ========================= */
function renderErrors() {
  $$("[data-error]").forEach((el) => (el.textContent = errors[el.dataset.error] ? t(errors[el.dataset.error]) : ""));
}
function renderTabs() {
  $$("[data-tab]").forEach((b) => (b.dataset.on = b.dataset.tab === tab));
  $$("[data-panel]").forEach((p) => p.classList.toggle("hidden", p.dataset.panel !== tab));
  const admin = isAdmin();
  $$("[data-admin-lock]").forEach((el) => { el.classList.toggle("hidden", admin); el.classList.toggle("flex", !admin); });
  $$("[data-admin-field]").forEach((el) => (el.disabled = !admin));
  $$("[data-admin-btn]").forEach((el) => el.classList.toggle("hidden", !admin));
  if (tab === "perfil") requestAnimationFrame(fitCanvas);
  if (tab === "integracoes" && !tokens) loadTokens();
}
function renderStatic() {
  document.documentElement.lang = locale();
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  $$("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", el.title); });
  $$(".lang-btn").forEach((b) => {
    const on = b.dataset.lang === lang;
    b.className = "lang-btn rounded px-2.5 py-1 transition-colors " + (on ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground");
  });
  document.title = `${t("title")} · NeuroOpen`;
}
function renderAll() {
  renderStatic(); renderTabs(); renderSig(); renderProfilePreview(); renderCrms(); renderClinicPreview(); renderUsers(); renderTokens(); lucide.createIcons();
}

function toast(msg, icon = "info", danger = false) {
  const el = document.createElement("div");
  el.className = "card flex items-center gap-3 px-4 py-3 text-sm shadow-lg transition-all duration-300 translate-y-2 opacity-0";
  el.innerHTML = `<i data-lucide="${icon}" class="h-4 w-4 ${danger ? "text-destructive" : "text-primary"}"></i><span>${esc(msg)}</span>`;
  $("#toasts").appendChild(el); lucide.createIcons();
  requestAnimationFrame(() => el.classList.remove("translate-y-2", "opacity-0"));
  setTimeout(() => { el.classList.add("opacity-0"); setTimeout(() => el.remove(), 300); }, 2600);
}
const readImage = (file, maxMb = 1) => new Promise((ok, fail) => {
  if (!file) return fail();
  if (file.size > maxMb * 1048576) { toast(t("logo_big"), "circle-alert", true); return fail(); }
  const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = fail; r.readAsDataURL(file);
});

/* ========================= Eventos ========================= */
const ufOptions = NeuroData.UFS.map((u) => `<option>${u}</option>`).join("");
$("#p-uf").innerHTML = ufOptions; $("#c-uf").innerHTML = ufOptions;
$("#nav-settings")?.setAttribute("data-active", "true");

$("#profile-form").addEventListener("input", renderProfilePreview);
$("[data-panel='clinica']").addEventListener("input", renderClinicPreview);
$("#c-color").addEventListener("input", () => { renderClinicPreview(); renderLogo(); });
$("#m-resident").addEventListener("change", syncResident);
$("#u-search").addEventListener("input", (e) => { userFilter.q = e.target.value; renderUsers(); });
$("#u-role-filter").addEventListener("change", (e) => { userFilter.role = e.target.value; renderUsers(); });
$("#sig-file").addEventListener("change", async (e) => {
  try { profile.signature = await readImage(e.target.files[0]); renderSig(false); renderProfilePreview(); } catch {}
  e.target.value = "";
});
$("#logo-file").addEventListener("change", async (e) => {
  try { clinic.logo = await readImage(e.target.files[0]); renderLogo(); renderClinicPreview(); } catch {}
  e.target.value = "";
});
$("#theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  NeuroStore.setItem("neuroopen-theme", dark ? "dark" : "light");
});
window.addEventListener("resize", () => { if (tab === "perfil") fitCanvas(); });
window.addEventListener("hashchange", () => { tab = location.hash.slice(1) || tab; renderTabs(); });

document.addEventListener("click", (e) => {
  const el = e.target.closest("button");
  if (!el) return;
  if (el.dataset.lang) { lang = el.dataset.lang; NeuroStore.setItem("neuroopen-lang", lang); renderAll(); return; }
  if (el.dataset.tab) { tab = el.dataset.tab; history.replaceState(null, "", "#" + tab); renderTabs(); return; }
  if (el.dataset.sigmode) { sigMode = el.dataset.sigmode; renderSig(); if (sigMode === "draw") requestAnimationFrame(fitCanvas); return; }
  if (el.dataset.swatch) { $("#c-color").value = el.dataset.swatch; renderClinicPreview(); renderLogo(); return; }
  if (el.dataset.tokenToggle) { toggleToken(el.dataset.tokenToggle); return; }
  if (el.dataset.userEdit) { openUser(users.find((u) => u.id === el.dataset.userEdit)); return; }
  if (el.dataset.crmMain) { makeMainCrm(+el.dataset.crmMain); return; }
  if (el.dataset.crmDel) { readProfile(); profile.otherCrms.splice(+el.dataset.crmDel, 1); renderCrms(); return; }
  if (el.dataset.rolePick) { editing.role = el.dataset.rolePick; renderRoleChoices(); syncResident(); return; }
  switch (el.dataset.action) {
    case "sig-clear": fitCanvas(); break;
    case "sig-use":
      if (!drawn) { toast(t("sig_empty"), "circle-alert", true); break; }
      profile.signature = canvasToPng(); renderSig(false); renderProfilePreview(); break;
    case "crm-add": readProfile(); profile.otherCrms.push({ number: "", uf: profile.crmUf, rqe: "" }); renderCrms(); $$("[data-crm=number]").at(-1).focus(); break;
    case "sig-remove": profile.signature = null; renderSig(false); renderProfilePreview(); break;
    case "save-profile":
      readProfile(); errors = {};
      if (!profile.crmNumber) errors.crm = "err_crm";
      renderErrors();
      if (errors.crm) { $("#p-crm").focus(); break; }
      profile.otherCrms = profile.otherCrms.filter((c) => c.number); renderCrms();
      NeuroData.saveDoctor(profile); renderSig(true); toast(t("profile_saved"), "check"); break;
    case "logo-remove": clinic.logo = null; renderLogo(); renderClinicPreview(); break;
    case "clinic-reset": clinic = { ...NeuroData.DEFAULT_CLINIC }; fillClinic(); renderClinicPreview(); toast(t("clinic_reset"), "rotate-ccw"); break;
    case "save-clinic":
      readClinic(); errors = {};
      if (!clinic.name) errors.c_name = "err_c_name";
      renderErrors();
      if (errors.c_name) break;
      NeuroData.saveClinic(clinic); toast(t("clinic_saved"), "check"); break;
    case "user-new": openUser(null); break;
    case "user-close": closeUser(); break;
    case "user-save": saveUser(); break;
    case "token-new": openToken(); break;
    case "token-close": closeToken(); break;
    case "token-create": createToken(); break;
    case "token-copy": navigator.clipboard.writeText($("#tk-secret").textContent).then(() => toast(t("tk_copied"), "check")); break;
  }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeUser(); closeToken(); } });

fillProfile(); fillClinic(); renderAll();
