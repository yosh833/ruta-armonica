/* ==========================================================================
   Ruta Armónica · Widgets interactivos
   Piano, explorador de escalas, constructor de acordes, intervalos,
   progresiones funcionales, círculo de quintas, entrenamiento auditivo,
   laboratorio de especies (1:1), matriz dodecafónica y calculadora de conjuntos.
   ========================================================================== */
(function () {
  "use strict";
  const T = window.Theory, S = window.Sound;
  const esc = T.esc, mod = T.mod;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const PIANO_W = 34, PIANO_H = 168, BLACK_W = 22, BLACK_H = 104;
  const WHITE_PCS = [0, 2, 4, 5, 7, 9, 11];
  const FLAT_KEYS = { 1: 1, 3: 1, 5: 1, 8: 1, 10: 1 };

  function pcOptions(selected) {
    const names = ["Do", "Do♯ / Re♭", "Re", "Mi♭", "Mi", "Fa", "Fa♯ / Sol♭", "Sol", "La♭", "La", "Si♭", "Si"];
    return names.map((n, i) => `<option value="${i}" ${i === selected ? "selected" : ""}>${n}</option>`).join("");
  }

  /* ------------------------------------------------------------------ */
  /*  Teclado de piano reutilizable                                      */
  /* ------------------------------------------------------------------ */
  function buildPiano(container, opts) {
    opts = opts || {};
    const startOct = opts.startOct || 4, octaves = opts.octaves || 3;
    const whiteCount = octaves * 7;
    const avail = Math.max(260, container.clientWidth || 700);
    const kw = Math.max(20, Math.min(PIANO_W, Math.floor(avail / whiteCount)));
    const bw = Math.round(kw * 0.64), bh = 104;
    const totalW = whiteCount * kw;
    const wrap = document.createElement("div");
    wrap.className = "piano-wrap";
    const piano = document.createElement("div");
    piano.className = "piano";
    piano.style.width = totalW + "px";
    let wIdx = 0;
    const blackAfter = { 0: 1, 1: 3, 3: 6, 4: 8, 5: 10 }; // índice de blanca dentro de la octava → pc negro
    for (let o = 0; o < octaves; o++) {
      const oct = startOct + o;
      for (let w = 0; w < 7; w++) {
        const pc = WHITE_PCS[w];
        const midi = 12 * (oct + 1) + pc;
        const b = document.createElement("button");
        b.type = "button"; b.className = "pkey white"; b.dataset.pc = pc; b.dataset.midi = midi;
        b.style.left = (wIdx * kw) + "px"; b.style.width = kw + "px";
        b.setAttribute("aria-label", T.prettyPc(pc) + " " + oct);
        b.title = T.prettyPc(pc) + oct;
        b.innerHTML = `<span class="pk-label">${pc === 0 ? "Do" + oct : (kw >= 27 ? T.prettyPc(pc) : "")}</span>`;
        b.addEventListener("click", () => { S.playMidi(midi, { dur: 1.1 }); if (opts.onKey) opts.onKey(midi, pc); });
        piano.appendChild(b);
        if (blackAfter[w] !== undefined) {
          const bpc = blackAfter[w];
          const bm = 12 * (oct + 1) + bpc;
          const bb = document.createElement("button");
          bb.type = "button"; bb.className = "pkey black"; bb.dataset.pc = bpc; bb.dataset.midi = bm;
          bb.style.left = ((wIdx + 1) * kw - bw / 2) + "px"; bb.style.width = bw + "px"; bb.style.height = bh + "px";
          bb.title = T.prettyPc(bpc) + oct;
          bb.setAttribute("aria-label", T.prettyPc(bpc) + " " + oct);
          bb.innerHTML = `<span class="pk-label">${bw >= 20 ? T.prettyPc(bpc) : ""}</span>`;
          bb.addEventListener("click", () => { S.playMidi(bm, { dur: 1.1 }); if (opts.onKey) opts.onKey(bm, bpc); });
          piano.appendChild(bb);
        }
        wIdx++;
      }
    }
    wrap.appendChild(piano);
    container.appendChild(wrap);
    return {
      el: wrap,
      setPcs(pcs, rootPc) {
        $$(".pkey", piano).forEach(k => {
          const pc = +k.dataset.pc;
          k.classList.toggle("on", pcs.indexOf(pc) !== -1);
          k.classList.toggle("root", rootPc !== undefined && pc === rootPc);
        });
      },
      clear() { $$(".pkey", piano).forEach(k => k.classList.remove("on", "root")); }
    };
  }

  function miniStaff(spec) {
    const d = document.createElement("div");
    d.className = "w-staff-mini";
    try { d.appendChild(window.Staff.render(spec)); } catch (e) { console.warn(e); }
    return d;
  }

  /* ------------------------------------------------------------------ */
  /*  1. Explorador de escalas y colecciones                             */
  /* ------------------------------------------------------------------ */
  function explorador(el, props) {
    props = props || {};
    const state = { root: props.root || 0, kind: props.kind || (props.chord ? "chord:" + props.chord : "scale:" + (props.scale || "mayor")) };
    el.innerHTML = `
      <div class="w-row">
        <label class="w-field">Tónica<select data-x="root">${pcOptions(state.root)}</select></label>
        <label class="w-field">Escala o acorde<select data-x="kind">
          <optgroup label="Escalas y modos">${Object.keys(T.SCALES).map(k => `<option value="scale:${k}">${T.SCALES[k].name}</option>`).join("")}</optgroup>
          <optgroup label="Acordes">${Object.keys(T.CHORDS).map(k => `<option value="chord:${k}">${T.CHORDS[k].name}</option>`).join("")}</optgroup>
        </select></label>
      </div>
      <div class="w-panel" style="margin-bottom:14px;padding:10px 12px 4px"><div data-x="piano"></div></div>
      <div class="w-split">
        <div class="w-panel"><h5>En la partitura</h5><div data-x="staff"></div></div>
        <div class="w-result" data-x="out" style="margin-top:0"></div>
      </div>
      <div class="w-actions" style="margin-top:12px">
        <button class="btn sm primary" data-x="play">▶ Escuchar</button>
        <button class="btn sm soft" data-x="play2">▶ Descendente / Arpegio</button>
      </div>`;
    const selRoot = $('[data-x="root"]', el), selKind = $('[data-x="kind"]', el);
    selRoot.value = state.root; selKind.value = state.kind;
    const piano = buildPiano($('[data-x="piano"]', el), { octaves: 3 });
    let current = null;
    function update() {
      state.root = +selRoot.value; state.kind = selKind.value;
      const [type, key] = state.kind.split(":");
      const flats = !!FLAT_KEYS[state.root];
      let midis, pcs, rootPc = state.root, info = "", staffSpec;
      if (type === "scale") {
        const sc = T.SCALES[key];
        const steps = sc.steps, n = steps.length;
        midis = steps.map((s, i) => 60 + state.root + s);
        pcs = midis.map(m => mod(m, 12));
        const names = steps.map(s => T.prettyPc((state.root + s) % 12, flats));
        info = `<div class="notesline">${names.join(" · ")}${n < 12 ? " · (octava)" : ""}</div><div>${sc.info}</div><div class="w-hint">${n} sonidos · ${n > 1 ? "estructura en semitonos desde la tónica: " + steps.join(" – ") : ""}</div>`;
        staffSpec = { clef: "treble", events: midis.map((m, i) => ({ n: [T.midiToPitch(m, flats)], s: sc.degrees[i] || "" })) };
        current = { play: midis, play2: midis.slice().reverse() };
      } else {
        const ch = T.CHORDS[key];
        midis = T.chordMidis(state.root, key, 0, 4);
        pcs = midis.map(m => mod(m, 12));
        const names = midis.map(m => T.prettyPc(mod(m, 12), flats));
        info = `<div class="notesline">${names.join(" · ")}</div><div><strong>${T.chordName(state.root, key, flats)}</strong> — ${ch.name}. ${ch.info || ""}</div><div class="w-hint">Estructura en semitonos desde la fundamental: ${ch.iv.join(" – ")} (${ch.iv.length} sonidos${ch.iv.some(x => x > 11) ? ", con extensión" : ""}).</div>`;
        staffSpec = { clef: "treble", events: [{ n: midis.map(m => T.midiToPitch(m, flats)), l: T.chordName(state.root, key, flats) }] };
        current = { play: midis, play2: midis.slice().sort((a, b) => a - b) };
      }
      piano.setPcs(pcs, rootPc);
      const st = $('[data-x="staff"]', el); st.innerHTML = ""; st.appendChild(miniStaff(staffSpec));
      $('[data-x="out"]', el).innerHTML = info;
    }
    selRoot.addEventListener("change", update); selKind.addEventListener("change", update);
    $('[data-x="play"]', el).addEventListener("click", () => { if (!current) return; if (state.kind.startsWith("scale")) S.seq(current.play, { step: 0.26, dur: 0.8 }); else S.chord(current.play, { dur: 1.8 }); });
    $('[data-x="play2"]', el).addEventListener("click", () => {
      if (!current) return;
      if (state.kind.startsWith("scale")) S.seq(current.play2.concat([current.play[0]]), { step: 0.24, dur: 0.75 });
      else S.seq(current.play, { step: 0.2, dur: 1.0 });
    });
    update();
  }

  /* ------------------------------------------------------------------ */
  /*  2. Constructor de acordes (con inversiones)                        */
  /* ------------------------------------------------------------------ */
  function constructor(el, props) {
    props = props || {};
    const state = { root: props.root || 0, quality: props.quality || "maj", inv: props.inversion || 0 };
    const invNames = ["Estado fundamental", "1.ª inversión", "2.ª inversión", "3.ª inversión"];
    el.innerHTML = `
      <div class="w-row">
        <label class="w-field">Fundamental<select data-x="root">${pcOptions(state.root)}</select></label>
        <label class="w-field">Tipo de acorde<select data-x="quality">${Object.keys(T.CHORDS).map(k => `<option value="${k}">${T.CHORDS[k].name}</option>`).join("")}</select></label>
        <label class="w-field">Estado<select data-x="inv">${invNames.map((n, i) => `<option value="${i}">${n}</option>`).join("")}</select></label>
      </div>
      <div class="w-panel" style="margin-bottom:14px;padding:10px 12px 4px"><div data-x="piano"></div></div>
      <div class="w-split">
        <div class="w-panel"><h5>Disposición en el pentagrama</h5><div data-x="staff"></div></div>
        <div class="w-result" data-x="out" style="margin-top:0"></div>
      </div>
      <div class="w-actions" style="margin-top:12px">
        <button class="btn sm primary" data-x="play">▶ Escuchar acorde</button>
        <button class="btn sm soft" data-x="arp">▶ Arpegio</button>
        <button class="btn sm ghost" data-x="up">Subir una octava</button>
      </div>
      <div class="w-hint">Consejo: prueba a cambiar el estado del acorde y observa cómo cambia la nota más grave (el bajo) sin cambiar la función del acorde.</div>`;
    const selRoot = $('[data-x="root"]', el), selQ = $('[data-x="quality"]', el), selInv = $('[data-x="inv"]', el);
    selRoot.value = state.root; selQ.value = state.quality; selInv.value = state.inv;
    const piano = buildPiano($('[data-x="piano"]', el), { octaves: 3 });
    let octave = 4, currentMidis = [];
    function update() {
      state.root = +selRoot.value; state.quality = selQ.value; state.inv = +selInv.value;
      const ch = T.CHORDS[state.quality];
      const maxInv = ch.iv.length - 1;
      if (state.inv > maxInv) { state.inv = maxInv; selInv.value = maxInv; }
      $$("option", selInv).forEach((o, i) => { o.disabled = i > maxInv; });
      const flats = !!FLAT_KEYS[state.root] || ["dom7", "min7", "hdim7", "dim7", "aug7", "dom9b", "minMaj7"].includes(state.quality);
      currentMidis = T.chordMidis(state.root, state.quality, state.inv, octave);
      const pcs = currentMidis.map(m => mod(m, 12));
      const names = currentMidis.map(m => T.prettyPc(mod(m, 12), flats));
      const bass = T.prettyPc(mod(currentMidis[0], 12), flats);
      const invTxt = state.inv === 0 ? "la fundamental está en el bajo" : state.inv === 1 ? "la tercera está en el bajo (cifrado 6 o 6/3)" : state.inv === 2 ? "la quinta está en el bajo (cifrado 6/4)" : "la séptima está en el bajo (cifrado 2 o 4/2)";
      const fnMap = { maj: "T (si es tónica) / D (si es dominante) / S", min: "t / s / SII…", dim: "sII / DVII", aug: "DIII en menor", dom7: "D7", maj7: "T7 / S7…", min7: "SII7…", hdim7: "D/9 (sin fundamental)", dim7: "D/9♭ (sin fundamental)", add6: "T6 / S6…" };
      $('[data-x="out"]', el).innerHTML = `<div class="notesline">${names.join(" · ")}</div><div><strong>${T.chordName(state.root, state.quality, flats)}${state.inv && state.inv !== 0 ? " / " + bass : ""}</strong> — ${ch.name}. En esta disposición, ${invTxt}.</div><div class="w-hint">Intervalos desde la fundamental: ${ch.iv.join(" – ")} semitonos. ${fnMap[state.quality] ? "Uso funcional habitual: " + fnMap[state.quality] + "." : ""}</div>`;
      piano.setPcs(pcs, state.root);
      const st = $('[data-x="staff"]', el); st.innerHTML = "";
      st.appendChild(miniStaff({ clef: "treble", events: [{ n: currentMidis.map(m => T.midiToPitch(m, flats)), l: T.chordName(state.root, state.quality, flats), s: invNames[state.inv].split(" ")[0] }] }));
    }
    selRoot.addEventListener("change", update); selQ.addEventListener("change", () => { state.inv = 0; selInv.value = 0; update(); }); selInv.addEventListener("change", update);
    $('[data-x="play"]', el).addEventListener("click", () => S.chord(currentMidis, { dur: 2.0 }));
    $('[data-x="arp"]', el).addEventListener("click", () => S.seq(currentMidis, { step: 0.22, dur: 1.2 }));
    $('[data-x="up"]', el).addEventListener("click", () => { octave = octave === 4 ? 5 : 4; update(); });
    update();
  }

  /* ------------------------------------------------------------------ */
  /*  3. Explorador de intervalos                                        */
  /* ------------------------------------------------------------------ */
  function spellAbove(baseNote, ivKey) {
    const base = T.parsePitch(baseNote);
    const info = T.INTERVALS[ivKey];
    const m = /^(\d+)(.+)$/.exec(ivKey);
    const num = +m[1], qual = m[2];
    const simpleNum = ((num - 1) % 7) + 1;
    const octs = Math.floor((num - 1) / 7);
    const li = T.LETTERS.indexOf(base.letter);
    const targetIdx = li + (simpleNum - 1);
    const letter = T.LETTERS[targetIdx % 7];
    const oct = base.oct + octs + Math.floor(targetIdx / 7);
    const targetMidi = base.midi + info.semis;
    const natMidi = 12 * (oct + 1) + T.NAT[letter];
    const alt = targetMidi - natMidi;
    const acc = alt > 0 ? "#".repeat(alt) : alt < 0 ? "b".repeat(-alt) : "";
    return { pitch: letter + acc + oct, midi: targetMidi };
  }

  function intervalos(el, props) {
    props = props || {};
    const bases = ["C4", "D4", "E4", "F4", "G4", "A4", "B4"];
    const baseNames = { C4: "Do4", D4: "Re4", E4: "Mi4", F4: "Fa4", G4: "Sol4", A4: "La4", B4: "Si4" };
    const keys = Object.keys(T.INTERVALS);
    el.innerHTML = `
      <div class="w-row">
        <label class="w-field">Nota de partida<select data-x="base">${bases.map(b => `<option value="${b}">${baseNames[b]}</option>`).join("")}</select></label>
        <label class="w-field">Intervalo<select data-x="iv">${keys.map(k => `<option value="${k}">${T.INTERVALS[k].short} — ${T.INTERVALS[k].name}</option>`).join("")}</select></label>
      </div>
      <div class="int-notes" data-x="notes"></div>
      <div class="int-facts" data-x="facts"></div>
      <div class="w-panel" style="margin-top:10px"><h5>En el pentagrama</h5><div data-x="staff"></div></div>
      <div class="w-actions" style="margin-top:12px">
        <button class="btn sm primary" data-x="p1">▶ Melódico ascendente</button>
        <button class="btn sm soft" data-x="p2">▶ Armónico (a la vez)</button>
        <button class="btn sm ghost" data-x="p3">▶ Melódico descendente</button>
      </div>`;
    const selBase = $('[data-x="base"]', el), selIv = $('[data-x="iv"]', el);
    selBase.value = props.base || "C4"; selIv.value = props.interval || "3M";
    let cur = null;
    function update() {
      const base = selBase.value, key = selIv.value;
      const target = spellAbove(base, key);
      const b = T.parsePitch(base), t = T.parsePitch(target.pitch);
      const iv = T.intervalBetween(base, target.pitch);
      const semis = iv.semis;
      const simpleSemis = ((semis - 1) % 12) + 1;
      let cons = "Disonancia";
      if ([0, 7].includes(simpleSemis % 12) || simpleSemis === 12 || semis === 0) cons = "Consonancia perfecta";
      else if ([3, 4, 8, 9].includes(simpleSemis)) cons = "Consonancia imperfecta";
      const invInfo = T.INTERVALS[iv.inversion.split(" ")[0]] || { name: iv.inversion };
      cur = { low: Math.min(b.midi, t.midi), high: Math.max(b.midi, t.midi), parent: base };
      $('[data-x="notes"]', el).innerHTML = `<span class="inote">${T.pretty(base)}</span><span class="iplus">+ ${iv.label} →</span><span class="inote">${T.pretty(target.pitch)}</span>`;
      const invSimpleNum = 9 - iv.simpleNum;
      const invQual = ({ P: "P", M: "m", m: "M", A: "d", d: "A" })[iv.qual[0]] || "P";
      const qWord = { P: "justa", M: "mayor", m: "menor", A: "aumentada", d: "disminuida" };
      $('[data-x="facts"]', el).innerHTML = `
        <div class="int-fact"><b>Semitonos</b><span>${semis}</span></div>
        <div class="int-fact"><b>Inversión</b><span>${iv.simpleNum}ª ${qWord[iv.qual[0]]} ⇄ ${invSimpleNum}ª ${qWord[invQual]}</span></div>
        <div class="int-fact"><b>Carácter</b><span>${cons}</span></div>
        <div class="int-fact"><b>Tritono</b><span>${semis % 12 === 6 ? "Sí (6 semitonos)" : "No"}</span></div>`;
      const st = $('[data-x="staff"]', el); st.innerHTML = "";
      st.appendChild(miniStaff({ clef: "treble", key: 0, events: [{ n: [base], l: T.pretty(base) }, { n: [target.pitch], l: T.pretty(target.pitch), s: iv.label }] }));
    }
    selBase.addEventListener("change", update); selIv.addEventListener("change", update);
    $('[data-x="p1"]', el).addEventListener("click", () => S.seq([cur.low, cur.high], { step: 0.42, dur: 1.4 }));
    $('[data-x="p3"]', el).addEventListener("click", () => S.seq([cur.high, cur.low], { step: 0.42, dur: 1.4 }));
    $('[data-x="p2"]', el).addEventListener("click", () => S.chord([cur.low, cur.high], { dur: 2.0 }));
    update();
  }

  /* ------------------------------------------------------------------ */
  /*  4. Progresiones funcionales                                        */
  /* ------------------------------------------------------------------ */
  const PROGS = {
    major: [
      { id: "basica", name: "Cadencia básica (T – S – D – T)", desc: "El esquema funcional mínimo: tónica, subdominante, dominante y retorno a la tónica.", steps: [{ root: 0, q: "maj", fn: "T" }, { root: 5, q: "maj", fn: "S" }, { root: 7, q: "maj", fn: "D" }, { root: 0, q: "maj", fn: "T" }] },
      { id: "semi", name: "Semicadencia (T – S – D)", desc: "La frase queda suspendida en la dominante, con sensación de pregunta o pausa abierta.", steps: [{ root: 0, q: "maj", fn: "T" }, { root: 5, q: "maj", fn: "S" }, { root: 7, q: "maj", fn: "D" }] },
      { id: "gran", name: "Gran cadencia perfecta (T – S – T64 – D7 – T)", desc: "La cadencia conclusiva por excelencia. El 6/4 cadencial (T64) retrasa la dominante; luego D7 resuelve en T.", steps: [{ root: 0, q: "maj", fn: "T" }, { root: 5, q: "maj", fn: "S" }, { root: 0, q: "maj", inv: 2, fn: "T 6/4" }, { root: 7, q: "dom7", fn: "D7" }, { root: 0, q: "maj", fn: "T" }] },
      { id: "plagal", name: "Cadencia plagal (T – S – T)", desc: "El enlace S–T, de carácter suave y solemne; por eso se le llama también eclesiástica.", steps: [{ root: 0, q: "maj", fn: "T" }, { root: 5, q: "maj", fn: "S" }, { root: 0, q: "maj", fn: "T" }] },
      { id: "rota", name: "Cadencia rota (T – S – D7 – TVI)", desc: "La dominante engaña: en lugar de resolver en la tónica desciende a la tríada de VI, sustituto de tónica.", steps: [{ root: 0, q: "maj", fn: "T" }, { root: 5, q: "maj", fn: "S" }, { root: 7, q: "dom7", fn: "D7" }, { root: 9, q: "min", fn: "TVI" }] },
      { id: "sii", name: "Substituto de subdominante (T – SII – D7 – T)", desc: "El II grado (SII) reemplaza al IV: comparte dos notas con la subdominante y conduce naturalmente a la dominante.", steps: [{ root: 0, q: "maj", fn: "T" }, { root: 2, q: "min", fn: "SII" }, { root: 7, q: "dom7", fn: "D7" }, { root: 0, q: "maj", fn: "T" }] },
      { id: "sec", name: "Dominante secundaria (T – (D7)D – D7 – T)", desc: "El D7 del V (V7/V) convierte momentáneamente a la dominante en tónica secundaria: es una desviación modulativa.", steps: [{ root: 0, q: "maj", fn: "T" }, { root: 2, q: "dom7", fn: "(D7)D" }, { root: 7, q: "dom7", fn: "D7" }, { root: 0, q: "maj", fn: "T" }] },
      { id: "nap", name: "Sexta napolitana (T – sII♭ – D – T)", desc: "La subdominante menor sobre el II rebajado (sII♭), en primera inversión, baja al bajo hacia la dominante.", steps: [{ root: 0, q: "maj", fn: "T" }, { root: 1, q: "maj", inv: 1, fn: "sII♭" }, { root: 7, q: "maj", fn: "D" }, { root: 0, q: "maj", fn: "T" }] },
      { id: "quintas", name: "Círculo de quintas (T – S – DVII – DIII – TVI – SII – D – T)", desc: "Cadena de acordes por relación de quinta: cada fundamental desciende una quinta (o asciende una cuarta) hacia la siguiente.", steps: [{ root: 0, q: "maj", fn: "T" }, { root: 5, q: "maj", fn: "S" }, { root: 11, q: "dim", fn: "DVII" }, { root: 4, q: "min", fn: "DIII" }, { root: 9, q: "min", fn: "TVI" }, { root: 2, q: "min", fn: "SII" }, { root: 7, q: "maj", fn: "D" }, { root: 0, q: "maj", fn: "T" }] }
    ],
    minor: [
      { id: "basica", name: "Cadencia básica en menor (t – s – D – t)", desc: "En modo menor la tónica y la subdominante son menores; la dominante es mayor gracias a la sensible de la escala armónica.", steps: [{ root: 0, q: "min", fn: "t" }, { root: 5, q: "min", fn: "s" }, { root: 7, q: "maj", fn: "D" }, { root: 0, q: "min", fn: "t" }] },
      { id: "gran", name: "Gran cadencia en menor (t – s – t64 – D7 – t)", desc: "El mismo arco cadencial que en mayor, con las funciones menores y la dominante mayor con séptima.", steps: [{ root: 0, q: "min", fn: "t" }, { root: 5, q: "min", fn: "s" }, { root: 0, q: "min", inv: 2, fn: "t 6/4" }, { root: 7, q: "dom7", fn: "D7" }, { root: 0, q: "min", fn: "t" }] },
      { id: "sii", name: "Subdominante menor sobre II (t – sII – D7 – t)", desc: "En la escala armónica el II grado es una tríada disminuida (sII); suele usarse en primera inversión con la tercera duplicada.", steps: [{ root: 0, q: "min", fn: "t" }, { root: 2, q: "dim", inv: 1, fn: "sII" }, { root: 7, q: "dom7", fn: "D7" }, { root: 0, q: "min", fn: "t" }] },
      { id: "dorica", name: "Giro dórico (t – SII – D – t)", desc: "Con la escala menor dórica, el II grado es menor (SII) y su sexta dórica asciende a la sensible de la dominante.", steps: [{ root: 0, q: "min", fn: "t" }, { root: 2, q: "min", fn: "SII" }, { root: 7, q: "maj", fn: "D" }, { root: 0, q: "min", fn: "t" }] },
      { id: "rota", name: "Cadencia rota en menor (t – s – D – tVI)", desc: "La dominante resuelve en el VI grado, que en menor es un acorde mayor (tVI): la tónica queda sustituida.", steps: [{ root: 0, q: "min", fn: "t" }, { root: 5, q: "min", fn: "s" }, { root: 7, q: "maj", fn: "D" }, { root: 8, q: "maj", fn: "tVI" }] },
      { id: "andaluza", name: "Cadencia andaluza (t – dVII – tVI – D)", desc: "Descenso de bajo por grados conjuntos: i – VII – VI – V. El acorde de VII es aquí dominante menor (dVII) y se encadena con s (d–s–D).", steps: [{ root: 0, q: "min", fn: "t" }, { root: 10, q: "maj", fn: "dVII" }, { root: 8, q: "maj", fn: "tVI" }, { root: 7, q: "maj", fn: "D" }] },
      { id: "sec", name: "Dominante secundaria (t – (D7)D – D7 – t)", desc: "El D7 del V desvía la atención hacia la dominante antes de la cadencia final.", steps: [{ root: 0, q: "min", fn: "t" }, { root: 2, q: "dom7", fn: "(D7)D" }, { root: 7, q: "dom7", fn: "D7" }, { root: 0, q: "min", fn: "t" }] },
      { id: "nap", name: "Napolitano en menor (t – sII♭ – D – t)", desc: "El napolitano es idéntico en mayor y en menor: acorde mayor sobre el II grado rebajado (sII♭).", steps: [{ root: 0, q: "min", fn: "t" }, { root: 1, q: "maj", inv: 1, fn: "sII♭" }, { root: 7, q: "maj", fn: "D" }, { root: 0, q: "min", fn: "t" }] }
    ]
  };

  function progresiones(el, props) {
    props = props || {};
    const state = { key: props.key !== undefined ? props.key : 0, mode: props.mode || "major", prog: props.prog || "basica" };
    el.innerHTML = `
      <div class="w-row">
        <label class="w-field">Tonalidad<select data-x="key">${pcOptions(state.key)}</select></label>
        <label class="w-field">Modo<select data-x="mode"><option value="major">Mayor</option><option value="minor">Menor</option></select></label>
        <label class="w-field" style="flex:1;min-width:220px">Progresión<select data-x="prog"></select></label>
      </div>
      <div data-x="desc" class="w-hint" style="font-size:0.9rem;margin:4px 0 6px"></div>
      <div class="prog-steps" data-x="steps"></div>
      <div class="w-panel"><h5>Realización (acordes en bloque)</h5><div data-x="staff"></div></div>
      <div class="w-actions" style="margin-top:12px">
        <button class="btn sm primary" data-x="play">▶ Escuchar progresión</button>
        <span class="w-hint" data-x="names"></span>
      </div>`;
    const selKey = $('[data-x="key"]', el), selMode = $('[data-x="mode"]', el), selProg = $('[data-x="prog"]', el);
    selKey.value = state.key; selMode.value = state.mode;
    let timers = [], cur = null;
    function fillProgs() {
      const list = PROGS[state.mode];
      selProg.innerHTML = list.map(p => `<option value="${p.id}">${p.name}</option>`).join("");
      if (!list.some(p => p.id === state.prog)) state.prog = list[0].id;
      selProg.value = state.prog;
    }
    function update() {
      state.key = +selKey.value; state.mode = selMode.value; state.prog = selProg.value;
      const preset = PROGS[state.mode].find(p => p.id === state.prog) || PROGS[state.mode][0];
      const flats = !!FLAT_KEYS[state.key];
      const chords = preset.steps.map(st => {
        const rootPc = mod(state.key + st.root, 12);
        const midis = T.chordMidis(rootPc, st.q, st.inv || 0, 3);
        return { midis, rootPc, q: st.q, fn: st.fn, inv: st.inv || 0 };
      });
      cur = chords;
      $('[data-x="desc"]', el).textContent = preset.desc;
      $('[data-x="steps"]', el).innerHTML = preset.steps.map((st, i) => {
        const rootPc = mod(state.key + st.root, 12);
        return `<div class="prog-step" data-step="${i}"><span class="ps-fn">${st.fn}</span><span class="ps-chord">${T.chordName(rootPc, st.q, flats)}${st.inv ? " / " + T.prettyPc(mod(rootPc + T.CHORDS[st.q].iv[st.inv], 12), flats) : ""}</span></div>`;
      }).join("");
      const events = chords.map(c => ({ n: c.midis.map(m => T.midiToPitch(m, flats)), l: c.fn, s: T.chordName(c.rootPc, c.q, flats) + (c.inv ? "/" + T.prettyPc(mod(c.rootPc + T.CHORDS[c.q].iv[c.inv], 12), flats) : "") }));
      const st = $('[data-x="staff"]', el); st.innerHTML = ""; st.appendChild(miniStaff({ clef: "grand", events }));
      $('[data-x="names"]', el).innerHTML = "Funciones: " + preset.steps.map(s => `<span class="fn">${s.fn}</span>`).join(" → ");
    }
    selKey.addEventListener("change", update);
    selMode.addEventListener("change", () => { state.mode = selMode.value; fillProgs(); update(); });
    selProg.addEventListener("change", update);
    $('[data-x="play"]', el).addEventListener("click", () => {
      if (!cur) return;
      timers.forEach(clearTimeout); timers = [];
      const each = 1.3;
      S.progression(cur.map(c => c.midis), { each });
      const stepEls = $$(".prog-step", el);
      stepEls.forEach((s, i) => {
        timers.push(setTimeout(() => { stepEls.forEach(x => x.classList.remove("active")); s.classList.add("active"); }, i * each * 1000 + 30));
        timers.push(setTimeout(() => s.classList.remove("active"), (i + 1) * each * 1000));
      });
    });
    fillProgs(); update();
  }

  /* ------------------------------------------------------------------ */
  /*  5. Círculo de quintas                                              */
  /* ------------------------------------------------------------------ */
  const CIRCLE = [
    { maj: "Do", rel: "La", sharp: 0, pc: 0, minorPc: 9 },
    { maj: "Sol", rel: "Mi", sharp: 1, pc: 7, minorPc: 4 },
    { maj: "Re", rel: "Si", sharp: 2, pc: 2, minorPc: 11 },
    { maj: "La", rel: "Fa♯", sharp: 3, pc: 9, minorPc: 6 },
    { maj: "Mi", rel: "Do♯", sharp: 4, pc: 4, minorPc: 1 },
    { maj: "Si", rel: "Sol♯", sharp: 5, pc: 11, minorPc: 8 },
    { maj: "Fa♯", rel: "Re♯", sharp: 6, pc: 6, minorPc: 3 },
    { maj: "Re♭", rel: "Si♭", sharp: -5, pc: 1, minorPc: 10 },
    { maj: "La♭", rel: "Fa", sharp: -4, pc: 8, minorPc: 5 },
    { maj: "Mi♭", rel: "Do", sharp: -3, pc: 3, minorPc: 0 },
    { maj: "Si♭", rel: "Sol", sharp: -2, pc: 10, minorPc: 7 },
    { maj: "Fa", rel: "Re", sharp: -1, pc: 5, minorPc: 2 }
  ];
  const SHARP_NAMES = ["Fa♯", "Do♯", "Sol♯", "Re♯", "La♯", "Mi♯", "Si♯"];
  const FLAT_NAMES = ["Si♭", "Mi♭", "La♭", "Re♭", "Sol♭", "Do♭", "Fa♭"];
  const MAJOR_FNS = ["T", "SII", "DIII", "S", "D", "TVI", "DVII"];
  const MAJOR_ROMAN = ["I", "ii", "iii", "IV", "V", "vi", "vii°"];

  function polar(cx, cy, r, deg) { const a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function wedge(cx, cy, r1, r2, a0, a1) {
    const [x1, y1] = polar(cx, cy, r2, a0), [x2, y2] = polar(cx, cy, r2, a1), [x3, y3] = polar(cx, cy, r1, a1), [x4, y4] = polar(cx, cy, r1, a0);
    const large = a1 - a0 > 180 ? 1 : 0;
    return `M${x1} ${y1} A${r2} ${r2} 0 ${large} 1 ${x2} ${y2} L${x3} ${y3} A${r1} ${r1} 0 ${large} 0 ${x4} ${y4} Z`;
  }

  function circulo(el, props) {
    props = props || {};
    const state = { idx: props.index || 0 };
    el.innerHTML = `
      <div class="circle-wrap">
        <div class="circle-svg-wrap" data-x="svg"></div>
        <div class="circle-info" data-x="info"></div>
      </div>
      <div class="w-hint" style="margin-top:10px">A la derecha de cada punto cardinal (en sentido horario) cada tónica sube una quinta justa. Las tonalidades vecinas comparten casi todo su material: son las más cercanas para modular o desviarse.</div>`;
    function draw() {
      const cx = 170, cy = 170, R = 162, r1 = 84, r2 = 126;
      const colors = ["#8c2f2f", "#b8893b", "#2f6f6b", "#2f5a8a", "#5b4a8a", "#7a3f6d"];
      let svg = `<svg viewBox="0 0 340 340" role="img" aria-label="Círculo de quintas">`;
      svg += `<circle cx="170" cy="170" r="${r1}" fill="var(--surface-2)" stroke="var(--line)"/>`;
      CIRCLE.forEach((c, i) => {
        const a0 = i * 30, a1 = a0 + 30;
        const selected = i === state.idx;
        const fill = selected ? "var(--accent)" : (i % 2 ? "color-mix(in srgb, var(--surface-2) 70%, var(--line))" : "var(--surface)");
        svg += `<path class="circle-seg" data-i="${i}" d="${wedge(cx, cy, r1, R, a0, a1)}" fill="${fill}" stroke="var(--line)" stroke-width="1"/>`;
        const [tx, ty] = polar(cx, cy, (r1 + R) / 2, a0 + 15);
        svg += `<text x="${tx}" y="${ty + 5}" text-anchor="middle" font-family="var(--serif)" font-weight="700" font-size="16" fill="${selected ? "var(--surface)" : "var(--ink)"}" pointer-events="none">${c.maj}</text>`;
        const [mx, my] = polar(cx, cy, r1 - 21, a0 + 15);
        svg += `<text x="${mx}" y="${my + 4}" text-anchor="middle" font-family="var(--sans)" font-size="10.5" font-weight="600" fill="var(--muted)" pointer-events="none">${c.rel}</text>`;
      });
      svg += `<text x="170" y="167" text-anchor="middle" font-family="var(--serif)" font-size="27" font-weight="700" fill="var(--accent)">${CIRCLE[state.idx].maj}</text>`;
      svg += `<text x="170" y="187" text-anchor="middle" font-family="var(--serif)" font-style="italic" font-size="13.5" fill="var(--ink-2)">${CIRCLE[state.idx].rel} menor</text>`;
      svg += `</svg>`;
      const wrap = $('[data-x="svg"]', el); wrap.innerHTML = svg;
      $$(".circle-seg", wrap).forEach(p => p.addEventListener("click", () => { state.idx = +p.dataset.i; draw(); }));
      renderInfo();
    }
    function renderInfo() {
      const holder = document.querySelector("[data-circle-staff]");
      if (holder) holder.innerHTML = "";
      const c = CIRCLE[state.idx];
      const flats = c.sharp < 0;
      const steps = T.SCALES.mayor.steps;
      let arm;
      if (c.sharp === 0) arm = "Sin alteraciones en la armadura.";
      else if (c.sharp > 0) arm = `${c.sharp} sostenido${c.sharp > 1 ? "s" : ""}: ${SHARP_NAMES.slice(0, c.sharp).join(", ")}.`;
      else arm = `${-c.sharp} bemol${c.sharp < -1 ? "es" : ""}: ${FLAT_NAMES.slice(0, -c.sharp).join(", ")}.`;
      // Sostenidos/bemoles de la relativa menor: los mismos que la mayor
      let chordsHtml = "";
      for (let i = 0; i < 7; i++) {
        const tr = T.diatonicTriad(c.pc, steps, i);
        chordsHtml += `<button type="button" class="diat-chord" data-root="${tr.root}" data-q="${tr.quality}" title="Escuchar ${T.chordName(tr.root, tr.quality, flats)}"><b>${MAJOR_ROMAN[i]}</b><span>${T.chordName(tr.root, tr.quality, flats)}</span><small>${MAJOR_FNS[i]}</small></button>`;
      }
      $('[data-x="info"]', el).innerHTML = `
        <h5>${c.maj} mayor</h5>
        <div class="ci-sub">Relativa menor: <strong>${c.rel} menor</strong> · ${arm}</div>
        <div class="diat-chords">${chordsHtml}</div>
        <div class="w-staff-mini" data-circle-staff style="margin:8px 0 12px;padding:4px"></div>
        <div class="w-actions">
          <button class="btn sm primary" data-act="scale">▶ Escala de ${c.maj}</button>
          <button class="btn sm soft" data-act="tonic">▶ Acorde de tónica</button>
          <button class="btn sm ghost" data-act="rel">▶ Relativa menor</button>
        </div>
        <div class="w-hint">Haz clic en cualquier grado para oír su tríada. Observa cómo la subdominante (IV) está a un paso en sentido antihorario y la dominante (V) a un paso en sentido horario.</div>`;
      $$(".diat-chord", el).forEach(b => b.addEventListener("click", () => {
        const r = +b.dataset.root; S.chord(T.chordMidis(r, b.dataset.q, 0, 4), { dur: 1.7 });
        const midis = T.chordMidis(r, b.dataset.q, 0, 4).map(m => T.midiToPitch(m, flats));
        showChordStaff([{ n: midis, l: T.chordName(r, b.dataset.q, flats) }]);
      }));
      $('[data-act="scale"]', el).addEventListener("click", () => S.seq(steps.map(s => 60 + c.pc + s), { step: 0.25, dur: 0.8 }));
      $('[data-act="tonic"]', el).addEventListener("click", () => S.chord(T.chordMidis(c.pc, "maj", 0, 4), { dur: 1.8 }));
      $('[data-act="rel"]', el).addEventListener("click", () => {
        const pcs = T.scalePcs(T.SCALES.menorNatural.steps, c.minorPc);
        S.seq(pcs.map(p => 60 + p).concat([60 + c.minorPc + 12]), { step: 0.27, dur: 0.8 });
      });
    }
    draw();
  }
  // Pequeño panel auxiliar para mostrar el último acorde pulsado en el círculo
  function showChordStaff(events) {
    const holder = document.querySelector("[data-circle-staff]");
    if (!holder) return;
    holder.innerHTML = ""; holder.appendChild(miniStaff({ clef: "treble", events }));
  }

  /* ------------------------------------------------------------------ */
  /*  6. Entrenamiento auditivo                                          */
  /* ------------------------------------------------------------------ */
  const EAR = {
    intervalos: {
      label: "Intervalos", pool: [["2ª menor", 1], ["2ª mayor", 2], ["3ª menor", 3], ["3ª mayor", 4], ["4ª justa", 5], ["Tritono", 6], ["5ª justa", 7], ["6ª menor", 8], ["6ª mayor", 9], ["7ª menor", 10], ["7ª mayor", 11], ["8ª justa", 12]],
      tip: "Escucha dos notas: primero el intervalo armónico (a la vez) y también el melódico. Cuenta los semitonos desde la nota grave."
    },
    acordes: {
      label: "Cualidad de acordes", pool: [["Mayor", "maj"], ["Menor", "min"], ["Disminuido", "dim"], ["Aumentado", "aug"], ["7ª de dominante", "dom7"], ["7ª mayor", "maj7"], ["7ª menor", "min7"], ["7ª disminuida", "dim7"]],
      tip: "Reconoce primero la tríada (mayor/menor/disminuida/aumentada) y después si tiene séptima."
    },
    cadencia: {
      label: "Cadencias", pool: [["Perfecta (V–I)", "perfecta"], ["Plagal (IV–I)", "plagal"], ["Semicadencia (I–V)", "semi"], ["Rota (I–IV–V7–vi)", "rota"]],
      tip: "Escucha el bajo y el acorde final: ¿la dominante resuelve en tónica, o engaña?"
    }
  };

  function entrenamiento(el, props) {
    props = props || {};
    const state = { mode: props.mode || "intervalos", answer: null, answered: false, options: [], correct: 0, total: 0, streak: 0, best: 0, q: null };
    el.innerHTML = `
      <div class="w-row">
        <label class="w-field">¿Qué quieres entrenar?<select data-x="mode">${Object.keys(EAR).map(k => `<option value="${k}">${EAR[k].label}</option>`).join("")}</select></label>
        <button class="btn sm soft" data-x="reset" style="margin-left:auto">Reiniciar puntaje</button>
      </div>
      <div class="w-hint" data-x="tip" style="font-size:0.9rem"></div>
      <div class="ear-stage">
        <button class="ear-big" data-x="replay" aria-label="Escuchar de nuevo" title="Escuchar de nuevo">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
        <div class="ear-opts" data-x="opts"></div>
        <div class="ear-feedback" data-x="fb"></div>
        <div class="w-actions" style="justify-content:center">
          <button class="btn sm primary" data-x="next">Siguiente pregunta →</button>
          <button class="btn sm ghost" data-x="harmonic" hidden>Escuchar armónico</button>
        </div>
        <div class="ear-scoreline"><span>Aciertos: <b data-x="score">0 / 0</b></span><span>Racha: <b data-x="streak">0</b></span><span>Mejor racha: <b data-x="best">0</b></span></div>
      </div>`;
    const selMode = $('[data-x="mode"]', el);
    selMode.value = state.mode;
    function playQuestion(again) {
      if (!state.q) return;
      const q = state.q;
      if (state.mode === "intervalos") {
        if (again) S.seq([q.low, q.high], { step: 0.5, dur: 1.5 }); else { S.chord([q.low, q.high], { dur: 1.8 }); setTimeout(() => { if (state.q === q) S.seq([q.low, q.high], { step: 0.46, dur: 1.2 }); }, 2100); }
      } else if (state.mode === "acordes") {
        S.chord(q.midis, { dur: 2.1 });
      } else {
        S.progression(q.chords, { each: 1.05, dur: 1.0 });
      }
    }
    function newQuestion() {
      state.answered = false; state.answer = null;
      const cfg = EAR[state.mode];
      const pool = cfg.pool;
      const item = T.rand(pool);
      const distract = T.shuffle(pool.filter(p => p[0] !== item[0])).slice(0, 3);
      state.options = T.shuffle([item].concat(distract));
      state.q = { correctLabel: item[0], item };
      if (state.mode === "intervalos") {
        const low = 55 + Math.floor(Math.random() * 12);
        state.q.low = low; state.q.high = low + item[1];
      } else if (state.mode === "acordes") {
        const root = Math.floor(Math.random() * 12);
        state.q.midis = T.chordMidis(root, item[1], 0, 4);
      } else {
        const key = Math.floor(Math.random() * 12);
        const C = (off, q, inv) => T.chordMidis(mod(key + off, 12), q, inv || 0, 3);
        const map = {
          perfecta: [C(7, "maj"), C(0, "maj")],
          plagal: [C(5, "maj"), C(0, "maj")],
          semi: [C(0, "maj"), C(5, "maj"), C(7, "maj")],
          rota: [C(0, "maj"), C(5, "maj"), C(7, "dom7"), C(9, "min")]
        };
        state.q.chords = map[item[1]];
      }
      $('[data-x="tip"]', el).textContent = cfg.tip;
      $('[data-x="fb"]', el).textContent = ""; $('[data-x="fb"]', el).className = "ear-feedback";
      renderOpts();
      setTimeout(() => playQuestion(false), 180);
    }
    function renderOpts() {
      const opts = $('[data-x="opts"]', el);
      opts.innerHTML = state.options.map((o, i) => `<button type="button" class="ear-opt" data-i="${i}" ${state.answered ? "disabled" : ""}>${o[0]}</button>`).join("");
      $$(".ear-opt", opts).forEach(b => b.addEventListener("click", () => choose(+b.dataset.i)));
    }
    function choose(i) {
      if (state.answered) return;
      state.answered = true; state.total++;
      const ok = state.options[i][0] === state.q.correctLabel;
      if (ok) { state.correct++; state.streak++; state.best = Math.max(state.best, state.streak); } else state.streak = 0;
      $$(".ear-opt", el).forEach((b, j) => {
        b.disabled = true;
        if (state.options[j][0] === state.q.correctLabel) b.classList.add("correct");
        else if (j === i) b.classList.add("wrong");
      });
      const fb = $('[data-x="fb"]', el);
      fb.className = "ear-feedback " + (ok ? "ok" : "bad");
      fb.textContent = ok ? `✓ ¡Correcto! Era ${state.q.correctLabel}.` : `✗ No era esa. La respuesta correcta es ${state.q.correctLabel}.`;
      updateScore();
      $('[data-x="next"]', el).focus({ preventScroll: true });
    }
    function updateScore() {
      $('[data-x="score"]', el).textContent = `${state.correct} / ${state.total}`;
      $('[data-x="streak"]', el).textContent = state.streak;
      $('[data-x="best"]', el).textContent = state.best;
    }
    selMode.addEventListener("change", () => { state.mode = selMode.value; state.correct = state.total = state.streak = state.best = 0; updateScore(); newQuestion(); });
    $('[data-x="next"]', el).addEventListener("click", newQuestion);
    $('[data-x="replay"]', el).addEventListener("click", () => playQuestion(true));
    $('[data-x="reset"]', el).addEventListener("click", () => { state.correct = state.total = state.streak = state.best = 0; updateScore(); newQuestion(); });
    newQuestion();
  }

  /* ------------------------------------------------------------------ */
  /*  7. Laboratorio de especies 1:1 (contrapunto modal)                 */
  /* ------------------------------------------------------------------ */
  const CF_DORIAN = ["D3", "F3", "E3", "D3", "G3", "F3", "A3", "G3", "F3", "E3", "D3"];
  const SP_OPTIONS = [3, 5, 6, 8, 10, 12, 13, 15];
  const NORMAL_LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  function diatonicAbove(cfPitch, ivNum) {
    // D dorien = notas naturales; ivNum es un intervalo diatónico simple o compuesto
    const cf = T.parsePitch(cfPitch);
    const stepsUp = ivNum - 1;
    const targetDia = cf.dia + stepsUp;
    const letterIdx = mod(targetDia, 7);
    const oct = Math.floor(targetDia / 7);
    const letter = T.LETTERS[letterIdx];
    const pc = NORMAL_LETTER_PC[letter];
    const midi = 12 * (oct + 1) + pc;
    return { pitch: letter + oct, midi, pc, letter };
  }
  function simpleClass(ivNum) {
    const simple = ((ivNum - 1) % 7) + 1;
    if (simple === 5) return 5;
    if (simple === 8 || simple === 1) return 8;
    if (simple === 3) return 3;
    if (simple === 6) return 6;
    return simple;
  }
  const SP_LABELS = { 3: "3ª", 5: "5ª", 6: "6ª", 8: "8ª", 10: "10ª", 12: "12ª", 13: "13ª", 15: "15ª" };

  function especies(el, props) {
    props = props || {};
    const cf = CF_DORIAN.slice();
    const cfInfo = cf.map(p => T.parsePitch(p));
    const state = { vals: cf.map(() => "") };
    const optionSets = cfInfo.map(n => SP_OPTIONS.map(iv => {
      const t = diatonicAbove(n.raw, iv);
      return { iv, label: `${SP_LABELS[iv]} → ${T.pretty(t.pitch).replace(/\d$/, "")}`, midi: t.midi, pitch: t.pitch, cls: simpleClass(iv) };
    }));

    el.innerHTML = `
      <div class="w-hint" style="font-size:0.9rem;margin-bottom:10px">Cantus firmus en <strong>modo dórico (Re)</strong>, en la voz inferior. Elige para cada compás un intervalo consonante <em>por encima</em> del cantus firmus y construye tu línea superior. Las opciones disponibles son 3ª, 5ª, 6ª, 8ª y sus compuestos (10ª, 12ª, 13ª, 15ª).</div>
      <div style="overflow-x:auto"><table class="sp-table" data-x="table"></table></div>
      <div class="sp-staff" data-x="spstaff"></div>
      <div class="w-actions" style="margin-top:12px">
        <button class="btn sm primary" data-x="play">▶ Escuchar a dos voces</button>
        <button class="btn sm soft" data-x="model">Cargar solución modelo</button>
        <button class="btn sm ghost" data-x="clear">Borrar</button>
      </div>
      <div class="sp-score" data-x="score"></div>
      <div class="sp-fb" data-x="fb"></div>
      <div class="sp-legend"><strong>Recuerda:</strong> solo consonancias (3ª, 5ª, 6ª, 8ª); comienza y termina en consonancia perfecta; evita quintas u octavas seguidas —incluso por movimiento contrario— y las quintas u octavas directas alcanzadas por salto. La línea superior debe ser cantable: sin tritonos, sin saltos de séptima y compensando los saltos con grado conjunto.</div>`;

    function buildTable() {
      const tbl = $('[data-x="table"]', el);
      let head = `<thead><tr><th>Compás</th>${cf.map((_, i) => `<th>${i + 1}</th>`).join("")}</tr></thead>`;
      let rowCF = `<tr><td style="text-align:left;font-size:0.72rem;color:var(--muted);font-weight:700">CF</td>${cf.map((p, i) => `<td class="cfnote">${T.pretty(p).replace(/\d$/, "")}<small style="display:block;font-family:var(--sans);font-weight:500;color:var(--muted);font-size:0.66rem">${p}</small></td>`).join("")}</tr>`;
      let rowSel = `<tr data-row="sel"><td style="text-align:left;font-size:0.72rem;color:var(--muted);font-weight:700">CP</td>${optionSets.map((opts, i) => `<td><select data-i="${i}" aria-label="Intervalo del compás ${i + 1}"><option value="">—</option>${opts.map(o => `<option value="${o.iv}">${o.label}</option>`).join("")}</select></td>`).join("")}</tr>`;
      let rowRes = `<tr data-row="res"><td style="text-align:left;font-size:0.72rem;color:var(--muted);font-weight:700">Nota</td>${cf.map((_, i) => `<td data-r="${i}" style="font-family:var(--serif);font-weight:700">–</td>`).join("")}</tr>`;
      tbl.innerHTML = head + `<tbody>${rowCF}${rowSel}${rowRes}</tbody>`;
      $$("select", tbl).forEach(s => s.addEventListener("change", () => { state.vals[+s.dataset.i] = s.value; evaluate(); }));
    }
    function current() {
      return state.vals.map((v, i) => {
        if (!v) return null;
        const o = optionSets[i].find(x => x.iv === +v);
        return Object.assign({ cf: cfInfo[i], cfPitch: cf[i] }, o);
      });
    }
    function renderSpStaff() {
      const holder = $('[data-x="spstaff"]', el); if (!holder) return;
      const sel = current();
      if (!sel.every(Boolean)) { holder.innerHTML = '<div class="sp-empty">Elige un intervalo en cada compás y aquí verás tu contrapunto a dos voces en el pentagrama (redondas contra el cantus firmus).</div>'; return; }
      holder.innerHTML = "";
      try {
        holder.appendChild(window.Staff.renderRhythm({
          staves: [
            { clef: "treble", events: sel.map(s => ({ n: [s.pitch], d: 4 })), stem: "up" },
            { clef: "bass", events: cf.map(p => ({ n: [p], d: 4 })), stem: "down" }
          ],
          barLabels: cf.map((_, i) => String(i + 1)), beatW: 21, aria: "Contrapunto a dos voces sobre cantus firmus en modo dórico"
        }));
      } catch (e) { console.warn(e); }
    }
    function evaluate() {
      renderSpStaff();
      const sel = current();
      const resCells = $$('[data-row="res"] td[data-r]', el);
      resCells.forEach((c, i) => {
        const s = sel[i]; c.textContent = s ? T.pretty(s.pitch).replace(/\d$/, "") + " (" + T.pretty(s.pitch).slice(-1) + ")" : "–";
        c.style.color = s ? "" : "var(--muted)";
      });
      const messages = [];
      let errors = 0, warnings = 0;
      const complete = sel.every(Boolean);
      if (!complete) { $('[data-x="score"]', el).textContent = ""; $('[data-x="fb"]', el).innerHTML = `<div class="sp-msg">Selecciona un intervalo en cada compás para evaluar tu contrapunto.</div>`; return; }
      // 1. Inicio y final
      if (![5, 8].includes(sel[0].cls)) { errors++; messages.push(["err", "Compás 1: el contrapunto debe comenzar en consonancia perfecta (5ª, 8ª o sus compuestos)."]); }
      if (![5, 8].includes(sel[10].cls)) { errors++; messages.push(["err", "Compás 11: debe terminar en consonancia perfecta (5ª u 8ª)."]); }
      // 2. Consonancias y movimientos
      for (let i = 0; i < sel.length; i++) {
        const cur = sel[i];
        if (![3, 5, 6, 8].includes(cur.cls)) { errors++; messages.push(["err", `Compás ${i + 1}: el intervalo elegido no es una consonancia válida en este modelo.`]); }
        if (i > 0) {
          const prev = sel[i - 1];
          const cfMove = cur.cf.midi - prev.cf.midi;
          const cpMove = cur.midi - prev.midi;
          if (prev.cls === 5 && cur.cls === 5) { errors++; messages.push(["err", `Compases ${i}–${i + 1}: quintas consecutivas (${prev.label.split(" → ")[0]} y ${cur.label.split(" → ")[0]}). Evítalas incluso por movimiento contrario.`]); }
          if (prev.cls === 8 && cur.cls === 8) { errors++; messages.push(["err", `Compases ${i}–${i + 1}: octavas (o unísonos) consecutivas.`]); }
          // Movimiento directo hacia 5ª u 8ª
          if ([5, 8].includes(cur.cls) && Math.sign(cfMove) === Math.sign(cpMove) && cfMove !== 0 && cpMove !== 0) {
            if (Math.abs(cpMove) > 2) { warnings++; messages.push(["warn", `Compases ${i}–${i + 1}: ${cur.cls === 5 ? "quinta" : "octava"} directa por movimiento semejante; la voz superior salta. Si es una octava, se admite solo cuando la voz superior se mueve por grado conjunto (cláusula).`]); }
          }
          // Melodía del CP
          if (Math.abs(cpMove) === 6) { errors++; messages.push(["err", `Compases ${i}–${i + 1}: tritono melódico en la voz superior (${T.pretty(prev.pitch)} → ${T.pretty(cur.pitch)}).`]); }
          else if ([10, 11].includes(Math.abs(cpMove))) { warnings++; messages.push(["warn", `Compases ${i}–${i + 1}: salto de séptima en la voz superior; evítalo en estilo vocal.`]); }
          else if (Math.abs(cpMove) > 12) { warnings++; messages.push(["warn", `Compases ${i}–${i + 1}: salto muy amplio (${T.pretty(prev.pitch)} → ${T.pretty(cur.pitch)}); en dos voces se admite hasta la octava.`]); }
          // Dos saltos seguidos en la misma dirección
          if (i > 1) {
            const prev2 = sel[i - 2];
            const m1 = prev.midi - prev2.midi, m2 = cur.midi - prev.midi;
            if (Math.abs(m1) > 2 && Math.abs(m2) > 2 && Math.sign(m1) === Math.sign(m2)) { warnings++; messages.push(["warn", `Compases ${i - 1}–${i + 1}: dos saltos consecutivos en la misma dirección; compensa con grado conjunto.`]); }
          }
        }
      }
      const cps = sel.map(s => s.midi);
      const range = Math.max.apply(null, cps) - Math.min.apply(null, cps);
      if (range > 19) { warnings++; messages.push(["warn", `El ámbito de tu línea superior es de ${range} semitonos (más de una octava y una cuarta): demasiado extenso para una voz.`]); }
      // Pinta filas
      const selRow = $('[data-row="sel"]', el), resRow = $('[data-row="res"]', el);
      $$("td", selRow).forEach(td => td.classList.remove("bad", "warn"));
      $$("td", resRow).forEach(td => td.classList.remove("bad", "warn"));
      const badCells = new Set(), warnCells = new Set();
      messages.forEach(m => {
        const mm = /Compases? (\d+)(?:–(\d+))?/.exec(m[1]);
        if (mm) { const a = +mm[1], b = mm[2] ? +mm[2] : a; if (m[0] === "err") { badCells.add(a); badCells.add(b); } else { warnCells.add(a); warnCells.add(b); } }
      });
      badCells.forEach(i => { if (selRow.children[i] ) selRow.children[i].classList.add("bad"); if (resRow.children[i]) resRow.children[i].classList.add("bad"); });
      warnCells.forEach(i => { if (!badCells.has(i)) { if (selRow.children[i]) selRow.children[i].classList.add("warn"); if (resRow.children[i]) resRow.children[i].classList.add("warn"); } });
      const score = Math.max(0, 100 - errors * 20 - warnings * 5);
      const scoreEl = $('[data-x="score"]', el);
      scoreEl.textContent = `Puntuación: ${score} / 100`;
      scoreEl.style.color = score >= 90 ? "var(--ok)" : score >= 65 ? "var(--warn)" : "var(--bad)";
      const fb = $('[data-x="fb"]', el);
      if (!messages.length) fb.innerHTML = `<div class="sp-msg ok">✓ ¡Excelente! Tu contrapunto cumple las reglas del modelo 1:1: todas las verticales son consonantes, no hay quintas ni octavas consecutivas y la línea superior es cantable.</div>`;
      else fb.innerHTML = messages.map(m => `<div class="sp-msg ${m[0]}">${m[0] === "err" ? "✗" : "⚠"} ${m[1]}</div>`).join("");
    }
    function setVals(arr) {
      state.vals = arr.map(x => (x === "" || x === null || x === undefined ? "" : String(x)));
      $$("select", el).forEach((s, i) => { s.value = state.vals[i]; });
      evaluate();
    }
    $('[data-x="model"]', el).addEventListener("click", () => setVals([12, 8, 10, 12, 10, 10, 6, 6, 6, 6, 8]));
    $('[data-x="clear"]', el).addEventListener("click", () => setVals(cf.map(() => "")));
    $('[data-x="play"]', el).addEventListener("click", () => {
      const sel = current();
      if (!sel.every(Boolean)) { showToast("Completa todos los compases para escuchar el contrapunto."); return; }
      S.progression(sel.map(s => [s.cf.midi, s.midi]), { each: 0.82, dur: 0.78 });
    });
    buildTable();
    if (props.initial) setVals(props.initial); else evaluate();
  }

  /* ------------------------------------------------------------------ */
  /*  8. Matriz dodecafónica                                             */
  /* ------------------------------------------------------------------ */
  function parsePcToken(tok) {
    tok = tok.trim().toLowerCase().replace(/♯/g, "#").replace(/♭/g, "b");
    if (!tok) return null;
    if (/^\d+$/.test(tok)) { const n = parseInt(tok, 10); return n >= 0 && n <= 11 ? n : null; }
    const solfa = [["sol", 7], ["do", 0], ["re", 2], ["mi", 4], ["fa", 5], ["la", 9], ["si", 11]];
    for (const [name, pc] of solfa) {
      if (tok.startsWith(name)) {
        const rest = tok.slice(name.length);
        if (/^[#b]*$/.test(rest)) {
          let alt = 0; for (const ch of rest) alt += ch === "#" ? 1 : -1;
          return mod(pc + alt, 12);
        }
      }
    }
    const m = /^([a-g])([#b]*)$/.exec(tok);
    if (m) { const pc = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }[m[1]]; let alt = 0; for (const ch of m[2]) alt += ch === "#" ? 1 : -1; return mod(pc + alt, 12); }
    return null;
  }
  function parsePcList(str) {
    const tokens = String(str).split(/[,;\s]+/).filter(Boolean);
    const out = [];
    for (const t of tokens) { const pc = parsePcToken(t); if (pc === null) return { error: `No reconozco «${t}». Usa Do, Re, Mi… con # o b (o números 0–11).` }; out.push(pc); }
    return { pcs: out };
  }

  function matriz(el, props) {
    props = props || {};
    const DEFAULT_ROW = [0, 4, 7, 11, 2, 6, 9, 1, 5, 10, 3, 8];
    const state = { row: DEFAULT_ROW.slice(), showNames: false };
    el.innerHTML = `
      <div class="w-row">
        <label class="w-field" style="flex:1;min-width:240px">Serie (12 clases de altura, separadas por comas o espacios)
          <input type="text" data-x="input" spellcheck="false" value="Do, Mi, Sol, Si, Re, Fa#, La, Do#, Fa, Sib, Mib, Lab">
        </label>
        <button class="btn sm primary" data-x="calc">Calcular matriz</button>
      </div>
      <div class="w-hint" style="font-size:0.88rem">Puedes escribir notas en solfeo (Do, Re, Mi, Fa, Sol, La, Si con # o b) o números 0–11. Ejemplo de serie: Do, Mi, Sol, Si, Re, Fa♯, La, Do♯, Fa, Si♭, Mi♭, La♭. La serie debe contener las doce clases de altura sin repetir.</div>
      <div class="set-err" data-x="err" style="margin-top:8px"></div>
      <div class="w-panel" style="margin-top:12px"><h5>Serie original (P) y sus intervalos</h5><div data-x="series" class="w-staff-mini" style="padding:4px"></div></div>
      <div class="matrix-wrap" style="margin-top:14px" data-x="matrix"></div>
      <div class="mx-legend">
        <span><i style="background:color-mix(in srgb, var(--accent) 30%, var(--surface))"></i>Fila = forma P (→) o R (←)</span>
        <span><i style="background:color-mix(in srgb, var(--info) 30%, var(--surface))"></i>Columna = forma I (↓) o RI (↑)</span>
        <span>Haz clic en una celda para escuchar su fila como P</span>
      </div>
      <div class="w-actions" style="margin-top:12px">
        <button class="btn sm soft" data-x="toggle">Mostrar nombres de notas</button>
        <span class="w-hint" data-x="selinfo"></span>
      </div>`;

    function build() {
      const row = state.row;
      const pcs = row;
      const inv0 = row.map(pc => mod(-pc, 12));
      const m = inv0.map(a => row.map(b => mod(a + b, 12)));
      return { m, inv0 };
    }
    function compute() {
      const parsed = parsePcList($('[data-x="input"]', el).value);
      const errEl = $('[data-x="err"]', el);
      if (parsed.error) { errEl.textContent = parsed.error; return; }
      const pcs = parsed.pcs;
      if (pcs.length !== 12 || T.unique(pcs).length !== 12) { errEl.textContent = `La serie debe tener exactamente 12 clases de altura distintas (tienes ${pcs.length} valores, ${T.unique(pcs).length} distintos).`; return; }
      errEl.textContent = ""; state.row = pcs; draw();
    }
    let curMatrix = null;
    function draw() {
      const row = state.row;
      const { m, inv0 } = build(); curMatrix = m;
      const namesSharp = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
      // Serie en partitura
      const ser = $('[data-x="series"]', el); ser.innerHTML = "";
      ser.appendChild(window.Staff.render({ clef: "treble", events: row.map((pc, i) => ({ n: [T.midiToPitch(60 + pc + (pc < row[0] ? 12 : 0), false)], s: i + 1 })) }));
      // Matriz
      let html = `<table class="mx"><thead><tr><th></th>${row.map((pc, c) => `<th title="Inversión que empieza en ${namesSharp[pc]}">I${pc}</th>`).join("")}</tr></thead><tbody>`;
      for (let r = 0; r < 12; r++) {
        html += `<tr><th title="Original que empieza en ${namesSharp[inv0[r]]}">P${inv0[r]}</th>`;
        for (let c = 0; c < 12; c++) {
          const v = m[r][c];
          html += `<td data-r="${r}" data-c="${c}" data-v="${v}" class="${r === 0 ? "p0" : ""} ${c === 0 ? "i0" : ""}">${state.showNames ? namesSharp[v] : v}${state.showNames ? "" : `<span class="mx-cell-num">${row[0] === 0 ? "" : ""}</span>`}</td>`;
        }
        html += `</tr>`;
      }
      html += `</tbody></table>`;
      const wrap = $('[data-x="matrix"]', el); wrap.innerHTML = html;
      $$("td", wrap).forEach(td => td.addEventListener("click", () => playRow(+td.dataset.r, +td.dataset.c)));
      $('[data-x="selinfo"]', el).textContent = "P = original · I = inversión · R = retrógrado (al revés) · RI = retrógrado de la inversión";
      $('[data-x="toggle"]', el).textContent = state.showNames ? "Mostrar números (0–11)" : "Mostrar nombres de notas";
    }
    function playRow(r, c) {
      if (!curMatrix) return;
      const row = state.row;
      // Reproduce la forma P correspondiente a la fila r, empezando por su primera nota
      const vals = [];
      for (let k = 0; k < 12; k++) vals.push(curMatrix[r][k]);
      const midis = []; let prev = 62 + vals[0];
      vals.forEach((pc, i) => { let m = 60 + pc; while (i > 0 && m <= prev) m += 12; if (i === 0) m = 60 + pc; prev = m; midis.push(m); });
      // Mejor conducción: mantener cada nota en el registro más cercano a la anterior
      const line = []; let last = 64;
      vals.forEach((pc, i) => {
        if (i === 0) { let m = 60 + pc; if (m < 55) m += 12; last = m; }
        else { let cands = [0, 12, 24, 36, 48, 60, 72].map(o => o + pc); let m = cands.reduce((a, b) => Math.abs(b - last) < Math.abs(a - last) ? b : a); last = m; }
        line.push(last);
      });
      $$("td", el).forEach(td => td.classList.remove("sel", "playing"));
      $$(`td[data-r="${r}"]`, el).forEach(td => td.classList.add("sel"));
      const dur = S.seq(line, { step: 0.24, dur: 0.7 });
      const cells = $$(`td[data-r="${r}"]`, el);
      cells.forEach((td, i) => setTimeout(() => { td.classList.add("playing"); setTimeout(() => td.classList.remove("playing"), 260); }, i * 240 + 30));
      setTimeout(() => $$("td", el).forEach(td => td.classList.remove("sel")), dur * 1000 + 300);
    }
    $('[data-x="calc"]', el).addEventListener("click", compute);
    $('[data-x="input"]', el).addEventListener("keydown", e => { if (e.key === "Enter") compute(); });
    $('[data-x="toggle"]', el).addEventListener("click", () => { state.showNames = !state.showNames; draw(); });
    draw();
  }

  /* ------------------------------------------------------------------ */
  /*  9. Calculadora de conjuntos de clases de altura                    */
  /* ------------------------------------------------------------------ */
  function normalOrder(pcs) {
    pcs = T.unique(pcs).sort((a, b) => a - b);
    const n = pcs.length;
    if (n <= 1) return pcs.slice();
    let best = null, bestKey = null;
    for (let i = 0; i < n; i++) {
      const rot = pcs.slice(i).concat(pcs.slice(0, i).map(x => x + 12));
      const key = [];
      for (let k = n - 1; k >= 1; k--) key.push(rot[k] - rot[0]);
      let better = !bestKey;
      if (!better) { for (let k = 0; k < key.length; k++) { if (key[k] < bestKey[k]) { better = true; break; } if (key[k] > bestKey[k]) break; } }
      if (better) { best = rot; bestKey = key; }
    }
    return best.map(x => x % 12);
  }
  function transposeZero(arr) { const first = arr[0]; return arr.map(x => mod(x - first, 12)); }
  function primeForm(pcs) {
    const pcsU = T.unique(pcs);
    if (pcsU.length <= 1) return pcsU;
    const a = transposeZero(normalOrder(pcsU));
    const inv = normalOrder(pcsU.map(x => mod(-x, 12)));
    const b = transposeZero(inv);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if ((a[i] || 0) < (b[i] || 0)) return a;
      if ((b[i] || 0) < (a[i] || 0)) return b;
    }
    return a;
  }
  function intervalVector(pcs) {
    const v = [0, 0, 0, 0, 0, 0];
    for (let i = 0; i < pcs.length; i++) for (let j = i + 1; j < pcs.length; j++) {
      const d = mod(pcs[j] - pcs[i], 12); const ic = Math.min(d, 12 - d);
      if (ic >= 1 && ic <= 6) v[ic - 1]++;
    }
    return v;
  }
  function fmtSet(arr) { return "[" + arr.join(", ") + "]"; }
  function pcSetName(arr) { return arr.map(pc => T.prettyPc(pc)).join(" – "); }

  function conjuntos(el, props) {
    props = props || {};
    const presets = [
      ["Tríada mayor", "Do, Mi, Sol"], ["Tríada menor", "Do, Mib, Sol"], ["Tríada aumentada", "Do, Mi, Sol#"],
      ["7ª de dominante sin fundamental", "Si, Re, Fa, Lab"], ["7ª de dominante", "Sol, Si, Re, Fa"],
      ["Pentatónica", "Do, Re, Mi, Sol, La"], ["Tonos enteros", "Do, Re, Mi, Fa#, Sol#, La#"], ["Petrushka (acorde)", "Do, Mi, Fa#, Sib"]
    ];
    el.innerHTML = `
      <div class="w-row">
        <label class="w-field" style="flex:1;min-width:240px">Notas del conjunto (o números 0–11)
          <input type="text" data-x="input" spellcheck="false" value="${esc(props.notes || "Do, Mib, Sol, Si")}">
        </label>
        <button class="btn sm primary" data-x="calc">Analizar</button>
      </div>
      <div class="w-keys" style="margin-bottom:8px" data-x="presets"></div>
      <div class="set-err" data-x="err"></div>
      <div class="set-out" data-x="out"></div>
      <div class="w-actions" style="margin-top:12px">
        <button class="btn sm soft" data-x="arpeggio">▶ Arpegio</button>
        <button class="btn sm ghost" data-x="chord">▶ Acorde</button>
      </div>
      <div class="w-hint">La <strong>forma prima</strong> resume la estructura interválica del conjunto sin importar su transporte ni su inversión. El <strong>vector interválico</strong> cuenta cuántas veces aparece cada clase de intervalo (1 = semitono, 2 = tono, …, 6 = tritono).</div>`;
    let curPcs = [];
    function analyze() {
      const parsed = parsePcList($('[data-x="input"]', el).value);
      const errEl = $('[data-x="err"]', el);
      if (parsed.error) { errEl.textContent = parsed.error; return; }
      const pcs = T.unique(parsed.pcs).sort((a, b) => a - b);
      if (!pcs.length) { errEl.textContent = "Escribe al menos una nota."; return; }
      if (pcs.length > 12) { errEl.textContent = "Demasiadas notas."; return; }
      errEl.textContent = "";
      const n = normalOrder(pcs), pf = primeForm(pcs), iv = intervalVector(pcs);
      curPcs = pcs;
      const invPcs = T.unique(pcs.map(p => mod(-p, 12))).sort((a, b) => a - b);
      const intervalNames = ["semitono", "tono", "3ª menor", "3ª mayor", "4ª justa", "tritono"];
      $('[data-x="out"]', el).innerHTML = `
        <div class="set-row"><b>Conjunto</b><div class="val">${fmtSet(pcs)} &nbsp;·&nbsp; ${pcSetName(pcs)}</div></div>
        <div class="set-row"><b>Cardinalidad</b><div class="val">${pcs.length} clases de altura</div></div>
        <div class="set-row"><b>Orden normal</b><div class="val">${fmtSet(n)} &nbsp;·&nbsp; ${pcSetName(n)}</div></div>
        <div class="set-row"><b>Forma prima</b><div class="val">${fmtSet(pf)} &nbsp;—&nbsp; se escribe también como conjunto ${pcs.length}-${pf.join("")} en notación compacta</div></div>
        <div class="set-row"><b>Vector interválico</b><div class="val"><div class="iv-grid">${iv.map((c, i) => `<div class="iv-cell" title="${intervalNames[i]}"><b>${c}</b><span>${intervalNames[i]}</span></div>`).join("")}</div></div></div>
        <div class="set-row"><b>Inversión</b><div class="val">${fmtSet(invPcs)} &nbsp;·&nbsp; ${pcSetName(invPcs)}</div></div>
        <div class="set-row"><b>Complemento</b><div class="val">${fmtSet([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(p => !pcs.includes(p)))}</div></div>`;
    }
    function toMidis(pcs, octave) { return pcs.map(pc => 12 * ((octave || 4) + 1) + pc).sort((a, b) => a - b); }
    $('[data-x="calc"]', el).addEventListener("click", analyze);
    $('[data-x="input"]', el).addEventListener("keydown", e => { if (e.key === "Enter") analyze(); });
    const pre = $('[data-x="presets"]', el);
    pre.innerHTML = presets.map((p, i) => `<button type="button" class="key-chip" data-i="${i}" style="font-size:0.74rem">${p[0]}</button>`).join("");
    $$("button", pre).forEach(b => b.addEventListener("click", () => { $('[data-x="input"]', el).value = presets[+b.dataset.i][1]; analyze(); }));
    $('[data-x="arpeggio"]', el).addEventListener("click", () => { if (curPcs.length) S.seq(toMidis(curPcs, 4), { step: 0.28, dur: 0.9 }); });
    $('[data-x="chord"]', el).addEventListener("click", () => { if (curPcs.length) S.chord(toMidis(curPcs, 4), { dur: 2.0 }); });
    analyze();
  }

  /* ------------------------------------------------------------------ */
  /*  10. Formas musicales: esquemas y escucha                            */
  /* ------------------------------------------------------------------ */
  const FORMS = [
    {
      id: "primario", name: "Tipo primario", scheme: "a",
      desc: "Un solo período o frase que se basta a sí mismo, sin contraste ni retorno.",
      blocks: [{ l: "a", t: "Período único", d: "Una idea cerrada que se completa en sí misma.", each: 0.66, chords: [[48, 55, 64], [53, 57, 60], [55, 59, 62, 65], [48, 55, 64]] }]
    },
    {
      id: "binario", name: "Tipo binario", scheme: "a – b",
      desc: "Dos períodos o frases: el segundo responde o contrasta con el primero.",
      blocks: [
        { l: "a", t: "Antecedente", d: "Primera idea; suele quedar abierta (semicadencia o dominante).", each: 0.56, chords: [[48, 55, 64], [53, 57, 60], [55, 59, 62]] },
        { l: "b", t: "Consecuente", d: "Responde, contrasta y cierra en la tónica.", each: 0.56, chords: [[48, 55, 64], [53, 57, 60], [55, 59, 62, 65], [48, 55, 64]] }
      ]
    },
    {
      id: "ternario", name: "Tipo ternario", scheme: "a – b – a",
      desc: "Contraste central y retorno de la primera idea (reexposición).",
      blocks: [
        { l: "a", t: "Tema A", d: "Idea inicial en la tonalidad principal.", each: 0.56, chords: [[48, 55, 64], [53, 57, 60], [55, 59, 62], [48, 55, 64]] },
        { l: "b", t: "Tema B (contraste)", d: "Material nuevo, a menudo en tono vecino o modo distinto.", each: 0.56, chords: [[57, 60, 64], [50, 53, 57], [52, 55, 59], [57, 60, 64]] },
        { l: "a'", t: "Reexposición", d: "Vuelve A, con posibles variantes, y cierra.", each: 0.56, chords: [[48, 55, 64], [53, 57, 60], [55, 59, 62, 65], [48, 55, 64]] }
      ]
    },
    {
      id: "rondo", name: "Rondó", scheme: "a – b – a – c – a",
      desc: "Un estribillo (a) que vuelve alternándose con episodios contrastantes (b, c).",
      blocks: [
        { l: "a", t: "Estribillo", d: "Tema principal en la tónica.", each: 0.52, chords: [[48, 55, 64], [55, 59, 62], [48, 55, 64]] },
        { l: "b", t: "Episodio 1", d: "Contraste, a menudo modulante.", each: 0.52, chords: [[57, 60, 64], [50, 53, 57], [57, 60, 64]] },
        { l: "a", t: "Estribillo", d: "Vuelve el tema principal.", each: 0.52, chords: [[48, 55, 64], [55, 59, 62], [48, 55, 64]] },
        { l: "c", t: "Episodio 2", d: "Segundo contraste, con otro color tonal.", each: 0.52, chords: [[53, 57, 60], [51, 55, 58, 63], [53, 57, 60]] },
        { l: "a", t: "Estribillo final", d: "Cierre en la tónica.", each: 0.52, chords: [[48, 55, 64], [53, 57, 60], [55, 59, 62, 65], [48, 55, 64]] }
      ]
    },
    {
      id: "variacion", name: "Tema con variaciones", scheme: "a – a' – a'' …",
      desc: "Un tema se repite transformado: ornamentación, armonía, ritmo, textura, modo.",
      blocks: [
        { l: "a", t: "Tema", d: "Presentación del tema.", each: 0.56, chords: [[48, 55, 64], [53, 57, 60], [55, 59, 62], [48, 55, 64]] },
        { l: "a'", t: "Variación 1", d: "Ornamentación y registro más brillante.", each: 0.56, chords: [[60, 64, 67, 72], [65, 69, 72, 77], [55, 59, 62, 67], [48, 55, 64, 72]] },
        { l: "a''", t: "Variación 2", d: "Cambio de modo y de color armónico.", each: 0.56, chords: [[48, 51, 55, 60], [53, 56, 60, 65], [55, 59, 62, 67], [48, 51, 55, 60]] }
      ]
    },
    {
      id: "fuga", name: "Fuga", scheme: "Exposición – Sección media – Reexposición",
      desc: "Sujeto y respuesta se imitan; los episodios y las entradas en tonos vecinos conducen al regreso final.",
      blocks: [
        { l: "Exp.", t: "Exposición", d: "Entradas del sujeto y la respuesta (S–R–S–R); estructura fija.", each: 0.24, chords: [[60], [62], [64], [65], [64], [62], [67], [69], [71], [72], [71], [69]] },
        { l: "Med.", t: "Sección media", d: "Episodios y entradas en tonalidades vecinas.", each: 0.48, chords: [[57, 60, 64], [50, 53, 57], [55, 59, 62], [57, 60, 64]] },
        { l: "Reexp.", t: "Reexposición", d: "Regreso del sujeto al tono principal y estrechos.", each: 0.24, chords: [[60], [62], [64], [65], [64], [62], [48, 55, 64]] }
      ]
    },
    {
      id: "sonata", name: "Forma sonata", scheme: "Exposición – Desarrollo – Reexposición",
      desc: "Tema A en la tónica, tema B en tono vecino; el desarrollo elabora y la reexposición devuelve B a la tónica.",
      blocks: [
        { l: "A", t: "Tema A", d: "Tema principal en la tonalidad de la obra (Do).", each: 0.48, chords: [[48, 55, 64], [53, 57, 60], [55, 59, 62], [48, 55, 64]] },
        { l: "Puente", t: "Puente", d: "Modula hacia la dominante (Sol).", each: 0.48, chords: [[53, 57, 60, 65], [50, 54, 57, 60], [55, 59, 62, 67]] },
        { l: "B", t: "Tema B (en Sol)", d: "Tema secundario en la dominante.", each: 0.48, chords: [[55, 59, 62, 67], [57, 60, 64, 69], [50, 54, 57, 60], [55, 59, 62, 67]] },
        { l: "Des.", t: "Desarrollo", d: "Elaboración de motivos y modulaciones; termina preparando el regreso.", each: 0.48, chords: [[57, 60, 64], [50, 53, 57], [52, 55, 59], [50, 54, 57, 60], [55, 59, 62, 65]] },
        { l: "A", t: "Reexposición: Tema A", d: "Vuelve el tema principal al tono de partida.", each: 0.48, chords: [[48, 55, 64], [53, 57, 60], [55, 59, 62], [48, 55, 64]] },
        { l: "B", t: "Tema B (en Do)", d: "El tema secundario reaparece ahora en la tónica y cierra.", each: 0.48, chords: [[48, 55, 64], [53, 57, 60], [50, 53, 57, 62], [55, 59, 62, 65], [48, 55, 64]] }
      ]
    }
  ];

  function formas(el, props) {
    props = props || {};
    let curId = props.start || "ternario";
    if (!FORMS.some(f => f.id === curId)) curId = FORMS[0].id;
    let timers = [];
    el.innerHTML = `
      <div class="w-keys fm-tabs" data-x="tabs"></div>
      <div class="fm-head">
        <div><h5 data-x="name"></h5><p class="w-hint" data-x="desc" style="margin:2px 0 0"></p></div>
        <span class="chip accent" data-x="scheme"></span>
      </div>
      <div class="fm-diagram" data-x="diagram"></div>
      <div class="w-actions" style="margin-top:12px">
        <button type="button" class="btn sm primary" data-x="play">▶ Escuchar esquema</button>
        <button type="button" class="btn sm ghost" data-x="stop">Detener</button>
        <span class="w-hint" data-x="now" style="margin-top:0"></span>
      </div>
      <div class="w-hint">Cada bloque representa una sección. Al escuchar el esquema, el bloque iluminado indica la sección que suena: el oído percibe la repetición, el contraste y el retorno además de verlos en el esquema.</div>`;
    const tabsEl = $('[data-x="tabs"]', el), diagEl = $('[data-x="diagram"]', el), nowEl = $('[data-x="now"]', el);
    function stop() {
      timers.forEach(clearTimeout); timers = [];
      $$(".fm-block", diagEl).forEach(x => x.classList.remove("on"));
      if (nowEl) nowEl.textContent = "";
    }
    function paint() {
      const f = FORMS.find(x => x.id === curId) || FORMS[0];
      tabsEl.innerHTML = FORMS.map(x => `<button type="button" class="key-chip ${x.id === f.id ? "on" : ""}" data-f="${x.id}">${x.name}</button>`).join("");
      $$("[data-f]", tabsEl).forEach(b => b.addEventListener("click", () => { stop(); curId = b.dataset.f; paint(); }));
      $('[data-x="name"]', el).textContent = f.name;
      $('[data-x="desc"]', el).textContent = f.desc;
      $('[data-x="scheme"]', el).textContent = f.scheme;
      diagEl.innerHTML = f.blocks.map((b, i) => `<div class="fm-block" data-b="${i}" style="--fm:${i}"><span class="fm-l">${b.l}</span><strong>${b.t}</strong><span class="fm-d">${b.d}</span></div>`).join("");
    }
    function play() {
      const f = FORMS.find(x => x.id === curId) || FORMS[0];
      stop();
      try { S.stop(); } catch (e) {}
      let at = 0;
      const blocks = $$(".fm-block", diagEl);
      f.blocks.forEach((b, i) => {
        const each = b.each || 0.6;
        S.progression(b.chords, { when: at, each, vel: 0.68 });
        const t0 = at * 1000 + 20, dur = b.chords.length * each * 1000;
        timers.push(setTimeout(() => {
          blocks.forEach(x => x.classList.remove("on")); blocks[i].classList.add("on");
          nowEl.innerHTML = `Suena: <span class="fn">${b.l}</span> — ${b.t}`;
        }, t0));
        timers.push(setTimeout(() => { blocks[i].classList.remove("on"); }, t0 + dur - 40));
        at += b.chords.length * each + 0.12;
      });
      timers.push(setTimeout(() => { nowEl.textContent = ""; }, at * 1000 + 80));
    }
    $('[data-x="play"]', el).addEventListener("click", play);
    $('[data-x="stop"]', el).addEventListener("click", () => { try { S.stop(); } catch (e) {} stop(); });
    paint();
  }

  /* ------------------------------------------------------------------ */
  /*  11. Explorador de la orquesta                                       */
  /* ------------------------------------------------------------------ */
  const ORQ_FAMILIES = [
    {
      id: "cuerdas", name: "Cuerdas", desc: "La familia base y más numerosa de la orquesta: incansable, expresiva, de color homogéneo y gran versatilidad.",
      instruments: [
        { name: "Violín", range: "Sol3 – Do7 (los armónicos superan Do7)", transp: "No transpone", desc: "El más agudo y ágil de la cuerda; brillante en el registro agudo y cálido en el medio. Dos secciones: violines primeros y segundos.", play: [55, 62, 69, 76, 84] },
        { name: "Viola", range: "Do3 – Mi6", transp: "No transpone", desc: "Registro medio y grave, timbre nasal y expresivo; voz interna y solos cálidos.", play: [48, 55, 62, 69, 76] },
        { name: "Violonchelo", range: "Do2 – Do6", transp: "No transpone", desc: "Voz tenor y bajo de las cuerdas; canta con gran expresión y sostiene el grave.", play: [36, 43, 50, 57, 64] },
        { name: "Contrabajo", range: "Mi1 – Sol3", transp: "Suena una 8ª más grave que lo escrito", desc: "El bajo de la orquesta; refuerza cellos y vientos graves.", play: [28, 33, 38, 43, 50] }
      ]
    },
    {
      id: "maderas", name: "Maderas", desc: "Cuatro familias (flautas, oboes, clarinetes y fagotes) con sus auxiliares: color, agilidad y solos.",
      instruments: [
        { name: "Flautín", range: "Escrito Re4 – Do7", transp: "Suena una 8ª más aguda", desc: "Agudo penetrante y brillante; refuerza el registro alto.", play: [74, 79, 84, 91] },
        { name: "Flauta", range: "Do4 – Do7 (o Re7)", transp: "No transpone", desc: "Muy ágil; grave velado, medio dulce, agudo brillante.", play: [60, 67, 72, 79, 84] },
        { name: "Flauta en Sol", range: "Escrito Do4 – Do7", transp: "Suena una 4ª justa más grave", desc: "Flauta contralto de sonido oscuro y aterciopelado.", play: [55, 62, 67, 74, 79] },
        { name: "Oboe", range: "Si♭3 – La6", transp: "No transpone", desc: "Lengüeta doble; timbre nasal y penetrante, muy expresivo en el medio.", play: [58, 65, 70, 77, 82] },
        { name: "Corno inglés", range: "Escrito Si3 – Fa6", transp: "Suena una 5ª justa más grave", desc: "Oboe contralto, más redondo y velado; solos melancólicos.", play: [52, 59, 64, 71, 76] },
        { name: "Clarinete en Si♭", range: "Escrito Mi3 – Do7", transp: "Suena una 2ª mayor más grave", desc: "Tres registros: chalumeau (oscuro), clarino (brillante) y agudo.", play: [50, 57, 62, 67, 74, 79] },
        { name: "Clarinete bajo", range: "Escrito Mi3 – Do7", transp: "Suena una 9ª mayor más grave", desc: "Color oscuro y misterioso en el grave de las maderas.", play: [38, 45, 50, 55, 62] },
        { name: "Fagot", range: "Si♭1 – Mi♭5", transp: "No transpone", desc: "Bajo de las maderas; también tenor lírico y ágil, de carácter cómico.", play: [34, 41, 46, 53, 60, 67] },
        { name: "Contrafagot", range: "Una 8ª más grave que el fagot", transp: "Suena una 8ª más grave", desc: "Refuerza el bajo con sonido grueso y potente.", play: [22, 29, 34, 41, 48] }
      ]
    },
    {
      id: "metales", name: "Metales", desc: "Trompas, trompetas, trombones y tuba: potencia, brillo y solemnidad. La trompa es el puente entre familias.",
      instruments: [
        { name: "Trompa en Fa", range: "Escrito Fa♯2 – Do6 (admite notas pedal)", transp: "Suena una 5ª justa más grave", desc: "Timbre redondo y noble; admite notas obstruidas, sordina y glissandi.", play: [41, 48, 53, 60, 65, 72] },
        { name: "Trompeta en Si♭", range: "Escrito Mi3 – Do6", transp: "Suena una 2ª mayor más grave", desc: "Brillante, heroica, ceremonial; fanfarrias, tutti y solos.", play: [58, 62, 65, 70, 74, 77] },
        { name: "Trombón tenor", range: "Mi2 – Si♭4 (aprox. hasta Fa5)", transp: "No transpone (se lee en Do)", desc: "Vara; sonido noble y potente; corales y contrapuntos graves.", play: [40, 47, 52, 59, 64, 67] },
        { name: "Tuba", range: "Re1 – Fa4 (aproximado)", transp: "No transpone", desc: "Bajo de los metales; fundamento y potencia; también algún solo.", play: [26, 33, 38, 45, 50] }
      ]
    },
    {
      id: "percu", name: "Percusión", desc: "Altura determinada (timbales, láminas) e indeterminada (caja, bombo, platillos, triángulo).",
      instruments: [
        { name: "Timbales", range: "Aprox. Re2 – La3 (según los timbales)", transp: "No transpone", desc: "Dos o más calderos afinados; redobles, crescendos y bajo tonal.", play: [38, 45, 50, 57] },
        { name: "Glockenspiel", range: "Registro muy agudo (escrito aprox. Do5 – Do7)", transp: "Suena dos octavas más agudo", desc: "Láminas metálicas; brillo cristalino y hadístico.", play: [79, 84, 91, 96] },
        { name: "Xilófono", range: "Aprox. Do4 – Do7", transp: "No transpone (regla general)", desc: "Láminas de madera; sonido seco, óseo y virtuoso.", play: [60, 67, 72, 79, 84] },
        { name: "Caja o tambor", range: "—", transp: "Percusión de altura indeterminada", desc: "Redoble y ritmo preciso; efectos militares.", play: null },
        { name: "Bombo", range: "—", transp: "Percusión de altura indeterminada", desc: "Golpes profundos; acentos y clímax.", play: null },
        { name: "Platillos", range: "—", transp: "Percusión de altura indeterminada", desc: "Choque o golpe suspendido; brillo y grandes crescendos.", play: null },
        { name: "Triángulo", range: "—", transp: "Percusión de altura indeterminada", desc: "Brillo cristalino y discreto; ritmo agudo.", play: null }
      ]
    },
    {
      id: "teclas", name: "Arpa y teclados", desc: "Instrumentos de resonancia y color especial: arpa de pedales, piano, celesta, clave y órgano.",
      instruments: [
        { name: "Arpa", range: "Aprox. Do1 – Sol7 (47 cuerdas)", transp: "No transpone", desc: "Siete pedales; arpegios, glissandi, armónicos y acordes.", play: [36, 48, 55, 64, 72, 79, 84] },
        { name: "Piano", range: "La0 – Do8 (88 teclas)", transp: "No transpone", desc: "Percusivo y resonante; color y ritmo en la orquesta, solos concertantes.", play: [36, 48, 55, 60, 64, 67, 72, 79, 84] },
        { name: "Celesta", range: "Escrito Do4 – Do7", transp: "Suena una 8ª más aguda", desc: "Láminas y resonadores; sonido dulce y cristalino.", play: [72, 76, 79, 84] },
        { name: "Clave", range: "Aprox. Fa1 – Fa6 (según el modelo)", transp: "No transpone", desc: "Cuerda pinzada; sonido punzante; música antigua y neoclásica.", play: [48, 55, 60, 64, 67, 72] },
        { name: "Órgano", range: "Muy amplia (según el instrumento)", transp: "No transpone", desc: "Teclado y viento; solemnidad y masa sonora.", play: [36, 48, 55, 60, 64, 67, 72, 76] }
      ]
    }
  ];

  function orquesta(el, props) {
    props = props || {};
    let famId = props.family || ORQ_FAMILIES[0].id;
    let idx = 0;
    el.innerHTML = `
      <div class="w-keys orq-tabs" data-x="tabs"></div>
      <p class="w-hint" data-x="famdesc" style="margin:8px 0 10px"></p>
      <div class="orq-insts" data-x="insts"></div>
      <div class="w-panel orq-detail" data-x="detail"></div>
      <div class="w-hint">Las audiciones reproducen el registro aproximado con el piano sintetizado de la aplicación: sirven para situar la altura y la extensión, no para imitar el timbre real de cada instrumento.</div>`;
    const tabsEl = $('[data-x="tabs"]', el), instsEl = $('[data-x="insts"]', el), detEl = $('[data-x="detail"]', el);
    function curFam() { return ORQ_FAMILIES.find(f => f.id === famId) || ORQ_FAMILIES[0]; }
    function detail() {
      const fam = curFam();
      const ins = fam.instruments[idx] || fam.instruments[0];
      $('[data-x="famdesc"]', el).textContent = fam.desc;
      detEl.innerHTML = `
        <div class="orq-dhead"><h5>${ins.name}</h5><span class="w-tag">${fam.name}</span></div>
        <div class="orq-rows">
          <div class="orq-row"><b>Extensión</b><span>${ins.range}</span></div>
          <div class="orq-row"><b>Transposición</b><span>${ins.transp}</span></div>
        </div>
        <p class="orq-desc">${ins.desc}</p>
        <div class="w-actions">
          ${ins.play ? `<button type="button" class="btn sm soft" data-x="hear">▶ Escuchar registro</button>` : `<span class="w-hint" style="margin:0">Instrumento sin altura determinada: no tiene extensión melódica.</span>`}
        </div>`;
      const hear = $('[data-x="hear"]', detEl);
      if (hear) hear.addEventListener("click", () => {
        try { S.stop(); } catch (e) {}
        S.playTimed(ins.play.map((m, i) => ({ at: i * 0.36, d: 1.1, midis: [m] })), { beat: 1, vel: 0.68 });
      });
    }
    function paint() {
      const fam = curFam();
      tabsEl.innerHTML = ORQ_FAMILIES.map(f => `<button type="button" class="key-chip ${f.id === fam.id ? "on" : ""}" data-fam="${f.id}">${f.name}</button>`).join("");
      $$("[data-fam]", tabsEl).forEach(b => b.addEventListener("click", () => { famId = b.dataset.fam; idx = 0; paint(); }));
      if (idx >= fam.instruments.length) idx = 0;
      instsEl.innerHTML = fam.instruments.map((ins, i) => `<button type="button" class="key-chip orq-inst ${i === idx ? "on" : ""}" data-i="${i}">${ins.name}</button>`).join("");
      $$(".orq-inst", instsEl).forEach(b => b.addEventListener("click", () => { idx = +b.dataset.i; paint(); }));
      detail();
    }
    paint();
  }

  /* ------------------------------------------------------------------ */
  /*  12. Taller de contrapunto: especies sobre un cantus firmus          */
  /* ------------------------------------------------------------------ */
  const CP_CF = [50, 53, 52, 50, 55, 53, 57, 55, 53, 52, 50];
  const CP_CFP = ["D3", "F3", "E3", "D3", "G3", "F3", "A3", "G3", "F3", "E3", "D3"];
  const CP_CFN = ["Re3", "Fa3", "Mi3", "Re3", "Sol3", "Fa3", "La3", "Sol3", "Fa3", "Mi3", "Re3"];
  const CP_SCALE = [62, 64, 65, 67, 69, 71, 72, 74];
  const CP_PITCH = { 62: "D4", 64: "E4", 65: "F4", 67: "G4", 69: "A4", 71: "B4", 72: "C5", 74: "D5" };
  const CP_NAMES = { 62: "Re4", 64: "Mi4", 65: "Fa4", 67: "Sol4", 69: "La4", 71: "Si4", 72: "Do5", 74: "Re5" };
  const CP_MODELS = {
    1: [69, 62, 64, 65, 67, 69, 65, 67, 69, 71, 74],
    2: [74, 71, 69, 71, 72, 71, 74, 72, 71, 67, 69, 67, 65, 65, 64, 62, 65, 69, 67, 69, 71, 74],
    3: [62, 64, 65, 67, 69, 67, 65, 69, 67, 65, 64, 67, 65, 62, 69, 65, 64, 64, 67, 74, 69, 71, 72, 71, 69, 65, 64, 64, 67, 64, 71, 69, 69, 67, 65, 69, 67, 72, 71, 72, 74, 72, 71, 74]
  };
  const cpTwelve = x => ((x % 12) + 12) % 12;
  const cpSgn = x => Math.sign(x);
  const cpCons = (a, b) => [0, 3, 4, 7, 8, 9].includes(Math.abs(a - b) % 12);
  const cpPerf = (a, b) => { const s = Math.abs(a - b) % 12; return s === 0 || s === 7; };
  const cpLeapOk = (a, b) => { const d = Math.abs(a - b); return d !== 6 && d !== 10 && d !== 11 && d <= 12; };

  function cpCheck(species, cp) {
    const n = CP_CF.length, need = species === 1 ? n : species === 2 ? n * 2 : n * 4;
    const per = species === 1 ? 1 : species === 2 ? 2 : 4;
    const out = [];
    if (cp.length !== need || cp.some(x => x == null)) return [{ type: "err", t: "Falta completar la línea: aún hay posiciones vacías." }];
    const where = pos => `compás ${Math.floor(pos / per) + 1}${per > 1 ? ", nota " + ((pos % per) + 1) : ""}`;
    const par = (i1, i2, noteA, noteB, cls) => out.push({ type: "err", t: `Compases ${i1 + 1}–${i2 + 1}: ${cls === 0 ? "octavas" : "quintas"} paralelas entre el contrapunto y el cantus (${CP_PITCH[noteA]}–${CP_PITCH[noteB]}).` });
    if (species === 1) {
      for (let i = 0; i < n; i++) if (!cpCons(cp[i], CP_CF[i])) out.push({ type: "err", t: `Compás ${i + 1}: ${CP_NAMES[cp[i]]} no es consonancia con el cantus ${CP_CFN[i]}.` });
      if (!cpPerf(cp[0], CP_CF[0])) out.push({ type: "err", t: "El primer sonido debe formar consonancia perfecta (octava, quinta o unísono) con el cantus." });
      if ((cp[n - 1] - CP_CF[n - 1]) % 12 !== 0) out.push({ type: "err", t: "La última nota debe ser la octava de la tónica (Re)." });
      for (let i = 0; i < n - 1; i++) {
        const d1 = cpSgn(cp[i + 1] - cp[i]), d2 = cpSgn(CP_CF[i + 1] - CP_CF[i]);
        if (d1 !== 0 && d1 === d2 && cpPerf(cp[i], CP_CF[i]) && cpPerf(cp[i + 1], CP_CF[i + 1]) && cpTwelve(cp[i] - CP_CF[i]) === cpTwelve(cp[i + 1] - CP_CF[i + 1])) par(i, i + 1, cp[i], cp[i + 1], cpTwelve(cp[i] - CP_CF[i]));
        if (!cpLeapOk(cp[i], cp[i + 1])) out.push({ type: "err", t: `Compás ${i + 1}–${i + 2}: salto melódico no admitido (${CP_NAMES[cp[i]]} → ${CP_NAMES[cp[i + 1]]}).` });
      }
    } else if (species === 2) {
      const strong = []; for (let i = 0; i < n; i++) strong.push(cp[2 * i]);
      for (let i = 0; i < n; i++) {
        const s = cp[2 * i], w = cp[2 * i + 1];
        if (!cpCons(s, CP_CF[i])) out.push({ type: "err", t: `Compás ${i + 1}, blanca 1 (parte fuerte): ${CP_NAMES[s]} es disonancia con ${CP_CFN[i]}.` });
        if (i < n - 1 && !cpCons(w, CP_CF[i])) {
          const nx = cp[2 * (i + 1)];
          if (!(Math.abs(w - s) <= 2 && Math.abs(nx - w) <= 2)) out.push({ type: "err", t: `Compás ${i + 1}, blanca 2: ${CP_NAMES[w]} es disonancia y no entra y sale por grado conjunto.` });
        }
      }
      if (!cpPerf(cp[0], CP_CF[0])) out.push({ type: "err", t: "El primer sonido debe formar consonancia perfecta con el cantus." });
      if ((cp[need - 1] - CP_CF[n - 1]) % 12 !== 0) out.push({ type: "err", t: "La última nota debe ser la octava de la tónica (Re)." });
      for (let i = 0; i < n - 1; i++) {
        const d1 = cpSgn(strong[i + 1] - strong[i]), d2 = cpSgn(CP_CF[i + 1] - CP_CF[i]);
        if (d1 !== 0 && d1 === d2 && cpPerf(strong[i], CP_CF[i]) && cpPerf(strong[i + 1], CP_CF[i + 1]) && cpTwelve(strong[i] - CP_CF[i]) === cpTwelve(strong[i + 1] - CP_CF[i + 1])) par(i, i + 1, strong[i], strong[i + 1], cpTwelve(strong[i] - CP_CF[i]));
      }
      for (let i = 0; i < need - 1; i++) if (!cpLeapOk(cp[i], cp[i + 1])) out.push({ type: "err", t: `${where(i)}: salto melódico no admitido (${CP_NAMES[cp[i]]} → ${CP_NAMES[cp[i + 1]]}).` });
    } else {
      const struct = [];
      for (let i = 0; i < n; i++) {
        const b = [cp[4 * i], cp[4 * i + 1], cp[4 * i + 2], cp[4 * i + 3]];
        if (!cpCons(b[0], CP_CF[i])) out.push({ type: "err", t: `Compás ${i + 1}, negra 1 (fuerte): ${CP_NAMES[b[0]]} es disonancia con ${CP_CFN[i]}.` });
        if (!cpCons(b[2], CP_CF[i])) out.push({ type: "err", t: `Compás ${i + 1}, negra 3 (fuerte): ${CP_NAMES[b[2]]} es disonancia con ${CP_CFN[i]}.` });
        for (const k of [1, 3]) {
          if (!cpCons(b[k], CP_CF[i])) {
            const prev = b[k - 1], nxt = k === 1 ? b[2] : (i < n - 1 ? cp[4 * (i + 1)] : null);
            if (nxt == null) out.push({ type: "err", t: `Compás ${i + 1}, nota 4: la última nota debe ser consonancia perfecta.` });
            else if (!(Math.abs(b[k] - prev) <= 2 && Math.abs(nxt - b[k]) <= 2)) out.push({ type: "err", t: `Compás ${i + 1}, negra ${k + 1}: ${CP_NAMES[b[k]]} es disonancia y no entra y sale por grado conjunto.` });
          }
        }
        struct.push([b[0], CP_CF[i]], [b[2], CP_CF[i]]);
      }
      if (!cpPerf(cp[0], CP_CF[0])) out.push({ type: "err", t: "El primer sonido debe formar consonancia perfecta con el cantus." });
      if ((cp[need - 1] - CP_CF[n - 1]) % 12 !== 0) out.push({ type: "err", t: "La última nota debe ser la octava de la tónica (Re)." });
      for (let i = 0; i < struct.length - 1; i++) {
        const [a1, c1] = struct[i], [a2, c2] = struct[i + 1];
        const d1 = cpSgn(a2 - a1), d2 = cpSgn(c2 - c1);
        if (d1 !== 0 && d1 === d2 && cpPerf(a1, c1) && cpPerf(a2, c2) && cpTwelve(a1 - c1) === cpTwelve(a2 - c2)) out.push({ type: "err", t: `Partes fuertes ${i + 1}–${i + 2}: ${cpTwelve(a1 - c1) === 0 ? "octavas" : "quintas"} paralelas (${CP_PITCH[a1]}–${CP_PITCH[a2]}).` });
      }
      for (let i = 0; i < need - 1; i++) if (!cpLeapOk(cp[i], cp[i + 1])) out.push({ type: "err", t: `${where(i)}: salto melódico no admitido (${CP_NAMES[cp[i]]} → ${CP_NAMES[cp[i + 1]]}).` });
    }
    if (!out.length) {
      let contrary = 0, links = 0;
      for (let i = 0; i < n - 1; i++) {
        const c1 = species === 1 ? cp[i] : species === 2 ? cp[2 * i] : cp[4 * i];
        const c2 = species === 1 ? cp[i + 1] : species === 2 ? cp[2 * (i + 1)] : cp[4 * (i + 1)];
        const d1 = cpSgn(c2 - c1), d2 = cpSgn(CP_CF[i + 1] - CP_CF[i]);
        if (d1 !== 0 && d2 !== 0) { links++; if (d1 === -d2) contrary++; }
      }
      out.push({ type: "ok", t: "¡Línea correcta! Sin disonancias mal tratadas, sin paralelas y con comienzo y final en consonancia perfecta." });
      out.push({ type: "ok", t: `Movimiento contrario con el cantus en ${contrary} de ${links} enlaces con movimiento.` });
      if (contrary / Math.max(1, links) < 0.4) out.push({ type: "warn", t: "Predomina el movimiento directo: para un estilo más elegante, busca más movimiento contrario." });
    }
    return out;
  }

  function contrapunto(el, props) {
    props = props || {};
    let sp = props.species || 1;
    let cp = new Array(CP_CF.length * (sp === 1 ? 1 : sp === 2 ? 2 : 4)).fill(null);
    let cur = 0;
    const spNeed = s => CP_CF.length * (s === 1 ? 1 : s === 2 ? 2 : 4);
    const spDur = s => s === 1 ? 4 : s === 2 ? 2 : 1;
    const spDesc = {
      1: "Primera especie (1:1): una redonda contra cada redonda del cantus firmus. Todo debe ser consonante; empieza y termina en consonancia perfecta y evita quintas u octavas paralelas.",
      2: "Segunda especie (2:1): dos blancas por cada redonda del cantus. La blanca del tiempo fuerte debe ser consonante; la del tiempo débil puede ser disonante si entra y sale por grado conjunto (nota de paso o florecillo).",
      3: "Tercera especie (4:1): cuatro negras por redonda. Las negras 1.ª y 3.ª (partes fuertes) deben ser consonantes; las débiles pueden ser disonantes si van por grado conjunto."
    };
    el.innerHTML = `
      <div class="w-keys cp-tabs" data-x="tabs"></div>
      <p class="w-hint cp-desc" data-x="desc" style="margin:8px 0 10px"></p>
      <div class="w-panel cp-staff-wrap"><div data-x="staff"></div></div>
      <div class="cp-slots" data-x="slots"></div>
      <div class="cp-entry">
        <div class="w-field"><span>Nota para la posición actual <em data-x="pos" style="font-style:normal;color:var(--ink)"></em></span>
          <div class="w-keys cp-palette" data-x="palette"></div>
        </div>
        <div class="w-actions" style="margin-top:10px">
          <button type="button" class="btn xs soft" data-x="undo">← Borrar última</button>
          <button type="button" class="btn xs ghost" data-x="reset">Reiniciar</button>
          <button type="button" class="btn sm primary" data-x="check">Comprobar</button>
          <button type="button" class="btn sm soft" data-x="model">Solución modelo</button>
        </div>
      </div>
      <div class="sp-fb" data-x="fb"></div>
      <div class="w-hint">Cantus firmus en modo dórico sobre Re (Re3 → Re3, once redondas). El contrapunto se mueve entre Re4 y Re5. Las soluciones modelo son una propuesta válida entre otras muchas: cualquier línea que cumpla las reglas es aceptable.</div>`;
    const tabsEl = $('[data-x="tabs"]', el), staffEl = $('[data-x="staff"]', el), slotsEl = $('[data-x="slots"]', el),
      palEl = $('[data-x="palette"]', el), fbEl = $('[data-x="fb"]', el), posEl = $('[data-x="pos"]', el);
    function renderStaff() {
      const need = spNeed(sp), d = spDur(sp);
      const ev = [];
      for (let i = 0; i < need; i++) ev.push(cp[i] != null ? { n: [CP_PITCH[cp[i]]], d } : { rest: true, d });
      const cfEv = CP_CFP.map(p => ({ n: [p], d: 4 }));
      const spec = { staves: [{ clef: "treble", events: ev, stem: "up" }, { clef: "bass", events: cfEv, stem: "down" }], barLabels: CP_CF.map((_, i) => String(i + 1)) };
      try { const svg = window.Staff.render(spec); staffEl.innerHTML = ""; staffEl.appendChild(svg); } catch (e) { staffEl.innerHTML = '<p class="w-hint">No se pudo dibujar el pentagrama.</p>'; }
    }
    function paint() {
      tabsEl.innerHTML = [[1, "1.ª especie (1:1)"], [2, "2.ª especie (2:1)"], [3, "3.ª especie (4:1)"]].map(([s, t]) => `<button type="button" class="key-chip ${s === sp ? "on" : ""}" data-sp="${s}">${t}</button>`).join("");
      $$("[data-sp]", tabsEl).forEach(b => b.addEventListener("click", () => { sp = +b.dataset.sp; cp = new Array(spNeed(sp)).fill(null); cur = 0; fbEl.innerHTML = ""; paint(); }));
      $('[data-x="desc"]', el).textContent = spDesc[sp];
      const per = sp === 1 ? 1 : sp === 2 ? 2 : 4;
      slotsEl.innerHTML = CP_CF.map((cf, b) => {
        let inner = "";
        for (let k = 0; k < per; k++) { const idx = b * per + k; inner += `<span class="cp-slot ${idx === cur && cur < cp.length ? "cur" : ""} ${cp[idx] != null ? "fill" : ""}">${cp[idx] != null ? CP_NAMES[cp[idx]] : "—"}</span>`; }
        return `<div class="cp-bar"><b>${b + 1}</b><span class="cp-cf">${CP_CFN[b]}</span>${inner}</div>`;
      }).join("");
      palEl.innerHTML = CP_SCALE.map(m => `<button type="button" class="key-chip cp-key" data-m="${m}">${CP_NAMES[m]}</button>`).join("");
      $$(".cp-key", palEl).forEach(b => b.addEventListener("click", () => enter(+b.dataset.m)));
      posEl.textContent = cur < cp.length ? `(${sp === 1 ? "compás " + (cur + 1) : "compás " + (Math.floor(cur / per) + 1) + ", nota " + ((cur % per) + 1)})` : "(línea completa)";
      renderStaff();
    }
    function enter(m) {
      if (cur >= cp.length) { fbEl.innerHTML = `<div class="sp-msg warn">La línea ya está completa: pulsa «Comprobar», «Borrar última» o «Reiniciar».</div>`; return; }
      cp[cur] = m; cur++; fbEl.innerHTML = ""; paint();
    }
    $('[data-x="undo"]', el).addEventListener("click", () => {
      let last = cur - 1; while (last >= 0 && cp[last] == null) last--;
      if (last < 0) return; cp[last] = null; cur = last; fbEl.innerHTML = ""; paint();
    });
    $('[data-x="reset"]', el).addEventListener("click", () => { cp = new Array(spNeed(sp)).fill(null); cur = 0; fbEl.innerHTML = ""; paint(); });
    $('[data-x="check"]', el).addEventListener("click", () => {
      const res = cpCheck(sp, cp);
      fbEl.innerHTML = res.slice(0, 12).map(r => `<div class="sp-msg ${r.type === "err" ? "err" : r.type === "ok" ? "ok" : "warn"}">${r.t}</div>`).join("");
    });
    $('[data-x="model"]', el).addEventListener("click", () => {
      cp = CP_MODELS[sp].slice(); cur = cp.length;
      fbEl.innerHTML = `<div class="sp-msg ok">Solución modelo cargada. Pulsa «Comprobar» para ver el análisis o «Reiniciar» para intentarlo de nuevo.</div>`;
      paint();
    });
    paint();
  }

  /* ------------------------------------------------------------------ */
  /*  13. Práctica de fuga                                               */
  /* ------------------------------------------------------------------ */
  const FUGA_POOL = [
    { q: "¿Cuál de estas condiciones NO es propia del sujeto de una fuga escolar?", options: ["Que sea breve y con personalidad", "Que tenga una dirección tonal clara", "Que sea lo más largo y cromático posible", "Que permita el desarrollo y la imitación"], answer: 2, explain: "El sujeto debe ser breve (2–4 compases), con personalidad y buena dirección tonal; la longitud y el cromatismo excesivos dificultan la respuesta y los episodios." },
    { q: "La respuesta real es…", options: ["una transposición exacta del sujeto", "una imitación con mutaciones para mantenerse en la tonalidad", "el contrapunto que acompaña al sujeto", "la última entrada de la fuga"], answer: 0, explain: "La respuesta real transpone el sujeto sin cambiar intervalos. La tonal introduce mutaciones (cambios de intervalo) para no abandonar la tonalidad." },
    { q: "Las diferencias de intervalos entre la respuesta tonal y el sujeto se llaman…", options: ["modulaciones", "mutaciones", "divertimentos", "estrechos"], answer: 1, explain: "Zamacois y Gedalge llaman mutaciones a las alteraciones de intervalo que sufre el sujeto en la respuesta tonal." },
    { q: "Un sujeto que comienza en la tónica y salta inmediatamente a la dominante suele recibir…", options: ["respuesta real", "respuesta tonal", "un estrecho", "un pedal de tónica"], answer: 1, explain: "La regla clásica pide responder a la dominante con la tónica (mutación), es decir, respuesta tonal, para no afianzar demasiado pronto la tonalidad de la dominante." },
    { q: "En la fuga escolar de tipo francés, el orden de las cuatro entradas de la exposición es…", options: ["S – S – R – R", "S – R – S – R", "R – S – R – S", "S – R – R – S"], answer: 1, explain: "El tipo francés expone cuatro entradas alternando sujeto y respuesta: S–R–S–R, cada una en una voz distinta." },
    { q: "¿Qué es un episodio o divertimento en la fuga?", options: ["Una entrada del sujeto en el tono principal", "Un pasaje entre entradas, construido con material temático y a menudo modulante", "Un acorde de séptima disminuida", "El acorde final de la fuga"], answer: 1, explain: "En la fuga, el episodio (que Gedalge llama divertimento) une las entradas, elabora motivos del sujeto o del contrasujeto y prepara la tonalidad de la entrada siguiente." },
    { q: "Un estrecho se produce cuando…", options: ["la fuga cambia de compás", "una entrada comienza antes de que termine la anterior", "el pedal de dominante se prolonga demasiado", "el sujeto se presenta en pianissimo"], answer: 1, explain: "El estrecho superpone entradas: la nueva entrada ataca antes de que acabe la anterior. Cuanto más próxima es la entrada, más cerrado es el estrecho." },
    { q: "¿Qué transformación del sujeto duplica la duración de todas sus figuras?", options: ["La disminución", "El movimiento contrario", "El retrógrado", "La aumentación"], answer: 3, explain: "En la aumentación cada valor se duplica (negras → blancas, blancas → redondas); en la disminución se reduce a la mitad; el contrario invierte los intervalos; el retrógrado lee la melodía al revés." },
    { q: "La sección de la fuga que tiene una estructura fija y estable es…", options: ["la exposición", "la sección media", "la reexposición", "el pedal final"], answer: 0, explain: "La exposición es la única sección con un plan fijo: cada voz entra con el sujeto o la respuesta. Las demás son más libres." },
    { q: "La contraexposición es…", options: ["la repetición del contrasujeto en el mismo tono", "una segunda exposición, con nuevas entradas del sujeto o la respuesta", "el pedal de tónica del final", "un tipo de estrecho por movimiento contrario"], answer: 1, explain: "Gedalge llama contraexposición a una segunda exposición de la fuga; en ella el sujeto y la respuesta vuelven a presentarse, a menudo con cambios de voz, orden o tonalidad." },
    { q: "En la fuga, el pedal de dominante suele emplearse…", options: ["al principio de la exposición", "en la sección final, para preparar la cadencia conclusiva", "en lugar del contrasujeto", "solo en las fugas a dos voces"], answer: 1, explain: "El pedal de dominante sostiene la dominante en el bajo mientras la armonía se mueve por encima; crea tensión y prepara la conclusión (la cadencia final)." },
    { q: "¿Qué tonalidades se emplean preferentemente en la sección media de la fuga?", options: ["Tonalidades muy lejanas sin relación", "Tonalidades vecinas (relativo, supertónica, subdominante, dominante…)", "Solo la tonalidad principal", "Cualquiera, sin importar el plan tonal"], answer: 1, explain: "Las entradas de la sección media recorren tonalidades vecinas; las modulaciones se preparan con los divertimentos, sin agotar el tono de la próxima entrada." },
    { q: "En Gedalge, ¿cuál es el papel del contrasujeto?", options: ["Es obligatorio y siempre único", "Es opcional; acompaña al sujeto o a la respuesta y puede ser reconocido y reutilizado", "Sustituye al sujeto en la reexposición", "Es un pedal de dominante"], answer: 1, explain: "El contrasujeto es un contrapunto característico, opcional, que acompaña al sujeto o a la respuesta; puede haber varios (hasta n–1) y también tratarse en estrecho." },
    { q: "¿Cuál es el orden de trabajo más razonable para componer una fuga?", options: ["Empezar por el estrecho final y luego inventar el sujeto", "Sujeto → respuesta → contrasujeto → divertimentos → estrechos → plan y realización", "Elegir el pedal y después el sujeto", "Escribir primero todos los episodios"], answer: 1, explain: "Gedalge ordena el trabajo desde el sujeto y la respuesta hacia el contrasujeto, los divertimentos, los estrechos y el plan general antes de la realización definitiva." },
    { q: "La fuga con dos sujetos se llama…", options: ["doble fuga", "fugueta", "fugado", "contrafuga"], answer: 0, explain: "La doble fuga tiene dos sujetos, expuestos por separado y luego combinados o presentados simultáneamente desde el comienzo. La fugueta es una fuga breve." },
    { q: "Un pasaje de estilo fugado dentro de una sonata o de una misa, sin ser una fuga independiente, se denomina…", options: ["fuga escolástica", "fugado o estilo fugado", "contraexposición", "divertimento"], answer: 1, explain: "El fugado o estilo fugado es una textura imitativa que aparece dentro de una obra mayor; la fugueta es una fuga breve e independiente." }
  ];

  function fuga(el, props) {
    props = props || {};
    const ROUND = 8;
    let items = [], idx = 0, score = 0, answered = false;
    function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    el.innerHTML = `
      <div class="fq-top"><span class="chip accent" data-x="prog"></span><span class="chip ok" data-x="score"></span></div>
      <div class="fq-q" data-x="q"></div>
      <div class="fq-opts" data-x="opts"></div>
      <div class="fq-fb" data-x="fb"></div>
      <div class="w-actions" style="margin-top:10px"><button type="button" class="btn sm soft" data-x="next">Siguiente pregunta →</button><button type="button" class="btn sm ghost" data-x="restart">Nueva ronda</button></div>
      <div class="w-hint">Ocho preguntas al azar de un banco de ${FUGA_POOL.length} sobre el sujeto, la respuesta, el contrasujeto, los episodios o divertimentos, los estrechos y el plan de la fuga. Cada respuesta se corrige al instante.</div>`;
    const qEl = $('[data-x="q"]', el), optsEl = $('[data-x="opts"]', el), fbEl = $('[data-x="fb"]', el), nextBtn = $('[data-x="next"]', el);
    function start() { items = shuffle(FUGA_POOL).slice(0, ROUND); idx = 0; score = 0; answered = false; nextBtn.hidden = true; show(); }
    function show() {
      if (idx >= items.length) { finish(); return; }
      answered = false; nextBtn.hidden = true; fbEl.innerHTML = "";
      const it = items[idx];
      $('[data-x="prog"]', el).textContent = `Pregunta ${idx + 1} de ${items.length}`;
      $('[data-x="score"]', el).textContent = `Aciertos: ${score}`;
      qEl.textContent = it.q;
      optsEl.innerHTML = it.options.map((o, i) => `<button type="button" class="fq-opt" data-o="${i}">${o}</button>`).join("");
      $$(".fq-opt", optsEl).forEach(b => b.addEventListener("click", () => pick(+b.dataset.o)));
    }
    function pick(oi) {
      if (answered) return; answered = true;
      const it = items[idx];
      const btns = $$(".fq-opt", optsEl);
      btns.forEach((b, i) => { b.disabled = true; if (i === it.answer) b.classList.add("ok"); else if (i === oi) b.classList.add("bad"); });
      const ok = oi === it.answer; if (ok) score++;
      fbEl.innerHTML = `<div class="sp-msg ${ok ? "ok" : "err"}">${ok ? "✓ Correcto. " : "✗ Respuesta incorrecta. "}${it.explain}</div>`;
      $('[data-x="score"]', el).textContent = `Aciertos: ${score}`;
      nextBtn.hidden = false; nextBtn.textContent = idx === items.length - 1 ? "Ver resultado →" : "Siguiente pregunta →";
    }
    function finish() {
      $('[data-x="prog"]', el).textContent = "Ronda completada";
      qEl.textContent = score === items.length ? "¡Excelente! Dominas la estructura de la fuga." : score >= 6 ? "Muy buen resultado: repasa los puntos fallados." : "Conviene releer el módulo de fuga y volver a intentarlo.";
      optsEl.innerHTML = "";
      fbEl.innerHTML = `<div class="sp-msg ${score >= 6 ? "ok" : "warn"}">Resultado: ${score} de ${items.length} respuestas correctas.</div>`;
      nextBtn.hidden = true;
    }
    nextBtn.addEventListener("click", () => { idx++; show(); });
    $('[data-x="restart"]', el).addEventListener("click", start);
    start();
  }


  /* ------------------------------------------------------------------ */
  /*  Práctica de géneros venezolanos y latinoamericanos                 */
  /* ------------------------------------------------------------------ */
  const GENEROS_POOL = [
    { q: "¿Qué género venezolano se baila en 3/4 o 6/8 con arpa llanera, cuatro, maracas y voz?", options: ["Joropo llanero", "Gaita de furro", "Calipso de El Callao", "Tambor veleño"], answer: 0, explain: "El joropo llanero emplea arpa llanera (guía), cuatro, maracas y voz; actualmente suele añadirse el bajo." },
    { q: "¿Qué variante del joropo se ejecuta con violín, cuatro y maracas en el Campo de Carabobo y Cojedes?", options: ["Joropo andino", "Joropo carabobeño y cojedeño", "Joropo cordillerano", "Golpe larense"], answer: 1, explain: "El joropo carabobeño y cojedeño tiene el violín como instrumento guía, con cuatro y maracas; el maraquero puede cantar." },
    { q: "En el golpe larense, ¿qué instrumento guía la melodía?", options: ["El arpa llanera", "El cinco", "El bandolín", "El violín"], answer: 1, explain: "El cinco (cordófono guía) lidera el conjunto larense, con cuatro, mediocinco, requinto, tambora, maracas y coros." },
    { q: "¿Cómo se llama la forma lírica y contemplativa del joropo, de desarrollo melódico continuo?", options: ["El golpe", "El pasaje", "La guasa", "El merengue"], answer: 1, explain: "El pasaje es lírico y contemplativo; el golpe es más directo y de frases cortas." },
    { q: "¿Qué gaita zuliana se asocia a la Navidad y usa furro, tambora, charrasca, cuatro, congas y voz?", options: ["Gaita de furro o maracaibera", "Gaita de tambora de San Benito", "Gaita oriental", "Gaita perijanera"], answer: 0, explain: "La gaita de furro es la gaita navideña del Zulia, popularizada en todo el país." },
    { q: "¿Qué gaita está vinculada a la devoción de San Benito en Zulia y Perijá?", options: ["Gaita de furro", "Gaita de tambora de San Benito (y gaita perijanera)", "Gaita oriental", "Gaita caraqueña"], answer: 1, explain: "La gaita de tambora de San Benito y la gaita perijanera se asocian a la veneración de San Benito; la gaita oriental no está atada a una fecha fija." },
    { q: "¿Qué fiesta de Tarmas y Naiguatá se celebra el Miércoles de Ceniza?", options: ["La Llora", "El Entierro de la Sardina", "El Mono de Caicara", "La Burriquita"], answer: 1, explain: "El Entierro de la Sardina cierra el Carnaval con teatro, cantos y una guasa final; se celebra en Tarmas y Naiguatá (Vargas)." },
    { q: "¿Qué comparsa de El Callao (Bolívar) tiene raíces afrocaribeñas, tambores y canto responsorial?", options: ["Calipso de El Callao", "Tambor veleño", "La Hamaca", "La Llora"], answer: 0, explain: "El calipso de El Callao nace de la comunidad afrodescendiente con raíces de Trinidad y el Caribe; se canta en comparsas con solista y coro." },
    { q: "¿Qué diversión oriental representa la caza, petición de vida y reanimación de un ave?", options: ["El Carite", "El Pájaro Guarandol", "La Burriquita", "La Torcuchita"], answer: 1, explain: "El Pájaro Guarandol tiene una moraleja de protección de los animales; El Carite gira en torno a un pez o ser marino." },
    { q: "¿Qué canto no bailado del oriente usa décimas y se asocia a reuniones y velorios de Cruz?", options: ["Galerón", "Merengue caraqueño", "Tambor veleño", "Bambuco"], answer: 0, explain: "El galerón es un canto oriental con décimas, a menudo improvisado, con cuatro, bandola y maracas." },
    { q: "¿Qué estrofa de diez versos octosílabos sostiene gran parte del canto venezolano?", options: ["La copla", "La décima", "El soneto", "El romance"], answer: 1, explain: "La décima es una estrofa de diez versos octosílabos (ABBAACCDDC) usada en galerones, fulías, polos y décimas zulianas." },
    { q: "¿Cuál de estos géneros pertenece a la música placentera NO bailada?", options: ["Joropo oriental", "Gaita de furro", "Serenata caroreña", "Merengue caraqueño"], answer: 2, explain: "La serenata caroreña es un canto lírico con guitarra o estudiantina; los otros son géneros bailados." },
    { q: "¿Qué instrumento es el emblema nacional de Paraguay?", options: ["El charango", "El arpa paraguaya", "La quena", "El bandoneón"], answer: 1, explain: "El arpa paraguaya, de 36 a 42 cuerdas, es el instrumento nacional; José Asunción Flores creó la guarania." },
    { q: "¿Qué género brasileño fusiona el samba con la armonía del jazz y se asocia a Tom Jobim y Vinicius de Moraes?", options: ["Choro", "Bossa nova", "Frevo", "Maracatu"], answer: 1, explain: "La bossa nova nace de la fusión del samba con la armonía del jazz; Tom Jobim y Vinicius de Moraes son sus figuras centrales." },
    { q: "¿Qué género del Río de la Plata usa bandoneón, violín, piano y contrabajo en compás de 2/4?", options: ["Tango", "Milonga", "Candombe", "Chacarera"], answer: 0, explain: "El tango es canción y baile del Río de la Plata; Gardel y Piazzolla son figuras universales." },
    { q: "¿Qué instrumento es una flauta de Pan de la región andina?", options: ["La quena", "La antara", "El charango", "El kultrún"], answer: 1, explain: "La antara es una flauta de Pan de caña, arcilla, piedra o metal, con más de setenta variedades documentadas." },
    { q: "¿Qué pueblo de Chile aporta el kultrún?", options: ["Los mapuche", "Los wayuu", "Los aztecas", "Los incas"], answer: 0, explain: "El kultrún es un tambor de calabaza del pueblo mapuche, usado en sus cantos rituales." },
    { q: "¿Qué especie panameña de raíz afro usa tambores, mejoranera y guachara?", options: ["Tamborito", "Tambor veleño", "Huayno", "Vallenato"], answer: 0, explain: "El tamborito es un baile y canto panameño de raíz afrodescendiente; la mejorana es otro género panameño con décimas." },
    { q: "¿Qué especie mexicana de Veracruz emplea jarana, requinto, arpa y zapateado?", options: ["Huapango", "Son jarocho", "Corrido", "Jarabe"], answer: 1, explain: "El son jarocho es de Veracruz y se toca con jarana, requinto, guitarra, arpa y percusión." }
  ];

  /* ------------------------------------------------------------------ */
  /*  Práctica de armonía del jazz (método Berklee)                      */
  /* ------------------------------------------------------------------ */
  const JAZZ_POOL = [
    { q: "¿Cuál es la unidad básica de la armonía en el método de Berklee?", options: ["La tríada", "El acorde de séptima", "El intervalo de segunda", "La escala pentatónica"], answer: 1, explain: "El libro toma el acorde de séptima como bloque básico, ampliable con tensiones 9, 11 y 13." },
    { q: "En Do mayor, ¿qué escala de acorde corresponde a IVMaj7?", options: ["Jónica", "Lidia", "Mixolidia", "Locria"], answer: 1, explain: "F Maj7 en Do mayor usa la escala lidia (Fa–Sol–La–Si–Do–Re–Mi), con 9, ♯11 y 13 disponibles." },
    { q: "Sobre G7 en Do mayor, ¿cuál es la nota a evitar?", options: ["9 (La)", "13 (Mi)", "11 (Do)", "♭9 (La♭)"], answer: 2, explain: "La 11 natural (Do) choca con la tercera del acorde (Si); 9 y 13 son tensiones disponibles." },
    { q: "En Do mayor, ¿qué acorde es V7/VI?", options: ["A7", "B7", "C7", "E7"], answer: 3, explain: "VI es A−7; su dominante es E7 (Mi7), que resuelve en A−7." },
    { q: "El II−7 relacionado de A7 (V7/II en Do mayor) es…", options: ["D−7", "E−7", "F−7", "B−7"], answer: 1, explain: "El II−7 relacionado de A7 es E−7, una quinta arriba de La; juntos forman E−7 – A7 → D−7." },
    { q: "La cadena E7 – A7 – D7 – G7 – CMaj7 es un ejemplo de…", options: ["progresión modal", "cadena de dominantes extendidas", "cadencia plagal", "intercambio modal"], answer: 1, explain: "Es una cadena de dominantes extendidas que recorre el ciclo de quintas hasta la tónica." },
    { q: "El dominante sustituto (SubV7) de G7 en Do mayor es…", options: ["D♭7", "C7", "A7", "E♭7"], answer: 0, explain: "D♭7 está a distancia de tritono de G7 y comparte su tritono (Fa–Si/Do♭)." },
    { q: "¿Cómo resuelve típicamente un SubV7?", options: ["Por quinta descendente", "Por semitono descendente en el bajo", "Por cuarta ascendente", "Por salto de sexta"], answer: 1, explain: "El SubV7 resuelve ♭II7 → I bajando la fundamental un semitono." },
    { q: "¿Qué escala de acorde caracteriza al SubV7?", options: ["Jónica", "Lidia ♭7", "Locria", "Frigia"], answer: 1, explain: "El SubV7 usa la escala Lidia ♭7 (1–2–3–♯4–5–6–♭7), con 9, ♯11 y 13 disponibles." },
    { q: "En Do menor, ¿cuál es la cadencia más característica?", options: ["D−7 – G7 – CMaj7", "D−7♭5 – G7(♭9,♭13) – C−Maj7", "D♭Maj7 – G7 – C−6", "F−7 – C7 – C−7"], answer: 1, explain: "La cadencia menor típica es II−7♭5 – V7(♭9,♭13) – I−Maj7 / I−6." },
    { q: "¿Qué escala produce el V7(♭9,♭13) de una tonalidad menor?", options: ["Jónica", "Mixolidia ♭9, ♭13 (menor armónica)", "Lidia", "Dórica"], answer: 1, explain: "El V7 de menor armónica combina 3ª mayor, ♭9 y ♭13: Mixolidia ♭9, ♭13." },
    { q: "En Do mayor, ¿cuál de estos acordes es un préstamo de intercambio modal (subdominante menor)?", options: ["G7", "A♭Maj7", "B−7♭5", "E♭°7"], answer: 1, explain: "A♭Maj7 (♭VIMaj7, de Do eólico) actúa como subdominante menor o sustituto de tónica por intercambio modal." },
    { q: "En el blues de jazz, los acordes I, IV y V suelen ser…", options: ["tríadas mayores", "séptimas de dominante", "séptimas mayores", "menores séptimas"], answer: 1, explain: "El blues de jazz usa acordes de séptima de dominante en I, IV y V (por ejemplo F7, B♭7, C7)." },
    { q: "¿Qué produce la pentatónica menor sobre acordes mayores en el blues?", options: ["solo notas prohibidas", "tensiones de blues como ♯9, ♭7 y 11", "una modulación obligatoria", "un acorde disminuido"], answer: 1, explain: "La pentatónica menor aporta tensiones (♯9, ♭7, 11…) que definen el color del blues." },
    { q: "Do♯°7 → D−7 funciona como…", options: ["°7 auxiliar", "°7 dominante secundario (V7♭9 sin fundamental)", "°7 de paso descendente", "acorde modal"], answer: 1, explain: "Do♯°7 equivale a A7(♭9) sin fundamental y resuelve en D−7." },
    { q: "¿Qué caracteriza a la armonía modal en el jazz?", options: ["Uso constante de cadencias V7–I", "Centro tonal establecido por vamp, repetición y color de la escala, sin función dominante tradicional", "Ausencia de cualquier centro tonal", "Solo acordes de décima"], answer: 1, explain: "La armonía modal mantiene un centro tonal, pero lo afirma mediante vamp, repetición y color de la escala más que con cadencias V–I." },
    { q: "Las «guías de voces» de un acorde son…", options: ["la fundamental y la quinta", "la 3ª y la 7ª", "la 9ª y la 11ª", "la tónica y la dominante"], answer: 1, explain: "La 3ª y la 7ª definen la calidad del acorde y guían la conducción de voces." },
    { q: "Un voicing híbrido se caracteriza por…", options: ["tener siempre cinco voces", "superponer una tríada o séptima de tensiones sobre la fundamental, a menudo sin la 3ª", "no contener ninguna tensión", "ser igual a una tríada en estado fundamental"], answer: 1, explain: "El híbrido combina una estructura superior de tensiones sobre la fundamental y suele omitir la 3ª." },
    { q: "La resolución engañosa tradicional de V7 en Do mayor es…", options: ["G7 → CMaj7", "G7 → A−7 (VI−7)", "G7 → D−7", "G7 → G7"], answer: 1, explain: "V7 → VI−7 (G7 → A−7) es la cadencia engañosa tradicional; A−7 es un sustituto de tónica." },
    { q: "Un dominante de séptima sin función dominante en Do mayor puede ser…", options: ["G7", "B♭7 (♭VII7)", "D−7", "C Maj7"], answer: 1, explain: "B♭7 puede funcionar por color, blues, intercambio modal o como SubV7/IV, sin resolver como V7 de Do." },
    { q: "Una progresión de estructura constante se caracteriza por…", options: ["acordes de distinta calidad que resuelven por quinta", "acordes de la misma calidad movidos por intervalos, sin lógica funcional obligatoria", "prohibir las tensiones", "usar solo acordes de dominante"], answer: 1, explain: "La estructura constante repite una calidad de acorde y la desplaza interválicamente; su efecto es de color y simetría." }
  ];

  function quizWidget(el, pool, cfg) {
    const ROUND = cfg.round || 8;
    let items = [], idx = 0, score = 0, answered = false;
    function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    el.innerHTML = `
      <div class="fq-top"><span class="chip accent" data-x="prog"></span><span class="chip ok" data-x="score"></span></div>
      <div class="fq-q" data-x="q"></div>
      <div class="fq-opts" data-x="opts"></div>
      <div class="fq-fb" data-x="fb"></div>
      <div class="w-actions" style="margin-top:10px"><button type="button" class="btn sm soft" data-x="next">Siguiente pregunta →</button><button type="button" class="btn sm ghost" data-x="restart">Nueva ronda</button></div>
      <div class="w-hint">${cfg.hint}</div>`;
    const qEl = $('[data-x="q"]', el), optsEl = $('[data-x="opts"]', el), fbEl = $('[data-x="fb"]', el), nextBtn = $('[data-x="next"]', el);
    function start() { items = shuffle(pool).slice(0, ROUND); idx = 0; score = 0; answered = false; nextBtn.hidden = true; show(); }
    function show() {
      if (idx >= items.length) { finish(); return; }
      answered = false; nextBtn.hidden = true; fbEl.innerHTML = "";
      const it = items[idx];
      $('[data-x="prog"]', el).textContent = `Pregunta ${idx + 1} de ${items.length}`;
      $('[data-x="score"]', el).textContent = `Aciertos: ${score}`;
      qEl.textContent = it.q;
      optsEl.innerHTML = it.options.map((o, i) => `<button type="button" class="fq-opt" data-o="${i}">${o}</button>`).join("");
      $$(".fq-opt", optsEl).forEach(b => b.addEventListener("click", () => pick(+b.dataset.o)));
    }
    function pick(oi) {
      if (answered) return; answered = true;
      const it = items[idx];
      const btns = $$(".fq-opt", optsEl);
      btns.forEach((b, i) => { b.disabled = true; if (i === it.answer) b.classList.add("ok"); else if (i === oi) b.classList.add("bad"); });
      const ok = oi === it.answer; if (ok) score++;
      fbEl.innerHTML = `<div class="sp-msg ${ok ? "ok" : "err"}">${ok ? "✓ Correcto. " : "✗ Respuesta incorrecta. "}${it.explain}</div>`;
      $('[data-x="score"]', el).textContent = `Aciertos: ${score}`;
      nextBtn.hidden = false; nextBtn.textContent = idx === items.length - 1 ? "Ver resultado →" : "Siguiente pregunta →";
    }
    function finish() {
      $('[data-x="prog"]', el).textContent = "Ronda completada";
      qEl.textContent = score === items.length ? cfg.perfect : score >= 6 ? cfg.good : cfg.low;
      optsEl.innerHTML = "";
      fbEl.innerHTML = `<div class="sp-msg ${score >= 6 ? "ok" : "warn"}">Resultado: ${score} de ${items.length} respuestas correctas.</div>`;
      nextBtn.hidden = true;
    }
    nextBtn.addEventListener("click", () => { idx++; show(); });
    $('[data-x="restart"]', el).addEventListener("click", start);
    start();
  }
  function generos(el, props) {
    quizWidget(el, GENEROS_POOL, {
      round: 8,
      hint: `Ocho preguntas al azar de un banco de ${GENEROS_POOL.length} sobre joropos, gaitas, carnaval, música no bailada, diversiones y especies latinoamericanas. Cada respuesta se corrige al instante.`,
      perfect: "¡Excelente! Dominas el mapa de géneros venezolanos y latinoamericanos.",
      good: "Muy buen resultado: repasa los géneros o regiones fallados.",
      low: "Conviene releer las lecciones del Módulo 19 y volver a intentarlo."
    });
  }
  function jazz(el, props) {
    quizWidget(el, JAZZ_POOL, {
      round: 8,
      hint: `Ocho preguntas al azar de un banco de ${JAZZ_POOL.length} sobre armonía del jazz según el método de Berklee. Cada respuesta se corrige al instante.`,
      perfect: "¡Excelente! Dominas la armonía del jazz del método Berklee.",
      good: "Muy buen resultado: repasa los puntos fallados.",
      low: "Conviene releer el Módulo 20 y volver a intentarlo."
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Guitarra: mástil interactivo                                       */
  /* ------------------------------------------------------------------ */
  function guitarra(el, props) {
    const tuning = [40, 45, 50, 55, 59, 64]; // 6.ª a 1.ª cuerda (sonido real)
    const stringNames = ["6.ª · Mi", "5.ª · La", "4.ª · Re", "3.ª · Sol", "2.ª · Si", "1.ª · Mi"];
    const names = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
    const presets = [
      { id: "cmaj", name: "Do mayor (tríada)", notes: [48, 52, 55, 60], kind: "chord" },
      { id: "amin", name: "La menor (tríada)", notes: [45, 48, 52, 57], kind: "chord" },
      { id: "gmaj", name: "Sol mayor (tríada)", notes: [43, 47, 50, 55], kind: "chord" },
      { id: "emin", name: "Mi menor (tríada)", notes: [40, 43, 47, 52], kind: "chord" },
      { id: "dmaj", name: "Re mayor (tríada)", notes: [38, 42, 45, 50], kind: "chord" },
      { id: "fmaj", name: "Fa mayor (tríada)", notes: [41, 45, 48, 53], kind: "chord" },
      { id: "g7", name: "Sol7 (dominante)", notes: [43, 47, 50, 53], kind: "chord" },
      { id: "d7", name: "Re7 (dominante)", notes: [38, 42, 45, 48], kind: "chord" },
      { id: "e7", name: "Mi7 (dominante)", notes: [40, 44, 47, 50], kind: "chord" },
      { id: "a7", name: "La7 (dominante)", notes: [45, 49, 52, 55], kind: "chord" },
      { id: "cmaj7", name: "Do maj7", notes: [48, 52, 55, 59], kind: "chord" },
      { id: "dm7", name: "Re m7", notes: [38, 41, 45, 48], kind: "chord" },
      { id: "am7", name: "La m7", notes: [45, 48, 52, 55], kind: "chord" },
      { id: "cmajor", name: "Escala de Do mayor", notes: [48, 50, 52, 53, 55, 57, 59, 60], kind: "scale" },
      { id: "aminor", name: "Escala de La menor natural", notes: [45, 47, 48, 50, 52, 53, 55, 57], kind: "scale" },
      { id: "aharm", name: "Escala de La menor armónica", notes: [45, 47, 48, 50, 52, 53, 56, 57], kind: "scale" },
      { id: "ephryg", name: "Escala de Mi frigio", notes: [40, 41, 43, 45, 47, 48, 50, 52], kind: "scale" }
    ];
    el.innerHTML = `<div class="gw">
      <div class="gw-bar">
        <label class="gw-label" for="gw-sel">Acorde o escala</label>
        <select class="gw-select" id="gw-sel">${presets.map((p, i) => `<option value="${i}">${p.name}</option>`).join("")}</select>
        <button type="button" class="btn sm gw-play">Escuchar</button>
      </div>
      <div class="gw-board"></div>
      <p class="w-hint">Pulsa cualquier traste para oír la nota. Las notas resaltadas pertenecen al acorde o escala seleccionados; el 0 es la cuerda al aire. Desliza el mástil para ver más trastes.</p>
    </div>`;
    const sel = $(".gw-select", el);
    const board = $(".gw-board", el);
    const current = () => presets[Number(sel.value) || 0];
    function draw() {
      const p = current();
      const pcs = new Set(p.notes.map(m => ((m % 12) + 12) % 12));
      let html = '<div class="gw-scroll"><div class="gw-grid">';
      html += '<div class="gw-head"></div>' + Array.from({ length: 13 }, (_, f) => `<div class="gw-fret">${f}</div>`).join("");
      for (let s = 5; s >= 0; s--) {
        html += `<div class="gw-str">${stringNames[s]}</div>`;
        for (let f = 0; f <= 12; f++) {
          const midi = tuning[s] + f;
          const pc = ((midi % 12) + 12) % 12;
          const on = pcs.has(pc);
          html += `<button type="button" class="gw-cell${on ? " on" : ""}" data-midi="${midi}" aria-label="${stringNames[s]}, traste ${f}: ${names[pc]}"><span>${names[pc]}</span></button>`;
        }
      }
      html += "</div></div>";
      board.innerHTML = html;
      $$(".gw-cell", board).forEach(btn => btn.addEventListener("click", () => {
        const m = Number(btn.dataset.midi);
        try { if (S && S.ensure) S.ensure(); if (S && S.chord) S.chord([m], { dur: 0.9, vel: 0.55 }); } catch (e) {}
        btn.classList.add("hit");
        setTimeout(() => btn.classList.remove("hit"), 220);
      }));
    }
    function listen() {
      const p = current();
      try {
        if (S && S.ensure) S.ensure();
        if (!S) return;
        if (p.kind === "chord") S.chord(p.notes, { dur: 2.0, vel: 0.45 });
        else S.seq(p.notes, { step: 0.3, dur: 0.42, vel: 0.45 });
      } catch (e) {}
    }
    sel.addEventListener("change", () => { draw(); listen(); });
    $(".gw-play", el).addEventListener("click", listen);
    draw();
  }

  /* ------------------------------------------------------------------ */
  /*  Montaje                                                            */
  /* ------------------------------------------------------------------ */
  const registry = { explorador, constructor, intervalos, progresiones, circulo, entrenamiento, especies, matriz, conjuntos, formas, orquesta, contrapunto, fuga, generos, jazz, guitarra };
  function mountAll(root) {
    $$("[data-widget]", root).forEach(holder => {
      if (holder.dataset.mounted === "1") return;
      holder.dataset.mounted = "1";
      const name = holder.dataset.widget;
      const body = $(".widget-body", holder);
      if (!registry[name] || !body) return;
      let props = {};
      try { props = holder.dataset.props ? JSON.parse(holder.dataset.props) : {}; } catch (e) { console.warn("Props inválidas en widget", name, e); }
      try { registry[name](body, props); } catch (e) { console.error("Error en widget " + name, e); body.innerHTML = '<p class="w-hint">No se pudo cargar el widget.</p>'; }
    });
    if ($("[data-circle-staff]", root)) { /* placeholder */ }
  }

  window.Widgets = { mountAll, buildPiano, registry, parsePcList, primeForm, normalOrder, intervalVector };
})();
