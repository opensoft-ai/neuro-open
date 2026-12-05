const I18N = {
  pt: {
    hero_title: "Laudos de EEG, do exame à assinatura.",
    oss: "Software livre · código aberto",
    title: "Bem-vindo de volta", subtitle: "Entre para acessar a fila de exames.",
    email: "E-mail", email_ph: "nome@clinica.com", password: "Senha", forgot: "Esqueci a senha", show_pw: "Mostrar senha",
    remember: "Manter conectado", enter: "Entrar",
    err_email: "Informe um e-mail válido.", err_password: "Informe a senha.",
    err_invalid: "E-mail ou senha incorretos.", err_inactive: "Usuário desativado. Fale com o coordenador da clínica.",
    back_login: "Voltar ao login", fg_title: "Recuperar acesso",
    fg_sub: "Peça ao médico coordenador da clínica para redefinir sua senha em Configurações › Usuários.",
    fg_send: "Enviar link", fg_help: "Não tem mais acesso a este e-mail? Peça ao médico coordenador da clínica para atualizar seu cadastro.",
    fg_sent_title: "Verifique seu e-mail", fg_sent: "Se {email} estiver cadastrado, você vai receber um link para criar uma nova senha.",
    fg_tip_time: "O link chega em alguns minutos e vale por 30 minutos.", fg_tip_spam: "Não chegou? Confira a caixa de spam ou lixo eletrônico.",
    fg_tip_admin: "Por segurança, não informamos se o e-mail existe. Sua senha atual continua valendo até você criar a nova.",
    fg_resend: "Reenviar", fg_resent: "Link reenviado.",
  },
  en: {
    hero_title: "EEG reports, from recording to signature.",
    oss: "Free software · open source",
    title: "Welcome back", subtitle: "Sign in to access the exam queue.",
    email: "Email", email_ph: "name@clinic.com", password: "Password", forgot: "Forgot password", show_pw: "Show password",
    remember: "Keep me signed in", enter: "Sign in",
    err_email: "Enter a valid email.", err_password: "Enter your password.",
    err_invalid: "Wrong email or password.", err_inactive: "User deactivated. Contact the clinic coordinator.",
    back_login: "Back to sign in", fg_title: "Reset access",
    fg_sub: "Ask the clinic coordinator to reset your password in Settings › Users.",
    fg_send: "Send link", fg_help: "No longer have access to this email? Ask the clinic's coordinating physician to update your account.",
    fg_sent_title: "Check your email", fg_sent: "If {email} is registered, you will receive a link to create a new password.",
    fg_tip_time: "The link arrives within a few minutes and is valid for 30 minutes.", fg_tip_spam: "Didn't get it? Check your spam or junk folder.",
    fg_tip_admin: "For security, we don't say whether the email exists. Your current password stays valid until you create a new one.",
    fg_resend: "Resend", fg_resent: "Link sent again.",
  },
};
const state = { lang: NeuroStore.getItem("neuroopen-lang") || "pt" };
const $ = (s) => document.querySelector(s);
const t = (k) => I18N[state.lang][k] ?? k;

function render() {
  document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en-US";
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", el.title); });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.className = "lang-btn rounded px-2.5 py-1 transition-colors " +
      (b.dataset.lang === state.lang ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900");
  });
  lucide.createIcons();
}
function setError(field, msg) {
  const el = $(`[data-error="${field}"]`);
  el.textContent = msg || ""; el.classList.toggle("hidden", !msg);
  $("#" + field).dataset.invalid = !!msg;
}

document.addEventListener("click", (e) => {
  const lang = e.target.closest("[data-lang]");
  if (lang) { state.lang = lang.dataset.lang; NeuroStore.setItem("neuroopen-lang", state.lang); render(); return; }
  if (e.target.closest('[data-action="forgot"]')) { e.preventDefault(); showForgot(true); return; }
  if (e.target.closest('[data-action="back-login"]')) { showForgot(false); return; }
  if (e.target.closest('[data-action="toggle-pw"]')) {
    const pw = $("#password"); pw.type = pw.type === "password" ? "text" : "password";
    e.target.closest("button").innerHTML = `<i data-lucide="${pw.type === "password" ? "eye" : "eye-off"}" class="h-4 w-4"></i>`;
    lucide.createIcons();
  }
});
["email", "password"].forEach((f) => $("#" + f).addEventListener("input", () => setError(f, "")));

$("#form").addEventListener("submit", (e) => {
  const email = $("#email").value.trim(), pw = $("#password").value;
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  setError("email", okEmail ? "" : t("err_email"));
  setError("password", pw ? "" : t("err_password"));
  if (!okEmail || !pw) e.preventDefault();
});

function showForgot(on) {
  $("#form").classList.toggle("hidden", on);
  $("#forgot").classList.toggle("hidden", !on);
}

const failed = $("#form").dataset.error;
if (failed) { $("#email").value = $("#form").dataset.email || ""; setError("password", t("err_" + failed)); }
render();
