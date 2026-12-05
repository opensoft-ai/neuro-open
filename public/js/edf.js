/* =====================================================================
   NeuroOpen · leitura de arquivos EDF / EDF+ (sem bibliotecas)
   ---------------------------------------------------------------------
   window.NeuroEDF:
     parse(arrayBuffer, { name })  -> registro com cabeçalho, sinais (Float32Array em µV) e anotações
     load(url, onProgress)          -> fetch com progresso + parse
     mapLabel(label)                -> nome 10-20 normalizado, tipo do canal (eeg/ecg/eog/emg/other) e bipolar
   Formato: https://www.edfplus.info/specs/ (EDF 1992 e EDF+ 2003, contínuo "C" e descontínuo "D").
   ===================================================================== */
(() => {
  const ANNOT = "EDF Annotations";

  // fatores para µV: sinais em mV/V viram µV; outras unidades (°C, %, sem unidade) ficam como estão
  function unitScale(unit) {
    const u = unit.trim().replace("μ", "µ");
    if (/^(uV|µV)$/i.test(u)) return { k: 1, unit: "µV" };
    if (/^mV$/i.test(u)) return { k: 1e3, unit: "µV" };
    if (/^V$/i.test(u)) return { k: 1e6, unit: "µV" };
    if (/^nV$/i.test(u)) return { k: 1e-3, unit: "µV" };
    return { k: 1, unit: u };
  }

  // datas do cabeçalho: dd.mm.yy e hh.mm.ss (anos 85–99 = 19xx, 00–84 = 20xx)
  function headerDate(d, t) {
    const a = /^(\d\d)\.(\d\d)\.(\d\d)$/.exec(d.trim()), b = /^(\d\d)\.(\d\d)\.(\d\d)$/.exec(t.trim());
    if (!a) return null;
    const yy = +a[3], year = yy >= 85 ? 1900 + yy : 2000 + yy;
    return new Date(year, +a[2] - 1, +a[1], b ? +b[1] : 0, b ? +b[2] : 0, b ? +b[3] : 0);
  }

  const latin1 = new TextDecoder("latin1");
  const utf8 = new TextDecoder("utf-8");
  const LITTLE = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;

  // TALs (Time-stamped Annotations Lists) de um trecho do sinal de anotações
  function parseTals(bytes, out, rec) {
    let i = 0, first = true;
    while (i < bytes.length) {
      if (bytes[i] === 0) { i++; continue; }
      let end = bytes.indexOf(0, i); if (end < 0) end = bytes.length;
      const tal = bytes.subarray(i, end); i = end + 1;
      const parts = [];
      let p = 0;
      for (let k = 0; k <= tal.length; k++) if (k === tal.length || tal[k] === 0x14) { parts.push(tal.subarray(p, k)); p = k + 1; }
      const head = latin1.decode(parts[0]).split("\x15");
      const onset = parseFloat(head[0]), duration = head[1] ? parseFloat(head[1]) : 0;
      if (!Number.isFinite(onset)) { first = false; continue; }
      const texts = parts.slice(1).map((x) => utf8.decode(x).trim()).filter(Boolean);
      // o primeiro TAL de cada registro marca o tempo do registro (texto vazio): não é evento
      if (first && !texts.length) { if (rec.onset == null) rec.onset = onset; }
      else if (texts.length) out.push({ onset, duration: Number.isFinite(duration) ? duration : 0, texts, text: texts.join(" · ") });
      first = false;
    }
  }

  function parse(buf, opts = {}) {
    const t0 = performance.now();
    const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    if (bytes.length < 256) throw new Error("arquivo muito curto para ser EDF");
    if (bytes[0] === 0xff) throw new Error("BDF (24 bits) não é suportado");
    const str = (o, n) => latin1.decode(bytes.subarray(o, o + n)).trim();
    const int = (o, n) => parseInt(str(o, n), 10);
    if (str(0, 8) !== "0") throw new Error("cabeçalho EDF inválido");

    const ns = int(252, 4);
    if (!(ns > 0) || bytes.length < 256 * (ns + 1)) throw new Error("cabeçalho EDF inválido (número de sinais)");
    const reserved = str(192, 44);
    const format = reserved.startsWith("EDF+D") ? "EDF+D" : reserved.startsWith("EDF+C") ? "EDF+C" : "EDF";
    const recDur = parseFloat(str(244, 8)) || 0;
    let nRec = int(236, 8);

    // campos por sinal ficam em blocos: todos os rótulos, depois todos os transdutores, etc.
    let o = 256;
    const field = (w) => { const v = []; for (let s = 0; s < ns; s++) v.push(str(o + s * w, w)); o += ns * w; return v; };
    const label = field(16), transducer = field(80), unit = field(8), pmin = field(8), pmax = field(8),
          dmin = field(8), dmax = field(8), prefilter = field(80), spr = field(8).map((x) => parseInt(x, 10) || 0);
    const headerBytes = int(184, 8) || 256 * (ns + 1);

    const recSamples = spr.reduce((a, b) => a + b, 0);
    if (!recSamples) throw new Error("registro sem amostras");
    const avail = Math.floor((bytes.length - headerBytes) / (recSamples * 2));
    if (!(nRec > 0) || nRec > avail) nRec = avail;

    // amostras int16 little-endian; Int16Array direto no buffer quando o alinhamento permite
    const nInt = nRec * recSamples, abs = bytes.byteOffset + headerBytes;
    let i16;
    if (LITTLE && abs % 2 === 0) i16 = new Int16Array(bytes.buffer, abs, nInt);
    else {
      i16 = new Int16Array(nInt);
      const dv = new DataView(bytes.buffer, abs, nInt * 2);
      for (let k = 0; k < nInt; k++) i16[k] = dv.getInt16(k * 2, true);
    }
    const offs = []; { let a = 0; for (let s = 0; s < ns; s++) { offs.push(a); a += spr[s]; } }

    // anotações (EDF+) e tempo de início de cada registro (necessário no EDF+D)
    const annIdx = label.map((l, s) => (l === ANNOT ? s : -1)).filter((s) => s >= 0);
    const annotations = [], recOnset = new Float64Array(nRec).fill(NaN);
    for (let r = 0; r < nRec; r++) {
      const rec = { onset: null };
      for (const s of annIdx) {
        const b0 = headerBytes + (r * recSamples + offs[s]) * 2;
        parseTals(bytes.subarray(b0, b0 + spr[s] * 2), annotations, rec);
      }
      if (rec.onset != null) recOnset[r] = rec.onset;
    }
    const origin = annIdx.length && Number.isFinite(recOnset[0]) ? recOnset[0] : 0;

    // EDF+D: cada registro vai para a sua posição no tempo (lacunas ficam em zero) se o total for razoável
    let place = null;
    if (format === "EDF+D" && recDur > 0 && nRec > 1 && [...recOnset].every(Number.isFinite)) {
      const span = recOnset[nRec - 1] - origin + recDur;
      if (span <= nRec * recDur * 4) place = Array.from(recOnset, (x) => Math.round((x - origin) / recDur * 1e6) / 1e6);
    }
    const spanRecs = place ? place[nRec - 1] + 1 : nRec;

    // EDF+D: trechos contínuos do arquivo (posição no sinal exibido e tempo original)
    let segments = null;
    if (format === "EDF+D" && recDur > 0 && [...recOnset].every(Number.isFinite)) {
      segments = [];
      for (let r = 0; r < nRec; r++) {
        const at = (place ? place[r] : r) * recDur, last = segments[segments.length - 1];
        // orig: segundos desde o início do cabeçalho (tempo do registro original, no caso de um recorte)
        if (last && Math.abs(recOnset[r] - (last.orig + last.dur)) < 1e-3) last.dur += recDur;
        else segments.push({ at, orig: recOnset[r], dur: recDur });
      }
      // lacunas grandes não são preenchidas: as anotações passam para o tempo do sinal concatenado
      if (!place) for (const a of annotations) {
        let lo = 0, hi = nRec - 1;
        while (lo < hi) { const m = (lo + hi + 1) >> 1; if (recOnset[m] <= a.onset) lo = m; else hi = m - 1; }
        const inRec = a.onset - recOnset[lo];
        a.origOnset = a.onset;
        a.onset = origin + (inRec < 0 ? 0 : inRec <= recDur ? lo * recDur + inRec : (lo + 1) * recDur);
      }
    }

    const signals = [];
    for (let s = 0; s < ns; s++) {
      if (label[s] === ANNOT) continue;
      const n = spr[s], pa = parseFloat(pmin[s]), pb = parseFloat(pmax[s]), da = parseFloat(dmin[s]), db = parseFloat(dmax[s]);
      const us = unitScale(unit[s]);
      const g0 = db !== da && Number.isFinite(pa + pb + da + db) ? (pb - pa) / (db - da) : 1;
      const g = g0 * us.k, off = (Number.isFinite(pa) && db !== da ? pa - da * g0 : 0) * us.k;
      const data = new Float32Array(Math.ceil(spanRecs * n));
      for (let r = 0; r < nRec; r++) {
        let src = r * recSamples + offs[s];
        const dst = place ? Math.round(place[r] * n) : r * n, end = Math.min(data.length, dst + n);
        for (let k = dst; k < end; k++) data[k] = i16[src++] * g + off;
      }
      signals.push({
        label: label[s], transducer: transducer[s], unit: us.unit, unitRaw: unit[s], prefilter: prefilter[s],
        physMin: pa, physMax: pb, digMin: da, digMax: db, samplesPerRecord: n,
        fs: recDur > 0 ? n / recDur : 0, data, gain: g, offset: off,
      });
    }

    annotations.forEach((a) => (a.onset -= origin));
    annotations.sort((a, b) => a.onset - b.onset);
    const start = headerDate(str(168, 8), str(176, 8));
    return {
      name: opts.name || "", format, version: str(0, 8),
      patientField: str(8, 80), recordingField: str(88, 80),   // ATENÇÃO: o campo de paciente não deve ser exibido como nome
      start: start && origin ? new Date(start.getTime() + origin * 1000) : start,
      startDate: str(168, 8), startTime: str(176, 8), headerStart: start,
      nRecords: nRec, recordDuration: recDur, duration: spanRecs * recDur,
      discontinuous: format === "EDF+D", gapsFilled: !!place, segments,
      signals, annotations, bytes: bytes.length,
      parseMs: Math.round(performance.now() - t0),
    };
  }

  /** Baixa e lê um EDF. onProgress(fração 0..1, bytesRecebidos, total) */
  async function load(url, onProgress) {
    const t0 = performance.now();
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const total = +res.headers.get("Content-Length") || 0;
    let bytes;
    if (res.body && total) {
      bytes = new Uint8Array(total);
      let got = 0;
      const reader = res.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (got + value.length > bytes.length) { const b2 = new Uint8Array(Math.max(bytes.length * 2, got + value.length)); b2.set(bytes); bytes = b2; }
        bytes.set(value, got); got += value.length;
        onProgress?.(Math.min(1, got / total), got, total);
      }
      if (got < bytes.length) bytes = bytes.subarray(0, got);
    } else {
      bytes = new Uint8Array(await res.arrayBuffer());
      onProgress?.(1, bytes.length, bytes.length);
    }
    const downloadMs = Math.round(performance.now() - t0);
    const rec = parse(bytes, { name: decodeURIComponent(url.split("/").pop()) });
    rec.downloadMs = downloadMs;
    return rec;
  }

  /* ---------- nomes dos canais ---------- */
  // nomenclatura nova (10-10) para a antiga usada no visualizador
  const OLD = { T7: "T3", T8: "T4", P7: "T5", P8: "T6" };
  const PFX = { fp: "Fp", af: "AF", ft: "FT", fc: "FC", tp: "TP", cp: "CP", po: "PO", f: "F", t: "T", c: "C", p: "P", o: "O", i: "I", a: "A", m: "M", n: "N" };
  function electrode(s) {
    const m = /^(fp|af|ft|fc|tp|cp|po|f|t|c|p|o|i|a|m|n)(z|\d{1,2})$/i.exec(s.trim());
    if (!m) return null;
    const name = PFX[m[1].toLowerCase()] + m[2].toLowerCase();
    return OLD[name] || name;
  }
  /** "Fc5." -> FC5 · "EEG Fpz-Cz" -> bipolar Fpz-Cz · "T8-P8-0" -> T4-T6 · "ECG" -> ecg */
  function mapLabel(raw) {
    const label = String(raw).trim();
    let s = label.replace(/\./g, "").trim(), kind = null;
    const pre = /^(EEG|EOG|ECG|EKG|EMG)\b[\s:_-]*(.*)$/i.exec(s);
    if (pre) {
      const k = pre[1].toUpperCase();
      kind = k === "EKG" ? "ecg" : k.toLowerCase();
      if (kind !== "eeg") return { label, name: label, kind, electrode: null, bipolar: null };
      s = pre[2].trim();
    }
    if (!s || s === "-") return { label, name: label || "-", kind: "dummy", electrode: null, bipolar: null };
    if (/^(ECG|EKG)/i.test(s)) return { label, name: label, kind: "ecg", electrode: null, bipolar: null };
    if (/EOG|^LOC|^ROC/i.test(s)) return { label, name: label, kind: "eog", electrode: null, bipolar: null };
    if (/EMG|chin/i.test(s)) return { label, name: label, kind: "emg", electrode: null, bipolar: null };
    // referencial com sufixo de referência: Fp1-REF, C3-A2, O1-LE…
    const ref = /^(.+?)[-_ ](REF|LE|AR|AVG|A1|A2|M1|M2|CAR)$/i.exec(s);
    if (ref && electrode(ref[1])) { const e = electrode(ref[1]); return { label, name: e, kind: "eeg", electrode: e, bipolar: null }; }
    const single = electrode(s);
    if (single) return { label, name: single, kind: "eeg", electrode: single, bipolar: null };
    const bip = /^([A-Za-z]+\d*|[A-Za-z]+z)-([A-Za-z]+\d*|[A-Za-z]+z)(?:-\d+)?$/.exec(s);
    if (bip && electrode(bip[1]) && electrode(bip[2])) {
      const a = electrode(bip[1]), b = electrode(bip[2]);
      return { label, name: `${a}-${b}`, kind: "eeg", electrode: null, bipolar: [a, b] };
    }
    if (kind === "eeg") return { label, name: s, kind: "eeg", electrode: null, bipolar: null };
    return { label, name: label, kind: "other", electrode: null, bipolar: null };
  }

  /* ---------- escrita de EDF+D (recorte do exame) ---------- */
  // número em até 8 caracteres ASCII (campos do cabeçalho)
  function fit8(v) {
    if (typeof v === "string") return v.slice(0, 8);
    let s = String(v);
    for (let d = 6; s.length > 8 && d >= 0; d--) s = String(+v.toFixed(d));
    return s.slice(0, 8);
  }
  const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const tal = (onset, dur, text) => `${onset >= 0 ? "+" : ""}${+onset.toFixed(4)}${dur > 0 ? "\x15" + +dur.toFixed(4) : ""}\x14${text}\x14\x00`;

  /** Gera um EDF+D com só os trechos pedidos, mantendo o tempo original de cada registro.
      opts.signals: [{ label, transducer, unitRaw, prefilter, physMin, physMax, digMin, digMax, fs, data (µV), gain, offset }]
      opts.segments: [{ from, to }] em segundos do registro; opts.annotations: [{ onset, duration, text }] (tempo original)
      opts.start: Date do início do registro original; opts.patient / opts.recording: campos EDF+. Devolve Uint8Array. */
  function write(opts) {
    const sigs = opts.signals, enc = new TextEncoder();
    const recDur = opts.recordDuration || (sigs.every((s) => Math.abs(s.fs - Math.round(s.fs)) < 1e-9) ? 1 : opts.fallbackRecordDuration || 1);
    const spr = sigs.map((s) => Math.round(s.fs * recDur));
    const total = Math.min(...sigs.map((s, i) => Math.floor(s.data.length / spr[i]))) * recDur;
    // trechos alinhados aos registros, ordenados e sem sobreposição
    const segs = [];
    for (const g of [...opts.segments].sort((a, b) => a.from - b.from)) {
      const a = Math.max(0, Math.floor(g.from / recDur) * recDur), b = Math.min(total, Math.ceil(g.to / recDur) * recDur);
      if (b <= a) continue;
      const last = segs[segs.length - 1];
      if (last && a <= last.to) last.to = Math.max(last.to, b); else segs.push({ from: a, to: b });
    }
    if (!segs.length) throw new Error("nenhum trecho para gravar");
    const recs = [];
    for (const g of segs) for (let x = g.from; x < g.to - 1e-9; x += recDur) recs.push(x);

    // anotações: cada uma vai para o primeiro registro do trecho em que aparece
    const perRec = recs.map((x) => [tal(x, 0, "")]);
    for (const a of opts.annotations || []) {
      const end = a.onset + (a.duration || 0);
      const g = segs.find((s) => a.onset < s.to && end >= s.from && (a.onset >= s.from || end > s.from));
      if (!g) continue;
      const on = Math.max(a.onset, g.from), du = a.duration ? Math.min(end, g.to) - on : 0;
      const r = recs.findIndex((x) => on >= x - 1e-9 && on < x + recDur);
      if (r >= 0) perRec[r].push(tal(on, du, String(a.text).replace(/[\x00-\x1f]/g, " ")));
    }
    const annBytes = perRec.map((l) => enc.encode(l.join("")));
    const annSpr = Math.max(30, Math.ceil(Math.max(...annBytes.map((b) => b.length)) / 2) + 2);

    const ns = sigs.length + 1, hdr = 256 * (ns + 1), recSamples = spr.reduce((a, b) => a + b, 0) + annSpr;
    const out = new Uint8Array(hdr + recs.length * recSamples * 2);
    const put = (o, w, s) => { const b = String(s ?? "").replace(/[^\x20-\x7e]/g, "_").padEnd(w, " ").slice(0, w); for (let i = 0; i < w; i++) out[o + i] = b.charCodeAt(i); };
    const d = opts.start instanceof Date && !isNaN(opts.start) ? opts.start : new Date(2000, 0, 1);
    const p2 = (n) => String(n).padStart(2, "0");
    put(0, 8, "0");
    put(8, 80, opts.patient || "X X X X");
    put(88, 80, opts.recording || `Startdate ${p2(d.getDate())}-${MONTHS[d.getMonth()]}-${d.getFullYear()} X X X`);
    put(168, 8, `${p2(d.getDate())}.${p2(d.getMonth() + 1)}.${p2(d.getFullYear() % 100)}`);
    put(176, 8, `${p2(d.getHours())}.${p2(d.getMinutes())}.${p2(d.getSeconds())}`);
    put(184, 8, hdr); put(192, 44, "EDF+D"); put(236, 8, recs.length); put(244, 8, fit8(recDur)); put(252, 4, ns);
    let o = 256;
    const fields = [
      [16, (s) => s.label, ANNOT], [80, (s) => s.transducer, ""], [8, (s) => s.unitRaw ?? s.unit, ""],
      [8, (s) => fit8(s.physMin), "-1"], [8, (s) => fit8(s.physMax), "1"], [8, (s) => fit8(s.digMin), "-32768"], [8, (s) => fit8(s.digMax), "32767"],
      [80, (s) => s.prefilter, ""], [8, (s, i) => spr[i], annSpr], [32, () => "", ""],
    ];
    for (const [w, f, ann] of fields) { sigs.forEach((s, i) => put(o + i * w, w, f(s, i))); put(o + sigs.length * w, w, ann); o += ns * w; }

    // amostras: µV -> valor digital do arquivo original (mesmo ganho e deslocamento)
    const dv = new DataView(out.buffer);
    let pos = hdr;
    recs.forEach((x, r) => {
      sigs.forEach((s, i) => {
        const n = spr[i], s0 = Math.round(x * s.fs), lo = Math.min(s.digMin, s.digMax), hi = Math.max(s.digMin, s.digMax);
        for (let k = 0; k < n; k++) {
          const v = s.data[s0 + k] ?? 0;
          let q = Math.round((v - s.offset) / s.gain);
          q = q < lo ? lo : q > hi ? hi : q;
          dv.setInt16(pos, q, true); pos += 2;
        }
      });
      out.set(annBytes[r], pos); pos += annSpr * 2;
    });
    return { bytes: out, records: recs.length, recordDuration: recDur, segments: segs, duration: recs.length * recDur };
  }

  window.NeuroEDF = { parse, load, mapLabel, electrode, write, ANNOT };
})();
