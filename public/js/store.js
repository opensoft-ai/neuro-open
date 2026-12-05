(() => {
  const LOCAL = /^neuroopen-(lang|theme|vis-tools)$/;
  const PATCH = new Set(["neuroopen-exams-deleted", "neuroopen-consents", "neuroopen-assignments", "neuroopen-reports",
    "neuroopen-reviews", "neuroopen-opinions", "neuroopen-critical", "neuroopen-comments", "neuroopen-doctors"]);
  const state = window.__NEURO__ || {};
  const csrf = () => document.querySelector('meta[name="csrf-token"]')?.content || "";

  function send(method, url, body) {
    const xhr = new XMLHttpRequest();
    xhr.open(method, url, false);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Accept", "application/json");
    xhr.setRequestHeader("X-CSRF-TOKEN", csrf());
    xhr.send(body === undefined ? null : JSON.stringify(body));
    if (xhr.status === 401) location.href = "/login";
    if (xhr.status >= 400) {
      const en = localStorage.getItem("neuroopen-lang") === "en";
      alert(en ? `Could not save (${xhr.status}).` : `Não foi possível salvar (${xhr.status}).`);
      return null;
    }
    return xhr.responseText ? JSON.parse(xhr.responseText) : null;
  }

  function diff(prev = {}, next = {}) {
    const out = {};
    for (const k of new Set([...Object.keys(prev), ...Object.keys(next)])) {
      if (JSON.stringify(prev[k]) !== JSON.stringify(next[k])) out[k] = next[k] ?? null;
    }
    return out;
  }

  window.NeuroStore = {
    getItem(key) {
      if (LOCAL.test(key)) return localStorage.getItem(key);
      if (key.endsWith("-seeded")) return "1";
      return key in state ? JSON.stringify(state[key]) : null;
    },
    setItem(key, raw) {
      if (LOCAL.test(key)) return localStorage.setItem(key, raw);
      if (key.endsWith("-seeded")) return;
      const value = JSON.parse(raw);
      const body = PATCH.has(key) ? diff(state[key], value) : value;
      state[key] = value;
      if (PATCH.has(key) && !Object.keys(body).length) return;
      send("PUT", "/api/state", { key, value: body });
    },
    removeItem(key) {
      if (LOCAL.test(key)) return localStorage.removeItem(key);
      if (!(key in state)) return;
      delete state[key];
      send("DELETE", `/api/state/${encodeURIComponent(key)}`);
    },
    log(code, action, detail) {
      return send("POST", `/api/exams/${encodeURIComponent(code)}/log`, { action, detail });
    },
  };
})();
