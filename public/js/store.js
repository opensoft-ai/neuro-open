(() => {
  const LOCAL = /^neuroopen-(lang|theme|vis-tools)$/;
  const PATCH = new Set(["neuroopen-exams-deleted", "neuroopen-consents", "neuroopen-assignments", "neuroopen-reports",
    "neuroopen-reviews", "neuroopen-opinions", "neuroopen-critical", "neuroopen-comments", "neuroopen-doctors"]);
  const state = window.__NEURO__ || {};
  const csrf = () => document.querySelector('meta[name="csrf-token"]')?.content || "";

  let status = 0;
  function send(method, url, body) {
    const xhr = new XMLHttpRequest();
    xhr.open(method, url, false);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Accept", "application/json");
    xhr.setRequestHeader("X-CSRF-TOKEN", csrf());
    xhr.send(body === undefined ? null : JSON.stringify(body));
    status = xhr.status;
    if (xhr.status === 401) location.href = "/login";
    if (xhr.status >= 400) {
      const en = localStorage.getItem("neuroopen-lang") === "en";
      alert(xhr.status === 409
        ? (en ? "This report was changed by someone else. Reload the page." : "Este laudo foi alterado por outra pessoa. Recarregue a página.")
        : (en ? `Could not save (${xhr.status}).` : `Não foi possível salvar (${xhr.status}).`));
      return null;
    }
    return xhr.responseText ? JSON.parse(xhr.responseText) : null;
  }

  // laudo (rascunho e assinado): o servidor recusa com 409 quem salva a partir de uma revisão antiga
  const DRAFT = /^neuroopen-report-draft-/;
  const stale = new Set();
  function stampRev(key, value) {
    if (DRAFT.test(key) && value) value.rev = state[key]?.rev ?? 0;
    if (key === "neuroopen-reports") for (const [code, r] of Object.entries(value || {})) if (r) r.rev = state[key]?.[code]?.rev ?? 0;
  }
  function keepRev(key, res) {
    if (DRAFT.test(key) && res?.rev) state[key].rev = res.rev;
    if (key === "neuroopen-reports") for (const [code, rev] of Object.entries(res?.revs || {})) state[key][code].rev = rev;
  }

  const LISTS = { "neuroopen-exams-extra": "id", "neuroopen-patients-extra": "mrn", "neuroopen-templates": "id",
    "neuroopen-phrases": "id", "neuroopen-users": "id" };
  function changed(prev = [], next = [], id) {
    const before = new Map(prev.map((i) => [i?.[id], JSON.stringify(i)]));
    return next.filter((i) => before.get(i?.[id]) !== JSON.stringify(i));
  }
  function body(key, prev, value) {
    if (PATCH.has(key)) return diff(prev, value);
    if (LISTS[key]) return changed(prev, value, LISTS[key]);
    if (key === "neuroopen-catalogs") {
      return Object.fromEntries(Object.entries(value).map(([kind, list]) => [kind, changed(prev?.[kind], list, "id")]));
    }
    return value;
  }
  const empty = (b) => (Array.isArray(b) ? !b.length : b && typeof b === "object" && !Object.values(b).some((v) => (Array.isArray(v) ? v.length : v !== undefined)));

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
      if (key.endsWith("-seeded")) return true;
      if (stale.has(key)) return false;
      const value = JSON.parse(raw);
      stampRev(key, value);
      const payload = body(key, state[key], value);
      const prev = state[key];
      state[key] = value;
      if ((PATCH.has(key) || LISTS[key] || key === "neuroopen-catalogs") && empty(payload)) return true;
      const res = send("PUT", "/api/state", { key, value: payload });
      if (status >= 400) {
        if (prev === undefined) delete state[key]; else state[key] = prev;
        if (status === 409) stale.add(key);
        return false;
      }
      keepRev(key, res);
      return true;
    },
    removeItem(key) {
      if (LOCAL.test(key)) return localStorage.removeItem(key);
      if (!(key in state)) return;
      delete state[key];
      send("DELETE", `/api/state/${encodeURIComponent(key)}`);
    },
    reserve(kind) {
      return send("POST", `/api/sequences/${kind}`)?.code || null;
    },
    log(code, action, detail) {
      return send("POST", `/api/exams/${encodeURIComponent(code)}/log`, { action, detail });
    },
  };
})();
