/* ==========================================================================
   Ruta Armónica · Núcleo: teoría musical + síntesis de audio (Web Audio API)
   Sin dependencias externas. Todo funciona offline.
   ========================================================================== */
(function () {
  "use strict";

  const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
  const NAT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const SOLFA = { C: "Do", D: "Re", E: "Mi", F: "Fa", G: "Sol", A: "La", B: "Si" };
  const PC_NAMES_SHARP = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
  const PC_NAMES_FLAT = ["Do", "Re♭", "Re", "Mi♭", "Mi", "Fa", "Sol♭", "Sol", "La♭", "La", "Si♭", "Si"];
  const PC_ASCII = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

  /* ------------------------------------------------------------------ */
  /*  Notas                                                              */
  /* ------------------------------------------------------------------ */
  function parsePitch(p) {
    if (typeof p !== "string") throw new Error("Nota inválida: " + p);
    const m = /^([A-Ga-g])([#b♯♭n]?)(-?\d)?$/.exec(p.trim());
    if (!m) throw new Error("Nota inválida: " + p);
    const letter = m[1].toUpperCase();
    let acc = m[2] || "";
    acc = acc === "♯" ? "#" : acc === "♭" ? "b" : acc;
    const alt = acc === "#" ? 1 : acc === "b" ? -1 : 0;
    const oct = m[3] === undefined ? 4 : parseInt(m[3], 10);
    const pc = (NAT[letter] + alt + 12) % 12;
    const midi = (oct + 1) * 12 + NAT[letter] + alt;
    return { letter, acc: acc === "n" ? "" : acc, alt, explicitNatural: acc === "n", oct, pc, midi, dia: oct * 7 + LETTERS.indexOf(letter), raw: p };
  }

  function midiOf(p) { return parsePitch(p).midi; }
  function pcOf(p) { return parsePitch(p).pc; }

  /** "C#4" → "Do♯4" */
  function pretty(p) {
    const n = parsePitch(p);
    const a = n.acc === "#" ? "♯" : n.acc === "b" ? "♭" : "";
    return SOLFA[n.letter] + a + (n.oct !== undefined ? n.oct : "");
  }

  function prettyPc(pc, flats) {
    pc = ((pc % 12) + 12) % 12;
    return (flats ? PC_NAMES_FLAT : PC_NAMES_SHARP)[pc];
  }

  /** Devuelve la ortografía "C#4", "Bb3" a partir de un MIDI */
  function midiToPitch(midi, flats, prefer) {
    const names = flats ? ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"] : ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    let n = names[((midi % 12) + 12) % 12];
    if (prefer) n = prefer;
    const oct = Math.floor(midi / 12) - 1;
    return n + oct;
  }

  /* ------------------------------------------------------------------ */
  /*  Intervalos                                                         */
  /* ------------------------------------------------------------------ */
  const INTERVALS = {
    "1P": { semis: 0, name: "Unísono", short: "1ª justa", simple: "1P" },
    "2m": { semis: 1, name: "Segunda menor", short: "2ª menor" },
    "2M": { semis: 2, name: "Segunda mayor", short: "2ª mayor" },
    "2A": { semis: 3, name: "Segunda aumentada", short: "2ª aumentada" },
    "3m": { semis: 3, name: "Tercera menor", short: "3ª menor" },
    "3M": { semis: 4, name: "Tercera mayor", short: "3ª mayor" },
    "4P": { semis: 5, name: "Cuarta justa", short: "4ª justa" },
    "4A": { semis: 6, name: "Cuarta aumentada", short: "4ª aumentada" },
    "5d": { semis: 6, name: "Quinta disminuida", short: "5ª disminuida" },
    "5P": { semis: 7, name: "Quinta justa", short: "5ª justa" },
    "6m": { semis: 8, name: "Sexta menor", short: "6ª menor" },
    "6M": { semis: 9, name: "Sexta mayor", short: "6ª mayor" },
    "7d": { semis: 9, name: "Séptima disminuida", short: "7ª disminuida" },
    "7m": { semis: 10, name: "Séptima menor", short: "7ª menor" },
    "7M": { semis: 11, name: "Séptima mayor", short: "7ª mayor" },
    "8P": { semis: 12, name: "Octava justa", short: "8ª justa" }
  };

  /** Intervalo entre dos alturas (por su grafía). Devuelve {num, qual, label, semis, simple, inversion} */
  function intervalBetween(a, b) {
    const A = typeof a === "string" ? parsePitch(a) : parsePitch(midiToPitch(a));
    const B = typeof b === "string" ? parsePitch(b) : parsePitch(midiToPitch(b));
    let d = B.dia - A.dia; let s = B.midi - A.midi;
    if (s < 0) { d = -d; s = -s; }
    const steps = Math.abs(d);
    const simpleNum = (steps % 7) + 1;
    const octs = Math.floor(steps / 7);
    const baseSemis = [0, 2, 4, 5, 7, 9, 11][simpleNum - 1];
    const diff = s - (baseSemis + 12 * octs);
    const perfect = [1, 4, 5].includes(simpleNum);
    let qual;
    if (perfect) qual = diff === 0 ? "P" : diff > 0 ? "A".repeat(diff) : "d".repeat(-diff);
    else qual = diff === 0 ? "M" : diff === -1 ? "m" : diff > 0 ? "A".repeat(diff) : "d".repeat(-diff);
    const full = simpleNum + 7 * octs + qual;
    const simple = simpleNum + qual;
    const invNum = 9 - simpleNum;
    const invQual = { P: "P", M: "m", m: "M", A: "d", d: "A" }[qual[0]] + (qual.length > 1 ? qual.slice(1) : "");
    return {
      num: simpleNum + 7 * octs, simpleNum: octs ? null : simpleNum, semis: s, simpleSemis: s % 12,
      qual, label: shortLabel(simpleNum + 7 * octs, qual), simple, full, inversion: invNum + invQual
    };
  }

  function shortLabel(num, qual) {
    const q = { P: "justa", M: "mayor", m: "menor", A: "aumentada", d: "disminuida" }[qual[0]] || "";
    return num + "ª " + q + (qual.length > 1 ? " (" + qual + ")" : "");
  }

  /* ------------------------------------------------------------------ */
  /*  Escalas                                                             */
  /* ------------------------------------------------------------------ */
  const SCALES = {
    mayor: { name: "Mayor natural (jónica)", steps: [0, 2, 4, 5, 7, 9, 11], degrees: ["I", "II", "III", "IV", "V", "VI", "VII"], info: "Tono–tono–semitono–tono–tono–tono–semitono." },
    menorNatural: { name: "Menor natural (eólica)", steps: [0, 2, 3, 5, 7, 8, 10], degrees: ["I", "II", "III", "IV", "V", "VI", "VII"], info: "Tono–semitono–tono–tono–semitono–tono–tono." },
    menorArmonica: { name: "Menor armónica", steps: [0, 2, 3, 5, 7, 8, 11], degrees: ["I", "II", "III", "IV", "V", "VI", "VII♯"], info: "Menor natural con el VII grado elevado (sensible)." },
    menorMelodica: { name: "Menor melódica (ascendente)", steps: [0, 2, 3, 5, 7, 9, 11], degrees: ["I", "II", "III", "IV", "V", "VI♯", "VII♯"], info: "En la práctica docente de Lárez coincide con la escala menor dórica." },
    dorica: { name: "Dórica (menor con 6ª mayor)", steps: [0, 2, 3, 5, 7, 9, 10], degrees: ["I", "II", "III", "IV", "V", "VI", "VII"], info: "Modo de Re: menor con sexta mayor y séptima menor." },
    frigia: { name: "Frigia", steps: [0, 1, 3, 5, 7, 8, 10], degrees: ["I", "II", "III", "IV", "V", "VI", "VII"], info: "Modo de Mi: segunda menor; típica cadencia frigia." },
    lidia: { name: "Lidia", steps: [0, 2, 4, 6, 7, 9, 11], degrees: ["I", "II", "III", "IV", "V", "VI", "VII"], info: "Modo de Fa: cuarta aumentada." },
    mixolidia: { name: "Mixolidia", steps: [0, 2, 4, 5, 7, 9, 10], degrees: ["I", "II", "III", "IV", "V", "VI", "VII"], info: "Modo de Sol: séptima menor." },
    locria: { name: "Locria", steps: [0, 1, 3, 5, 6, 8, 10], degrees: ["I", "II", "III", "IV", "V", "VI", "VII"], info: "Modo de Si: quinta disminuida." },
    mayorArmonica: { name: "Mayor armónica", steps: [0, 2, 4, 5, 7, 8, 11], degrees: ["I", "II", "III", "IV", "V", "VI♭", "VII"], info: "Mayor con el VI grado descendido: la subdominante se vuelve menor." },
    pentatonicaMayor: { name: "Pentatónica mayor", steps: [0, 2, 4, 7, 9], degrees: ["1", "2", "3", "5", "6"], info: "Cinco sonidos, sin semitonos." },
    pentatonicaMenor: { name: "Pentatónica menor", steps: [0, 3, 5, 7, 10], degrees: ["1", "♭3", "4", "5", "♭7"], info: "Cinco sonidos, sin semitonos." },
    tonosEnteros: { name: "Tonos enteros", steps: [0, 2, 4, 6, 8, 10], degrees: ["1", "2", "3", "♯4", "♯5", "♭7"], info: "Simétrica: solo tonos. La emplearon Debussy y Messiaen." },
    octatonica: { name: "Octatónica (tono–semitono)", steps: [0, 2, 3, 5, 6, 8, 9, 11], degrees: ["1", "2", "♭3", "4", "♭5", "♯5", "6", "7"], info: "Dos tetracordos de tonos enteros alternados; base del modo de Messiaen nº 2." },
    cromatica: { name: "Cromática", steps: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], degrees: [], info: "Los doce semitonos de la octava." }
  };

  /** Devuelve las clases de altura de una escala (relativas a la tónica) */
  function scalePcs(steps, rootPc) { return steps.map(s => (rootPc + s) % 12); }

  /* ------------------------------------------------------------------ */
  /*  Acordes                                                             */
  /* ------------------------------------------------------------------ */
  const CHORDS = {
    maj: { name: "Mayor", symbol: "", iv: [0, 4, 7], fn: "T" },
    min: { name: "Menor", symbol: "m", iv: [0, 3, 7], fn: "t" },
    dim: { name: "Disminuido", symbol: "°", iv: [0, 3, 6] },
    aug: { name: "Aumentado", symbol: "+", iv: [0, 4, 8] },
    sus4: { name: "Suspendido 4", symbol: "sus4", iv: [0, 5, 7] },
    dom7: { name: "Séptima de dominante", symbol: "7", iv: [0, 4, 7, 10], info: "Tríada mayor + 7ª menor (Mm)." },
    maj7: { name: "Séptima mayor", symbol: "maj7", iv: [0, 4, 7, 11], info: "Tríada mayor + 7ª mayor (MM)." },
    min7: { name: "Séptima menor", symbol: "m7", iv: [0, 3, 7, 10], info: "Tríada menor + 7ª menor (mm)." },
    hdim7: { name: "Séptima de sensible (semidisminuido)", symbol: "ø7", iv: [0, 3, 6, 10], info: "Tríada disminuida + 7ª menor (dm)." },
    dim7: { name: "Séptima disminuida", symbol: "°7", iv: [0, 3, 6, 9], info: "Tríada disminuida + 7ª disminuida (dd)." },
    minMaj7: { name: "Menor con séptima mayor", symbol: "m(maj7)", iv: [0, 3, 7, 11] },
    aug7: { name: "Séptima aumentada", symbol: "+7", iv: [0, 4, 8, 10] },
    dom9: { name: "Novena de dominante (9ª mayor)", symbol: "9", iv: [0, 4, 7, 10, 14] },
    dom9b: { name: "Novena de dominante con 9ª menor", symbol: "♭9", iv: [0, 4, 7, 10, 13] },
    add6: { name: "Tríada con sexta añadida", symbol: "6", iv: [0, 4, 7, 9] },
    minAdd6: { name: "Tríada menor con sexta añadida", symbol: "m6", iv: [0, 3, 7, 9] },
    add9: { name: "Mayor con novena añadida", symbol: "add9", iv: [0, 4, 7, 14] },
    quartal: { name: "Cuartal (por cuartas)", symbol: "4", iv: [0, 5, 10, 15] }
  };

  /** Acorde en MIDI: rootPc (0-11), calidad, inversión, octava base */
  function chordMidis(rootPc, quality, inversion, octave) {
    const q = CHORDS[quality] || CHORDS.maj;
    const base = 12 * ((octave === undefined ? 4 : octave) + 1) + (((rootPc % 12) + 12) % 12);
    let midis = q.iv.map(i => base + i);
    inversion = ((inversion || 0) % midis.length + midis.length) % midis.length;
    for (let k = 0; k < inversion; k++) { midis[0] += 12; midis.push(midis.shift()); }
    return midis.sort((a, b) => a - b);
  }

  function chordName(rootPc, quality, flats) {
    const q = CHORDS[quality] || CHORDS.maj;
    return prettyPc(rootPc, flats) + q.symbol;
  }

  /** Construye una tríada diatónica sobre el grado `degree` (0-6) de una escala */
  function diatonicTriad(rootPc, steps, degree) {
    const pcs = scalePcs(steps, rootPc);
    const n = pcs.length;
    const idx = [0, 2, 4].map(o => (degree + o) % n);
    const notes = idx.map(i => pcs[i]);
    const rel = [(notes[1] - notes[0] + 12) % 12, (notes[2] - notes[0] + 12) % 12];
    let quality = "maj";
    if (rel[0] === 3 && rel[1] === 6) quality = "dim";
    else if (rel[0] === 3 && rel[1] === 7) quality = "min";
    else if (rel[0] === 4 && rel[1] === 8) quality = "aug";
    return { root: notes[0], quality, notes };
  }

  /* ------------------------------------------------------------------ */
  /*  Utilidades varias                                                   */
  /* ------------------------------------------------------------------ */
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function mod(n, m) { return ((n % m) + m) % m; }
  function unique(arr) { return Array.from(new Set(arr)); }
  function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* ================================================================== */
  /*  AUDIO                                                              */
  /* ================================================================== */
  const Sound = (function () {
    let ctx = null, master = null, active = [];
    let volume = 0.82;

    function ensure() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = volume;
        // Compresor suave para evitar saturaciones con acordes densos
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.2;
        master.connect(comp); comp.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }

    /** Sintetiza una nota tipo piano/campana con parciales */
    function scheduleNote(midi, t0, dur, vel) {
      if (!ctx) return;
      const freq = 440 * Math.pow(2, (midi - 69) / 12);
      const partials = [
        [1, 0.62], [2, 0.30], [3, 0.16], [4, 0.09], [5, 0.05], [6, 0.028]
      ];
      const g = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.min(9000, 1500 + freq * 7), t0);
      filter.frequency.exponentialRampToValueAtTime(Math.max(500, 600 + freq * 2), t0 + Math.max(0.2, dur));
      filter.Q.value = 0.4;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vel * 0.5, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(vel * 0.22, t0 + Math.min(0.28, dur * 0.35));
      g.gain.exponentialRampToValueAtTime(vel * 0.085, t0 + Math.max(0.3, dur * 0.85));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.42);
      filter.connect(g); g.connect(master);
      partials.forEach(([mult, amp], idx) => {
        const o = ctx.createOscillator();
        o.type = idx === 0 ? "sine" : "sine";
        o.frequency.value = freq * mult * (1 + (idx ? 0.0006 * idx : 0));
        const pg = ctx.createGain();
        pg.gain.value = amp;
        o.connect(pg); pg.connect(filter);
        o.start(t0); o.stop(t0 + dur + 0.5);
        active.push(o);
        o.onended = () => { try { active = active.filter(x => x !== o); } catch (e) {} };
      });
    }

    /** Reproduce una o varias notas MIDI. opts: {when, dur, vel, gap} */
    function playMidi(midis, opts) {
      if (!ensure()) return;
      opts = opts || {};
      const when = opts.when || 0;
      const t0 = ctx.currentTime + 0.03 + when;
      if (Array.isArray(midis)) midis.forEach((m, i) => scheduleNote(m, t0 + i * (opts.gap || 0), opts.dur || 1.2, opts.vel || 0.8));
      else scheduleNote(midis, t0, opts.dur || 1.0, opts.vel || 0.8);
    }

    /** Secuencia melódica: cada cuantos ms suena la siguiente */
    function seq(midis, opts) {
      if (!ensure()) return 0;
      opts = opts || {};
      const step = opts.step || 0.3;
      const dur = opts.dur || Math.min(0.9, step * 2.4);
      const when = opts.when || 0;
      midis.forEach((m, i) => playMidi(m, { when: when + i * step, dur: dur, vel: opts.vel || 0.8 }));
      return midis.length * step;
    }

    /** Acorde en bloque */
    function chord(midis, opts) {
      if (!ensure()) return 0;
      opts = opts || {};
      const dur = opts.dur || 1.6;
      playMidi(midis, { when: opts.when || 0, dur: dur, vel: opts.vel || 0.75 });
      return dur;
    }

    /** Progresión de acordes: chords = [[midis],[midis]...] */
    function progression(chords, opts) {
      if (!ensure()) return 0;
      opts = opts || {};
      const each = opts.each || 1.35;
      const when = opts.when || 0;
      chords.forEach((c, i) => playMidi(c, { when: when + i * each, dur: each * 0.95, vel: opts.vel || 0.72 }));
      return chords.length * each;
    }

    /** Reproduce eventos de bajo cifrado/partitura: [{n:['C4','E4','G4']}, ...] */
    function playEvents(events, opts) {
      if (!ensure()) return 0;
      opts = opts || {};
      const sets = events.map(e => (e.n || e.notes || []).map(p => typeof p === "number" ? p : midiOf(p)));
      const maxLen = Math.max.apply(null, sets.map(s => s.length).concat([0]));
      if (maxLen <= 1) {
        const midis = sets.map(s => s[0]).filter(m => m !== undefined);
        return seq(midis, { step: opts.step || 0.3, dur: opts.dur || 0.85, vel: opts.vel || 0.8 });
      }
      const each = opts.each || Math.max(1.15, 0.9 + maxLen * 0.05);
      sets.forEach((s, i) => playMidi(s, { when: i * each, dur: each * 0.94, vel: 0.7 }));
      return sets.length * each;
    }

    /** Reproduce eventos con tiempos y duraciones en pulsos (negra = 1): items = [{at, d, midis}] */
    function playTimed(items, opts) {
      if (!ensure()) return 0;
      opts = opts || {};
      const beat = opts.beat || 0.4;
      const when0 = opts.when || 0;
      let end = 0;
      items.forEach(it => {
        const when = when0 + it.at * beat;
        const dur = Math.max(0.22, it.d * beat * 0.94);
        if (it.midis && it.midis.length) playMidi(it.midis, { when, dur, vel: opts.vel || 0.72 });
        end = Math.max(end, when + dur);
      });
      return end + 0.35;
    }

    function stop() {
      if (!ctx) return;
      active.forEach(o => { try { o.stop(); } catch (e) {} });
      active = [];
    }

    function setVolume(v) { volume = clamp(v, 0, 1); if (master) master.gain.value = volume; }

    return { playMidi, seq, chord, progression, playEvents, playTimed, stop, setVolume, ensure };
  })();

  window.Theory = {
    LETTERS, NAT, SOLFA, PC_NAMES_SHARP, PC_NAMES_FLAT, PC_ASCII, INTERVALS, SCALES, CHORDS,
    parsePitch, midiOf, pcOf, pretty, prettyPc, midiToPitch, intervalBetween, shortLabel,
    scalePcs, chordMidis, chordName, diatonicTriad, esc, clamp, mod, unique, rand, shuffle
  };
  window.Sound = Sound;
})();
