const I18N = {
  pt: {
    title: "Alterar senha", subtitle: "Informe a senha atual e escolha uma nova.",
    title_forced: "Defina sua senha", subtitle_forced: "Você entrou com uma senha provisória. Crie uma senha pessoal para continuar.",
    current: "Senha atual", current_forced: "Senha provisória", new: "Nova senha", confirm: "Confirme a nova senha",
    hint: "Mínimo de 8 caracteres.", save: "Salvar senha", back: "Voltar às configurações", logout: "Sair",
    success: "Senha alterada.",
    err_required: "Preencha este campo.", err_length: "A senha precisa ter de 8 a 128 caracteres.",
    err_mismatch: "As senhas não conferem.", err_same: "A nova senha precisa ser diferente da atual.",
    err_current: "Senha atual incorreta.",
  },
  en: {
    title: "Change password", subtitle: "Enter your current password and choose a new one.",
    title_forced: "Set your password", subtitle_forced: "You signed in with a temporary password. Create a personal password to continue.",
    current: "Current password", current_forced: "Temporary password", new: "New password", confirm: "Confirm the new password",
    hint: "At least 8 characters.", save: "Save password", back: "Back to settings", logout: "Sign out",
    success: "Password changed.",
    err_required: "Fill in this field.", err_length: "The password needs 8 to 128 characters.",
    err_mismatch: "The passwords do not match.", err_same: "The new password must be different from the current one.",
    err_current: "Wrong current password.",
  },
};
const state = { lang: NeuroStore.getItem("neuroopen-lang") || "pt", errors: {} };
const $ = (s) => document.querySelector(s);
const t = (k) => I18N[state.lang][k] ?? k;
const form = $("#form");

function render() {
  document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en-US";
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.className = "lang-btn rounded px-2.5 py-1 transition-colors " +
      (b.dataset.lang === state.lang ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900");
  });
  document.querySelectorAll("[data-error]").forEach((el) => {
    const key = state.errors[el.dataset.error];
    el.textContent = key ? t("err_" + key) : "";
    el.classList.toggle("hidden", !key);
  });
  lucide.createIcons();
}

function validate() {
  const current = $("#current_password").value, pw = $("#password").value, confirm = $("#password_confirmation").value;
  const errors = {};
  if (!current) errors.current_password = "required";
  if (pw.length < 8 || pw.length > 128) errors.password = "length";
  else if (pw === current) errors.password = "same";
  if (confirm !== pw) errors.password_confirmation = "mismatch";
  return errors;
}

function logout() {
  const out = document.createElement("form");
  out.method = "post";
  out.action = "/logout";
  out.innerHTML = `<input type="hidden" name="_csrf" value="${document.querySelector('meta[name="csrf-token"]').content}">`;
  document.body.append(out);
  out.submit();
}

document.addEventListener("click", (e) => {
  const lang = e.target.closest("[data-lang]");
  if (lang) { state.lang = lang.dataset.lang; NeuroStore.setItem("neuroopen-lang", state.lang); render(); }
  if (e.target.closest('[data-action="logout"]')) logout();
});
form.addEventListener("input", (e) => { delete state.errors[e.target.id]; render(); });
form.addEventListener("submit", (e) => {
  state.errors = validate();
  if (Object.keys(state.errors).length) { e.preventDefault(); render(); }
});

const failed = form.dataset.error;
if (failed) state.errors[{ current: "current_password", length: "password", same: "password", mismatch: "password_confirmation" }[failed] ?? "current_password"] = failed;
if (form.dataset.success) $("#success").classList.replace("hidden", "flex");
render();
