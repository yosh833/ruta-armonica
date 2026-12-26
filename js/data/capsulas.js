/* ==========================================================================
   Ruta Armónica · Cápsulas animadas nativas
   Módulos 00 y 01 · Fundamentos del lenguaje musical y Armonía diatónica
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

  /* ---------------------------------------------------------------------- */
  /*  M1L1 · Las tres funciones tonales y el parentesco de las tríadas       */
  /* ---------------------------------------------------------------------- */
  C.m1l1 = {
    id: "m1l1",
    kicker: "Módulo 01",
    title: "Las tres funciones tonales y el parentesco de las tríadas",
    subtitle: "Tónica, subdominante y dominante: reposo, preparación y tensión.",
    scenes: [
      {
        id: "m1l1-01",
        caption: "Tónica (T), subdominante (S) y dominante (D): reposo, preparación y tensión.",
        narrate: "Toda tonalidad se organiza en torno a tres funciones: tónica, subdominante y dominante. No son tres acordes aislados: son tres maneras de estar en la música, reposar, preparar y tensar.",
        html: `<div class="cap-kicker">Armonía diatónica · Cápsula 01</div>
          <h1 class="cap-h1">Las tres funciones:<br><em>tónica, subdominante</em> y dominante</h1>
          <p class="cap-lead cap-anim" style="--i:1">Tres funciones organizan la tonalidad: reposo, preparación y tensión que vuelve al reposo.</p>
          <div class="cap-grid three" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:2;text-align:center"><div class="cap-big">T</div><h3 style="margin-top:4px">Tónica</h3><p>Reposo. Do–Mi–Sol.</p></div>
            <div class="cap-card green cap-anim" style="--i:3;text-align:center"><div class="cap-big">S</div><h3 style="margin-top:4px">Subdominante</h3><p>Prepara. Fa–La–Do.</p></div>
            <div class="cap-card red cap-anim" style="--i:4;text-align:center"><div class="cap-big">D</div><h3 style="margin-top:4px">Dominante</h3><p>Tensa. Sol–Si–Re.</p></div>
          </div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.42 }]
      },
      {
        id: "m1l1-02",
        caption: "T – S – D – T en Do mayor: la cadencia que confirma la tonalidad.",
        narrate: "Escucha la cadencia que define la tonalidad: tónica, subdominante, dominante y tónica. La sensible, el si, sube a do; la dominante resuelve en la tónica y todo el sistema queda confirmado.",
        html: `<div class="cap-col">
          <div class="cap-kicker">La cadencia que define la tonalidad</div>
          <h2 class="cap-h2">T – S – D – T en Do mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "Tónica · Subdominante · Dominante · Tónica")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("T", "gold")}${pill("S", "green")}${pill("D", "red")}${pill("T", "gold")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C4", "E4", "G4"], l: "T", s: "Do–Mi–Sol" },
          { n: ["F4", "A4", "C5"], l: "S", s: "Fa–La–Do" },
          { n: ["G4", "B4", "D5"], l: "D", s: "Sol–Si–Re" },
          { n: ["C4", "E4", "G4"], l: "T", s: "Do–Mi–Sol" }
        ] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, each: 1.35, dur: 1.2, vel: 0.48 }]
      },
      {
        id: "m1l1-03",
        caption: "I, IV y V contienen toda la escala; la dominante incluye la sensible (VII grado).",
        narrate: "La tónica es el centro de reposo. La subdominante prepara el movimiento y abre el camino. La dominante contiene la sensible, el séptimo grado, que atrae con fuerza hacia la tónica.",
        html: `<div class="cap-kicker">Qué hace cada función</div>
          <h2 class="cap-h2">Reposo, preparación y tensión</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>T · I</h3><p><strong>Do–Mi–Sol.</strong> Centro de reposo: da nombre a la tonalidad y atrae hacia sí.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>S · IV</h3><p><strong>Fa–La–Do.</strong> Prepara el movimiento y abre el camino hacia la dominante.</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>D · V</h3><p><strong>Sol–Si–Re.</strong> Contiene la sensible (Si), que atrae hacia Do.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Entre I, IV y V aparecen las siete notas de la escala: son las <strong>notas tonales</strong>.</p>`
      },
      {
        id: "m1l1-04",
        caption: "Notas tonales: I, IV, V (Do, Fa, Sol). Notas modales: III, VI, VII (Mi, La, Si).",
        narrate: "Las notas de primero, cuarto y quinto grado, do, fa y sol en Do mayor, son las notas tonales: comunes al modo mayor y al menor. Las terceras de esos acordes, mi, la y si, son las notas modales: cambian con el modo.",
        html: `<div class="cap-kicker">Notas tonales y modales</div>
          <h2 class="cap-h2">Las notas de la escala se reparten funciones</h2>
          <div style="margin-top:12px">
            ${scale([{ deg: "I", note: "Do", sub: "tonal", cls: "hl" }, { deg: "II", note: "Re", sub: "—" }, { deg: "III", note: "Mi", sub: "modal", cls: "mode" }, { deg: "IV", note: "Fa", sub: "tonal", cls: "hl" }, { deg: "V", note: "Sol", sub: "tonal", cls: "hl" }, { deg: "VI", note: "La", sub: "modal", cls: "mode" }, { deg: "VII", note: "Si", sub: "modal", cls: "mode" }])}
          </div>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:7"><h3>Notas tonales</h3><p><strong>I · IV · V:</strong> Do, Fa y Sol. Contienen toda la escala y son las mismas en mayor y en menor.</p></div>
            <div class="cap-card green cap-anim" style="--i:8"><h3>Notas modales</h3><p><strong>III · VI · VII:</strong> Mi, La y Si. Son las terceras de I, IV y V; cambian con el modo.</p></div>
          </div>`
      },
      {
        id: "m1l1-05",
        caption: "Quinta: 1 nota común. Segunda: 0 notas comunes. Tercera: 2 notas comunes.",
        narrate: "Dos tríadas se relacionan según la distancia entre sus fundamentales. A una quinta hay un sonido común y el enlace es natural. A una segunda no hay notas comunes: pedirá movimiento contrario. Y a una tercera hay dos sonidos comunes: el enlace es muy suave.",
        html: `<div class="cap-kicker">Parentesco entre tríadas</div>
          <h2 class="cap-h2">Según la distancia entre fundamentales</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Relación de quinta</h3><p><strong>1 sonido común.</strong> Enlace natural: se mantiene la nota común. Do–Sol, Do–Fa, Fa–Do, Sol–Do.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Relación de segunda</h3><p><strong>Ningún sonido común.</strong> Movimiento contrario; cuidado con las paralelas. Fa–Sol, Sol–La.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Relación de tercera</h3><p><strong>2 sonidos comunes.</strong> Enlace muy suave; aparecen con las tríadas secundarias. Do–La menor, Fa–Re menor.</p></div>
          </div>`
      },
      {
        id: "m1l1-06",
        caption: "T ↔ S: natural. S → D: natural. D → S: limitado; la subdominante suele ir en 1.ª inversión.",
        narrate: "Las funciones tienen una dirección. La tónica y la subdominante se enlazan con libertad; la subdominante pasa con naturalidad a la dominante. En cambio, la dominante hacia la subdominante es un giro limitado: suele usarse la subdominante en primera inversión o intercalar la tónica.",
        html: `<div class="cap-kicker">La progresión y sus límites</div>
          <h2 class="cap-h2">¿Qué función sigue a cuál?</h2>
          <div class="cap-row" style="margin-top:12px">
            ${pill("T ↔ S · natural", "green")}${pill("S → D · natural", "green")}${pill("D → T · resuelve", "gold")}${pill("D → S · limitado", "red")}
          </div>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>Enlaces naturales</h3><p>T y S se enlazan sin problemas; S pasa con naturalidad a D; D resuelve en T.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>D → S: con cuidado</h3><p>La subdominante suele colocarse en <strong>primera inversión</strong> (D – T – S…) o después de la tónica.</p></div>
          </div>`
      },
      {
        id: "m1l1-07",
        caption: "La función depende del contexto tonal: Sol–Si–Re es D en Do mayor, pero T en Sol mayor.",
        narrate: "Recuerda: función no es lo mismo que cualidad. Sol, si, re es dominante en Do mayor, pero es tónica en Sol mayor. Lo que define la función es la posición y el comportamiento dentro de la tonalidad.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Función ≠ cualidad</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>En Do mayor</h3><p><strong>Sol–Si–Re</strong> es la dominante (D): contiene la sensible Si y resuelve en Do mayor.</p></div>
            <div class="cap-card gold cap-anim" style="--i:1"><h3>En Sol mayor</h3><p>El mismo acorde <strong>Sol–Si–Re</strong> es la tónica (T): centro de reposo.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">El giro <strong>S → D → T</strong> es el esqueleto de la cadencia perfecta.</p>`,
        cues: [{ at: 5.2, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M1L2 · Escritura a cuatro voces: el coro mixto                         */
  /* ---------------------------------------------------------------------- */
  C.m1l2 = {
    id: "m1l2",
    kicker: "Módulo 01",
    title: "Escritura a cuatro voces: el coro mixto",
    subtitle: "Soprano, contralto, tenor y bajo: registro, distancia y disposición.",
    scenes: [
      {
        id: "m1l2-01",
        caption: "Escribir a cuatro voces es ordenar cuatro registros: soprano, contralto, tenor y bajo.",
        narrate: "Escribir a cuatro voces es ordenar cuatro registros: soprano, contralto, tenor y bajo. Cada voz tiene su ámbito y su lugar; juntas forman el coro mixto.",
        html: `<div class="cap-kicker">Armonía diatónica · Cápsula 02</div>
          <h1 class="cap-h1">Escribir a cuatro voces:<br><em>el coro mixto</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Soprano, contralto, tenor y bajo: registros, distancias, disposición y posición.</p>
          <div class="cap-grid four" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Soprano</h3><p>La voz aguda. Clave de sol.</p></div>
            <div class="cap-card cap-anim" style="--i:3"><h3>Contralto</h3><p>Voz media-aguda. Clave de sol.</p></div>
            <div class="cap-card cap-anim" style="--i:4"><h3>Tenor</h3><p>Voz media-grave. Clave de fa o sol octavada.</p></div>
            <div class="cap-card cap-anim" style="--i:5"><h3>Bajo</h3><p>La voz grave. Clave de fa.</p></div>
          </div>`
      },
      {
        id: "m1l2-02",
        caption: "Orden de agudo a grave: S–A–T–B. No debe haber cruces entre voces.",
        narrate: "De agudo a grave: soprano, contralto, tenor y bajo. Las voces no deben cruzarse: la soprano queda por encima del contralto, el contralto por encima del tenor y el tenor por encima del bajo.",
        html: `<div class="cap-kicker">Orden y registro</div>
          <h2 class="cap-h2">Sin cruces entre voces</h2>
          <div class="cap-col" style="gap:8px;margin-top:12px;max-width:520px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Soprano · S</h3><p>La línea superior.</p></div>
            <div class="cap-card cap-anim" style="--i:1"><h3>Contralto · A</h3><p>Debajo de la soprano.</p></div>
            <div class="cap-card cap-anim" style="--i:2"><h3>Tenor · T</h3><p>Debajo del contralto.</p></div>
            <div class="cap-card cap-anim" style="--i:3"><h3>Bajo · B</h3><p>La línea inferior.</p></div>
          </div>`
      },
      {
        id: "m1l2-03",
        caption: "S–A y A–T: hasta una 6.ª. T–B: hasta dos octavas, preferiblemente una 11.ª.",
        narrate: "Para que el coro suene equilibrado, respeta las distancias: entre soprano y contralto, hasta una sexta; entre contralto y tenor, hasta una sexta; entre tenor y bajo, hasta dos octavas, preferiblemente una undécima.",
        html: `<div class="cap-kicker">Distancias entre voces</div>
          <h2 class="cap-h2">Ni demasiado juntas ni demasiado separadas</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0;text-align:center"><div class="cap-big">6.ª</div><h3 style="margin-top:4px">Soprano–Contralto</h3><p>Hasta una sexta.</p></div>
            <div class="cap-card gold cap-anim" style="--i:1;text-align:center"><div class="cap-big">6.ª</div><h3 style="margin-top:4px">Contralto–Tenor</h3><p>Hasta una sexta.</p></div>
            <div class="cap-card green cap-anim" style="--i:2;text-align:center"><div class="cap-big">11.ª</div><h3 style="margin-top:4px">Tenor–Bajo</h3><p>Hasta dos octavas; mejor, una undécima.</p></div>
          </div>`
      },
      {
        id: "m1l2-04",
        caption: "Cerrada: no cabe ninguna nota del acorde entre las voces superiores. Abierta: sí cabe.",
        narrate: "Según cómo se repartan las tres voces superiores, la disposición es cerrada o abierta. En la cerrada no cabe ninguna nota del acorde entre tenor, contralto y soprano; en la abierta sí cabe. Escucha el mismo Do mayor en las dos.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Disposición</div>
          <h2 class="cap-h2">Cerrada y abierta</h2>
          <div style="margin-top:10px">${staffBox(0, "Do mayor: cerrada y abierta")}</div>
          <div class="cap-grid two" style="margin-top:10px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Cerrada</h3><p>Las voces superiores están tan juntas que <strong>no cabe ninguna nota</strong> del acorde entre ellas.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Abierta</h3><p>Entre las voces superiores <strong>sí cabe</strong> alguna nota del acorde. El tenor salta a Sol y el soprano a Mi.</p></div>
          </div>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C4", "E4", "G4", "C5"], l: "Cerrada", s: "Bajo–Tenor–Contralto–Soprano" },
          { n: ["C4", "G4", "C5", "E5"], l: "Abierta", s: "misma tríada, otras distancias" }
        ] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.46 }]
      },
      {
        id: "m1l2-05",
        caption: "Posición = nota del soprano: octava, tercera o quinta. En estado fundamental se duplica la fundamental.",
        narrate: "La posición la determina la nota que lleva el soprano: octava si es la fundamental, tercera si es la tercera, quinta si es la quinta. En estado fundamental se duplica la fundamental. La tercera y la sensible, por regla general, no se duplican.",
        html: `<div class="cap-kicker">Posición y duplicación</div>
          <h2 class="cap-h2">El soprano manda en la posición</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Posición</h3><p>La nota del <strong>soprano</strong> da nombre a la posición: <strong>de octava</strong> (fundamental), <strong>de tercera</strong> o <strong>de quinta</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Duplicación</h3><p>En estado fundamental se duplica la <strong>fundamental</strong>. No se duplica la tercera ni la sensible.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">En la partitura coral, la fundamental está en el bajo, la tercera define mayor o menor y la quinta completa la tríada.</p>`
      },
      {
        id: "m1l2-06",
        caption: "Orden práctico: bajo → soprano → contralto → tenor → revisar.",
        narrate: "Un orden práctico: escribe primero el bajo, luego el soprano, después el contralto y por último el tenor. Revisa cruces, distancias y que el acorde esté completo. Y evita duplicar la tercera o la sensible en estado fundamental.",
        html: `<div class="cap-kicker">Método de trabajo</div>
          <h2 class="cap-h2">Cuatro pasos y una revisión</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("1 · Bajo", "Coloca la fundamental o la nota del cifrado.", "gold", 0)}
            ${card("2 · Soprano", "Elige la posición: 8.ª, 3.ª o 5.ª.", "gold", 1)}
            ${card("3 · Contralto", "Completa el acorde sin cruzar voces.", "gold", 2)}
            ${card("4 · Tenor", "Cierra la disposición y revisa distancias.", "gold", 3)}
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:10px">Revisa: acorde completo, sin cruces, S–A y A–T hasta 6.ª, T–B hasta 11.ª, y <strong>sin duplicar la tercera ni la sensible</strong>.</p>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M1L3 · Movimiento de voces y enlace natural de acordes                 */
  /* ---------------------------------------------------------------------- */
  C.m1l3 = {
    id: "m1l3",
    kicker: "Módulo 01",
    title: "Movimiento de voces y enlace natural de acordes",
    subtitle: "Directo, contrario y oblicuo; paralelas prohibidas; enlace por quinta y por segunda.",
    scenes: [
      {
        id: "m1l3-01",
        caption: "Tres movimientos entre dos voces: directo, contrario y oblicuo.",
        narrate: "Cuando dos voces se mueven a la vez, su relación puede ser directa, contraria u oblicua. Distinguir estos movimientos es la base para enlazar acordes sin caer en paralelas.",
        html: `<div class="cap-kicker">Armonía diatónica · Cápsula 03</div>
          <h1 class="cap-h1">Movimiento de voces<br><em>y enlace natural</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Directo, contrario y oblicuo; quintas y octavas paralelas; enlace por quinta y por segunda.</p>
          <div class="cap-row" style="margin-top:14px">${pill("Directo", "gold")}${pill("Contrario", "green")}${pill("Oblicuo", "red")}</div>`
      },
      {
        id: "m1l3-02",
        caption: "Directo: misma dirección (paralelo si conserva el intervalo). Contrario: direcciones opuestas. Oblicuo: una voz se queda.",
        narrate: "El movimiento directo lleva las dos voces en la misma dirección; si conservan el mismo intervalo, es paralelo. El contrario las lleva en direcciones opuestas. Y el oblicuo deja una voz quieta mientras la otra se mueve.",
        html: `<div class="cap-kicker">Tipos de movimiento</div>
          <h2 class="cap-h2">Cómo se mueven dos voces</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Directo</h3><p>Las dos voces van en la <strong>misma dirección</strong>. Si conservan el mismo intervalo, se llama <strong>paralelo</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Contrario</h3><p>Las voces se mueven en <strong>direcciones opuestas</strong>: una sube y la otra baja.</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>Oblicuo</h3><p>Una voz se mueve y la otra <strong>se queda</strong> en su nota.</p></div>
          </div>`
      },
      {
        id: "m1l3-03",
        caption: "Evita 5.ª y 8.ª paralelas; también las directas alcanzadas por salto.",
        narrate: "Las quintas y las octavas paralelas están prohibidas: dos voces no deben llegar a una quinta u octava moviéndose en paralelo, porque el intervalo suena vacío y la independencia se pierde. También se evitan las quintas y octavas directas alcanzadas por salto.",
        html: `<div class="cap-kicker">Las paralelas prohibidas</div>
          <h2 class="cap-h2">Quintas y octavas</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>Prohibidas</h3><p><strong>5.ª y 8.ª paralelas:</strong> dos voces se mueven en paralelo conservando el intervalo. Pierden independencia.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>También directas</h3><p><strong>Por salto:</strong> dos voces saltan y llegan juntas a una quinta u octava. Evítalas, sobre todo entre extremos.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">Las consonancias perfectas son bellas, pero deben llegar por movimiento contrario o con una voz quieta.</p>`
      },
      {
        id: "m1l3-04",
        caption: "Enlace natural por quinta: el bajo salta 4.ª/5.ª, la nota común se queda y las demás voces van por grado conjunto.",
        narrate: "En el enlace por relación de quinta, la fundamental del bajo salta una cuarta o una quinta; la nota común se conserva en su voz; y las demás voces se mueven por grado conjunto, por la vía más cercana.",
        html: `<div class="cap-kicker">Enlace natural por quinta</div>
          <h2 class="cap-h2">La vía más cercana</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1 · El bajo", "Salta una <strong>4.ª o 5.ª</strong> hasta la fundamental del siguiente acorde.", "green", 0)}
            ${card("2 · Nota común", "El sonido común de ambos acordes <strong>se mantiene en la misma voz</strong>.", "green", 1)}
            ${card("3 · Las demás", "Las otras dos voces van <strong>por grado conjunto</strong> a la nota más cercana.", "green", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Mueve primero la tercera del acorde inicial. Si el primero era cerrado, el segundo suele seguir cerrado.</p>`
      },
      {
        id: "m1l3-05",
        caption: "T–D–T en Do mayor: la nota común se queda; las demás voces se mueven por grado conjunto.",
        narrate: "Escucha T–D–T en Do mayor. En T–D el bajo baja de Do a Sol, el Sol del tenor se mantiene como nota común, el contralto Do baja a Si y el soprano Mi baja a Re. En D–T, el Si sube a Do y el Re sube a Mi. No hay paralelas.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">T – D – T en Do mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "Enlace natural por relación de quinta")}</div>
          <p class="cap-text" style="margin-top:8px">Bajo: Do3–Sol2–Do3. Tenor: Sol3 se queda. Contralto: Do4–Si3–Do4. Soprano: Mi4–Re4–Mi4.</p>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "B–T–A–S" },
          { n: ["G2", "D3", "G3", "B3"], l: "D", s: "Sol en el bajo" },
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "resolución" }
        ] }],
        cues: [{ at: 2.2, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.45 }]
      },
      {
        id: "m1l3-06",
        caption: "Enlace por segunda: sin notas comunes, el bajo mueve 2.ª y las voces superiores van en sentido contrario.",
        narrate: "En la relación de segunda no hay notas comunes. El bajo se mueve una segunda y las voces superiores se conducen en dirección contraria hacia la nota más cercana. Dos voces superiores van por segunda y la fundamental duplicada se mueve una tercera.",
        html: `<div class="cap-kicker">Enlace natural por segunda</div>
          <h2 class="cap-h2">Sin notas comunes: movimiento contrario</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("El bajo", "Se mueve una <strong>2.ª</strong>, no una séptima, hasta la fundamental siguiente.", "gold", 0)}
            ${card("Voces superiores", "Van en <strong>dirección contraria</strong> al bajo hacia el sonido más cercano.", "gold", 1)}
            ${card("La fundamental", "La fundamental duplicada se mueve una <strong>3.ª</strong>; dos voces van por 2.ª.", "gold", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">En la subdominante, tenor y bajo <strong>no deben estar al unísono</strong>: sin movimiento contrario aparecerían quintas u octavas paralelas.</p>`
      },
      {
        id: "m1l3-07",
        caption: "Revisa siempre: sin 5.ª/8.ª paralelas ni directas, sensible resuelta y voces por la vía más cercana.",
        narrate: "Antes de dar por bueno un enlace, toca cada voz y escucha. Revisa que no haya quintas ni octavas paralelas, que la sensible resuelva y que las voces se muevan por la vía más cercana. La claridad del bajo y del soprano guía todo lo demás.",
        html: `<div class="cap-kicker">Antes de seguir</div>
          <h2 class="cap-h2">Lista de control del enlace</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("1 · Movimiento", "¿Directo, contrario u oblicuo? ¿Hay paralelas o directas?", "red", 0)}
            ${card("2 · Nota común", "En relación de quinta, ¿se queda en la misma voz?", "gold", 1)}
            ${card("3 · Grado conjunto", "Las demás voces, ¿van a la nota más cercana?", "gold", 2)}
            ${card("4 · Sensible", "¿Resuelve ascendiendo a la tónica?", "green", 3)}
          </div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.6, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M1L4 · Enlace libre de tríadas y síncopa armónica                      */
  /* ---------------------------------------------------------------------- */
  C.m1l4 = {
    id: "m1l4",
    kicker: "Módulo 01",
    title: "Enlace libre de tríadas y síncopa armónica",
    subtitle: "Variantes del enlace natural, tónica incompleta y el pecado de la síncopa armónica.",
    scenes: [
      {
        id: "m1l4-01",
        caption: "Enlace natural: conserva la nota común y va por la vía más cercana. Enlace libre: es correcto, pero no sigue ese camino.",
        narrate: "El enlace natural conserva la nota común en la misma voz y conduce las demás por la vía más cercana. El enlace libre es cualquier enlace correcto que no sigue ese camino: porque no conserva el sonido común, porque cambia la disposición o porque mueve la voz que tenía la nota común.",
        html: `<div class="cap-kicker">Armonía diatónica · Cápsula 04</div>
          <h1 class="cap-h1">Enlace libre de tríadas<br><em>y síncopa armónica</em></h1>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card green cap-anim" style="--i:1"><h3>Enlace natural</h3><p>Conserva la <strong>nota común</strong> en la misma voz y conduce las demás por la <strong>vía más cercana</strong>.</p></div>
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Enlace libre</h3><p>Es correcto, pero <strong>no conserva</strong> la nota común, cambia la disposición o mueve esa voz.</p></div>
          </div>`
      },
      {
        id: "m1l4-02",
        caption: "Enlace libre por quinta conservando la nota común: cambia la disposición. Si la sensible está en el soprano, debe subir a la tónica.",
        narrate: "En relación de quinta, el enlace libre puede conservar el sonido común y, aun así, separarse del enlace natural al cambiar la disposición o el movimiento de las otras voces. Cuidado con la sensible en el soprano: cuando la dominante resuelve a la tónica, debe subir a la tónica.",
        html: `<div class="cap-kicker">Enlace libre por quinta</div>
          <h2 class="cap-h2">Conservar la nota común… y cambiar la disposición</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Qué cambia</h3><p>La fundamental del bajo pasa a la siguiente; la nota común se mantiene; la tercera puede saltar a la tercera siguiente y la disposición cambia (cerrada ↔ abierta).</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Sensible en el soprano</h3><p>Cuando la dominante con la sensible en el soprano resuelve a la tónica, la sensible <strong>debe resolver subiendo</strong> a la fundamental.</p></div>
          </div>`
      },
      {
        id: "m1l4-03",
        caption: "Sin conservar la nota común: el bajo va a la fundamental y las voces superiores se mueven cerca, preferentemente en sentido contrario.",
        narrate: "También puedes enlazar sin conservar la nota común: el bajo va a la fundamental siguiente y las voces superiores se mueven a un sonido cercano del nuevo acorde. Es preferible mover el bajo por cuarta ascendente o descendente y que las voces superiores vayan en movimiento contrario.",
        html: `<div class="cap-kicker">Enlace libre por quinta sin nota común</div>
          <h2 class="cap-h2">Mover las voces con suavidad</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card cap-anim" style="--i:0"><h3>El bajo</h3><p>Va a la fundamental siguiente; se prefiere el salto de <strong>cuarta</strong> ascendente o descendente.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Las voces superiores</h3><p>Se mueven a un sonido cercano del nuevo acorde, preferentemente por <strong>movimiento contrario</strong>.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">La regla no cambia: sin paralelas, sin directas por salto y con la sensible bien conducida.</p>`
      },
      {
        id: "m1l4-04",
        caption: "Enlace de quinta con movimiento melódico: T–D–T en Do mayor.",
        narrate: "Escucha este enlace de quinta con movimiento melódico: en T–D, el tenor mantiene Sol, el bajo salta a Sol grave, el contralto Do baja a Si y el soprano Mi baja a Re. En D–T, el Si sube a Do y el Re sube a Mi.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">T – D – T con movimiento melódico</h2>
          <div style="margin-top:10px">${staffBox(0, "Enlace de quinta con movimiento melódico")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("T · posición de 3.ª", "gold")}${pill("D · nota común Sol3", "red")}${pill("T · resolución", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "C4", "E4"], l: "T", s: "posición de 3.ª" },
          { n: ["G2", "G3", "B3", "D4"], l: "D", s: "nota común Sol3" },
          { n: ["C3", "G3", "C4", "E4"], l: "T", s: "resolución" }
        ] }],
        cues: [{ at: 2.2, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.45 }]
      },
      {
        id: "m1l4-05",
        caption: "D completa → T incompleta (sin 5.ª, fundamental triplicada). T completa → D incompleta (sin 5.ª).",
        narrate: "Cuando una dominante completa resuelve a tónica, es frecuente obtener una tónica incompleta: se omite la quinta y se triplica la fundamental. Si prefieres una tónica completa, parte de una dominante incompleta, sin su quinta y con la fundamental duplicada.",
        html: `<div class="cap-kicker">Tónica completa o incompleta</div>
          <h2 class="cap-h2">¿Cómo resolver la dominante?</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>D completa → T incompleta</h3><p>Si la dominante lleva su quinta, la tónica puede omitir la quinta y <strong>triplicar la fundamental</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>D incompleta → T completa</h3><p>Si quieres tónica completa, parte de una dominante <strong>sin quinta</strong> y con la fundamental duplicada.</p></div>
          </div>`
      },
      {
        id: "m1l4-06",
        caption: "Síncopa armónica: no repitas en tiempo fuerte el acorde que sonó en el tiempo débil anterior.",
        narrate: "Evita la síncopa armónica: no repitas en tiempo fuerte el acorde que ya sonó en el tiempo débil anterior, ni cambies de armonía en parte débil. Si lo haces, el oyente percibe un desplazamiento incómodo del acento.",
        html: `<div class="cap-kicker">El pecado de la síncopa armónica</div>
          <h2 class="cap-h2">La armonía también tiene acento</h2>
          <div class="cap-rhythm" style="margin-top:12px">
            <div class="cap-beat cap-anim" style="--i:0"><strong>1</strong><span>fuerte · acorde A</span></div>
            <div class="cap-beat weak cap-anim" style="--i:1"><strong>2</strong><span>débil · acorde B</span></div>
            <div class="cap-beat accent cap-anim" style="--i:2"><strong>3</strong><span>fuerte · ¿B otra vez?</span></div>
            <div class="cap-beat weak cap-anim" style="--i:3"><strong>4</strong><span>débil</span></div>
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:10px">Repetir B en el tiempo fuerte 3 produce <strong>síncopa armónica</strong>: el acento métrico y el armónico se desalinean.</p>`
      },
      {
        id: "m1l4-07",
        caption: "Natural si la melodía lo permite; libre si necesitas movimiento. Revisa sensible, paralelas y síncopa.",
        narrate: "La regla práctica: si puedes mantener la nota común sin empobrecer la melodía, usa el enlace natural. Si la nota común está en el soprano y necesitas una línea más viva, usa el enlace libre. En ambos casos revisa la sensible, las paralelas y la síncopa armónica.",
        html: `<div class="cap-kicker">Regla práctica</div>
          <h2 class="cap-h2">¿Natural o libre?</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>Usa el natural</h3><p>Si puedes conservar la nota común y la melodía queda bien.</p></div>
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Usa el libre</h3><p>Si la nota común está en el soprano y necesitas una línea más viva. Cuida la sensible.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">Y siempre: sin quintas ni octavas paralelas, sin síncopa armónica.</p>`,
        cues: [{ at: 5.2, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.7, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M1L5 · Inversiones: el acorde de sexta y el de cuarta y sexta          */
  /* ---------------------------------------------------------------------- */
  C.m1l5 = {
    id: "m1l5",
    kicker: "Módulo 01",
    title: "Inversiones: el acorde de sexta y el de cuarta y sexta",
    subtitle: "Primera inversión (6) y segunda inversión (6/4): duplicaciones, usos y el 6/4 cadencial.",
    scenes: [
      {
        id: "m1l5-01",
        caption: "La misma tríada cambia de peso según la nota del bajo: 5/3, 6 y 6/4.",
        narrate: "Una tríada puede presentarse en tres estados según la nota que quede en el bajo. El estado fundamental reposa; la primera inversión da fluidez; la segunda inversión es inestable y tiene usos muy precisos.",
        html: `<div class="cap-kicker">Armonía diatónica · Cápsula 05</div>
          <h1 class="cap-h1">Inversiones:<br><em>el acorde de sexta</em> y el 6/4</h1>
          <p class="cap-lead cap-anim" style="--i:1">La misma tríada en tres estados: fundamental, primera inversión y segunda inversión.</p>
          <div class="cap-grid three" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:2;text-align:center"><div class="cap-big">5/3</div><h3 style="margin-top:4px">Fundamental</h3><p>Do en el bajo. Reposa.</p></div>
            <div class="cap-card green cap-anim" style="--i:3;text-align:center"><div class="cap-big">6</div><h3 style="margin-top:4px">1.ª inversión</h3><p>Mi en el bajo. Fluida.</p></div>
            <div class="cap-card red cap-anim" style="--i:4;text-align:center"><div class="cap-big">6/4</div><h3 style="margin-top:4px">2.ª inversión</h3><p>Sol en el bajo. Inestable.</p></div>
          </div>`
      },
      {
        id: "m1l5-02",
        caption: "1.ª inversión (6): 3.ª en el bajo. Libre; duplica fundamental o 5.ª, nunca la sensible.",
        narrate: "En la primera inversión, la tercera del acorde queda en el bajo. Se cifra seis o seis tres. Es un acorde libre y fluido; se duplican la fundamental o la quinta, y nunca la sensible. En tónica y subdominante puede duplicarse a veces la tercera.",
        html: `<div class="cap-kicker">Primera inversión</div>
          <h2 class="cap-h2">El acorde de sexta</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>6 o 6/3</h3><p>La <strong>tercera</strong> está en el bajo. Entre el bajo y la nota superior más cercana hay una sexta. Se usa con libertad y da fluidez al bajo.</p></div>
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Duplicación</h3><p>Se duplican la <strong>fundamental</strong> o la <strong>quinta</strong>. Nunca la tercera de la dominante (la sensible). En T y S, a veces se duplica la tercera.</p></div>
          </div>`
      },
      {
        id: "m1l5-03",
        caption: "2.ª inversión (6/4): 5.ª en el bajo. Inestable; se duplica la quinta; usos precisos.",
        narrate: "En la segunda inversión, la quinta del acorde está en el bajo. Se cifra seis cuatro. Es un acorde inestable, con usos restringidos, y se duplica la quinta: la nota del bajo.",
        html: `<div class="cap-kicker">Segunda inversión</div>
          <h2 class="cap-h2">El acorde de cuarta y sexta</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>6/4</h3><p>La <strong>quinta</strong> está en el bajo. Es un acorde <strong>inestable</strong>, más restringido que la primera inversión.</p></div>
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Duplicación</h3><p>Se duplica la <strong>quinta</strong>: la nota que está en el bajo. No es un acorde para usar en cualquier lugar.</p></div>
          </div>`
      },
      {
        id: "m1l5-04",
        caption: "Do mayor: fundamental (Do), 1.ª inversión (Mi), 2.ª inversión (Sol).",
        narrate: "Escucha el mismo Do mayor en sus tres estados. El estado fundamental reposa; la primera inversión, con Mi en el bajo, es ligera; la segunda, con Sol en el bajo, suena suspendida y pide seguir moviéndose.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Do mayor: tres estados</h2>
          <div style="margin-top:10px">${staffBox(0, "Do mayor: fundamental, 1.ª y 2.ª inversión")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("T · Do en el bajo", "gold")}${pill("T6 · Mi en el bajo", "green")}${pill("T 6/4 · Sol en el bajo", "red")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C4", "E4", "G4"], l: "T", s: "Do en el bajo" },
          { n: ["E4", "G4", "C5"], l: "T6", s: "Mi en el bajo" },
          { n: ["G4", "C5", "E5"], l: "T 6/4", s: "Sol en el bajo" }
        ] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.45 }]
      },
      {
        id: "m1l5-05",
        caption: "El 6/4 se usa arpegiado, de paso, sobre pedal y como cadencial.",
        narrate: "El seis cuatro solo se emplea en situaciones muy concretas: arpegiado, cuando la misma función aparece antes o después; de paso, cuando el bajo se mueve por grado conjunto; sobre pedal, con el bajo inmóvil; y cadencial, en la tónica sobre el quinto grado antes de la dominante.",
        html: `<div class="cap-kicker">Usos del 6/4</div>
          <h2 class="cap-h2">Cuatro situaciones</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Arpegiado", "La misma función aparece antes o después: Do–Mi–Sol–Do.", "gold", 0)}
            ${card("De paso", "El bajo se mueve por grado conjunto: Do–Mi–Fa… o Do–Si–La.", "gold", 1)}
            ${card("Pedal", "El bajo se mantiene mientras la armonía cambia por encima.", "gold", 2)}
            ${card("Cadencial", "Tónica sobre el V grado antes de la dominante: T6/4 → D.", "green", 3)}
          </div>`
      },
      {
        id: "m1l5-06",
        caption: "T – S – T6/4 – D7 – T. El 6/4 cadencial ya es dominante con doble retardo 4–3 y 6–5.",
        narrate: "En la gran cadencia perfecta aparece el seis cuatro cadencial: la tónica sobre el quinto grado. En realidad es la dominante con doble retardo: la cuarta y la sexta retrasan la tercera y la quinta. Después llega la dominante séptima y la tónica.",
        html: `<div class="cap-kicker">El 6/4 cadencial</div>
          <h2 class="cap-h2">La gran cadencia perfecta</h2>
          <div class="cap-row center" style="margin-top:12px">
            ${pill("T", "gold")}${pill("→", "")}${pill("S", "green")}${pill("→", "")}${pill("T6/4", "red")}${pill("→", "")}${pill("D7", "red")}${pill("→", "")}${pill("T", "gold")}
          </div>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:1"><h3>Apariencia de tónica</h3><p><strong>Do–Mi–Sol con Sol en el bajo:</strong> segunda inversión de la tónica.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Función de dominante</h3><p>Su cuarta (Do) y su sexta (Mi) resuelven a la tercera (Si) y la quinta (Re): <strong>4–3 y 6–5</strong>.</p></div>
          </div>`,
        cues: [{ at: 6.2, kind: "progress", chords: [["C4", "E4", "G4"], ["F4", "A4", "C5"], ["G3", "C4", "E4"], ["G3", "B3", "D4", "F4"], ["C3", "E3", "G3", "C4"]], each: 1.05, dur: 0.95, vel: 0.42 }]
      },
      {
        id: "m1l5-07",
        caption: "D6 → T6 no es posible: la sensible del bajo debe resolver en la fundamental de la tónica.",
        narrate: "Y un límite importante: la dominante en primera inversión no puede enlazar con la tónica en primera inversión. La sensible está en el bajo y debe resolver subiendo a la fundamental de la tónica; por eso el bajo no puede quedar en la tercera de la tónica.",
        html: `<div class="cap-kicker">Límite importante</div>
          <h2 class="cap-h2">D6 → T6 no es posible</h2>
          <div class="cap-row center" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0;text-align:center;flex:0 1 190px"><div class="cap-big" style="font-size:1.8rem">D6</div><p style="margin-top:4px">Si en el bajo (la sensible)</p></div>
            <div class="cap-big cap-anim" style="--i:1;font-size:1.8rem">✕</div>
            <div class="cap-card cap-anim" style="--i:2;text-align:center;flex:0 1 190px"><div class="cap-big" style="font-size:1.8rem">T6</div><p style="margin-top:4px">Mi en el bajo</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:12px">La sensible debe subir a la <strong>fundamental de la tónica</strong>: D6 resuelve en <strong>T</strong> (fundamental), no en T6.</p>`,
        cues: [{ at: 5.0, kind: "progress", chords: [["B3", "D4", "G4"], ["C4", "E4", "G4"]], each: 1.4, dur: 1.25, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M1L6 · Notas extrañas a la armonía I: retardos, paso y bordaduras     */
  /* ---------------------------------------------------------------------- */
  C.m1l6 = {
    id: "m1l6",
    kicker: "Módulo 01",
    title: "Notas extrañas a la armonía I: retardos, paso y bordaduras",
    subtitle: "Retardo, apoyatura, doble retardo de la dominante, paso, bordadura, anticipación y escapadas.",
    scenes: [
      {
        id: "m1l6-01",
        caption: "Las notas extrañas adornan la melodía sin cambiar la función del acorde.",
        narrate: "Las notas extrañas dan vida a la melodía sin cambiar la función del acorde. Se dividen en dos grupos: las que aparecen al cambiar el acorde, como el retardo y la apoyatura, y las que adornan un acorde ya establecido, como la nota de paso, la bordadura, la anticipación y la escapada.",
        html: `<div class="cap-kicker">Armonía diatónica · Cápsula 06</div>
          <h1 class="cap-h1">Notas extrañas<br><em>a la armonía</em></h1>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Al cambiar el acorde</h3><p><strong>Retardo</strong> y <strong>apoyatura</strong>: suenan en tiempo fuerte con el nuevo acorde y luego resuelven.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Dentro del acorde</h3><p><strong>Paso, bordadura, anticipación y escapadas</strong>: adornan un acorde que ya está sonando.</p></div>
          </div>`
      },
      {
        id: "m1l6-02",
        caption: "Retardo: disonancia preparada que resuelve por grado conjunto. Apoyatura: igual, pero sin preparar.",
        narrate: "El retardo es un sonido que se queda del acorde anterior: está preparado como nota común y, al cambiar el acorde, se convierte en disonancia. Después resuelve por grado conjunto, normalmente descendente. La apoyatura funciona igual, pero no está preparada: se alcanza por salto o grado conjunto.",
        html: `<div class="cap-kicker">Retardo y apoyatura</div>
          <h2 class="cap-h2">Resistirse al cambio</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Retardo (ret.)</h3><p><strong>Preparado:</strong> se mantiene del acorde anterior como nota común. Al cambiar el acorde se vuelve disonancia y resuelve por grado conjunto, normalmente bajando.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Apoyatura</h3><p><strong>No preparada:</strong> se alcanza por salto o grado conjunto en parte fuerte y resuelve por grado conjunto.</p></div>
          </div>`
      },
      {
        id: "m1l6-03",
        caption: "Doble retardo de la dominante: 4–3 y 6–5 (Sol–Do–Mi → Sol–Si–Re → Do).",
        narrate: "El doble retardo de la dominante sustituye la tercera y la quinta por la cuarta y la sexta. En Do mayor, sobre Sol: Sol, Do, Mi. Luego Do baja a Si y Mi baja a Re: cuatro a tres, seis a cinco. La dominante resuelve finalmente en la tónica completa.",
        html: `<div class="cap-col">
          <div class="cap-kicker">El más característico</div>
          <h2 class="cap-h2">Doble retardo de la dominante</h2>
          <div style="margin-top:10px">${staffBox(0, "Doble retardo de la dominante en Do mayor")}</div>
          <p class="cap-text" style="margin-top:8px">Sobre Sol: <strong>Sol–Do–Mi</strong> (4.ª y 6.ª) → <strong>Sol–Si–Re</strong> (3.ª y 5.ª) → <strong>Do–Mi–Sol</strong>.</p>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["G2", "C3", "E3", "G3"], l: "D (ret.)", s: "4.ª y 6.ª" },
          { n: ["G2", "B2", "D3", "G3"], l: "D", s: "4–3 y 6–5" },
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "tónica completa" }
        ] }],
        cues: [{ at: 2.0, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.45 }]
      },
      {
        id: "m1l6-04",
        caption: "Paso: grado conjunto → grado conjunto. Bordadura: sale y vuelve. Anticipación: se adelanta al acorde siguiente.",
        narrate: "Dentro de un acorde ya establecido, la nota de paso enlaza por grado conjunto dos sonidos diferentes. La bordadura sale de una nota por grado conjunto y vuelve a ella en sentido contrario. La anticipación adelanta un sonido del acorde siguiente y lo mantiene cuando llega el cambio.",
        html: `<div class="cap-kicker">Dentro del acorde</div>
          <h2 class="cap-h2">Paso, bordadura y anticipación</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Nota de paso (p)", "Enlaza por <strong>grado conjunto</strong> dos sonidos diferentes. Suele ir en parte o tiempo débil.", "green", 0)}
            ${card("Bordadura (b)", "Parte de una nota acordal, se mueve por <strong>segunda</strong> y regresa a ella.", "green", 1)}
            ${card("Anticipación (ant)", "Nota del <strong>acorde siguiente</strong> que suena antes de tiempo; al cambiar el acorde ya está en su sitio.", "gold", 2)}
          </div>`
      },
      {
        id: "m1l6-05",
        caption: "Mi–Re–Do–Re–Do: Re es paso entre Mi y Do, y bordadura inferior de Do.",
        narrate: "Escucha este ejemplo sobre Do: Mi, Re, Do, Re, Do. Primero Re es una nota de paso entre Mi y Do; después Re funciona como bordadura inferior de Do: sale de Do, se aleja un tono y vuelve a Do.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Nota de paso y bordadura</h2>
          <div style="margin-top:10px">${staffBox(0, "Sobre un Do grave: Mi–Re–Do–Re–Do")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Mi → Re → Do: Re es paso", "green")}${pill("Do → Re → Do: Re es bordadura", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "E4"], l: "E", s: "3.ª real" },
          { n: ["C3", "D4"], l: "D (p)", s: "nota de paso" },
          { n: ["C3", "C4"], l: "C", s: "8.ª real" },
          { n: ["C3", "D4"], l: "D (b)", s: "bordadura inferior" },
          { n: ["C3", "C4"], l: "C", s: "regreso" }
        ] }],
        cues: [{ at: 2.0, kind: "staff", slot: 0, each: 1.35, dur: 1.2, vel: 0.45 }]
      },
      {
        id: "m1l6-06",
        caption: "Escapada A: salto → grado conjunto. Escapada B: grado conjunto → salto.",
        narrate: "Las escapadas son notas extrañas que se alcanzan o abandonan por salto: la A entra por salto y sale por grado conjunto; la B entra por grado conjunto y sale por salto. Para analizar, mira los tiempos fuertes: suelen ser notas reales o retardos; las notas débiles que se mueven por grados suelen ser paso, bordadura o escapada.",
        html: `<div class="cap-kicker">Escapadas y método de análisis</div>
          <h2 class="cap-h2">Salir de la nota acordal</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>Escapada tipo A</h3><p>Se alcanza por <strong>salto</strong> y resuelve por <strong>grado conjunto</strong> al sonido acordal.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Escapada tipo B</h3><p>Se alcanza por <strong>grado conjunto</strong> y resuelve por <strong>salto</strong> al sonido acordal.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px"><strong>Truco:</strong> tiempos fuertes al cambiar el acorde → notas reales o retardos. Tiempos débiles que se mueven por grados → paso, bordadura o escapada.</p>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.7, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M1L7 · Ritmo armónico, textura y bajo cifrado                          */
  /* ---------------------------------------------------------------------- */
  C.m1l7 = {
    id: "m1l7",
    kicker: "Módulo 01",
    title: "Ritmo armónico, textura y bajo cifrado",
    subtitle: "Frecuencia del cambio armónico, texturas y realización del bajo cifrado.",
    scenes: [
      {
        id: "m1l7-01",
        caption: "Ritmo armónico: frecuencia con la que cambia la armonía. Cada negra = agitado; cada compás = amplio.",
        narrate: "El ritmo armónico es la frecuencia con la que cambia la armonía. Si los acordes cambian cada negra, el efecto es agitado; si cambian cada compás o cada dos compases, la música se vuelve más amplia y estable.",
        html: `<div class="cap-kicker">Armonía diatónica · Cápsula 07</div>
          <h1 class="cap-h1">Ritmo armónico, textura<br><em>y bajo cifrado</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">¿Cada cuánto cambia la armonía? ¿Cómo se combinan las líneas? ¿Cómo se realiza un bajo cifrado?</p>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card red cap-anim" style="--i:2"><h3>Cambio rápido</h3><p>Un acorde por negra: efecto <strong>agitado</strong>, más movimiento.</p></div>
            <div class="cap-card green cap-anim" style="--i:3"><h3>Cambio lento</h3><p>Un acorde por compás o cada dos compases: música más <strong>amplia y estable</strong>.</p></div>
          </div>`
      },
      {
        id: "m1l7-02",
        caption: "La cadencia frena el ritmo armónico: más tiempo para la dominante y para la tónica final.",
        narrate: "Mira esta cadencia: los dos primeros acordes se reparten en mitades de compás; la dominante séptima ocupa un compás y la tónica cierra. Esa ampliación del último acorde hace que la cadencia llegue al oyente.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Ritmo armónico en una cadencia</h2>
          <div style="margin-top:10px">${staffBox(0, "Cadencia: T – S – D7 – T")}</div>
          <p class="cap-text" style="margin-top:8px">En las cadencias el ritmo armónico suele <strong>frenar</strong>: la dominante y la tónica reciben más tiempo.</p>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "compás 1, tiempos 1–2" },
          { n: ["F3", "A3", "C4", "F4"], l: "S", s: "compás 1, tiempos 3–4" },
          { n: ["G3", "B3", "D4", "F4"], l: "D7", s: "compás 2" },
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "cierre" }
        ] }],
        cues: [{ at: 2.0, kind: "staff", slot: 0, each: 1.5, dur: 1.3, vel: 0.45 }]
      },
      {
        id: "m1l7-03",
        caption: "Monofónica: una línea. Homofónica: melodía + acordes. Polifónica: líneas independientes.",
        narrate: "La textura describe cómo se combinan las líneas. Monofónica: una sola melodía, sin acompañamiento. Homofónica: una melodía con acordes o acompañamiento en bloque. Polifónica: varias líneas melódicas independientes que suenan a la vez.",
        html: `<div class="cap-kicker">Textura musical</div>
          <h2 class="cap-h2">Tres maneras de combinar las líneas</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Monofónica</h3><p>Una sola melodía, sin acompañamiento (o con octavas). Canto gregoriano, una escala sola.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Homofónica</h3><p>Una melodía con acordes o acompañamiento en bloque: melodía y armonía avanzan juntas.</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>Polifónica</h3><p>Varias líneas melódicas independientes que suenan a la vez: contrapunto.</p></div>
          </div>`
      },
      {
        id: "m1l7-04",
        caption: "Cifras sobre el bajo: 5/3, 6, 6/4 (tríadas); 7, 6/5, 4/3, 2 (séptimas).",
        narrate: "En el bajo cifrado se escribe solo el bajo con cifras encima que indican los intervalos de las voces superiores. Cinco tres es una tríada fundamental; seis, primera inversión; seis cuatro, segunda. Con séptima: siete, seis cinco, cuatro tres y dos indican las inversiones del acorde de séptima.",
        html: `<div class="cap-kicker">El bajo cifrado</div>
          <h2 class="cap-h2">Las cifras describen intervalos sobre el bajo</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Tríadas</h3><div class="cap-row" style="margin-top:6px">${pill("5/3 · T", "gold")}${pill("6 · T6", "gold")}${pill("6/4 · T6/4", "gold")}</div><p style="margin-top:7px">Fundamental, 1.ª y 2.ª inversión.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Séptimas</h3><div class="cap-row" style="margin-top:6px">${pill("7", "green")}${pill("6/5", "green")}${pill("4/3", "green")}${pill("2", "green")}</div><p style="margin-top:7px">Fundamental, 1.ª, 2.ª y 3.ª inversión del acorde de séptima.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">Las cifras no dicen solo qué acorde es: dicen <strong>cómo se dispone</strong>.</p>`
      },
      {
        id: "m1l7-05",
        caption: "Realizar bajo cifrado: leer cifra → disponer voces → conducir sin paralelas → revisar sensibles.",
        narrate: "Realizar un bajo cifrado es traducir las cifras a un acorde y disponerlo a cuatro voces. Primero lee la cifra y deduce la función; después coloca las voces; conduce cada una evitando quintas y octavas paralelas; y por último revisa la sensible y las disonancias.",
        html: `<div class="cap-kicker">Método</div>
          <h2 class="cap-h2">Realizar un bajo cifrado</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("1 · Leer", "Cifra y función: 6/5 = D7 en 1.ª inversión.", "gold", 0)}
            ${card("2 · Disponer", "Coloca bajo, soprano, contralto y tenor.", "gold", 1)}
            ${card("3 · Conducir", "Sin 5.ª/8.ª paralelas ni directas.", "gold", 2)}
            ${card("4 · Revisar", "Sensible, disonancias y resolución.", "green", 3)}
          </div>`
      },
      {
        id: "m1l7-06",
        caption: "Estudia al piano: bajo → bajo y soprano → cuatro voces.",
        narrate: "Un buen método de estudio: toca siempre al piano lo que escribes. Primero el bajo solo, luego el bajo con el soprano y, por último, las cuatro voces juntas. Oír las quintas paralelas es la mejor forma de no volver a escribirlas.",
        html: `<div class="cap-kicker">Consejo de estudio</div>
          <h2 class="cap-h2">Toca antes de dar por buena la armonía</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1 · Bajo solo", "Escucha la línea fundamental y su dirección.", "gold", 0)}
            ${card("2 · Bajo y soprano", "Comprueba el marco exterior y la melodía.", "gold", 1)}
            ${card("3 · Cuatro voces", "Revisa el equilibrio y las paralelas.", "green", 2)}
          </div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.4 }]
      }
    ]
  };

  window.COURSE_CAPSULES = C;
})();
