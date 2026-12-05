(() => {
  const me = window.__USER__;
  if (!me) return;
  const state = window.__NEURO__ || {};
  const clinic = state["neuroopen-clinic"] || {};
  const doctors = state["neuroopen-doctors"] || {};

  function roleOf(u) {
    const d = doctors[u.name];
    const crm = d?.crmNumber ? ` · CRM-${d.crmUf} ${d.crmNumber}` : "";
    if (u.resident) return { pt: `Residente${crm}`, en: `Resident${crm}` };
    if (u.profile === "doctor") return { pt: `${/^Dra\./.test(u.name) ? "Médica" : "Médico"}${crm}`, en: `Physician${crm}` };
    if (u.profile === "technician") return { pt: "Técnico de EEG", en: "EEG technician" };
    return { pt: `Recepção · ${clinic.name || ""}`, en: `Reception · ${clinic.name || ""}` };
  }

  const user = { ...me, role: roleOf(me) };
  const team = (state["neuroopen-users"] || []).filter((u) => u.active).map((u) => {
    const profile = u.role === "reception" ? "clinic" : u.role;
    return { name: u.name, profile, resident: !!u.resident, kind: u.resident ? "resident" : profile, role: roleOf({ ...u, profile }) };
  });

  function logout() {
    const form = document.createElement("form");
    form.method = "post";
    form.action = "/logout";
    form.innerHTML = `<input type="hidden" name="_csrf" value="${document.querySelector('meta[name="csrf-token"]')?.content || ""}">`;
    document.body.append(form);
    form.submit();
  }

  window.NeuroSession = {
    get: () => ({ profile: user.profile, email: user.email }),
    user: () => user,
    login() {},
    logout,
    USERS: Object.fromEntries(team.map((u) => [u.name, u])),
  };

  const AI_OFF = {
    pt: "Assistente IA desativado: o servidor não tem uma chave de API de IA configurada. Peça ao administrador para configurar a chave no .env.",
    en: "AI assistant is off: the server has no AI API key configured. Ask the administrator to set the key in .env.",
  };
  const aiLinks = () => document.querySelectorAll('a[href="/assistant"]');

  function apply() {
    const lang = localStorage.getItem("neuroopen-lang") || "pt";
    if (!me.ai) aiLinks().forEach((a) => { a.classList.add("opacity-50", "grayscale", "cursor-not-allowed"); a.setAttribute("aria-disabled", "true"); });
    document.querySelectorAll("[data-user-name]").forEach((el) => (el.textContent = user.name));
    document.querySelectorAll("[data-user-role]").forEach((el) => (el.textContent = user.role[lang]));
    document.querySelectorAll("[data-user-initials]").forEach((el) =>
      (el.textContent = user.name.replace(/^(Dra?\.)\s*/, "").split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()));
    const kinds = [user.profile, user.resident && "resident"];
    const matches = (list) => list.split(" ").some((k) => kinds.includes(k));
    document.querySelectorAll("[data-role]").forEach((el) => (el.style.display = matches(el.dataset.role) ? "" : "none"));
    document.querySelectorAll("[data-hide-for]").forEach((el) => (el.style.display = matches(el.dataset.hideFor) ? "none" : ""));
  }
  const MENU = { pt: "Menu", en: "Menu" };
  function mobileNav() {
    const aside = [...document.querySelectorAll("aside")].find((a) => a.querySelector(".nav-item"));
    const content = aside && [...aside.parentElement.children].find((el) => el.tagName === "DIV" && el.classList.contains("flex-1"));
    if (!aside || !content || document.getElementById("nav-open")) return;
    aside.classList.add("max-lg:fixed", "max-lg:inset-y-0", "max-lg:left-0", "max-lg:z-50", "max-lg:shadow-2xl");
    const backdrop = Object.assign(document.createElement("div"), { className: "fixed inset-0 z-40 hidden bg-slate-950/40 lg:hidden" });
    const bar = document.createElement("header");
    bar.className = "sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-4 lg:hidden";
    const label = MENU[localStorage.getItem("neuroopen-lang") === "en" ? "en" : "pt"];
    bar.innerHTML = `<button id="nav-open" type="button" class="btn btn-ghost btn-icon -ml-2" aria-label="${label}" title="${label}" aria-expanded="false">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
      <a href="/worklist" class="flex items-center gap-2 font-semibold tracking-tight"><img src="/logo.svg" alt="" class="h-7 w-7">NeuroOpen</a>`;
    content.prepend(bar);
    document.body.append(backdrop);
    const btn = bar.querySelector("#nav-open");
    const set = (open) => {
      aside.classList.toggle("max-lg:flex", open);
      backdrop.classList.toggle("hidden", !open);
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", () => set(true));
    backdrop.addEventListener("click", () => set(false));
    aside.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
    matchMedia("(min-width: 1024px)").addEventListener("change", (m) => { if (m.matches) set(false); });
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-logout]")) { e.preventDefault(); logout(); }
    if (!me.ai && e.target.closest('a[href="/assistant"]')) {
      e.preventDefault();
      const msg = AI_OFF[localStorage.getItem("neuroopen-lang") === "en" ? "en" : "pt"];
      if (typeof window.toast === "function") window.toast(msg, "circle-alert"); else alert(msg);
    }
    if (e.target.closest("[data-lang]")) setTimeout(apply);
  });
  const init = () => { mobileNav(); apply(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.addEventListener("load", apply);
})();
