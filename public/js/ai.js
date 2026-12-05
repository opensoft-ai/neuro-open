window.NeuroAI = (() => {
  const enabled = () => !!window.__USER__?.ai;
  const csrf = () => document.querySelector('meta[name="csrf-token"]')?.content || "";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const inline = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*(?!\s)([^*]+?)\*(?!\w)/g, "$1<em>$2</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[(verificar|verify|confirmar|confirm)\]/gi, "<mark>[$1]</mark>");

  function md(text) {
    const out = [];
    let para = [], list = null;
    const endPara = () => { if (para.length) out.push(`<p>${para.map(inline).join("<br>")}</p>`); para = []; };
    const endList = () => { if (list) out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${list.tag}>`); list = null; };
    for (const raw of String(text).split(/\r?\n/)) {
      const line = raw.trim();
      const head = line.match(/^#{1,6}\s+(.*)/), ul = line.match(/^[-*•]\s+(.*)/), ol = line.match(/^\d+[.)]\s+(.*)/);
      if (!line) { endPara(); endList(); continue; }
      if (head) { endPara(); endList(); out.push(`<p><strong>${inline(head[1].replace(/\*\*/g, ""))}</strong></p>`); continue; }
      if (ul || ol) {
        endPara();
        const tag = ul ? "ul" : "ol";
        if (list?.tag !== tag) { endList(); list = { tag, items: [] }; }
        list.items.push((ul || ol)[1]);
        continue;
      }
      endList();
      para.push(line);
    }
    endPara(); endList();
    return out.join("");
  }

  async function stream({ screen, lang, context, messages }, onText, signal) {
    const res = await fetch("/api/assistant", {
      method: "POST",
      signal,
      headers: { "Content-Type": "application/json", "Accept": "text/plain", "X-CSRF-TOKEN": csrf() },
      body: JSON.stringify({ screen, lang, context, messages }),
    });
    if (!res.ok || !res.body) throw new Error(`assistant ${res.status}`);
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    let text = "";
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        text += value;
        onText(text);
      }
    } catch (error) {
      if (error.name !== "AbortError") throw error;
    }
    if (!text.trim() && !signal?.aborted) throw new Error("assistant empty");
    return text;
  }

  const textOf = (html) => {
    const d = document.createElement("div");
    d.innerHTML = html;
    d.querySelectorAll("li").forEach((li) => li.prepend("- "));
    d.querySelectorAll("p, li, h3, h4, br").forEach((el) => el.append("\n"));
    return d.textContent.replace(/\n{3,}/g, "\n\n").trim();
  };

  return { enabled, md, stream, textOf };
})();
