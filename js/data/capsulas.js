/* ==========================================================================
   Ruta Armónica · Cápsulas animadas nativas
   Módulo 00 · Fundamentos del lenguaje musical
   Cada escena tiene: id (para el audio de narración), caption, narrate,
   html, staff opcional y cues de audio opcionales.
   El motor (js/capsulas.js) añade duración y narración desde capsulas_audio.js.
   ========================================================================== */
(function () {
  "use strict";
  const C = {};

  const card = (title, text, cls, i) =>
    `<div class="cap-card ${cls || ""} cap-anim" style="--i:${i || 0}"><h3>${title}</h3><p>${text}</p></div>`;
  const pill = (text, cls) => `<span class="cap-pill ${cls || ""}">${text}</span>`;
  const staffBox = (slot, label) =>
    `<div class="cap-staff-paper cap-anim" style="--i:0"><div class="cap-staff-label">${label}</div><div class="cap-staff" data-cap-staff="${slot}"></div></div>`;
  const scale = (cells) =>
    `<div class="cap-scale">${cells.map((c, i) =>
      `<div class="cap-step ${c.cls || ""} cap-anim" style="--i:${i}"><b>${c.deg}</b><span>${c.note}</span>${c.sub ? `<small>${c.sub}</small>` : ""}</div>`
    ).join("")}</div>`;
  const dot = (i, dur) => `<span class="cap-dot" style="--i:${i};--dur:${dur || "1.8s"}"></span>`;

  /* ---------------------------------------------------------------------- */
  /*  M0L1 · El sonido: materia prima de la armonía                          */
  /* ---------------------------------------------------------------------- */
  C.m0l1 = {
    id: "m0l1",
    title: "El sonido: materia prima de la armonía",
    subtitle: "De la vibración a la serie armónica y al temperamento igual.",
    scenes: [
      {
        id: "m0l1-01",
        caption: "Todo empieza con una vibración: el sonido es la materia prima de la armonía.",
        narrate: "Todo empieza con una vibración. El sonido es la materia prima de la armonía: antes de los acordes, conviene entender cómo nace y por qué algunos sonidos encajan tan bien.",
        html: `<div class="cap-kicker">Fundamentos · Cápsula 01</div>
          <h1 class="cap-h1">El sonido:<br><em>materia prima</em> de la armonía</h1>
          <p class="cap-lead cap-anim" style="--i:1">De la vibración a la serie armónica: por qué la octava, la quinta y la tercera mayor suenan tan estables.</p>
          <div class="cap-row center cap-anim" style="--i:2;margin-top:12px">
            <svg class="cap-wave" viewBox="0 0 420 70" role="img" aria-label="Ondas sonoras">
              <path class="cap-draw" pathLength="1" d="M8 35 C 38 6 68 6 98 35 S 158 64 188 35 S 248 6 278 35 S 338 64 368 35 S 400 20 412 35" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
              <path class="cap-draw" pathLength="1" style="--i:1" d="M8 35 C 24 18 40 18 56 35 S 88 52 104 35 S 136 18 152 35 S 184 52 200 35 S 232 18 248 35 S 280 52 296 35 S 328 18 344 35 S 376 52 392 35 S 404 28 412 35" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
            </svg>
          </div>`,
        cues: [{ at: 4.6, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.45 }]
      },
      {
        id: "m0l1-02",
        caption: "Cuatro cualidades del sonido: altura, duración, intensidad y timbre. La armonía trabaja sobre todo la altura y la simultaneidad.",
        narrate: "El sonido tiene cuatro cualidades: altura, duración, intensidad y timbre. La armonía trabaja sobre todo con la altura: qué nota suena y, sobre todo, qué notas suenan a la vez.",
        html: `<div class="cap-kicker">La materia</div>
          <h2 class="cap-h2">Cuatro cualidades del sonido</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Altura", "Agudo o grave. Es la nota: la materia de escalas y acordes.", "gold", 0)}
            ${card("Duración", "Cuánto dura el sonido. Es la base del ritmo y del ritmo armónico.", "", 1)}
            ${card("Intensidad", "Fuerte o suave. Organiza acentos y planos sonoros.", "", 2)}
            ${card("Timbre", "La voz propia de cada instrumento o de cada voz.", "", 3)}
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:12px">La armonía estudia sobre todo la <strong>altura</strong> y la <strong>simultaneidad</strong>.</p>`,
        cues: [{ at: 6.2, kind: "seq", notes: ["C4", "E4", "G4", "C5"], step: 0.34, dur: 0.55, vel: 0.45 }]
      },
      {
        id: "m0l1-03",
        caption: "Una cuerda vibra en mitades, tercios y cuartos: nace la serie armónica (2:1 octava, 3:2 quinta, 5:4 tercera mayor).",
        narrate: "Una cuerda no produce un solo sonido: vibra en mitades, tercios y cuartos. Nacen los armónicos: la octava, la quinta y la tercera mayor, las consonancias que sostienen la tríada.",
        html: `<div class="cap-kicker">La serie armónica</div>
          <h2 class="cap-h2">Una nota, muchos armónicos</h2>
          <p class="cap-text" style="margin-bottom:10px">Sobre un Do fundamental, los primeros armónicos dibujan la tríada mayor.</p>
          <div class="cap-harmonics">
            ${[["1.º", 36, "Do"], ["2.º", 50, "Do"], ["3.º", 64, "Sol"], ["4.º", 78, "Do"], ["5.º", 91, "Mi"], ["6.º", 100, "Sol"]].map((h, i) =>
              `<div class="cap-harmonic cap-anim" style="--i:${i}"><span class="cap-hnum">${h[0]}</span><div class="cap-hbar" style="--h:${h[1]}"></div><span class="cap-hnote">${h[2]}</span></div>`).join("")}
          </div>
          <div class="cap-row center" style="margin-top:12px">
            ${pill("2:1 · octava", "gold")}${pill("3:2 · quinta", "gold")}${pill("5:4 · 3.ª mayor", "gold")}
          </div>`,
        cues: [{ at: 6.0, kind: "seq", notes: ["C4", "C5", "G5", "C6", "E6", "G6"], step: 0.36, dur: 0.42, vel: 0.48 }]
      },
      {
        id: "m0l1-04",
        caption: "Sobre un Do: Do–Do–Sol–Do–Mi–Sol. La serie armónica sugiere la tríada mayor.",
        narrate: "Escucha la serie sobre un Do: do, do, sol, do, mi, sol. Ahí está, ya insinuada, la tríada mayor.",
        html: `<div class="cap-split">
          <div>
            <div class="cap-kicker">Escucha y mira</div>
            <h2 class="cap-h2">Los seis primeros armónicos</h2>
            <p class="cap-text">De la fundamental a la tercera mayor: las notas se acercan y la tríada aparece.</p>
            <div class="cap-row" style="margin-top:12px">${pill("Do–Mi–Sol", "gold")}${pill("tríada mayor", "green")}</div>
          </div>
          ${staffBox(0, "Serie armónica sobre Do")}
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C4"], l: "1.º", s: "Do" }, { n: ["C5"], l: "2.º", s: "Do" }, { n: ["G5"], l: "3.º", s: "Sol" },
          { n: ["C6"], l: "4.º", s: "Do" }, { n: ["E6"], l: "5.º", s: "Mi" }, { n: ["G6"], l: "6.º", s: "Sol" }
        ] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, step: 0.42, dur: 0.7, vel: 0.5 }]
      },
      {
        id: "m0l1-05",
        caption: "La acústica explica la estabilidad de la octava, la quinta y la tercera; la tonalidad es también una construcción histórica y práctica.",
        narrate: "La acústica explica por qué la octava, la quinta y la tercera mayor suenan estables. Pero no basta: no explica por sí sola por qué la dominante exige resolver. La tonalidad es también una construcción histórica.",
        html: `<div class="cap-kicker">Lo que explica y lo que no</div>
          <h2 class="cap-h2">La acústica no lo explica todo</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>La acústica explica</h3><p>Por qué la octava, la quinta y la tercera mayor son consonancias estables y por qué la serie sugiere la tríada.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>No basta para explicar</h3><p>Por qué la dominante exige resolver o por qué una obra se organiza en torno a un centro tonal. Eso es práctica e historia.</p></div>
          </div>`
      },
      {
        id: "m0l1-06",
        caption: "El temperamento igual reparte la octava en 12 semitonos iguales: permite modular a cualquier tonalidad. Do♯ = Re♭.",
        narrate: "Para poder cambiar de tonalidad sin que los intervalos se desafinen, el temperamento igual reparte la octava en doce semitonos iguales. Do sostenido y re bemol suenan igual, aunque la ortografía y la función los distingan.",
        html: `<div class="cap-kicker">Temperamento igual</div>
          <h2 class="cap-h2">Doce semitonos iguales</h2>
          <div class="cap-octave-row" style="margin-top:12px" aria-label="Doce semitonos de la octava">
            ${[["Do", ""], ["♯", "dark"], ["Re", ""], ["♯", "dark"], ["Mi", ""], ["Fa", ""], ["♯", "dark"], ["Sol", ""], ["♯", "dark"], ["La", ""], ["♯", "dark"], ["Si", ""]].map((x, i) =>
              `<div class="cap-oct ${x[1]} cap-anim" style="--i:${i}">${x[0]}</div>`).join("")}
          </div>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Temperamento igual</h3><p>Doce semitonos iguales por octava: cualquier tonalidad suena afinada y se puede modular.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Enarmonía</h3><p><strong>Do♯ = Re♭:</strong> mismo sonido, distinta escritura y distinta función.</p></div>
          </div>`,
        cues: [{ at: 7.8, kind: "progress", chords: [["C4", "E4", "G4"], ["E4", "G#4", "B4"]], each: 1.5, dur: 1.35, vel: 0.45 }]
      },
      {
        id: "m0l1-07",
        caption: "Sistema tonal: acordes por terceras, funciones T–S–D y un centro tonal. El mapa que recorreremos.",
        narrate: "A ese mundo lo llamamos sistema tonal: acordes construidos por terceras, funciones de tónica, subdominante y dominante, y un centro tonal que organiza el discurso. Es el mapa que vamos a recorrer.",
        html: `<div class="cap-kicker">El mapa del curso</div>
          <h2 class="cap-h2">Sistema tonal <span class="cap-gold">≈ 1600–1900</span></h2>
          <div class="cap-row" style="margin-top:12px">
            ${pill("Acordes por terceras", "gold")}${pill("Funciones T · S · D", "gold")}${pill("Un centro tonal", "gold")}
          </div>
          <p class="cap-text" style="margin-top:12px">La serie armónica abre la puerta; la práctica tonal construye el territorio.</p>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C4", "E4", "G4"], dur: 2.0, vel: 0.45 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M0L2 · Escalas y tonalidad: el mapa de los siete grados                */
  /* ---------------------------------------------------------------------- */
  C.m0l2 = {
    id: "m0l2",
    title: "Escalas y tonalidad: el mapa de los siete grados",
    subtitle: "Tono, semitono, mayor, menores, grados, modo y centro tonal.",
    scenes: [
      {
        id: "m0l2-01",
        caption: "La escala es el mapa; la tonalidad, el territorio.",
        narrate: "La escala es el mapa; la tonalidad, el territorio. Antes de armonizar, necesitamos saber cómo se organizan los siete grados y por qué unos atraen más que otros.",
        html: `<div class="cap-kicker">Fundamentos · Cápsula 02</div>
          <h1 class="cap-h1">Escalas y tonalidad:<br><em>el mapa</em> de los siete grados</h1>
          <p class="cap-lead cap-anim" style="--i:1">Escala mayor, menores y cromática; tono, semitono, modo y centro tonal.</p>
          <div class="cap-row" style="margin-top:14px">${pill("Tono = 2 semitonos", "gold")}${pill("Semitono = 1", "gold")}${pill("7 grados", "green")}</div>`,
        cues: [{ at: 4.4, kind: "seq", notes: ["C4", "D4", "E4", "F4", "G4"], step: 0.3, dur: 0.45, vel: 0.4 }]
      },
      {
        id: "m0l2-02",
        caption: "Tono = 2 semitonos; semitono = 1. La distribución de tonos y semitonos define cada escala.",
        narrate: "La escala se construye paso a paso: un tono equivale a dos semitonos. Cambiar dónde caen los semitonos cambia el carácter de la escala.",
        html: `<div class="cap-kicker">El ladrillo</div>
          <h2 class="cap-h2">Tono y semitono</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><div class="cap-big">2</div><h3 style="margin-top:6px">Tono</h3><p>Dos semitonos. Do–Re o Mi–Fa♯.</p></div>
            <div class="cap-card cap-anim" style="--i:1"><div class="cap-big">1</div><h3 style="margin-top:6px">Semitono</h3><p>La distancia mínima en la escala cromática. Mi–Fa o Si–Do.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">La misma distancia recorre la escala; lo que cambia es <strong>dónde</strong> aparecen los semitonos.</p>`,
        cues: [{ at: 5.2, kind: "seq", notes: ["C4", "D4", "E4", "F4"], step: 0.55, dur: 0.65, vel: 0.5 }]
      },
      {
        id: "m0l2-03",
        caption: "Mayor: T–T–s–T–T–T–s. Semitonos entre III–IV y VII–I; la sensible está a un semitono de la tónica.",
        narrate: "La escala mayor sigue la fórmula tono, tono, semitono, tono, tono, tono, semitono. Sus dos semitonos quedan entre el tercer y cuarto grado, y entre el séptimo y la octava.",
        html: `<div class="cap-kicker">La escala mayor</div>
          <h2 class="cap-h2">Do mayor: T–T–s–T–T–T–s</h2>
          <div style="margin-top:12px">
            ${scale([{ deg: "I", note: "Do", sub: "—" }, { deg: "II", note: "Re", sub: "T" }, { deg: "III", note: "Mi", sub: "T" }, { deg: "IV", note: "Fa", sub: "s", cls: "hl" }, { deg: "V", note: "Sol", sub: "T" }, { deg: "VI", note: "La", sub: "T" }, { deg: "VII", note: "Si", sub: "T" }, { deg: "I", note: "Do", sub: "s", cls: "hl" }])}
          </div>
          <p class="cap-text cap-anim" style="--i:8;margin-top:10px">Dos semitonos: <strong>III–IV</strong> (Mi–Fa) y <strong>VII–I</strong> (Si–Do).</p>`,
        cues: [{ at: 4.4, kind: "seq", notes: ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"], step: 0.3, dur: 0.45, vel: 0.45 }]
      },
      {
        id: "m0l2-04",
        caption: "Menor natural: T–s–T–T–s–T–T. La menor armónica eleva el VII (Sol♯) y crea una 2.ª aumentada Fa–Sol♯.",
        narrate: "La menor natural usa tono, semitono, tono, tono, semitono, tono, tono. Para tener una sensible a semitono de la tónica, la menor armónica eleva el séptimo grado: aparece Sol sostenido y, con él, una segunda aumentada.",
        html: `<div class="cap-kicker">El modo menor</div>
          <h2 class="cap-h2">Natural o armónica</h2>
          <div class="cap-col" style="gap:10px;margin-top:10px">
            <div>
              <div class="cap-note" style="margin-bottom:5px">La menor natural · T–s–T–T–s–T–T</div>
              ${scale([{ deg: "I", note: "La", sub: "—" }, { deg: "II", note: "Si", sub: "T" }, { deg: "III", note: "Do", sub: "s", cls: "hl" }, { deg: "IV", note: "Re", sub: "T" }, { deg: "V", note: "Mi", sub: "T" }, { deg: "VI", note: "Fa", sub: "s", cls: "hl" }, { deg: "VII", note: "Sol", sub: "T" }, { deg: "I", note: "La", sub: "T" }])}
            </div>
            <div>
              <div class="cap-note" style="margin-bottom:5px">La menor armónica · VII elevado = Sol♯</div>
              ${scale([{ deg: "I", note: "La", sub: "—" }, { deg: "II", note: "Si", sub: "T" }, { deg: "III", note: "Do", sub: "s", cls: "hl" }, { deg: "IV", note: "Re", sub: "T" }, { deg: "V", note: "Mi", sub: "T" }, { deg: "VI", note: "Fa", sub: "s", cls: "hl" }, { deg: "VII", note: "Sol♯", sub: "sensible", cls: "warn" }, { deg: "I", note: "La", sub: "s" }])}
            </div>
          </div>
          <p class="cap-text cap-anim" style="--i:8;margin-top:10px">El <strong>Sol♯</strong> atrae hacia La, pero deja una <strong>2.ª aumentada</strong> Fa–Sol♯ que hay que tratar con cuidado.</p>`,
        cues: [{ at: 7.8, kind: "seq", notes: ["A4", "B4", "C5", "D5", "E5", "F5", "G#5", "A5"], step: 0.27, dur: 0.42, vel: 0.45 }]
      },
      {
        id: "m0l2-05",
        caption: "I, IV y V: funciones principales (T, S, D). III, VI y VII: definen el modo.",
        narrate: "Cada grado tiene un nombre y una función. Los grados primero, cuarto y quinto son las funciones principales: tónica, subdominante y dominante. Los grados tercero, sexto y séptimo definen el color del modo.",
        html: `<div class="cap-kicker">Los siete grados</div>
          <h2 class="cap-h2">Grados y funciones</h2>
          <div style="margin-top:12px">
            ${scale([{ deg: "I", note: "Do", sub: "T", cls: "hl" }, { deg: "II", note: "Re", sub: "—" }, { deg: "III", note: "Mi", sub: "modo", cls: "mode" }, { deg: "IV", note: "Fa", sub: "S", cls: "hl" }, { deg: "V", note: "Sol", sub: "D", cls: "hl" }, { deg: "VI", note: "La", sub: "modo", cls: "mode" }, { deg: "VII", note: "Si", sub: "modo", cls: "mode" }])}
          </div>
          <div class="cap-row" style="margin-top:12px">
            ${pill("I · IV · V → Tónica, Subdominante, Dominante", "gold")}${pill("III · VI · VII → color del modo", "green")}
          </div>`,
        cues: [{ at: 7.2, kind: "progress", chords: [["C4", "E4", "G4"], ["F4", "A4", "C5"], ["G4", "B4", "D5"], ["C4", "E4", "G4"]], each: 1.1, dur: 0.95, vel: 0.42 }]
      },
      {
        id: "m0l2-06",
        caption: "Tonalidad: centro concreto. Modo: organización de la escala. Relativas comparten armadura; homónimas, tónica.",
        narrate: "No confundas tonalidad con modo. El modo es la organización de tonos y semitonos; la tonalidad es el centro concreto. Do mayor y La menor son relativas: comparten armadura. Do mayor y Do menor son homónimas: comparten tónica y cambian el modo.",
        html: `<div class="cap-kicker">Dos ideas que conviene separar</div>
          <h2 class="cap-h2">Tonalidad ≠ modo</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Tonalidad</h3><p>El <strong>centro tonal concreto</strong>: Do mayor, La menor, Fa♯ menor… Organiza hacia dónde tiende la música.</p></div>
            <div class="cap-card cap-anim" style="--i:1"><h3>Modo</h3><p>La <strong>organización de tonos y semitonos</strong>: mayor o menor. Cambia el color y la estructura de la escala.</p></div>
          </div>
          <div class="cap-grid two" style="margin-top:10px">
            <div class="cap-card green cap-anim" style="--i:2"><h3>Relativas</h3><p>Misma armadura. <strong>Do mayor ↔ La menor.</strong></p></div>
            <div class="cap-card red cap-anim" style="--i:3"><h3>Homónimas</h3><p>Misma tónica, distinto modo. <strong>Do mayor ↔ Do menor.</strong></p></div>
          </div>`
      },
      {
        id: "m0l2-07",
        caption: "Mayor natural y menor armónica: las dos escalas base de la armonía tonal. La escala es el mapa; la tonalidad, el territorio.",
        narrate: "Por eso la armonía tonal parte de la escala mayor natural y de la menor armónica: una da el marco, la otra la tensión de la sensible. La escala es el mapa; la tonalidad, el territorio.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Dos escalas, un territorio</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Mayor natural", "El marco estable: T–T–s–T–T–T–s.", "gold", 0)}
            ${card("Menor armónica", "La sensible que atrae: VII elevado (♯) y 2.ª aumentada.", "red", 1)}
          </div>
          <p class="cap-lead cap-anim" style="--i:2;margin-top:14px">La escala es el mapa; la tonalidad, el territorio.</p>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.42 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M0L3 · Intervalos: la distancia que crea tensión                       */
  /* ---------------------------------------------------------------------- */
  C.m0l3 = {
    id: "m0l3",
    title: "Intervalos: la distancia que crea tensión",
    subtitle: "Número, calidad, ortografía, inversión y el tritono.",
    scenes: [
      {
        id: "m0l3-01",
        caption: "Un intervalo es la distancia entre dos notas: se mide por número y calidad.",
        narrate: "Un intervalo es la distancia entre dos notas. Se mide con dos datos: el número, que cuenta las letras, y la calidad, que precisa los semitonos. Esa distancia crea tensión o reposo.",
        html: `<div class="cap-kicker">Fundamentos · Cápsula 03</div>
          <h1 class="cap-h1">Intervalos:<br><em>la distancia</em> que crea tensión</h1>
          <p class="cap-lead cap-anim" style="--i:1">Número, calidad, inversión y carácter. El tritono como eje de la tensión tonal.</p>
          <div class="cap-row" style="margin-top:14px">${pill("Número = letras", "gold")}${pill("Calidad = semitonos", "gold")}${pill("Inversión = complemento a 9", "green")}</div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C4", "E4"], dur: 1.8, vel: 0.4 }]
      },
      {
        id: "m0l3-02",
        caption: "Número = letras abarcadas; calidad = semitonos exactos. Do–Mi: 3.ª mayor (4 semitonos).",
        narrate: "Un intervalo tiene dos datos: el número y la calidad. El número cuenta las letras que abarca; la calidad precisa cuántos semitonos hay. Do a Mi es una tercera; con cuatro semitonos, tercera mayor.",
        html: `<div class="cap-kicker">Cómo se nombra</div>
          <h2 class="cap-h2">Número y calidad</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Número</h3><p>Las <strong>letras</strong> que abarca, contando las dos notas. <strong>Do–Mi = 3.ª</strong> (Do, Re, Mi).</p></div>
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Calidad</h3><p>Los <strong>semitonos exactos</strong>: mayor, menor, justa, aumentada o disminuida. <strong>Do–Mi = 4 semitonos → mayor.</strong></p></div>
          </div>
          <div class="cap-row center cap-anim" style="--i:2;margin-top:12px">${pill("Do–Mi → 3.ª mayor", "green")}${pill("4 semitonos", "green")}</div>`,
        cues: [{ at: 5.2, kind: "chord", notes: ["C4", "E4"], dur: 1.8, vel: 0.45 }]
      },
      {
        id: "m0l3-03",
        caption: "Do–Re♯ = 2.ª aumentada; Do–Mi♭ = 3.ª menor. Suenan igual, pero se escriben distinto.",
        narrate: "Cuidado con la ortografía: Do a Re sostenido y Do a Mi bemol suenan igual, pero no son el mismo intervalo. El primero es una segunda aumentada; el segundo, una tercera menor. El nombre depende de las letras.",
        html: `<div class="cap-kicker">La ortografía importa</div>
          <h2 class="cap-h2">Mismo sonido, otro intervalo</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>Do–Re♯</h3><p>Letras: Do–Re → <strong>2.ª aumentada</strong> (3 semitonos).</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Do–Mi♭</h3><p>Letras: Do–Mi → <strong>3.ª menor</strong> (3 semitonos).</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">Suenan igual en el temperamento igual, pero la escritura cambia su función y su resolución.</p>`,
        cues: [{ at: 5.6, kind: "chord", notes: ["C4", "D#4"], dur: 1.8, vel: 0.42 }]
      },
      {
        id: "m0l3-04",
        caption: "Invertir: el número suma 9 y la calidad se invierte (M↔m, A↔d; justa↔justa).",
        narrate: "Si invertimos un intervalo, el número se transforma en su complemento a nueve: una tercera se vuelve sexta. La calidad se invierte: mayor pasa a menor, aumentada a disminuida; las justas permanecen justas.",
        html: `<div class="cap-kicker">Dar la vuelta</div>
          <h2 class="cap-h2">Inversión de intervalos</h2>
          <div class="cap-row center" style="margin-top:14px;gap:14px">
            <div class="cap-card gold cap-anim" style="--i:0;flex:0 1 170px;text-align:center"><div class="cap-big">3.ª M</div><p style="margin-top:6px">Do–Mi</p></div>
            <div class="cap-big cap-anim" style="--i:1;font-size:1.8rem">⇄</div>
            <div class="cap-card green cap-anim" style="--i:2;flex:0 1 170px;text-align:center"><div class="cap-big">6.ª m</div><p style="margin-top:6px">Mi–Do</p></div>
          </div>
          <div class="cap-row center cap-anim" style="--i:3;margin-top:12px">${pill("3 + 6 = 9", "gold")}${pill("M ↔ m", "gold")}${pill("A ↔ d", "gold")}${pill("justa ↔ justa", "gold")}</div>`,
        cues: [{ at: 6.6, kind: "progress", chords: [["C4", "E4"], ["E4", "C5"]], each: 1.45, dur: 1.3, vel: 0.45 }]
      },
      {
        id: "m0l3-05",
        caption: "Do–Mi: 3.ª mayor. Do–Fa♯: tritono. Do–Si♭: 7.ª menor.",
        narrate: "Escucha tres distancias desde Do: Do–Mi, una tercera mayor estable; Do–Fa sostenido, un tritono inestable y simétrico; Do–Si bemol, una séptima menor que pide bajar hacia La.",
        html: `<div class="cap-split">
          <div>
            <div class="cap-kicker">Escucha y mira</div>
            <h2 class="cap-h2">Tres distancias desde Do</h2>
            <div class="cap-col" style="margin-top:10px;gap:6px">
              ${pill("Do–Mi · 3.ª mayor · consonancia", "green")}
              ${pill("Do–Fa♯ · 4.ª aumentada · tritono", "red")}
              ${pill("Do–Si♭ · 7.ª menor · disonancia", "gold")}
            </div>
          </div>
          ${staffBox(0, "Tres intervalos desde Do")}
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C4", "E4"], l: "3.ª M", s: "4 semitonos" },
          { n: ["C4", "F#4"], l: "4.ª A", s: "tritono" },
          { n: ["C4", "Bb4"], l: "7.ª m", s: "10 semitonos" }
        ] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, each: 1.65, dur: 1.3, vel: 0.48 }]
      },
      {
        id: "m0l3-06",
        caption: "Tritono: 3 tonos = 6 semitonos. 4.ª aumentada = 5.ª disminuida; simétrico y tenso, pide resolver.",
        narrate: "El tritono, tres tonos exactos, es el intervalo más inestable del sistema tonal: simétrico, se invierte en sí mismo y funciona igual como cuarta aumentada o quinta disminuida. Es el motor de la tensión que pide cadencia.",
        html: `<div class="cap-kicker">El eje de la tensión</div>
          <h2 class="cap-h2">Tritono: <span class="cap-gold">tres tonos</span></h2>
          <div class="cap-row center" style="margin-top:14px;gap:12px">
            <div class="cap-card red cap-anim" style="--i:0;text-align:center;flex:0 1 150px"><div class="cap-big">6</div><p style="margin-top:4px">semitonos</p></div>
            <div class="cap-card gold cap-anim" style="--i:1;text-align:center;flex:0 1 150px"><div class="cap-big">3</div><p style="margin-top:4px">tonos exactos</p></div>
            <div class="cap-card cap-anim" style="--i:2;text-align:center;flex:0 1 190px"><div class="cap-big" style="font-size:1.7rem">Fa♯ ⇄ Do</div><p style="margin-top:4px">4.ª aum. = 5.ª dism.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:12px">Simétrico: invertido sigue siendo un tritono. Inestable: pide resolver.</p>`,
        cues: [{ at: 8.0, kind: "progress", chords: [["F#4", "C5"], ["G4", "B4"]], each: 1.3, dur: 1.15, vel: 0.45 }]
      },
      {
        id: "m0l3-07",
        caption: "Contrapunto modal: consonancias 3.ª, 6.ª, 5.ª y 8.ª; la 4.ª no se usa como consonancia armónica a dos voces.",
        narrate: "En el contrapunto modal son consonancias la tercera, la sexta, la quinta y la octava; la cuarta no se usa como consonancia armónica a dos voces. Por eso conviene distinguir intervalo, consonancia y estilo.",
        html: `<div class="cap-kicker">Consonancias y estilo</div>
          <h2 class="cap-h2">Qué intervalo es consonancia</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>Consonancias modales</h3><p><strong>3.ª, 6.ª, 5.ª y 8.ª.</strong> La 4.ª no se usa como consonancia armónica a dos voces.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Disonancias a tratar</h3><p><strong>2.ª, 7.ª, tritono</strong> y otras alteraciones piden preparación, paso o resolución.</p></div>
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M0L4 · Tríadas y cifrados: cómo nombrar los acordes                     */
  /* ---------------------------------------------------------------------- */
  C.m0l4 = {
    id: "m0l4",
    title: "Tríadas y cifrados: cómo nombrar los acordes",
    subtitle: "Cuatro cualidades, tres inversiones y tres maneras de cifrar.",
    scenes: [
      {
        id: "m0l4-01",
        caption: "Una tríada es un acorde de tres notas superpuestas por terceras: fundamental, tercera y quinta.",
        narrate: "Una tríada es un acorde de tres notas superpuestas por terceras: fundamental, tercera y quinta. Con cuatro cualidades y tres estados podemos nombrar casi cualquier acorde.",
        html: `<div class="cap-kicker">Fundamentos · Cápsula 04</div>
          <h1 class="cap-h1">Tríadas y cifrados:<br><em>cómo nombrar</em> los acordes</h1>
          <p class="cap-lead cap-anim" style="--i:1">Cuatro cualidades, tres inversiones y tres maneras de escribir el mismo acorde.</p>
          <div class="cap-row" style="margin-top:14px">${pill("1 · 3 · 5", "gold")}${pill("Mayor · menor · disminuida · aumentada", "green")}${pill("5/3 · 6 · 6/4", "gold")}</div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.4 }]
      },
      {
        id: "m0l4-02",
        caption: "Mayor 4+3 · Menor 3+4 · Disminuida 3+3 · Aumentada 4+4 semitonos.",
        narrate: "Sobre una misma nota construimos cuatro tríadas: mayor y menor cambian la tercera; disminuida y aumentada cambian la quinta. La fórmula de semitonos las distingue.",
        html: `<div class="cap-kicker">Las cuatro cualidades</div>
          <h2 class="cap-h2">Cuatro tríadas sobre Do</h2>
          <div class="cap-grid four" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Mayor</h3><p><strong>Do–Mi–Sol</strong><br>4 + 3 semitonos</p></div>
            <div class="cap-card cap-anim" style="--i:1"><h3>Menor</h3><p><strong>Do–Mi♭–Sol</strong><br>3 + 4 semitonos</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>Disminuida</h3><p><strong>Do–Mi♭–Sol♭</strong><br>3 + 3 semitonos</p></div>
            <div class="cap-card green cap-anim" style="--i:3"><h3>Aumentada</h3><p><strong>Do–Mi–Sol♯</strong><br>4 + 4 semitonos</p></div>
          </div>`,
        cues: [{ at: 5.8, kind: "progress", chords: [["C4", "E4", "G4"], ["C4", "Eb4", "G4"], ["C4", "Eb4", "Gb4"], ["C4", "E4", "G#4"]], each: 1.2, dur: 1.05, vel: 0.43 }]
      },
      {
        id: "m0l4-03",
        caption: "Escucha y mira: las cuatro tríadas sobre Do.",
        narrate: "Mira ahora las cuatro tríadas en el pentagrama: Do–Mi–Sol mayor; Do–Mi bemol–Sol menor; Do–Mi bemol–Sol bemol disminuida; Do–Mi–Sol sostenido aumentada.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Las cuatro tríadas en el pentagrama</h2>
          <div style="margin-top:10px">${staffBox(0, "Do mayor · Do menor · Do disminuida · Do aumentada")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C4", "E4", "G4"], l: "Mayor", s: "Do–Mi–Sol" },
          { n: ["C4", "Eb4", "G4"], l: "Menor", s: "Do–Mi♭–Sol" },
          { n: ["C4", "Eb4", "Gb4"], l: "Disminuida", s: "Do–Mi♭–Sol♭" },
          { n: ["C4", "E4", "G#4"], l: "Aumentada", s: "Do–Mi–Sol♯" }
        ] }],
        cues: [{ at: 2.0, kind: "staff", slot: 0, each: 1.25, dur: 1.05, vel: 0.48 }]
      },
      {
        id: "m0l4-04",
        caption: "Estado fundamental: bajo = fundamental. 1.ª inversión: bajo = 3.ª (6). 2.ª inversión: bajo = 5.ª (6/4).",
        narrate: "La misma tríada puede cambiar de estado según la nota que quede en el bajo. En estado fundamental, el bajo es la fundamental. En primera inversión, la tercera; en segunda, la quinta. La fundamental no cambia: cambia el bajo.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Tres estados</div>
          <h2 class="cap-h2">La fundamental no cambia; cambia el bajo</h2>
          <div class="cap-grid three" style="margin-top:10px">
            ${card("Fundamental · 5/3", "Do–Mi–Sol<br><strong>Bajo: Do</strong>", "gold", 0)}
            ${card("1.ª inversión · 6", "Mi–Sol–Do<br><strong>Bajo: Mi</strong>", "", 1)}
            ${card("2.ª inversión · 6/4", "Sol–Do–Mi<br><strong>Bajo: Sol</strong>", "", 2)}
          </div>
          <div style="margin-top:12px">${staffBox(0, "Do mayor: fundamental, 1.ª y 2.ª inversión")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C4", "E4", "G4"], l: "T", s: "5/3" },
          { n: ["E4", "G4", "C5"], l: "T6", s: "6" },
          { n: ["G4", "C5", "E5"], l: "T 6/4", s: "6/4" }
        ] }],
        cues: [{ at: 3.2, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.46 }]
      },
      {
        id: "m0l4-05",
        caption: "Americano: C · C/E · C/G. Funcional: T · T6 · T6/4. Bajo cifrado: 5/3 · 6 · 6/4.",
        narrate: "Un mismo acorde se puede escribir de tres maneras. El cifrado americano nombra las notas: Do. El funcional de Lárez nombra la función: tónica. El bajo cifrado indica intervalos sobre el bajo: cinco, tres; seis; seis, cuatro.",
        html: `<div class="cap-kicker">Tres cifrados</div>
          <h2 class="cap-h2">El mismo acorde, tres escrituras</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Americano</h3><p>Nombra las notas.<br><strong>C · C/E · C/G</strong></p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Funcional (Lárez)</h3><p>Nombra la función.<br><strong>T · T6 · T 6/4</strong></p></div>
            <div class="cap-card cap-anim" style="--i:2"><h3>Bajo cifrado</h3><p>Intervalos sobre el bajo.<br><strong>5/3 · 6 · 6/4</strong></p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Los tres describen el mismo Do mayor: cambia lo que se nombra.</p>`,
        cues: [{ at: 7.0, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.4 }]
      },
      {
        id: "m0l4-06",
        caption: "Revisa: terceras de letras distintas, alteraciones correctas y estado según el bajo.",
        narrate: "Para saber si una tríada está bien escrita, revisa tres cosas: que las notas se superpongan por terceras de letras distintas, que las alteraciones den la calidad buscada y que el bajo indique el estado correcto.",
        html: `<div class="cap-kicker">Para comprobar</div>
          <h2 class="cap-h2">¿Está bien escrita la tríada?</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1 · Terceras", "Letras distintas: Do–Mi–Sol, no Do–Fa♭–Sol.", "gold", 0)}
            ${card("2 · Alteraciones", "La calidad exacta: M, m, d o A según los semitonos.", "gold", 1)}
            ${card("3 · Estado", "La nota del bajo decide 5/3, 6 o 6/4.", "gold", 2)}
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M0L5 · Ritmo, compás y métrica: el esqueleto temporal                  */
  /* ---------------------------------------------------------------------- */
  C.m0l5 = {
    id: "m0l5",
    title: "Ritmo, compás y métrica: el esqueleto temporal",
    subtitle: "Pulso, acento, compases, figuras, síncopa y polirritmia.",
    scenes: [
      {
        id: "m0l5-01",
        caption: "Ritmo, pulso, acento y compás: el esqueleto temporal de la música.",
        narrate: "La música también es tiempo. El ritmo organiza duraciones y acentos; el compás agrupa los pulsos y nos dice dónde respira la frase.",
        html: `<div class="cap-kicker">Fundamentos · Cápsula 05</div>
          <h1 class="cap-h1">Ritmo, compás y métrica:<br><em>el esqueleto</em> temporal</h1>
          <p class="cap-lead cap-anim" style="--i:1">Pulso, acento, compases simples y compuestos, figuras, síncopa y polirritmia.</p>
          <div class="cap-dots cap-anim" style="--i:2;margin-top:16px">${dot(0, "1.2s")}${dot(1, "1.2s")}${dot(2, "1.2s")}${dot(3, "1.2s")}</div>`,
        cues: [{ at: 3.2, kind: "seq", notes: ["C5", "C5", "C5", "C5"], step: 0.55, dur: 0.3, vel: 0.4 }]
      },
      {
        id: "m0l5-02",
        caption: "Pulso = latido; acento = énfasis periódico; compás = agrupación; tempo = velocidad.",
        narrate: "El pulso es el latido constante; el acento, el énfasis que se repite; el compás, la agrupación de pulsos en dos, tres o cuatro; y el tempo, la velocidad de ese pulso.",
        html: `<div class="cap-kicker">Conceptos base</div>
          <h2 class="cap-h2">Pulso, acento, compás y tempo</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Pulso", "El latido constante que se puede seguir con el pie.", "gold", 0)}
            ${card("Acento", "Énfasis que se repite cada cierto número de pulsos.", "gold", 1)}
            ${card("Compás", "Agrupación de pulsos: en 2, 3 o 4.", "", 2)}
            ${card("Tempo", "La velocidad del pulso.", "", 3)}
          </div>`
      },
      {
        id: "m0l5-03",
        caption: "Simples (2/4, 3/4, 4/4): tiempo = 2 subdivisiones. Compuestos (6/8, 9/8, 12/8): tiempo = 3.",
        narrate: "En los compases simples, cada tiempo se divide en dos; en los compuestos, cada tiempo se divide en tres. Así, dos por cuatro tiene dos tiempos binarios, mientras seis por ocho tiene dos tiempos ternarios.",
        html: `<div class="cap-kicker">Simple o compuesto</div>
          <h2 class="cap-h2">Cómo se subdivide el tiempo</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Simples</h3><p><strong>2/4 · 3/4 · 4/4</strong></p><div class="cap-row" style="margin-top:8px">${pill("2 subdivisiones", "gold")}${pill("binario", "")}</div></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Compuestos</h3><p><strong>6/8 · 9/8 · 12/8</strong></p><div class="cap-row" style="margin-top:8px">${pill("3 subdivisiones", "green")}${pill("ternario", "")}</div></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">El numerador indica cuántas unidades hay; el denominador, cuál es la figura que mide cada una.</p>`
      },
      {
        id: "m0l5-04",
        caption: "Redonda 4 · blanca 2 · negra 1 · corchea ½. Puntillo: +½. Tresillo: 3 en 2. El silencio también es ritmo.",
        narrate: "Las figuras miden duraciones: la redonda vale cuatro negras; la blanca, dos; la negra, una; la corchea, media. El puntillo añade la mitad, el tresillo encoge tres notas en el tiempo de dos, y el silencio también es ritmo.",
        html: `<div class="cap-kicker">Duraciones</div>
          <h2 class="cap-h2">Figuras, silencios y alteraciones del ritmo</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Redonda", "4 negras", "gold", 0)}
            ${card("Blanca", "2 negras", "gold", 1)}
            ${card("Negra", "1 negra", "", 2)}
            ${card("Corchea", "½ negra", "", 3)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Puntillo = +½", "gold")}${pill("Tresillo = 3 en 2", "gold")}${pill("Silencio = duración sin sonido", "green")}</div>`
      },
      {
        id: "m0l5-05",
        caption: "Síncopa: el acento se desplaza a una parte débil. Contratiempo: el sonido cae entre pulsos.",
        narrate: "La síncopa desplaza el acento hacia una parte débil del compás; el contratiempo hace sonar las notas entre pulso y pulso. Ambos rompen la previsibilidad y generan impulso.",
        html: `<div class="cap-kicker">Jugar con el acento</div>
          <h2 class="cap-h2">Síncopa y contratiempo</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Síncopa</h3><p>El acento se <strong>desplaza</strong> a una parte débil del compás. La nota se prolonga a través del tiempo fuerte.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Contratiempo</h3><p>El sonido cae <strong>entre pulso y pulso</strong>, donde normalmente no habría ataque.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">Ambos rompen la previsibilidad y generan impulso.</p>`
      },
      {
        id: "m0l5-06",
        caption: "Una negra + cuatro corcheas + una negra en 4/4: las corcheas desplazan el acento natural.",
        narrate: "Mira esta célula en cuatro por cuatro: una negra, cuatro corcheas y una negra, con las corcheas entre los tiempos dos y tres. Ese desplazamiento es una síncopa.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Una célula sincopada en 4/4</h2>
          <div style="margin-top:10px">${staffBox(0, "Célula rítmica en 4/4 con acento desplazado")}</div>
          <p class="cap-text" style="margin-top:8px">Negra · cuatro corcheas · negra: las corcheas entre los tiempos 2 y 3 desplazan el acento.</p>
        </div>`,
        staff: [{ clef: "treble", time: [4, 4], key: 0, barLabels: ["1"], events: [
          { n: ["C5"], d: 1 }, { n: ["C5"], d: 0.5 }, { n: ["C5"], d: 0.5 }, { n: ["C5"], d: 0.5 }, { n: ["C5"], d: 0.5 }, { n: ["C5"], d: 1 }
        ] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, beat: 0.48, vel: 0.5 }]
      },
      {
        id: "m0l5-07",
        caption: "Polirritmia 3:2: dos organizaciones del tiempo a la vez. Clave en la música venezolana y latinoamericana.",
        narrate: "Cuando dos ritmos se superponen en proporciones distintas, como tres contra dos, hablamos de polirritmia. Esa relación y los cruces entre tres cuartos y seis octavos son esenciales en la música venezolana y latinoamericana.",
        html: `<div class="cap-kicker">Dos tiempos a la vez</div>
          <h2 class="cap-h2">Polirritmia 3:2</h2>
          <div class="cap-col" style="gap:12px;margin-top:14px;max-width:420px">
            <div class="cap-row center" style="justify-content:flex-start;gap:10px"><span class="cap-dots">${dot(0, "1.2s")}${dot(1, "1.2s")}${dot(2, "1.2s")}</span><span class="cap-text">3 pulsos</span></div>
            <div class="cap-row center" style="justify-content:flex-start;gap:10px"><span class="cap-dots">${dot(0, "1.8s")}${dot(1, "1.8s")}</span><span class="cap-text">2 pulsos</span></div>
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:12px">La relación <strong>3:2</strong> y los desplazamientos <strong>3/4–6/8</strong> son esenciales en la música venezolana y latinoamericana.</p>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M0L6 · Lectura, enarmonía y oído                                       */
  /* ---------------------------------------------------------------------- */
  C.m0l6 = {
    id: "m0l6",
    title: "Lectura, enarmonía y oído",
    subtitle: "Claves, armaduras, ortografía, intervalos y acordes.",
    scenes: [
      {
        id: "m0l6-01",
        caption: "Claves de sol y fa, armaduras y enarmonía: leer con sentido.",
        narrate: "Leer música es orientarse en el pentagrama. La clave de sol y la clave de fa nos dicen qué nota hay en cada línea; las armaduras, qué tonalidad organiza el mapa.",
        html: `<div class="cap-kicker">Fundamentos · Cápsula 06</div>
          <h1 class="cap-h1">Lectura, enarmonía<br><em>y oído</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Reconocer intervalos y acordes: de la partitura al oído y del oído a la escritura.</p>
          <div class="cap-row" style="margin-top:14px">${pill("Clave de sol", "gold")}${pill("Clave de fa", "gold")}${pill("Armadura", "green")}${pill("Enarmonía", "green")}</div>`
      },
      {
        id: "m0l6-02",
        caption: "Sol: 2.ª línea desde abajo. Fa: 2.ª línea desde arriba. Las líneas adicionales amplían el registro.",
        narrate: "En la clave de sol, la segunda línea desde abajo es Sol; en la clave de fa, la segunda línea desde arriba es Fa. Las líneas adicionales amplían el registro fuera del pentagrama.",
        html: `<div class="cap-kicker">Dos claves</div>
          <h2 class="cap-h2">Sol y Fa</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3><span class="cap-clef">𝄞</span> Clave de sol</h3><p>La <strong>2.ª línea desde abajo</strong> es Sol. Las notas se leen hacia arriba y hacia abajo; las líneas adicionales amplían el registro.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3><span class="cap-clef">𝄢</span> Clave de fa</h3><p>La <strong>2.ª línea desde arriba</strong> es Fa. Se usa para las notas graves: bajo, violonchelo, fagot, mano izquierda.</p></div>
          </div>`
      },
      {
        id: "m0l6-03",
        caption: "Cada quinta añade un sostenido: Do (0), Sol (1), Re (2), La (3), Mi (4)... Las relativas comparten armadura.",
        narrate: "Cada sostenido añade una quinta: Do mayor no tiene alteraciones; Sol mayor, una; Re mayor, dos; La mayor, tres. Las tonalidades relativas menores comparten la misma armadura.",
        html: `<div class="cap-kicker">El círculo de quintas</div>
          <h2 class="cap-h2">Armaduras: el mapa de las tonalidades</h2>
          <div class="cap-row" style="margin-top:12px">
            ${pill("Do · 0 ♯", "gold")}${pill("Sol · 1 ♯", "gold")}${pill("Re · 2 ♯", "gold")}${pill("La · 3 ♯", "gold")}${pill("Mi · 4 ♯", "gold")}${pill("Si · 5 ♯", "green")}
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">A la derecha, cada quinta añade un sostenido; las <strong>relativas menores</strong> (La menor, Mi menor, Si menor…) comparten la armadura de su mayor.</p>`
      },
      {
        id: "m0l6-04",
        caption: "Do♯ = Re♭. La ortografía sigue la dirección y la función: Fa♯ sube a Sol; Sol♭ baja a Fa.",
        narrate: "La enarmonía es el mismo sonido con otro nombre: Do sostenido y Re bemol. Pero la ortografía importa: si una nota sube hacia Sol, se escribe Fa sostenido; si baja hacia Fa, Sol bemol. Pregunta siempre hacia dónde va.",
        html: `<div class="cap-kicker">Enarmonía</div>
          <h2 class="cap-h2">Mismo sonido, otra escritura</h2>
          <div class="cap-row center" style="margin-top:12px;gap:12px">
            <div class="cap-card gold cap-anim" style="--i:0;flex:0 1 200px;text-align:center"><div class="cap-big" style="font-size:2rem">Do♯</div></div>
            <div class="cap-big cap-anim" style="--i:1;font-size:1.6rem">=</div>
            <div class="cap-card cap-anim" style="--i:2;flex:0 1 200px;text-align:center"><div class="cap-big" style="font-size:2rem">Re♭</div></div>
          </div>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:3"><h3>Fa♯ sube a Sol</h3><p>Se escribe con sostenido porque la línea asciende.</p></div>
            <div class="cap-card red cap-anim" style="--i:4"><h3>Sol♭ baja a Fa</h3><p>Se escribe con bemol porque la línea desciende.</p></div>
          </div>`
      },
      {
        id: "m0l6-05",
        caption: "Intervalo: número + calidad. Tríada: 3 notas por terceras. Séptima: tríada + séptima.",
        narrate: "Para reconocer de oído y de vista, reduce todo a dos preguntas: cuántas letras abarca y cuántos semitonos hay. Las tríadas se clasifican por sus terceras; las séptimas añaden una séptima al acorde.",
        html: `<div class="cap-kicker">Del oído a la teoría</div>
          <h2 class="cap-h2">Reconocer intervalos y acordes</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Intervalo", "Número (letras) + calidad (semitonos).", "gold", 0)}
            ${card("Tríada", "Tres notas por terceras: fundamental, 3.ª y 5.ª.", "green", 1)}
            ${card("Séptima", "Una tríada + una séptima: cuatro notas.", "", 2)}
          </div>`
      },
      {
        id: "m0l6-06",
        caption: "Do mayor · La menor · Fa mayor · Sol7: graves en clave de fa, agudas en clave de sol.",
        narrate: "Escucha y mira este gran pentagrama: Do mayor, La menor, Fa mayor y Sol séptima. Las notas graves se leen en clave de fa; las agudas, en clave de sol. Reconocer la armadura y el bajo ayuda a nombrar el acorde.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Lectura en gran pentagrama</div>
          <h2 class="cap-h2">Cuatro acordes en dos claves</h2>
          <div style="margin-top:10px">${staffBox(0, "Do mayor · La menor · Fa mayor · Sol7")}</div>
          <p class="cap-text" style="margin-top:8px">Las notas inferiores a Do central se leen en clave de fa; las superiores, en clave de sol.</p>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "Do mayor", s: "Do3–Sol3–Mi4–Do5" },
          { n: ["A2", "E3", "C4", "A4"], l: "La menor", s: "La2–Mi3–Do4–La4" },
          { n: ["F3", "A3", "C4", "F4"], l: "Fa mayor", s: "Fa3–La3–Do4–Fa4" },
          { n: ["G2", "B3", "D4", "F4"], l: "Sol7", s: "Sol2–Si3–Re4–Fa4" }
        ] }],
        cues: [{ at: 2.2, kind: "staff", slot: 0, each: 1.55, dur: 1.3, vel: 0.45 }]
      },
      {
        id: "m0l6-07",
        caption: "Lee clave y armadura → mide número y calidad → elige ortografía → comprueba de oído.",
        narrate: "En resumen: lee primero la clave y la armadura; mide intervalos por número y calidad; elige la ortografía según la dirección de la nota; y comprueba de oído lo que dice la partitura.",
        html: `<div class="cap-kicker">Método de lectura</div>
          <h2 class="cap-h2">Cuatro pasos</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("1 · Clave", "Ubica la clave y la armadura.", "gold", 0)}
            ${card("2 · Número", "Cuenta las letras del intervalo.", "gold", 1)}
            ${card("3 · Calidad", "Mide los semitonos exactos.", "gold", 2)}
            ${card("4 · Oído", "Comprueba y elige la ortografía.", "gold", 3)}
          </div>`,
        cues: [{ at: 4.6, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.4 }]
      }
    ]
  };

  window.COURSE_CAPSULES = C;
})();
