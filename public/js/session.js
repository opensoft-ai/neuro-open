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

  function apply() {
    const lang = localStorage.getItem("neuroopen-lang") || "pt";
    document.querySelectorAll("[data-user-name]").forEach((el) => (el.textContent = user.name));
    document.querySelectorAll("[data-user-role]").forEach((el) => (el.textContent = user.role[lang]));
    document.querySelectorAll("[data-user-initials]").forEach((el) =>
      (el.textContent = user.name.replace(/^(Dra?\.)\s*/, "").split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()));
    const kinds = [user.profile, user.resident && "resident"];
    const matches = (list) => list.split(" ").some((k) => kinds.includes(k));
    document.querySelectorAll("[data-role]").forEach((el) => (el.style.display = matches(el.dataset.role) ? "" : "none"));
    document.querySelectorAll("[data-hide-for]").forEach((el) => (el.style.display = matches(el.dataset.hideFor) ? "none" : ""));
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-logout]")) { e.preventDefault(); logout(); }
    if (e.target.closest("[data-lang]")) setTimeout(apply);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
  window.addEventListener("load", apply);
})();
