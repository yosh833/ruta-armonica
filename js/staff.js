/* ==========================================================================
   Ruta Armónica · Renderizador de partituras breves en SVG
   Soporta clave de sol y de fa, armadura, notas sueltas o acordes, etiquetas.
   ========================================================================== */
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const LINE_GAP = 12;
  const STEP = LINE_GAP / 2;
  const SHARP_ORDER = ["F", "C", "G", "D", "A", "E", "B"];
  const FLAT_ORDER = ["B", "E", "A", "D", "G", "C", "F"];
  const REF_DIA = { treble: 4 * 7 + 2 /* E4 */, bass: 2 * 7 + 4 /* G2 */ };

  function el(name, attrs) {
    const n = document.createElementNS(SVG_NS, name);
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  function keyAlter(letter, key) {
    if (key > 0) { const i = SHARP_ORDER.indexOf(letter); return i > -1 && i < key ? 1 : 0; }
    if (key < 0) { const i = FLAT_ORDER.indexOf(letter); return i > -1 && i < -key ? -1 : 0; }
    return 0;
  }

  function accGlyph(note, key) {
    const ka = keyAlter(note.letter, key);
    if (note.acc === "#") return ka === 1 ? "" : "♯";
    if (note.acc === "b") return ka === -1 ? "" : "♭";
    // sin alteración escrita: ¿la armadura altera esta letra?
    if (ka !== 0) return "♮";
    return "";
  }

  function glyphClef(clef) { return clef === "bass" ? "𝄢" : "𝄞"; }

  /* Claves dibujadas como trazados vectoriales (Bravura, SIL Open Font License 1.1).
     El origen de cada glifo de clave SMuFL está en su línea de referencia:
     sol = línea de Sol (2.ª desde abajo); fa = línea de Fa (2.ª desde arriba). */
  const CLEF_G_PATH = "M376 415C374 427 376 428 382 434C398 449 419 470 438 491C522 583 572 702 572 815C572 902 548 988 507 1048C492 1070 466 1098 455 1098C441 1098 410 1072 390 1050C316 968 292 843 292 739C292 681 299 616 306 575C308 563 309 561 297 551C233 498 164 437 112 373C43 287 0 194 0 87C0 -87 119 -252 364 -252C387 -252 413 -250 433 -246C444 -244 446 -243 448 -255C460 -322 475 -409 475 -456C475 -604 375 -622 316 -622C262 -622 236 -606 236 -593C236 -586 245 -583 268 -576C299 -567 335 -540 335 -482C335 -427 300 -380 239 -380C172 -380 132 -433 132 -495C132 -560 171 -658 322 -658C389 -658 519 -628 519 -458C519 -401 501 -306 490 -244C488 -232 489 -233 503 -227C604 -187 671 -102 671 11C671 139 577 252 430 252C404 252 404 252 401 270ZM470 943C503 943 530 916 530 861C530 792 497 728 419 650C403 634 379 611 356 591C349 585 345 586 343 599C339 625 337 659 337 691C337 847 409 943 470 943ZM361 262C364 243 364 244 346 238C258 208 201 129 201 44C201 -46 248 -110 316 -133C324 -136 336 -139 343 -139C351 -139 355 -134 355 -128C355 -121 347 -118 340 -115C298 -97 268 -54 268 -8C268 49 307 92 368 109C384 113 386 112 388 101L438 -197C440 -208 439 -208 424 -211C408 -214 388 -216 368 -216C193 -216 80 -119 80 20C80 79 90 158 173 252C233 319 279 356 326 394C336 402 338 401 340 390ZM430 103C428 115 429 118 441 117C522 110 589 42 589 -46C589 -109 551 -160 495 -188C483 -194 481 -194 479 -182Z";
  const CLEF_F_PATH = "M252 262C78 262 0 135 0 39C0 -41 42 -110 123 -110C186 -110 229 -66 229 -4C229 60 182 100 133 100C106 100 96 93 83 93C70 93 67 101 67 111C67 151 127 224 229 224C335 224 381 120 381 -37C381 -140 359 -260 297 -356C237 -449 134 -534 10 -605C1 -610 -5 -615 -5 -623C-5 -629 -1 -635 8 -635C13 -635 19 -633 25 -630C158 -565 286 -489 392 -375C479 -281 531 -159 531 -28C531 146 425 262 252 262ZM629 180C598 180 574 156 574 125C574 94 598 70 629 70C660 70 684 94 684 125C684 156 660 180 629 180ZM630 -71C599 -71 576 -94 576 -125C576 -156 599 -179 630 -179C661 -179 684 -156 684 -125C684 -94 661 -71 630 -71Z";
  const CLEF_SCALE = LINE_GAP / 250;
  function clefNode(clef, lineY, x) {
    return el("path", {
      d: clef === "bass" ? CLEF_F_PATH : CLEF_G_PATH,
      class: "staff-clef",
      transform: `translate(${x} ${lineY}) scale(${CLEF_SCALE} -${CLEF_SCALE})`
    });
  }

  /**
   * render(spec) → SVGElement
   * spec = { clef:'treble'|'bass', key:0, events:[{ n:['C4','E4'], l:'T', s:'I' }], labels:true, aria:'...' }
   */
  function renderLegacy(spec) {
    const T = window.Theory;
    spec = spec || {};
    const clef = spec.clef === "bass" ? "bass" : "treble";
    const key = spec.key || 0;
    const showLabels = spec.labels !== false;
    const rawEvents = (spec.events || []).map(ev => {
      if (Array.isArray(ev)) ev = { n: ev };
      const notes = (ev.n || ev.notes || []).map(p => (typeof p === "string" ? T.parsePitch(p) : T.parsePitch(T.midiToPitch(p))));
      notes.sort((a, b) => a.midi - b.midi);
      return { notes, label: String(ev.l || ev.label || ""), sub: String(ev.s || ev.sub || "") };
    });
    const ref = REF_DIA[clef];

    // --- Geometría vertical ---
    let minRel = -4 * LINE_GAP, maxRel = 0;
    rawEvents.forEach(ev => ev.notes.forEach(n => {
      const r = -(n.dia - ref) * STEP;
      if (r < minRel) minRel = r;
      if (r > maxRel) maxRel = r;
    }));
    const topPad = Math.max(26, -minRel + 20);
    const staffTop = topPad;
    const bottomLine = staffTop + 4 * LINE_GAP;
    const labelSpace = showLabels ? 54 : 14;
    const height = Math.ceil(bottomLine + Math.max(labelSpace, maxRel + 20));

    // --- Geometría horizontal ---
    const keyGlyphs = Math.abs(key);
    const leftPad = 54 + (keyGlyphs ? 10 + keyGlyphs * 9 : 0);
    const cols = [];
    let cursor = leftPad;
    rawEvents.forEach(ev => {
      let accCount = 0;
      ev.notes.forEach(n => { if (accGlyph(n, key)) accCount++; });
      const extra = accCount ? 11 : 0;
      const cx = cursor + 20 + extra + (ev.notes.length > 4 ? 4 : 0);
      cols.push({ ev, cx, accCount });
      const textW = Math.max((ev.label || "").length * 6.2, (ev.sub || "").length * 4.9);
      cursor = cx + Math.max(44, textW + 14) + extra + (ev.notes.length > 4 ? 8 : 0);
    });
    const width = Math.max(spec.minWidth || 250, Math.ceil(cursor + 22));

    const svg = el("svg", {
      viewBox: `0 0 ${width} ${height}`, width, height, role: "img",
      "aria-label": spec.aria || "Ejemplo musical en partitura",
      xmlns: SVG_NS
    });
    svg.style.maxWidth = "100%";
    svg.style.height = "auto";

    const yOf = rel => bottomLine + rel;

    // --- Pentagrama ---
    for (let i = 0; i < 5; i++) {
      const y = staffTop + i * LINE_GAP;
      svg.appendChild(el("line", { x1: 10, x2: width - 10, y1: y, y2: y, class: "staff-stave" }));
    }

    // --- Clave (trazado vectorial sobre su línea de referencia) ---
    if (clef === "treble") {
      svg.appendChild(clefNode("treble", bottomLine - LINE_GAP, 10));
    } else {
      svg.appendChild(clefNode("bass", staffTop + LINE_GAP, 11));
    }

    // --- Armadura ---
    if (key > 0) {
      const posT = ["F5", "C5", "G5", "D5", "A4", "E5", "B4"];
      const posB = ["F3", "C3", "G3", "D3", "A2", "E3", "B2"];
      const list = clef === "bass" ? posB : posT;
      for (let i = 0; i < Math.min(7, key); i++) {
        const p = T.parsePitch(list[i]);
        const y = yOf(-(p.dia - ref) * STEP);
        const t = el("text", { x: 47 + i * 9, y: y + 6, class: "staff-key" }); t.textContent = "♯"; svg.appendChild(t);
      }
    } else if (key < 0) {
      const posT = ["B4", "E5", "A4", "D5", "G4", "C5", "F4"];
      const posB = ["B2", "E3", "A2", "D3", "G2", "C3", "F2"];
      const list = clef === "bass" ? posB : posT;
      for (let i = 0; i < Math.min(7, -key); i++) {
        const p = T.parsePitch(list[i]);
        const y = yOf(-(p.dia - ref) * STEP);
        const t = el("text", { x: 46 + i * 9, y: y + 5, class: "staff-key" }); t.textContent = "♭"; svg.appendChild(t);
      }
    }

    // --- Notas ---
    cols.forEach(col => {
      const { ev, cx } = col;
      const ledgerSet = new Set();
      ev.notes.forEach(n => {
        const rel = -(n.dia - ref) * STEP;
        const y = yOf(rel);
        // Líneas adicionales
        const off = n.dia - ref;
        if (off <= -2) { for (let k = -2; k >= off; k -= 2) ledgerSet.add(k); }
        if (off >= 10) { for (let k = 10; k <= off; k += 2) ledgerSet.add(k); }
      });
      ledgerSet.forEach(k => {
        const y = yOf(-k * STEP);
        svg.appendChild(el("line", { x1: cx - 11, x2: cx + 11, y1: y, y2: y, class: "staff-ledger" }));
      });
      ev.notes.forEach(n => {
        const rel = -(n.dia - ref) * STEP;
        const y = yOf(rel);
        const head = el("ellipse", { cx, cy: y, rx: 7.1, ry: 5.1, class: "staff-note", transform: `rotate(-22 ${cx} ${y})` });
        svg.appendChild(head);
        const g = accGlyph(n, key);
        if (g) {
          const t = el("text", { x: cx - 25, y: y + 7, class: "staff-acc", "text-anchor": "middle" });
          t.textContent = g; svg.appendChild(t);
        }
      });
      if (showLabels && (ev.label || ev.sub)) {
        if (ev.label) {
          const t = el("text", { x: cx, y: bottomLine + 29, class: "staff-label", "text-anchor": "middle" });
          t.textContent = ev.label; svg.appendChild(t);
        }
        if (ev.sub) {
          const t = el("text", { x: cx, y: bottomLine + (ev.label ? 42 : 29), class: "staff-sub", "text-anchor": "middle" });
          t.textContent = ev.sub; svg.appendChild(t);
        }
      }
    });

    return svg;
  }

  /* ====================================================================== */
  /*  MODO ARMÓNICO EN GRAN PENTAGRAMA: clave de sol + clave de fa          */
  /* ====================================================================== */

  function renderGrandLegacy(spec) {
    const T = window.Theory;
    spec = spec || {};
    const key = spec.key || 0;
    const showLabels = spec.labels !== false;
    // Notas desde el Do central (C4, MIDI 60) hacia arriba van a la clave de sol;
    // las inferiores a C4 van a la clave de fa. Así ninguna voz queda con
    // exceso de líneas adicionales en un pentagrama ajeno a su registro.
    const splitMidi = spec.splitMidi !== undefined ? spec.splitMidi : 60;
    const rawEvents = (spec.events || []).map(ev => {
      if (Array.isArray(ev)) ev = { n: ev };
      const notes = (ev.n || ev.notes || []).map(p => (typeof p === "string" ? T.parsePitch(p) : T.parsePitch(T.midiToPitch(p))));
      notes.sort((a, b) => a.midi - b.midi);
      return {
        treble: notes.filter(n => n.midi >= splitMidi),
        bass: notes.filter(n => n.midi < splitMidi),
        label: String(ev.l || ev.label || ""),
        sub: String(ev.s || ev.sub || "")
      };
    });
    const refT = REF_DIA.treble, refB = REF_DIA.bass;

    // --- Geometría vertical ---
    let minRelT = 0, maxRelT = 0, minRelB = 0, maxRelB = 0;
    rawEvents.forEach(ev => {
      ev.treble.forEach(n => { const r = -(n.dia - refT) * STEP; if (r < minRelT) minRelT = r; if (r > maxRelT) maxRelT = r; });
      ev.bass.forEach(n => { const r = -(n.dia - refB) * STEP; if (r < minRelB) minRelB = r; if (r > maxRelB) maxRelB = r; });
    });
    const trebleTop = Math.max(26, -minRelT + 18);
    const trebleBottom = trebleTop + 4 * LINE_GAP;
    const trebleDown = Math.max(0, maxRelT);
    const bassUp = Math.max(0, -minRelB - 4 * LINE_GAP);
    const gap = Math.max(34, trebleDown + bassUp + 26);
    const bassTop = trebleBottom + gap;
    const bassBottom = bassTop + 4 * LINE_GAP;
    const bassDown = Math.max(0, maxRelB);
    const labelsBase = bassBottom + bassDown + 29;
    const height = Math.ceil(labelsBase + (showLabels ? 30 : 8));

    // --- Geometría horizontal ---
    const leftPad = 54 + (Math.abs(key) ? 10 + Math.abs(key) * 9 : 0);
    const cols = [];
    let cursor = leftPad;
    rawEvents.forEach(ev => {
      let accCount = 0;
      ev.treble.concat(ev.bass).forEach(n => { if (accGlyph(n, key)) accCount++; });
      const extra = accCount ? 11 : 0;
      const count = ev.treble.length + ev.bass.length;
      const cx = cursor + 20 + extra + (count > 4 ? 4 : 0);
      cols.push({ ev, cx });
      const textW = Math.max((ev.label || "").length * 6.2, (ev.sub || "").length * 4.9);
      cursor = cx + Math.max(44, textW + 14) + extra + (count > 4 ? 8 : 0);
    });
    const width = Math.max(spec.minWidth || 250, Math.ceil(cursor + 22));

    const svg = el("svg", {
      viewBox: `0 0 ${width} ${height}`, width, height, role: "img",
      "aria-label": spec.aria || "Ejemplo musical en gran pentagrama (clave de sol y clave de fa)",
      xmlns: SVG_NS
    });
    svg.style.maxWidth = "100%";
    svg.style.height = "auto";
    const add = (tag, attrs) => { const n = el(tag, attrs); svg.appendChild(n); return n; };

    // --- Líneas de ambos pentagramas y barra de unión ---
    for (let i = 0; i < 5; i++) add("line", { x1: 10, x2: width - 10, y1: trebleTop + i * LINE_GAP, y2: trebleTop + i * LINE_GAP, class: "staff-stave" });
    for (let i = 0; i < 5; i++) add("line", { x1: 10, x2: width - 10, y1: bassTop + i * LINE_GAP, y2: bassTop + i * LINE_GAP, class: "staff-stave" });
    add("line", { x1: 8, x2: 8, y1: trebleTop, y2: bassBottom, class: "staff-barline", "stroke-width": 2.4 });

    // --- Claves (clave de sol sobre la 2.ª línea desde abajo; clave de fa sobre la 2.ª desde arriba) ---
    svg.appendChild(clefNode("treble", trebleBottom - LINE_GAP, 10));
    svg.appendChild(clefNode("bass", bassTop + LINE_GAP, 11));

    // --- Armaduras ---
    function drawKey(clef, staffBottom, ref) {
      if (key > 0) {
        const pos = clef === "bass" ? ["F3", "C3", "G3", "D3", "A2", "E3", "B2"] : ["F5", "C5", "G5", "D5", "A4", "E5", "B4"];
        for (let i = 0; i < Math.min(7, key); i++) {
          const p = T.parsePitch(pos[i]); const y = staffBottom - (p.dia - ref) * STEP;
          const t = add("text", { x: 47 + i * 9, y: y + 6, class: "staff-key" }); t.textContent = "♯";
        }
      } else if (key < 0) {
        const pos = clef === "bass" ? ["B2", "E3", "A2", "D3", "G2", "C3", "F2"] : ["B4", "E5", "A4", "D5", "G4", "C5", "F4"];
        for (let i = 0; i < Math.min(7, -key); i++) {
          const p = T.parsePitch(pos[i]); const y = staffBottom - (p.dia - ref) * STEP;
          const t = add("text", { x: 46 + i * 9, y: y + 5, class: "staff-key" }); t.textContent = "♭";
        }
      }
    }
    drawKey("treble", trebleBottom, refT);
    drawKey("bass", bassBottom, refB);

    // --- Notas por pentagrama ---
    function drawNotesOnStaff(notes, staffBottom, ref, cx) {
      if (!notes.length) return;
      const ledgerSet = new Set();
      notes.forEach(n => {
        const off = n.dia - ref;
        if (off <= -2) { for (let k = -2; k >= off; k -= 2) ledgerSet.add(k); }
        if (off >= 10) { for (let k = 10; k <= off; k += 2) ledgerSet.add(k); }
      });
      ledgerSet.forEach(k => {
        const y = staffBottom - k * STEP;
        add("line", { x1: cx - 11, x2: cx + 11, y1: y, y2: y, class: "staff-ledger" });
      });
      notes.forEach(n => {
        const y = staffBottom - (n.dia - ref) * STEP;
        add("ellipse", { cx, cy: y, rx: 7.1, ry: 5.1, class: "staff-note", transform: `rotate(-22 ${cx} ${y})` });
        const g = accGlyph(n, key);
        if (g) { const t = add("text", { x: cx - 25, y: y + 7, class: "staff-acc", "text-anchor": "middle" }); t.textContent = g; }
      });
    }

    cols.forEach(col => {
      const ev = col.ev, cx = col.cx;
      drawNotesOnStaff(ev.treble, trebleBottom, refT, cx);
      drawNotesOnStaff(ev.bass, bassBottom, refB, cx);
      if (showLabels && (ev.label || ev.sub)) {
        if (ev.label) {
          const t = add("text", { x: cx, y: labelsBase, class: "staff-label", "text-anchor": "middle" }); t.textContent = ev.label;
        }
        if (ev.sub) {
          const t = add("text", { x: cx, y: labelsBase + (ev.label ? 13 : 0), class: "staff-sub", "text-anchor": "middle" }); t.textContent = ev.sub;
        }
      }
    });
    return svg;
  }

  /* ====================================================================== */
  /*  MODO RÍTMICO: figuras, plicas, corcheas, ligaduras, silencios, compases */
  /* ====================================================================== */

  function isRhythmSpec(spec) {
    if (!spec) return false;
    if (spec.rhythmic || spec.staves) return true;
    return (spec.events || []).some(e => e && !Array.isArray(e) && (e.d !== undefined || e.dur !== undefined || e.rest || e.tie || e.dot));
  }

  function parseEv(ev) {
    if (Array.isArray(ev)) ev = { n: ev };
    return ev;
  }

  function restShape(svg, x, yTop, baseD, cls) {
    // baseD: 4 redonda, 2 blanca, 1 negra, 0.5 corchea
    if (baseD >= 4) {
      svg.appendChild(el("rect", { x: x - 6, y: yTop + 12, width: 12, height: 6, fill: "var(--ink)", class: cls }));
    } else if (baseD >= 2) {
      svg.appendChild(el("rect", { x: x - 6, y: yTop + 18, width: 12, height: 6, fill: "var(--ink)", class: cls }));
    } else if (baseD >= 1) {
      // silencio de negra estilizado
      const d = `M${x - 3} ${yTop + 14} L${x + 3} ${yTop + 20} L${x - 3} ${yTop + 27} L${x + 3} ${yTop + 33} C${x - 2} ${yTop + 32} ${x - 1} ${yTop + 36} ${x + 1} ${yTop + 39}`;
      svg.appendChild(el("path", { d, fill: "none", stroke: "var(--ink)", "stroke-width": 2.4, "stroke-linecap": "round", "stroke-linejoin": "round", class: cls }));
    } else {
      // silencio de corchea
      const d = `M${x + 2} ${yTop + 16} L${x - 2} ${yTop + 32}`;
      svg.appendChild(el("path", { d, fill: "none", stroke: "var(--ink)", "stroke-width": 2.1, "stroke-linecap": "round", class: cls }));
      svg.appendChild(el("path", { d: `M${x + 2} ${yTop + 16} C${x + 3} ${yTop + 20} ${x + 7} ${yTop + 21} ${x + 6} ${yTop + 26}`, fill: "none", stroke: "var(--ink)", "stroke-width": 2.1, "stroke-linecap": "round", class: cls }));
      svg.appendChild(el("circle", { cx: x - 1, cy: yTop + 20, r: 2.3, fill: "var(--ink)", class: cls }));
    }
  }

  function renderRhythm(spec) {
    const T = window.Theory;
    spec = spec || {};
    const key = spec.key || 0;
    const timeNum = (spec.time && spec.time[0]) || 4, timeDen = (spec.time && spec.time[1]) || 4;
    const barLen = spec.barLen || (timeNum * 4 / timeDen);
    const multi = !!(spec.staves && spec.staves.length > 1);
    const beatW = spec.beatW || (multi ? 26 : 29);
    const rawStaves = spec.staves ? spec.staves : [{ clef: spec.clef || "treble", events: spec.events || [], key: spec.key, stem: spec.stem, showTime: spec.showTime }];
    const showTimeAll = spec.showTime !== false;

    const staves = rawStaves.map((st, si) => {
      const clef = st.clef === "bass" ? "bass" : "treble";
      const ref = REF_DIA[clef];
      const stKey = st.key !== undefined ? st.key : key;
      const stemDir = st.stem || (multi ? (si === 0 ? "up" : "down") : "up");
      let t = 0;
      const events = (st.events || []).map(raw => {
        const ev = parseEv(raw);
        const baseD = ev.d !== undefined ? ev.d : (ev.dur !== undefined ? ev.dur : 4);
        const rest = !!ev.rest;
        const dot = !!ev.dot;
        const actualD = baseD * (dot ? 1.5 : 1);
        const notes = rest ? [] : (ev.n || ev.notes || []).map(p => (typeof p === "string" ? T.parsePitch(p) : T.parsePitch(T.midiToPitch(p)))).sort((a, b) => a.midi - b.midi);
        const o = { baseD, actualD, rest, dot, tie: !!ev.tie, notes, t, stemDir: ev.stem || stemDir, hasStem: !rest && baseD < 4, beamGroup: null, beamBeats: [] };
        t += actualD;
        return o;
      });
      const showTime = st.showTime !== undefined ? st.showTime : showTimeAll;
      return { clef, ref, key: stKey, stemDir, events, total: t, showTime };
    });
    const totalBeats = Math.max.apply(null, staves.map(s => s.total).concat([barLen]));
    const bars = Math.ceil((totalBeats - 1e-6) / barLen);

    // --- agrupación de corcheas para barras de unión ---
    staves.forEach(st => {
      const evs = st.events;
      let i = 0;
      while (i < evs.length) {
        const e = evs[i];
        if (!e.rest && e.baseD === 0.5 && !e.dot) {
          const beat = Math.floor(e.t + 1e-6);
          const grp = [e]; let j = i + 1;
          while (j < evs.length) {
            const nx = evs[j];
            if (nx.rest || nx.baseD !== 0.5 || nx.dot) break;
            if (Math.floor(nx.t + 1e-6) !== beat) break;
            if (Math.abs(nx.t - (grp[grp.length - 1].t + 0.5)) > 1e-6) break;
            grp.push(nx); j++;
          }
          if (grp.length >= 2) { grp.forEach(g => { g.beamGroup = grp; }); i = j; continue; }
        }
        i++;
      }
      // posiciones verticales relativas a la línea inferior (yRel = 0 en la línea inferior; negativo hacia arriba)
      evs.forEach(ev => {
        ev.noteRels = ev.notes.map(n => -(n.dia - st.ref) * STEP);
        if (!ev.rest && ev.notes.length) {
          const top = Math.min.apply(null, ev.noteRels), bot = Math.max.apply(null, ev.noteRels);
          if (ev.hasStem && !ev.beamGroup) ev.tipRel = ev.stemDir === "up" ? top - 28 : bot + 28;
          // altura provisional de la barra de unión (se afina luego)
          ev.topRel = top; ev.botRel = bot;
        }
      });
      // altura común de cada grupo de corcheas
      const seen = new Set();
      evs.forEach(ev => {
        if (!ev.beamGroup || seen.has(ev.beamGroup)) return;
        seen.add(ev.beamGroup);
        const g = ev.beamGroup;
        ev.beamGroupRel = ev.stemDir === "up" ? Math.min.apply(null, g.map(x => x.topRel - 28)) : Math.max.apply(null, g.map(x => x.botRel + 28));
        g.forEach(x => { x.tipRel = ev.beamGroupRel; });
      });
    });

    // --- geometría horizontal ---
    const keyGlyphs = Math.min(7, Math.abs(key));
    const timeW = staves.some(s => s.showTime) ? 26 : 0;
    const left = 46 + (keyGlyphs ? 10 + keyGlyphs * 9 : 0) + timeW + 10;
    const xAt = t => left + 10 + t * beatW;
    const width = Math.ceil(xAt(totalBeats) + 26);

    // --- geometría vertical ---
    let cursor = 18;
    staves.forEach((st, si) => {
      let minRel = -48, maxRel = 0;
      st.events.forEach(ev => {
        ev.noteRels.forEach(r => { if (r < minRel) minRel = r; if (r > maxRel) maxRel = r; });
        if (ev.tipRel !== undefined) { if (ev.tipRel < minRel) minRel = ev.tipRel; if (ev.tipRel > maxRel) maxRel = ev.tipRel; }
      });
      const above = Math.max(16, -minRel - 48 + 12);
      const below = Math.max(16, maxRel + 12);
      st.yTop = cursor + above;
      st.yBot = st.yTop + 48;
      st.above = above; st.below = below;
      cursor = st.yBot + below + (si < staves.length - 1 ? 22 : 0);
    });
    const labelY = cursor + 15;
    const height = Math.ceil(cursor + ((spec.barLabels && spec.barLabels.length) ? 24 : 10));
    const last = staves[staves.length - 1];
    const sysTop = staves[0].yTop, sysBot = last.yBot;

    const svg = el("svg", { viewBox: `0 0 ${width} ${height}`, width, height, role: "img", "aria-label": spec.aria || "Ejemplo musical en notación rítmica", xmlns: SVG_NS });
    svg.style.maxWidth = "100%"; svg.style.height = "auto";
    const g = (name, attrs) => { const n = el(name, attrs); svg.appendChild(n); return n; };

    // --- líneas del pentagrama ---
    staves.forEach(st => {
      for (let i = 0; i < 5; i++) g("line", { x1: 8, x2: width - 8, y1: st.yTop + i * LINE_GAP, y2: st.yTop + i * LINE_GAP, class: "staff-stave" });
    });
    if (multi) g("line", { x1: 8, x2: 8, y1: sysTop, y2: sysBot, class: "staff-barline", "stroke-width": 2.4 });

    // --- clave, armadura y compás ---
    staves.forEach(st => {
      if (st.clef === "treble") svg.appendChild(clefNode("treble", st.yBot - LINE_GAP, 11));
      else svg.appendChild(clefNode("bass", st.yTop + LINE_GAP, 12));
      // armadura
      if (st.key > 0) {
        const posT = ["F5", "C5", "G5", "D5", "A4", "E5", "B4"], posB = ["F3", "C3", "G3", "D3", "A2", "E3", "B2"];
        const list = st.clef === "bass" ? posB : posT;
        for (let i = 0; i < Math.min(7, st.key); i++) {
          const p = T.parsePitch(list[i]); const y = st.yBot - (p.dia - st.ref) * STEP;
          const t = g("text", { x: 48 + i * 9, y: y + 6, class: "staff-key" }); t.textContent = "♯";
        }
      } else if (st.key < 0) {
        const posT = ["B4", "E5", "A4", "D5", "G4", "C5", "F4"], posB = ["B2", "E3", "A2", "D3", "G2", "C3", "F2"];
        const list = st.clef === "bass" ? posB : posT;
        for (let i = 0; i < Math.min(7, -st.key); i++) {
          const p = T.parsePitch(list[i]); const y = st.yBot - (p.dia - st.ref) * STEP;
          const t = g("text", { x: 47 + i * 9, y: y + 5, class: "staff-key" }); t.textContent = "♭";
        }
      }
      if (st.showTime) {
        const tx = 50 + (keyGlyphs ? keyGlyphs * 9 + 4 : 0);
        const t1 = g("text", { x: tx, y: st.yTop + 21, class: "staff-timesig", "text-anchor": "middle" }); t1.textContent = String(timeNum);
        const t2 = g("text", { x: tx, y: st.yTop + 41, class: "staff-timesig", "text-anchor": "middle" }); t2.textContent = String(timeDen);
      }
    });

    // --- barras de compás ---
    for (let b = 1; b <= bars; b++) {
      const x = xAt(b * barLen);
      const isLast = b === bars;
      if (isLast) {
        g("line", { x1: x - 5, x2: x - 5, y1: sysTop, y2: sysBot, class: "staff-barline", "stroke-width": 1.4 });
        g("line", { x1: x, x2: x, y1: sysTop, y2: sysBot, class: "staff-barline", "stroke-width": 4.2 });
      } else {
        g("line", { x1: x, x2: x, y1: sysTop, y2: sysBot, class: "staff-barline", "stroke-width": 1.3 });
      }
    }

    // --- eventos por pentagrama ---
    staves.forEach(st => {
      const evs = st.events;
      // silencios
      evs.forEach(ev => { if (ev.rest) restShape(svg, xAt(ev.t) + 6, st.yTop, ev.baseD, "staff-rest"); });
      // notas, plicas, alteraciones, puntillos
      evs.forEach(ev => {
        if (ev.rest) return;
        const cx = xAt(ev.t) + 6;
        const ledgerSet = new Set();
        ev.notes.forEach(nd => {
          const off = nd.dia - st.ref;
          if (off <= -2) { for (let k = -2; k >= off; k -= 2) ledgerSet.add(k); }
          if (off >= 10) { for (let k = 10; k <= off; k += 2) ledgerSet.add(k); }
        });
        ledgerSet.forEach(k => {
          const y = st.yBot - k * STEP;
          g("line", { x1: cx - 11, x2: cx + 11, y1: y, y2: y, class: "staff-ledger" });
        });
        ev.notes.forEach((nd, ni) => {
          const rel = -(nd.dia - st.ref) * STEP;
          const y = st.yBot + rel;
          if (!ev.hasStem) {
            g("ellipse", { cx, cy: y, rx: 7.2, ry: 4.9, fill: "none", stroke: "var(--ink)", "stroke-width": 2.0, class: "staff-note-hollow", transform: `rotate(-18 ${cx} ${y})` });
          } else if (ev.baseD >= 2 && !ev.dot && ev.actualD >= 2 && ev.baseD !== 1) {
            // blanca
            g("ellipse", { cx, cy: y, rx: 6.3, ry: 4.5, fill: "none", stroke: "var(--ink)", "stroke-width": 1.9, class: "staff-note-hollow", transform: `rotate(-22 ${cx} ${y})` });
          } else if (ev.baseD >= 2) {
            // blanca con puntillo
            g("ellipse", { cx, cy: y, rx: 6.3, ry: 4.5, fill: "none", stroke: "var(--ink)", "stroke-width": 1.9, class: "staff-note-hollow", transform: `rotate(-22 ${cx} ${y})` });
          } else {
            // negra o corchea
            g("ellipse", { cx, cy: y, rx: 6.2, ry: 4.4, class: "staff-note", transform: `rotate(-22 ${cx} ${y})` });
          }
          const ag = accGlyph(nd, st.key);
          if (ag) {
            const t = g("text", { x: cx - 22, y: y + 7, class: "staff-acc", "text-anchor": "middle", "font-size": 20 }); t.textContent = ag;
          }
        });
        if (ev.dot) {
          // puntillo a la derecha de la cabeza (a la altura de la nota superior del acorde)
          const topRel = Math.min.apply(null, ev.noteRels);
          g("circle", { cx: cx + (ev.hasStem && ev.stemDir === "down" ? -12 : 12.5), cy: st.yBot + topRel - (topRel % 12 === 0 ? 0 : 0), r: 2.0, fill: "var(--ink)", class: "staff-dot" });
        }
        if (ev.hasStem) {
          const sx = cx + (ev.stemDir === "up" ? 5.3 : -5.3);
          const yStart = st.yBot + (ev.stemDir === "up" ? Math.min.apply(null, ev.noteRels) - 1 : Math.max.apply(null, ev.noteRels) + 1);
          const yEnd = st.yBot + ev.tipRel;
          g("line", { x1: sx, x2: sx, y1: yStart, y2: yEnd, stroke: "var(--ink)", "stroke-width": 1.45, "stroke-linecap": "round", class: "staff-stem" });
          if (ev.baseD === 0.5 && !ev.beamGroup) {
            // corchete de corchea aislada
            if (ev.stemDir === "up") g("path", { d: `M${sx} ${yEnd} C${sx + 8} ${yEnd + 6} ${sx + 10} ${yEnd + 15} ${sx + 4} ${yEnd + 22}`, fill: "none", stroke: "var(--ink)", "stroke-width": 2.3, "stroke-linecap": "round" });
            else g("path", { d: `M${sx} ${yEnd} C${sx + 8} ${yEnd - 6} ${sx + 10} ${yEnd - 15} ${sx + 4} ${yEnd - 22}`, fill: "none", stroke: "var(--ink)", "stroke-width": 2.3, "stroke-linecap": "round" });
          }
        }
      });
      // barras de unión de corcheas
      const seen = new Set();
      evs.forEach(ev => {
        if (!ev.beamGroup || seen.has(ev.beamGroup)) return;
        seen.add(ev.beamGroup);
        const grp = ev.beamGroup;
        const dir = ev.stemDir === "up" ? 5.3 : -5.3;
        const x1 = xAt(grp[0].t) + 6 + dir, x2 = xAt(grp[grp.length - 1].t) + 6 + dir;
        const by = st.yBot + ev.beamGroupRel;
        g("line", { x1, x2, y1: by, y2: by, stroke: "var(--ink)", "stroke-width": 4.8, "stroke-linecap": "butt", class: "staff-beam" });
      });
      // ligaduras de prolongación
      evs.forEach((ev, i) => {
        if (!ev.tie || ev.rest) return;
        for (let j = i + 1; j < evs.length; j++) {
          const nx = evs[j];
          if (nx.rest) continue;
          // buscar la misma altura en el evento siguiente
          for (const nd of ev.notes) {
            const match = nx.notes.find(m => m.midi === nd.midi);
            if (match) {
              const x1 = xAt(ev.t) + 6 + 5, x2 = xAt(nx.t) + 6 - 5;
              const y1 = st.yBot - (nd.dia - st.ref) * STEP, y2 = st.yBot - (match.dia - st.ref) * STEP;
              const below = ev.stemDir === "up" || !ev.hasStem;
              const dy = below ? 8 : -8, cy = (y1 + y2) / 2 + (below ? 11 : -11);
              g("path", { d: `M${x1} ${y1 + dy} Q${(x1 + x2) / 2} ${cy} ${x2} ${y2 + dy}`, fill: "none", stroke: "var(--ink)", "stroke-width": 1.6, "stroke-linecap": "round", class: "staff-tie" });
            }
          }
          break;
        }
      });
    });

    // --- etiquetas de compases ---
    if (spec.barLabels && spec.barLabels.length) {
      for (let b = 0; b < Math.min(spec.barLabels.length, bars); b++) {
        const t = g("text", { x: xAt((b + 0.5) * barLen) + 6, y: labelY + 6, class: "staff-sub", "text-anchor": "middle" });
        t.textContent = spec.barLabels[b];
      }
    }
    if (spec.barNotes && spec.barNotes.length) { /* reservado */ }
    return svg;
  }

  /** Elige el renderizador adecuado según el tipo de especificación */
  function render(spec) {
    if (!isRhythmSpec(spec) && spec && spec.clef === "grand") return renderGrandLegacy(spec);
    return isRhythmSpec(spec) ? renderRhythm(spec) : renderLegacy(spec);
  }

  /** Convierte una especificación rítmica en eventos con tiempos para el audio */
  function timedItems(spec) {
    const items = [];
    const barLen = spec.barLen || (((spec.time && spec.time[0]) || 4) * 4 / ((spec.time && spec.time[1]) || 4));
    const staves = spec.staves ? spec.staves : [{ clef: spec.clef || "treble", events: spec.events || [], key: spec.key }];
    staves.forEach(st => {
      let t = 0;
      (st.events || []).forEach(raw => {
        const ev = parseEv(raw);
        const baseD = ev.d !== undefined ? ev.d : (ev.dur !== undefined ? ev.dur : 4);
        const actualD = baseD * (ev.dot ? 1.5 : 1);
        if (!ev.rest) {
          const notes = (ev.n || ev.notes || []).map(p => (typeof p === "string" ? window.Theory.midiOf(p) : p));
          if (notes.length) items.push({ at: t, d: actualD, midis: notes });
        }
        t += actualD;
      });
    });
    return { items, total: Math.max(barLen, ...staves.map(st => (st.events || []).reduce((a, raw) => { const ev = parseEv(raw); const b = ev.d !== undefined ? ev.d : (ev.dur !== undefined ? ev.dur : 4); return a + b * (ev.dot ? 1.5 : 1); }, 0))) };
  }

  /** Hidrata todas las partituras dentro de root y conecta botones de escucha */
  function hydrate(root) {
    root.querySelectorAll(".ex-score[data-staff]").forEach(holder => {
      if (holder.dataset.rendered === "1") return;
      let spec;
      try { spec = JSON.parse(holder.dataset.staff); } catch (e) { console.warn("Partitura inválida", e); return; }
      holder.dataset.rendered = "1";
      try { holder.appendChild(render(spec)); } catch (e) { console.warn("No se pudo dibujar la partitura", e); }
      const scope = holder.closest(".example, .staff-block") || holder.parentElement;
      const btn = scope ? scope.querySelector(".btn-play") : null;
      if (!btn || btn.dataset.wired === "1") return;
      btn.dataset.wired = "1";
      btn.addEventListener("click", () => {
        let dur;
        if (isRhythmSpec(spec)) {
          const t = timedItems(spec);
          dur = window.Sound.playTimed(t.items, { beat: spec.beat || 0.4, totalBeats: t.total });
        } else {
          const events = (spec.events || []).map(ev => (Array.isArray(ev) ? { n: ev } : ev));
          dur = window.Sound.playEvents(events, { step: spec.step, each: spec.each });
        }
        btn.classList.add("playing");
        const original = btn.dataset.orig || btn.innerHTML;
        btn.dataset.orig = original;
        btn.innerHTML = "♪ Sonando…";
        clearTimeout(btn._t);
        btn._t = setTimeout(() => { btn.classList.remove("playing"); btn.innerHTML = original; }, Math.max(700, dur * 1000 + 180));
      });
    });
  }

  window.Staff = { render, renderRhythm, hydrate, isRhythmSpec, timedItems };
})();
