/* ==========================================================================
   Ruta Armónica · Cápsulas animadas nativas
   Módulos 00–05, 08 y 10 · Fundamentos, Armonía, Frase, Expansión, Tonalidad ensanchada, Acordes extendidos y Contrapunto modal
   Cada escena tiene: id (para el audio de narración), caption, narrate,
   html, staff opcional, cues de audio opcionales y steps opcionales
   (clases CSS que el motor añade a la escena en un segundo indicado).
   Una cápsula puede llevar destacada: true para señalar una animación especial.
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

  /* ---------------------------------------------------------------------- */
  /*  M2L1 · Período, frase y melodía                                        */
  /* ---------------------------------------------------------------------- */
  C.m2l1 = {
    id: "m2l1",
    kicker: "Módulo 02",
    title: "Período, frase y melodía",
    subtitle: "Antecedente y consecuente; la melodía como línea con función y estructura.",
    scenes: [
      {
        id: "m2l1-01",
        caption: "Período = dos frases: antecedente (abierto) + consecuente (cerrado).",
        narrate: "El período es el más pequeño pensamiento musical cerrado. Normalmente consta de dos frases de cuatro compases: el antecedente pregunta y deja la armonía abierta; el consecuente responde y cierra.",
        html: `<div class="cap-kicker">Frase y forma · Cápsula 01</div>
          <h1 class="cap-h1">Período, frase<br><em>y melodía</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Un período son dos frases que se preguntan y se responden.</p>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Antecedente</h3><p>Compases 1–4. Plantea la idea y termina en <strong>semicadencia</strong>: la armonía queda abierta.</p></div>
            <div class="cap-card green cap-anim" style="--i:3"><h3>Consecuente</h3><p>Compases 5–8. Retoma el impulso y cierra en <strong>cadencia perfecta</strong> sobre la tónica.</p></div>
          </div>`,
        cues: [{ at: 5.0, kind: "progress", chords: [["C3", "E3", "G3", "C4"], ["F3", "A3", "C4", "F4"], ["C3", "E3", "G3", "C4"], ["G3", "B3", "D4", "G4"]], each: 1.0, dur: 0.9, vel: 0.4 }]
      },
      {
        id: "m2l1-02",
        caption: "Antecedente: T–S–T–D (semicadencia). Consecuente: T–SII–D7–T (cadencia perfecta).",
        narrate: "Mira este período de ocho compases en Do mayor. El antecedente hace tónica, subdominante, tónica y dominante: se queda en semicadencia. El consecuente retoma la tónica, pasa por el segundo grado, la dominante séptima y cierra en tónica: cadencia perfecta.",
        html: `<div class="cap-kicker">Un período de 8 compases</div>
          <h2 class="cap-h2">Pregunta y respuesta</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Antecedente · compases 1–4</h3><p><strong>T – S – T – D</strong><br>Termina en semicadencia, sobre la dominante.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Consecuente · compases 5–8</h3><p><strong>T – SII – D7 – T</strong><br>Retoma la tónica y cierra en cadencia perfecta.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">El consecuente reutiliza el impulso inicial, pero <strong>cambia el final</strong> para cerrar.</p>`,
        cues: [{ at: 3.4, kind: "progress", chords: [["C3", "E3", "G3", "C4"], ["F3", "A3", "C4", "F4"], ["C3", "E3", "G3", "C4"], ["G3", "B3", "D4", "G4"], ["C3", "E3", "G3", "C4"], ["D3", "F3", "A3", "D4"], ["G3", "B3", "D4", "F4"], ["C3", "E3", "G3", "C4"]], each: 0.95, dur: 0.85, vel: 0.4 }]
      },
      {
        id: "m2l1-03",
        caption: "La melodía tiene perfil, clímax y reposo: notas reales en lo fuerte, extrañas en lo débil.",
        narrate: "La melodía de una frase tonal no es una sucesión casual de notas: tiene un perfil, comienza, alcanza un clímax y desciende hacia el reposo. En los tiempos fuertes suelen estar las notas reales del acorde; en los débiles, las notas extrañas.",
        html: `<div class="cap-kicker">La melodía</div>
          <h2 class="cap-h2">Función y estructura de una línea</h2>
          <div class="cap-row center" style="margin-top:10px">
            <svg class="cap-wave" viewBox="0 0 420 90" role="img" aria-label="Arco melódico con clímax">
              <path class="cap-draw" pathLength="1" d="M10 74 C 70 70, 120 58, 170 40 S 250 8, 300 30 S 365 62, 410 70" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
              <line x1="10" y1="76" x2="410" y2="76" stroke="currentColor" stroke-width="1" opacity=".25"/>
            </svg>
          </div>
          <div class="cap-grid three" style="margin-top:10px">
            ${pill("Perfil", "gold")}${pill("Clímax preparado", "red")}${pill("Reposo", "green")}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Los tiempos fuertes llevan <strong>notas reales</strong>; los débiles admiten <strong>notas extrañas</strong> que adornan la línea.</p>`,
        cues: [{ at: 6.0, kind: "seq", notes: ["C5", "E5", "G5", "E5", "C5"], step: 0.42, dur: 0.55, vel: 0.42 }]
      },
      {
        id: "m2l1-04",
        caption: "Célula → inciso → frase → período: unidades formales de complejidad creciente.",
        narrate: "La forma se organiza en unidades cada vez más amplias: la célula es el gesto mínimo con identidad; el inciso la desarrolla en uno o dos compases; la frase presenta una idea completa; y el período reúne dos frases que se responden.",
        html: `<div class="cap-kicker">Unidades formales</div>
          <h2 class="cap-h2">De la célula al período</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Célula", "1–2 tiempos. El gesto mínimo con identidad: un intervalo y un ritmo.", "gold", 0)}
            ${card("Inciso", "1–2 compases. Una célula que se reconoce como pequeña unidad.", "gold", 1)}
            ${card("Frase", "Una idea completa, con principio, desarrollo y cadencia.", "green", 2)}
            ${card("Período", "Dos frases: antecedente y consecuente.", "green", 3)}
          </div>`
      },
      {
        id: "m2l1-05",
        caption: "Escucha dónde pregunta y dónde responde: cadencias, notas largas y cambios de registro separan frases.",
        narrate: "Antes de analizar acordes, escucha la música y pregunta: ¿dónde pregunta y dónde responde? ¿Dónde respira? Las frases suelen separarse por cadencias, por notas largas o por cambios de registro. El ritmo armónico también colabora: se acelera para impulsar y se frena para reposar.",
        html: `<div class="cap-kicker">Escuchar la forma</div>
          <h2 class="cap-h2">Antes de cifrar, respira con la música</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>¿Dónde pregunta?</h3><p>Semicadencias, notas largas, cambios de registro. El antecedente suele quedarse «en el aire».</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>¿Dónde responde?</h3><p>Cadencia en tónica, reposo, estabilidad. El consecuente cierra lo que el antecedente abrió.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px"><strong>Ritmo armónico:</strong> se acelera para impulsar la frase y se frena para reposar en la cadencia.</p>`
      },
      {
        id: "m2l1-06",
        caption: "Un período es una pregunta que se responde: la forma nace del equilibrio entre repetición y cambio.",
        narrate: "En resumen: el período es una pregunta que se responde. El antecedente abre la tensión y el consecuente la resuelve. La forma nace del equilibrio entre lo que se repite y lo que cambia, entre la memoria y la sorpresa.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Pregunta y respuesta</h2>
          <p class="cap-lead" style="margin-top:8px">Antecedente que abre · consecuente que cierra · melodía con perfil y clímax · ritmo armónico que impulsa y reposa.</p>
          <div class="cap-row" style="margin-top:12px">${pill("Período", "gold")}${pill("Frase", "green")}${pill("Melodía", "red")}${pill("Cadencia", "gold")}</div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M2L2 · Cadencias: la puntuación del discurso musical                   */
  /* ---------------------------------------------------------------------- */
  C.m2l2 = {
    id: "m2l2",
    kicker: "Módulo 02",
    title: "Cadencias: la puntuación del discurso musical",
    subtitle: "Perfecta, plagal, semicadencia, rota y las cadencias modales.",
    scenes: [
      {
        id: "m2l2-01",
        caption: "Cadencia = enlace de acordes que produce reposo y define la tonalidad. Conclusivas vs. no conclusivas.",
        narrate: "Una cadencia es el enlace de acordes que produce sensación de reposo y define la tonalidad. Las hay conclusivas, que terminan en tónica fundamental, y no conclusivas, que dejan la música abierta.",
        html: `<div class="cap-kicker">Frase y forma · Cápsula 02</div>
          <h1 class="cap-h1">Cadencias:<br><em>la puntuación</em> del discurso</h1>
          <p class="cap-lead cap-anim" style="--i:1">Cada cadencia indica si la frase cierra, respira, engaña o se queda abierta.</p>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Conclusivas</h3><p>Terminan en <strong>tónica fundamental</strong>: perfecta y plagal.</p></div>
            <div class="cap-card red cap-anim" style="--i:3"><h3>No conclusivas</h3><p>Dejan la armonía abierta o engañan: semicadencia y rota.</p></div>
          </div>`
      },
      {
        id: "m2l2-02",
        caption: "Perfecta D–T: ambos fundamentales, tónica en 8.ª y en tiempo fuerte, sensible resuelta.",
        narrate: "La cadencia perfecta o auténtica enlaza la dominante con la tónica. Para ser conclusiva, ambos acordes deben estar en estado fundamental, la tónica en octava y en tiempo fuerte, y la sensible debe resolver subiendo a la tónica.",
        html: `<div class="cap-kicker">La cadencia perfecta</div>
          <h2 class="cap-h2">D – T: el cierre más firme</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>D · dominante</h3><p>Estado fundamental. La sensible (VII) atrae hacia la tónica.</p></div>
            <div class="cap-card gold cap-anim" style="--i:1"><h3>T · tónica</h3><p>Estado fundamental, con la <strong>fundamental en el soprano</strong> (8.ª) y en tiempo fuerte.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Sensible ↑ tónica", "green")}${pill("Sin inversiones", "gold")}${pill("Tiempo fuerte", "red")}</div>`,
        cues: [{ at: 8.6, kind: "progress", chords: [["G3", "B3", "D4", "G4"], ["C3", "E3", "G3", "C4"]], each: 1.35, dur: 1.2, vel: 0.45 }]
      },
      {
        id: "m2l2-03",
        caption: "S – D (doble retardo 4–3 y 6–5) – D – T: la gran cadencia perfecta, la conclusión más enfática.",
        narrate: "La gran cadencia perfecta añade la subdominante y el doble retardo de la dominante: subdominante, dominante con cuarta y sexta, dominante y tónica. Es la conclusión más enfática del sistema tonal.",
        html: `<div class="cap-col">
          <div class="cap-kicker">La gran cadencia perfecta</div>
          <h2 class="cap-h2">S – D (ret.) – D – T</h2>
          <div style="margin-top:10px">${staffBox(0, "Gran cadencia perfecta en Do mayor")}</div>
          <p class="cap-text" style="margin-top:8px">El <strong>doble retardo</strong> (4.ª y 6.ª sobre Sol) retrasa la tercera y la quinta de la dominante: 4–3 y 6–5.</p>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["F4", "A4", "C5"], l: "S", s: "subdominante" },
          { n: ["G4", "C5", "E5"], l: "D ret.", s: "4–3, 6–5" },
          { n: ["G4", "B4", "D5", "G5"], l: "D", s: "dominante" },
          { n: ["C4", "E4", "G4", "C5"], l: "T", s: "8.ª en el soprano" }
        ] }],
        cues: [{ at: 2.0, kind: "staff", slot: 0, each: 1.35, dur: 1.2, vel: 0.45 }]
      },
      {
        id: "m2l2-04",
        caption: "Plagal S–T: suave y solemne. Semicadencia T/S–D: reposo abierto.",
        narrate: "La cadencia plagal enlaza la subdominante con la tónica: su atracción es menor y suena suave y solemne, por eso se llama también eclesiástica. La semicadencia enlaza la tónica o la subdominante con la dominante: deja un reposo abierto, típico del antecedente.",
        html: `<div class="cap-kicker">Otras dos puntuaciones</div>
          <h2 class="cap-h2">Plagal y semicadencia</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>Plagal · S – T</h3><p><strong>Fa → Do.</strong> Suave y solemne; menos decisiva que la perfecta. Frecuente tras una perfecta o en música religiosa.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Semicadencia · T/S – D</h3><p><strong>Do → Sol</strong> o <strong>Fa → Sol.</strong> Reposo abierto, sin cierre definitivo: la frase queda suspendida.</p></div>
          </div>`,
        cues: [
          { at: 7.0, kind: "progress", chords: [["F3", "A3", "C4", "F4"], ["C3", "E3", "G3", "C4"]], each: 1.2, dur: 1.05, vel: 0.42 },
          { at: 9.6, kind: "progress", chords: [["C3", "E3", "G3", "C4"], ["G3", "B3", "D4"]], each: 1.1, dur: 1.0, vel: 0.4 }
        ]
      },
      {
        id: "m2l2-05",
        caption: "Rota: D7 → TVI (Sol7 → La menor). La dominante engaña y la frase continúa.",
        narrate: "La cadencia rota ocurre cuando después de la dominante suena un acorde distinto de la tónica esperada. El caso más frecuente es dominante séptima a sexto grado: en Do mayor, Sol séptima a La menor. Es un engaño que prolonga la frase.",
        html: `<div class="cap-kicker">La cadencia rota</div>
          <h2 class="cap-h2">D7 → TVI: un engaño que prolonga</h2>
          <div class="cap-row center" style="margin-top:14px">
            <div class="cap-card red cap-anim" style="--i:0;text-align:center;flex:0 1 190px"><div class="cap-big" style="font-size:1.9rem">D7</div><p style="margin-top:4px">Sol–Si–Re–Fa</p></div>
            <div class="cap-big cap-anim" style="--i:1;font-size:1.7rem">→</div>
            <div class="cap-card gold cap-anim" style="--i:2;text-align:center;flex:0 1 190px"><div class="cap-big" style="font-size:1.9rem">TVI</div><p style="margin-top:4px">La–Do–Mi</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:12px">La sensible <strong>Si sube a Do</strong> (tercera de La menor): la resolución es regular, pero la tónica esperada no llega.</p>`,
        cues: [{ at: 6.6, kind: "progress", chords: [["G3", "B3", "D4", "F4"], ["A3", "C4", "E4", "A4"]], each: 1.4, dur: 1.25, vel: 0.42 }]
      },
      {
        id: "m2l2-06",
        caption: "Cadencias modales: frigia s–D (Re m → Mi M en La menor) · dórica S–t · eólica d–t.",
        narrate: "En modo menor, Lárez estudia tres giros modales: la cadencia frigia, con subdominante menor y dominante mayor, como Re menor a Mi mayor en La menor; la dórica, con subdominante mayor y tónica menor; y la eólica, con dominante menor y tónica menor.",
        html: `<div class="cap-kicker">Cadencias modales</div>
          <h2 class="cap-h2">Tres giros del modo menor</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Frigia · s – D</h3><p>Subdominante menor → dominante mayor.<br><strong>En La menor: Re m → Mi M.</strong></p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Dórica · S – t</h3><p>Subdominante mayor → tónica menor, gracias a la <strong>sexta dórica</strong>.</p></div>
            <div class="cap-card cap-anim" style="--i:2"><h3>Eólica · d – t</h3><p>Dominante menor → tónica menor: el VII natural tiende a bajar al VI.</p></div>
          </div>`,
        cues: [{ at: 6.0, kind: "progress", chords: [["D3", "F3", "A3"], ["E3", "G#3", "B3"]], each: 1.3, dur: 1.15, vel: 0.42 }]
      },
      {
        id: "m2l2-07",
        caption: "Perfecta cierra · plagal serena · semicadencia pregunta · rota engaña.",
        narrate: "Cada cadencia es una puntuación: la perfecta cierra con fuerza; la plagal cierra con serenidad; la semicadencia deja una pregunta; la rota engaña y prolonga el discurso. Y la gran cadencia perfecta combina subdominante, doble retardo, dominante y tónica.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">La puntuación de la frase</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Perfecta", "D–T. Cierra con fuerza.", "gold", 0)}
            ${card("Plagal", "S–T. Suave y solemne.", "green", 1)}
            ${card("Semicadencia", "T/S–D. Pregunta abierta.", "red", 2)}
            ${card("Rota", "D7–TVI. Engaña y prolonga.", "gold", 3)}
          </div>`,
        cues: [{ at: 5.2, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M2L3 · Armonización de melodías                                        */
  /* ---------------------------------------------------------------------- */
  C.m2l3 = {
    id: "m2l3",
    kicker: "Módulo 02",
    title: "Armonización de melodías",
    subtitle: "De la melodía a la armonización a cuatro voces: reglas, bajo y revisión.",
    scenes: [
      {
        id: "m2l3-01",
        caption: "Armonizar una melodía es decidir qué función corresponde a cada nota.",
        narrate: "Armonizar una melodía es decidir qué función corresponde a cada nota. En una melodía tonal, una misma nota puede pertenecer a varias funciones; el contexto, la métrica y la dirección melódica ayudan a elegir.",
        html: `<div class="cap-kicker">Frase y forma · Cápsula 03</div>
          <h1 class="cap-h1">Armonización<br><em>de melodías</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Cada nota de la melodía puede pertenecer a varias funciones. El contexto decide.</p>
          <div class="cap-row" style="margin-top:14px">${pill("Melodía", "gold")}${pill("Notas fuertes", "green")}${pill("Función", "red")}${pill("Cadencias", "gold")}</div>`
      },
      {
        id: "m2l3-02",
        caption: "Do: T o S · Re: S o D · Sol: D o T. En nivel inicial: Mi→T, Fa→S, La→S, Si→D (sensible).",
        narrate: "Una misma nota puede pertenecer a varias funciones: Do puede ser tónica o quinta de Fa; Re, sexta de Fa o quinta de Sol; Sol, dominante o quinta de Do. En el nivel inicial, Mi se armoniza con tónica, Fa con subdominante, La con subdominante y Si con dominante, porque es la sensible y debe resolver en Do.",
        html: `<div class="cap-kicker">Qué función puede cumplir cada nota</div>
          <h2 class="cap-h2">Notas ambiguas y notas claras</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Do</h3><p><strong>T</strong> como fundamental · <strong>S</strong> como quinta de Fa.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Re</h3><p><strong>S</strong> como sexta de Fa · <strong>D</strong> como quinta de Sol. Preferible S al inicio; D cerca de cadencias.</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>Sol</h3><p><strong>D</strong> como fundamental · <strong>T</strong> como quinta de Do. Decide la dirección.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Mi → T (3.ª)", "gold")}${pill("Fa → S", "green")}${pill("La → S", "green")}${pill("Si → D (sensible)", "red")}</div>`,
        cues: [{ at: 8.5, kind: "progress", chords: [["C3", "E3", "G3"], ["F3", "A3", "C4"], ["G3", "B3", "D4"], ["C3", "E3", "G3"]], each: 1.05, dur: 0.92, vel: 0.36 }]
      },
      {
        id: "m2l3-03",
        caption: "T al inicio y al final · D con T · repetición: cambia función · salto: cambia posición · evita la síncopa armónica.",
        narrate: "Las reglas iniciales de Lárez: primera y última nota, tónica, la última en estado fundamental; la dominante solo se enlaza con la tónica; si se repite la tónica o la dominante, cambia la función; si la melodía salta entre notas de un mismo acorde, cambia la posición; y evita repetir en tiempo fuerte el acorde del tiempo débil anterior.",
        html: `<div class="cap-kicker">Reglas iniciales de Lárez</div>
          <h2 class="cap-h2">Comenzar a armonizar</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1 · Extremos", "Primera y última nota: <strong>tónica</strong>. La última, en estado fundamental.", "gold", 0)}
            ${card("2 · Dominante", "La <strong>D</strong> solo se enlaza con <strong>T</strong>; la sensible resuelve en Do.", "red", 1)}
            ${card("3 · Repetición", "Si se repite <strong>I</strong> o <strong>V</strong>, cambia la función.", "green", 2)}
            ${card("4 · Salto", "Si la melodía salta entre notas del mismo acorde, cambia la <strong>posición</strong>.", "green", 3)}
            ${card("5 · Ritmo", "Evita repetir en tiempo fuerte el acorde del tiempo débil anterior.", "red", 4)}
            ${card("6 · Cadencias", "Señala las cadencias antes de rellenar las voces internas.", "gold", 5)}
          </div>`
      },
      {
        id: "m2l3-04",
        caption: "Graves → disposición cerrada; agudos → abierta. Entre Sol4 y Re5, cualquiera.",
        narrate: "La posición de la melodía en la escala y su registro orientan la disposición: las notas graves piden disposición cerrada; las agudas, abierta. Entre Sol y Re puede usarse cualquiera de las dos. Y recuerda que la melodía no tiene que estar siempre en el soprano.",
        html: `<div class="cap-kicker">Registro y disposición</div>
          <h2 class="cap-h2">La melodía orienta la disposición</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Notas graves</h3><p>Por debajo de Sol central: mejor <strong>disposición cerrada</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Notas agudas</h3><p>Por encima de Re agudo: preferentemente <strong>disposición abierta</strong>.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">Entre <strong>Sol4 y Re5</strong> puede usarse cualquiera. Si el soprano salta entre notas de un mismo acorde, cambia la disposición o la posición.</p>`
      },
      {
        id: "m2l3-05",
        caption: "Do–La–Sol–Fa–Mi–Re–Do: T–S–T–S–T–D–T. El Re pertenece a la dominante y prepara la cadencia.",
        narrate: "Escucha esta melodía en Do mayor: Do, La, Sol, Fa, Mi, Re, Do. La armonía la sostiene con tónica, subdominante, tónica, subdominante, tónica, dominante y tónica. Fíjate en el Re: pertenece a la dominante y prepara la cadencia perfecta.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Do–La–Sol–Fa–Mi–Re–Do</h2>
          <div style="margin-top:10px">${staffBox(0, "Armonización de una melodía en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("T", "gold")}${pill("S", "green")}${pill("T", "gold")}${pill("S", "green")}${pill("T", "gold")}${pill("D", "red")}${pill("T", "gold")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C5"], l: "T", s: "Do" }, { n: ["A4"], l: "S", s: "La" }, { n: ["G4"], l: "T", s: "Sol" },
          { n: ["F4"], l: "S", s: "Fa" }, { n: ["E4"], l: "T", s: "Mi" }, { n: ["D4"], l: "D", s: "Re" }, { n: ["C4"], l: "T", s: "Do" }
        ] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, each: 1.05, dur: 0.9, vel: 0.45 }]
      },
      {
        id: "m2l3-06",
        caption: "T6 y el 6/4 cadencial permiten un bajo fluido: Do–Mi–Fa–Sol–Sol–Do.",
        narrate: "La primera inversión permite que el bajo camine por grado conjunto. Mira este bajo: Do, Mi, Fa, Sol, Sol, Do. La tónica en primera inversión sube el bajo de Do a Mi; luego vienen Fa y Sol; el seis cuatro cadencial retrasa la dominante y la cadencia cierra en tónica.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Un bajo que camina</div>
          <h2 class="cap-h2">T6 y 6/4 cadencial</h2>
          <div style="margin-top:10px">${staffBox(0, "Armonización con primera inversión: bajo fluido")}</div>
          <p class="cap-text" style="margin-top:8px">Bajo: <strong>Do–Mi–Fa–Sol–Sol–Do</strong> · T–T6–S–D6/4–D–T.</p>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "Do" },
          { n: ["E3", "G3", "C4", "E4"], l: "T6", s: "Do/Mi" },
          { n: ["F3", "A3", "C4", "F4"], l: "S", s: "Fa" },
          { n: ["G3", "C4", "E4", "G4"], l: "D 6/4", s: "cadencial" },
          { n: ["G3", "B3", "D4", "G4"], l: "D", s: "Sol" },
          { n: ["C3", "C3", "E3", "G3"], l: "T", s: "incompleta" }
        ] }],
        cues: [{ at: 2.0, kind: "staff", slot: 0, each: 1.25, dur: 1.1, vel: 0.44 }]
      },
      {
        id: "m2l3-07",
        caption: "Método: melodía → cadencias → bajo → voces internas → revisión. No hay una única solución correcta.",
        narrate: "El método: analiza la melodía y sus notas fuertes; planifica las cadencias antes de rellenar las voces; construye un bajo fluido, usando inversiones cuando convenga; completa las voces internas y revisa las reglas. No hay una única solución correcta: hay soluciones bien conducidas.",
        html: `<div class="cap-kicker">Pasos para armonizar</div>
          <h2 class="cap-h2">De la melodía a las cuatro voces</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("1 · Melodía", "Señala notas fuertes, grado y posibles funciones.", "gold", 0)}
            ${card("2 · Cadencias", "Decide dónde abre y dónde cierra la frase.", "gold", 1)}
            ${card("3 · Bajo", "Construye una línea fluida; usa inversiones si ayuda.", "green", 2)}
            ${card("4 · Revisa", "Voces internas, duplicaciones, paralelas, sensible y síncopa.", "green", 3)}
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:10px">No hay una única solución correcta: hay <strong>soluciones bien conducidas</strong>.</p>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.7, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M2L4 · El análisis armónico y la estructura de la frase                */
  /* ---------------------------------------------------------------------- */
  C.m2l4 = {
    id: "m2l4",
    kicker: "Módulo 02",
    title: "El análisis armónico y la estructura de la frase",
    subtitle: "Un método en siete pasos, cifrados y problemas del análisis.",
    scenes: [
      {
        id: "m2l4-01",
        caption: "Analizar es explicar: lo que se ve, lo que se deduce y lo que se interpreta.",
        narrate: "Analizar una frase tonal es explicar cómo funciona. Un buen análisis distingue capas: lo que se ve en la partitura, notas, cifras y cadencias; lo que se deduce, como la función, la tonalidad y la forma; y lo que se interpreta, como el efecto expresivo.",
        html: `<div class="cap-kicker">Frase y forma · Cápsula 04</div>
          <h1 class="cap-h1">Análisis armónico<br><em>y estructura</em> de la frase</h1>
          <div class="cap-grid three" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Lo que se ve</h3><p>Notas, cifras, cadencias, textura.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Lo que se deduce</h3><p>Función, tonalidad, forma, proceso.</p></div>
            <div class="cap-card red cap-anim" style="--i:3"><h3>Lo que se interpreta</h3><p>Efecto expresivo, intención, carácter.</p></div>
          </div>`
      },
      {
        id: "m2l4-02",
        caption: "Método: escuchar → delimitar → tonalidad → cifrar → analizar acordes → voces → interpretar.",
        narrate: "El método en siete pasos: primero escucha y describe la textura, el carácter y el tempo; delimita frases y cadencias; determina la tonalidad con la armadura y las cadencias; segmenta la armonía y elige un cifrado; analiza cada acorde; revisa la conducción de voces; y por último interpreta, relacionando los hallazgos con la forma y la expresión.",
        html: `<div class="cap-kicker">Método en siete pasos</div>
          <h2 class="cap-h2">Del oído al comentario</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("1 · Escucha", "Textura, carácter, tempo, instrumentos.", "gold", 0)}
            ${card("2 · Delimita", "Frases, semifrases, período y cadencias.", "gold", 1)}
            ${card("3 · Tonalidad", "Armadura, cadencias, alteraciones, dominantes.", "gold", 2)}
            ${card("4 · Cifra", "Segmenta el ritmo armónico y elige un cifrado coherente.", "green", 3)}
            ${card("5 · Acordes", "Función, estado, duplicaciones, notas extrañas.", "green", 4)}
            ${card("6 · Voces", "Movimientos, paralelas, líneas del bajo y del soprano.", "green", 5)}
            ${card("7 · Interpreta", "Relaciona los hallazgos con la forma y la expresión.", "red", 6)}
          </div>`
      },
      {
        id: "m2l4-03",
        caption: "Romano (Piston): I, ii, V7, vi. Funcional (Lárez): T, S, D, SII, D7. Bajo cifrado: 5/3, 6, 7, 2.",
        narrate: "Elige un cifrado coherente: el romano de Piston usa mayúsculas y minúsculas para la cualidad y cifras para las inversiones; el funcional de Lárez responde por funciones, tónica, subdominante y dominante; el bajo cifrado indica los intervalos sobre el bajo. Los tres describen la misma música.",
        html: `<div class="cap-kicker">Elegir el cifrado</div>
          <h2 class="cap-h2">Tres maneras de nombrar lo mismo</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Romano · Piston</h3><p>Grados: <strong>I · ii · V7 · vi</strong>. Mayúsculas para mayor/aumentado; minúsculas para menor/disminuido.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Funcional · Lárez</h3><p>Funciones: <strong>T · S · D · SII · D7</strong>. Responde por el papel dentro de la tonalidad.</p></div>
            <div class="cap-card cap-anim" style="--i:2"><h3>Bajo cifrado</h3><p>Intervalos sobre el bajo: <strong>5/3 · 6 · 7 · 2</strong>. Describe la disposición.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">No mezcles sistemas sin necesidad: <strong>elige uno y sé coherente</strong>.</p>`
      },
      {
        id: "m2l4-04",
        caption: "T–T6–S–SII–D7–T–T6/4–D7–T: cadencia interna que confirma Do y gran cadencia perfecta final.",
        narrate: "Mira esta frase modelo en Do mayor, con nueve acordes: tónica, tónica en primera inversión, subdominante, segundo grado, dominante séptima y tónica. Esa cadencia interna confirma Do; después vienen tónica seis cuatro, dominante séptima y tónica: la gran cadencia perfecta que cierra la frase.",
        html: `<div class="cap-kicker">Frase modelo</div>
          <h2 class="cap-h2">Nueve acordes en Do mayor</h2>
          <div class="cap-row center" style="margin-top:14px">
            ${pill("T", "gold")}${pill("T6", "gold")}${pill("S", "green")}${pill("SII", "green")}${pill("D7", "red")}${pill("T", "gold")}
          </div>
          <div class="cap-row center" style="margin-top:8px">
            ${pill("T6/4", "red")}${pill("D7", "red")}${pill("T", "gold")}
          </div>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Cadencia interna</h3><p><strong>D7 → T</strong> en el centro: confirma la tonalidad de Do mayor.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Cierre</h3><p><strong>T6/4 → D7 → T:</strong> la gran cadencia perfecta que cierra la frase.</p></div>
          </div>`,
        cues: [{ at: 5.2, kind: "progress", chords: [["C3", "E3", "G3", "C4"], ["E3", "G3", "C4", "E4"], ["F3", "A3", "C4", "F4"], ["D3", "F3", "A3", "D4"], ["G3", "B3", "D4", "F4"], ["C3", "E3", "G3", "C4"], ["G2", "C3", "E3", "G3"], ["G2", "B2", "D3", "F3"], ["C3", "E3", "G3", "C4"]], each: 0.82, dur: 0.76, vel: 0.38 }]
      },
      {
        id: "m2l4-05",
        caption: "Métrica, duración, preparación y resolución deciden si una nota es extraña o real. Una alteración no es modulación sin confirmación cadencial.",
        narrate: "Piston advierte de las dificultades del análisis: un mismo acorde puede interpretarse de varias maneras; una nota extraña frente a una nota real se decide por métrica, duración, preparación y resolución; y una alteración no es todavía una modulación si no hay confirmación cadencial. Ante la duda, justifica tu decisión.",
        html: `<div class="cap-kicker">Problemas del análisis</div>
          <h2 class="cap-h2">Decisiones que hay que argumentar</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Acordes ambiguos</h3><p>Un mismo conjunto de notas puede tener varias lecturas según el contexto: por ejemplo, una séptima disminuida.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>¿Extraña o real?</h3><p>Deciden la <strong>métrica</strong>, la <strong>duración</strong>, la <strong>preparación</strong> y la <strong>resolución</strong>.</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>Alteración ≠ modulación</h3><p>Busca la <strong>confirmación cadencial</strong> antes de hablar de cambio de tonalidad.</p></div>
          </div>`
      },
      {
        id: "m2l4-06",
        caption: "Analizar es explicar y argumentar: forma, tonalidad, armonía, voces e interpretación.",
        narrate: "Recuerda: analizar no es solo poner etiquetas. Es explicar cómo la armonía, la melodía, el ritmo y la textura construyen la forma. Un buen análisis argumenta sus decisiones y distingue sus capas.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Analizar es explicar</h2>
          <p class="cap-lead" style="margin-top:8px">Forma → tonalidad → armonía → voces → interpretación. Cada afirmación del análisis debería poder justificarse con la partitura y con el oído.</p>
          <div class="cap-row" style="margin-top:12px">${pill("Forma", "gold")}${pill("Tonalidad", "gold")}${pill("Armonía", "green")}${pill("Voces", "green")}${pill("Interpretación", "red")}</div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M2L5 · Construcción de melodías: motivo, contorno, clímax y ritmo      */
  /* ---------------------------------------------------------------------- */
  C.m2l5 = {
    id: "m2l5",
    kicker: "Módulo 02",
    title: "Construcción de melodías: motivo, contorno, clímax y ritmo",
    subtitle: "Cómo nace una melodía: motivo, contorno, registro, clímax, ritmo y texto.",
    scenes: [
      {
        id: "m2l5-01",
        caption: "Una melodía nace de un motivo: una idea breve con intervalos, ritmo y gesto expresivo.",
        narrate: "Una melodía suele comenzar con un motivo, una idea básica de uno o dos compases. Ese material contiene intervalos, ritmo y un gesto expresivo; la melodía crece cuando el motivo se repite, se varía, se amplía o se contrasta.",
        html: `<div class="cap-kicker">Frase y forma · Cápsula 05</div>
          <h1 class="cap-h1">Construcción<br><em>de melodías</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Del motivo al arco melódico: contorno, registro, clímax, ritmo y texto.</p>
          <div class="cap-row center" style="margin-top:16px">
            ${pill("Mi", "gold")}${pill("→", "")}${pill("Sol", "gold")}${pill("→", "")}${pill("Do", "green")}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Un motivo de tres notas ya contiene intervalos, ritmo y una dirección.</p>`,
        cues: [{ at: 5.2, kind: "seq", notes: ["E4", "G4", "C5"], step: 0.5, dur: 0.7, vel: 0.45 }]
      },
      {
        id: "m2l5-02",
        caption: "Contornos: arco (sube y baja), onda (altibajos), descenso (caída) y escalera (alturas crecientes).",
        narrate: "El contorno es el dibujo de la melodía en el tiempo. El arco asciende hacia un punto y desciende; la onda alterna subidas y bajadas; el descenso cae hacia la relajación; y las terrazas o escalones repiten el gesto en alturas cada vez mayores.",
        html: `<div class="cap-kicker">El contorno melódico</div>
          <h2 class="cap-h2">El dibujo de la línea</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Arco", "Sube hacia un punto y baja. Expresivo y amplio.", "gold", 0)}
            ${card("Onda", "Altibajos suaves. Lírico, conversacional.", "green", 1)}
            ${card("Descenso", "De agudo a grave. Relajación o lamento.", "red", 2)}
            ${card("Escalera", "El gesto se repite en alturas crecientes. Tensión e impulso.", "gold", 3)}
          </div>`
      },
      {
        id: "m2l5-03",
        caption: "El clímax se prepara y suele situarse hacia los dos tercios de la frase.",
        narrate: "El registro y el clímax dan dirección a la melodía. El clímax es el punto más alto; suele situarse hacia los dos tercios de la frase. Prepáralo con un ascenso y reserva espacio para el descenso posterior.",
        html: `<div class="cap-kicker">Registro y clímax</div>
          <h2 class="cap-h2">Un punto alto que hay que preparar</h2>
          <div class="cap-row center" style="margin-top:8px">
            <svg class="cap-wave" viewBox="0 0 420 100" role="img" aria-label="Curva melódica con clímax a dos tercios">
              <path class="cap-draw" pathLength="1" d="M12 82 C 80 76, 130 64, 180 46 S 265 12, 320 30 S 378 68, 408 80" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
              <line x1="270" y1="16" x2="270" y2="90" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity=".45"/>
              <circle cx="270" cy="16" r="4" fill="currentColor"/>
            </svg>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:8px">El clímax corona el ascenso; el descenso posterior devuelve la línea al reposo.</p>`
      },
      {
        id: "m2l5-04",
        caption: "Ritmo, texto y armonía: figuras largas sosiegan; corcheas y síncopas mueven; las notas importantes coinciden con lo fuerte y con la prosodia.",
        narrate: "El ritmo da carácter: figuras largas crean sosiego; corcheas y síncopas, movimiento; la anacrusa impulsa el inicio. Si hay texto, las notas importantes deben coincidir con las sílabas fuertes; y la melodía debe encajar con la armonía y con el ritmo armónico.",
        html: `<div class="cap-kicker">Ritmo, texto y armonía</div>
          <h2 class="cap-h2">La melodía respira con todo</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Ritmo", "Figuras largas = sosiego. Corcheas y síncopas = movimiento. La anacrusa impulsa el inicio.", "gold", 0)}
            ${card("Texto", "Las notas importantes coinciden con las sílabas fuertes y respetan la prosodia.", "green", 1)}
            ${card("Armonía", "Las notas importantes deben encajar con los acordes; melodía y ritmo armónico se complementan.", "red", 2)}
          </div>`
      },
      {
        id: "m2l5-05",
        caption: "Arco en Do mayor: Mi–Sol–Do–Mi (clímax) y descenso hasta Do.",
        narrate: "Escucha este arco melódico en Do mayor: Mi, Sol, Do, Mi, y el clímax en Mi agudo; después desciende Do, Si, La, Sol y cierra en Do. Observa cómo los saltos iniciales se compensan con el descenso por grados.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Un arco melódico en Do mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "Arco melódico en Do mayor (4/4, dos compases)")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Mi–Sol–Do–Mi: ascenso al clímax", "gold")}${pill("Re–Do–Si–La–Sol: descenso", "green")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, time: [4, 4], barLabels: ["1", "2"], events: [
          { n: ["E4"], d: 1 }, { n: ["G4"], d: 1 }, { n: ["C5"], d: 1 }, { n: ["E5"], d: 1 },
          { n: ["D5"], d: 0.5 }, { n: ["C5"], d: 0.5 }, { n: ["B4"], d: 1 },
          { n: ["A4"], d: 0.5 }, { n: ["G4"], d: 0.5 }, { n: ["C5"], d: 1 }
        ] }],
        cues: [{ at: 2.0, kind: "staff", slot: 0, beat: 0.42, vel: 0.45 }]
      },
      {
        id: "m2l5-06",
        caption: "Canta tu melodía: si no se recuerda o no se puede respirar, simplifica.",
        narrate: "Si no puedes cantar tu melodía, probablemente sea demasiado difícil de recordar. Cántala sin instrumento: si los saltos son incómodos, simplifícalos; si no sabes dónde respirar, añade silencios o alarga el final. Una buena melodía se recuerda y se canta.",
        html: `<div class="cap-kicker">Consejo de escritura</div>
          <h2 class="cap-h2">Canta antes de escribir</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Cántala", "Si no puedes cantarla, es difícil de recordar.", "gold", 0)}
            ${card("Simplifica", "Si los saltos son incómodos, redúcelos o compénsalos.", "green", 1)}
            ${card("Respira", "Si no sabes dónde respirar, añade silencios o alarga el final.", "gold", 2)}
          </div>`,
        cues: [{ at: 5.0, kind: "seq", notes: ["E4", "G4", "C5", "E5", "C5"], step: 0.42, dur: 0.55, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M2L6 · Ampliar y transformar la frase                                  */
  /* ---------------------------------------------------------------------- */
  C.m2l6 = {
    id: "m2l6",
    kicker: "Módulo 02",
    title: "Ampliar y transformar la frase",
    subtitle: "Repetición, variante, secuencia, contracción, dilatación y cadencia evitada.",
    scenes: [
      {
        id: "m2l6-01",
        caption: "Repetición literal refuerza la memoria; la variante cambia un detalle; la secuencia traslada el modelo a otra altura.",
        narrate: "Una frase puede crecer transformando su material. La repetición literal refuerza la memoria, pero puede volverse monótona; la variante cambia un detalle y mantiene la continuidad; la secuencia traslada el modelo a otra altura y genera impulso.",
        html: `<div class="cap-kicker">Frase y forma · Cápsula 06</div>
          <h1 class="cap-h1">Ampliar y transformar<br><em>la frase</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Repetición, variante, secuencia, contracción, dilatación y cadencia evitada.</p>
          <div class="cap-grid three" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Repetición</h3><p>a – a. Refuerza la memoria, pero puede volverse monótona.</p></div>
            <div class="cap-card green cap-anim" style="--i:3"><h3>Variante</h3><p>a – a'. Cambia un detalle: final, armonía, registro o ritmo.</p></div>
            <div class="cap-card red cap-anim" style="--i:4"><h3>Secuencia</h3><p>Modelo – copia en otra altura. Genera impulso y desarrollo.</p></div>
          </div>`
      },
      {
        id: "m2l6-02",
        caption: "Contracción: reduce la extensión. Dilatación: la alarga. Elisión e interpolación suprimen o insertan material.",
        narrate: "La frase puede romper la simetría: la contracción reduce su extensión y aporta agilidad; la dilatación o ampliación la alarga y crea expansión o tensión. La elisión suprime material y la interpolación lo inserta.",
        html: `<div class="cap-kicker">Romper la simetría</div>
          <h2 class="cap-h2">Contraer, dilatar, elidir, interpolar</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>Contracción</h3><p>Se reduce la extensión: una frase de 8 compases queda en 4. Más <strong>agilidad</strong> y urgencia.</p></div>
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Dilatación o ampliación</h3><p>Se alarga la frase: 8 → 12 compases. <strong>Expansión</strong> lírica o tensión.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Elisión</h3><p>Se suprime un fragmento esperado: la música «salta» y gana concisión.</p></div>
            <div class="cap-card green cap-anim" style="--i:3"><h3>Interpolación</h3><p>Se inserta material nuevo entre dos ideas: un contraste, un comentario.</p></div>
          </div>`
      },
      {
        id: "m2l6-03",
        caption: "Cadencia evitada: la progresión llega al punto esperado y se desvía (V7 → VI en lugar de I).",
        narrate: "La cadencia es un motor de ampliación. En la cadencia evitada, la progresión llega al punto en que esperaríamos la tónica, pero se desvía: por ejemplo, la dominante séptima resuelve en el sexto grado. El oyente siente que falta algo y la frase continúa.",
        html: `<div class="cap-kicker">La cadencia como motor</div>
          <h2 class="cap-h2">Cadencia evitada</h2>
          <div class="cap-row center" style="margin-top:14px">
            <div class="cap-card red cap-anim" style="--i:0;text-align:center;flex:0 1 160px"><div class="cap-big" style="font-size:1.8rem">V7</div><p style="margin-top:4px">Sol–Si–Re–Fa</p></div>
            <div class="cap-big cap-anim" style="--i:1;font-size:1.6rem">→</div>
            <div class="cap-card gold cap-anim" style="--i:2;text-align:center;flex:0 1 170px"><div class="cap-big" style="font-size:1.8rem">VI</div><p style="margin-top:4px">La–Do–Mi</p></div>
            <div class="cap-big cap-anim" style="--i:3;font-size:1.4rem">≠ I</div>
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:12px">El oyente esperaba Do; suena La menor. Esa expectativa frustrada <strong>prolonga la frase</strong>.</p>`,
        cues: [{ at: 6.8, kind: "progress", chords: [["G3", "B3", "D4", "F4"], ["A3", "C4", "E4", "A4"]], each: 1.35, dur: 1.2, vel: 0.42 }]
      },
      {
        id: "m2l6-04",
        caption: "T–S–D7–TVI (cadencia evitada) – S–D7–T: «otra vez» y cierre definitivo.",
        narrate: "Escucha esta frase ampliada: tónica, subdominante, dominante séptima y, en lugar de tónica, sexto grado: la cadencia evitada. Después repite el gesto cadencial, subdominante y dominante séptima, y cierra en tónica. Es la técnica del otra vez.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Cadencia evitada y «otra vez»</h2>
          <div style="margin-top:10px">${staffBox(0, "Frase ampliada: I–IV–V7–VI–IV–V7–I")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("I", "gold")}${pill("IV", "green")}${pill("V7", "red")}${pill("VI", "gold")}${pill("IV", "green")}${pill("V7", "red")}${pill("I", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "inicio" },
          { n: ["F3", "A3", "C4", "F4"], l: "IV", s: "subdominante" },
          { n: ["G2", "B3", "D4", "F4"], l: "V7", s: "dominante" },
          { n: ["A2", "E3", "C4", "A4"], l: "VI", s: "cadencia evitada" },
          { n: ["F3", "A3", "C4", "F4"], l: "IV", s: "«otra vez»" },
          { n: ["G2", "B3", "D4", "F4"], l: "V7", s: "dominante" },
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "cierre definitivo" }
        ] }],
        cues: [{ at: 2.0, kind: "staff", slot: 0, each: 1.15, dur: 1.0, vel: 0.44 }]
      },
      {
        id: "m2l6-05",
        caption: "Cada compás añadido debe tener una intención: si al quitarlo no se pierde nada, sobra.",
        narrate: "Ampliar una frase no es rellenar con notas. Cada compás añadido debe cumplir una función: preparar el clímax, aplazar el cierre, crear contraste o dar espacio a un motivo. Si al quitar la ampliación la frase no pierde nada, sobra.",
        html: `<div class="cap-kicker">Ampliar con intención</div>
          <h2 class="cap-h2">Cada compás tiene que ganarse su lugar</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Preparar", "Preparar el clímax o el contraste.", "gold", 0)}
            ${card("Aplazar", "Aplazar el cierre con una cadencia evitada.", "red", 1)}
            ${card("Contrastar", "Crear contraste con un motivo nuevo.", "green", 2)}
            ${card("Dar espacio", "Dar aire a un motivo importante.", "gold", 3)}
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:10px"><strong>Prueba:</strong> quita la ampliación. Si la frase no pierde nada, sobra.</p>`
      },
      {
        id: "m2l6-06",
        caption: "Repetición afirma · variante renueva · secuencia impulsa · cadencia evitada aplaza el final.",
        narrate: "En resumen: la repetición afirma, la variante renueva, la secuencia impulsa y la cadencia evitada aplaza el final. La ampliación es un recurso expresivo, no un relleno.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">La frase respira</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Repetición", "Afirma. a – a.", "gold", 0)}
            ${card("Variante", "Renueva. a – a'.", "green", 1)}
            ${card("Secuencia", "Impulsa en otra altura.", "gold", 2)}
            ${card("Cadencia evitada", "Aplaza el final. «Otra vez».", "red", 3)}
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M3L1 · Escalas variantes: mayor armónica, menor dórica y eólica         */
  /* ---------------------------------------------------------------------- */
  C.m3l1 = {
    id: "m3l1", kicker: "Módulo 03",
    title: "Escalas variantes: mayor armónica, menor dórica y eólica",
    subtitle: "Tres escalas, tres colores; tríadas homónimas y cadencias modales.",
    scenes: [
      {
        id: "m3l1-01",
        caption: "Tres escalas variantes: mayor armónica (VI♭), menor dórica (VI♯–VII♯) y eólica (natural).",
        narrate: "Cambiar un solo grado de la escala transforma el color de la tonalidad y hace aparecer nuevos acordes. Lárez estudia tres escalas variantes: la mayor armónica, con el sexto grado rebajado; la menor dórica, con sexto y séptimo elevados; y la menor eólica, natural y sin sensible.",
        html: `<div class="cap-kicker">Expansión del modo · Cápsula 01</div>
          <h1 class="cap-h1">Escalas variantes:<br><em>tres colores</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Cambiar un grado cambia el color de la tonalidad y hace aparecer nuevas tríadas.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Mayor armónica", "<strong>VI♭.</strong> La subdominante se vuelve menor: s.", "gold", 2)}
            ${card("Menor dórica", "<strong>VI♯ y VII♯.</strong> Escala menor melódica: S y D mayores.", "green", 3)}
            ${card("Menor eólica", "La menor natural, <strong>sin sensible</strong>: d menor.", "red", 4)}
          </div>`
      },
      {
        id: "m3l1-02",
        caption: "Do mayor armónica: Do–Re–Mi–Fa–Sol–La♭–Si–Do. Aparece s (Fa–La♭–Do) y la 2.ª aumentada La♭–Si.",
        narrate: "En la mayor armónica, el sexto grado baja: Do, Re, Mi, Fa, Sol, La bemol, Si, Do. La subdominante se vuelve menor: Fa, La bemol, Do. Y entre La bemol y Si aparece una segunda aumentada que hay que tratar con cuidado.",
        html: `<div class="cap-kicker">Escala mayor armónica</div>
          <h2 class="cap-h2">Do mayor con el VI rebajado</h2>
          <div style="margin-top:12px">
            ${scale([{ deg: "I", note: "Do", sub: "T" }, { deg: "II", note: "Re", sub: "SII" }, { deg: "III", note: "Mi", sub: "DIII" }, { deg: "IV", note: "Fa", sub: "s" }, { deg: "V", note: "Sol", sub: "D" }, { deg: "VI", note: "La♭", sub: "VI♭", cls: "warn" }, { deg: "VII", note: "Si", sub: "sensible" }, { deg: "I", note: "Do", sub: "T" }])}
          </div>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:8"><h3>Subdominante menor</h3><p><strong>Fa–La♭–Do</strong> (s): la tercera baja de La a La♭ y el color se vuelve más grave.</p></div>
            <div class="cap-card red cap-anim" style="--i:9"><h3>2.ª aumentada</h3><p>Entre <strong>La♭ y Si</strong> hay tres semitonos: una distancia a tratar con cuidado.</p></div>
          </div>`,
        cues: [{ at: 8.4, kind: "seq", notes: ["C4", "D4", "E4", "F4", "G4", "Ab4", "B4", "C5"], step: 0.28, dur: 0.42, vel: 0.42 }]
      },
      {
        id: "m3l1-03",
        caption: "Tríadas homónimas: S→s (La→La♭) y D→d (Si→Si♭), cambiando la 3.ª en la misma voz.",
        narrate: "Llamamos tríadas homónimas a las que se construyen sobre el mismo grado pero en modos distintos. Fa mayor y Fa menor comparten bajo y quinta: la tercera baja de La a La bemol en la misma voz. Sol mayor y Sol menor: el Si baja a Si bemol. Si el semitono cambiara de voz, sería una falsa relación cromática.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Acordes homónimos</div>
          <h2 class="cap-h2">Mismo grado, distinto modo</h2>
          <div style="margin-top:10px">${staffBox(0, "Tríadas homónimas en Do: S→s y D→d")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("S → s: La → La♭", "gold")}${pill("D → d: Si → Si♭", "red")}${pill("Siempre en la misma voz", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["F3", "A3", "C4"], l: "S", s: "Fa–La–Do" },
          { n: ["F3", "Ab3", "C4"], l: "s", s: "La→La♭" },
          { n: ["G3", "B3", "D4"], l: "D", s: "Sol–Si–Re" },
          { n: ["G3", "Bb3", "D4"], l: "d", s: "Si→Si♭" }
        ] }],
        cues: [{ at: 2.0, kind: "staff", slot: 0, each: 1.35, dur: 1.2, vel: 0.43 }]
      },
      {
        id: "m3l1-04",
        caption: "Dórica de Lárez: VI♯–VII♯ → S y D mayores (S–t). Eólica: natural, d menor, sin función dominante.",
        narrate: "En la menor dórica de Lárez, sexto y séptimo grados suben: aparecen subdominante y dominante mayores y permite la cadencia dórica, subdominante mayor a tónica menor. La eólica es la natural, sin sensible: su dominante es menor y el séptimo grado natural no cumple función dominante. No confundas esta dórica con el modo dórico medieval.",
        html: `<div class="cap-kicker">Menor dórica y eólica</div>
          <h2 class="cap-h2">La escala menor tiene variantes</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>Dórica (Lárez) · menor melódica</h3><p><strong>VI♯ y VII♯.</strong> Da S y D mayores; permite la cadencia dórica <strong>S–t</strong>.<br><em>Ojo: no es el modo dórico medieval.</em></p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Eólica · menor natural</h3><p><strong>Sin sensible.</strong> Su dominante es menor (d) y el VII natural no tiene función dominante. Cadencia eólica <strong>d–t</strong>.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">El II grado es el protagonista: <strong>Fa–La♭–Do</strong> en la armónica, <strong>Fa–La–Do</strong> en la eólica, <strong>Fa♯–La–Do</strong> en la dórica.</p>`
      },
      {
        id: "m3l1-05",
        caption: "Cadencias modales: frigia s–D · dórica S–t · eólica d–t.",
        narrate: "De estas escalas nacen tres cadencias modales: la frigia, subdominante menor a dominante mayor, como Re menor a Mi mayor en La menor; la dórica, subdominante mayor a tónica menor; y la eólica, dominante menor a tónica menor.",
        html: `<div class="cap-kicker">Cadencias modales</div>
          <h2 class="cap-h2">Tres giros característicos</h2>
          <div class="cap-grid three" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Frigia · s–D</h3><p>Subdominante menor → dominante mayor.<br><strong>La menor: Re m → Mi M.</strong></p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Dórica · S–t</h3><p>Subdominante mayor → tónica menor, gracias a la sexta y séptima elevadas.</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>Eólica · d–t</h3><p>Dominante menor → tónica menor; el VII natural tiende a bajar al VI.</p></div>
          </div>`,
        cues: [{ at: 5.6, kind: "progress", chords: [["D3", "F3", "A3"], ["E3", "G#3", "B3"]], each: 1.3, dur: 1.15, vel: 0.42 }]
      },
      {
        id: "m3l1-06",
        caption: "Escalas variantes: más color, mismo centro. El cromatismo cambia en la misma voz.",
        narrate: "La regla de oro: cuando cambias un grado, hazlo en la misma voz para evitar falsas relaciones cromáticas. Las escalas variantes amplían el color de la tonalidad sin abandonar su centro.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Más color, mismo centro</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Mayor armónica", "s: subdominante menor y 2.ª aumentada La♭–Si.", "gold", 0)}
            ${card("Menor dórica", "S y D mayores; cadencia S–t.", "green", 1)}
            ${card("Enlace", "Cambia la nota alterada en la misma voz.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Evita la <strong>falsa relación cromática</strong>: un semitono entre dos voces distintas suena como un salto brusco de color.</p>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["F3", "Ab3", "C4"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M3L2 · La séptima de dominante: estructura y resolución natural         */
  /* ---------------------------------------------------------------------- */
  C.m3l2 = {
    id: "m3l2", kicker: "Módulo 03",
    title: "La séptima de dominante: estructura y resolución natural",
    subtitle: "D7 = tríada mayor + 7.ª menor; tritono sensible–séptima y resolución natural.",
    scenes: [
      {
        id: "m3l2-01",
        caption: "D7 = tríada mayor + 7.ª menor (Mm) sobre el V grado. Sol–Si–Re–Fa en Do mayor y en Do menor.",
        narrate: "La séptima de dominante se forma superponiendo una séptima menor a la tríada mayor del quinto grado. Su estructura es siempre la misma, mayor con séptima menor, en modo mayor y en modo menor: sobre Sol, Sol, Si, Re, Fa.",
        html: `<div class="cap-kicker">Expansión del modo · Cápsula 02</div>
          <h1 class="cap-h1">La séptima<br><em>de dominante</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Tríada mayor + séptima menor: la misma estructura en modo mayor y menor.</p>
          <div class="cap-row center" style="margin-top:14px">
            ${pill("Sol", "gold")}${pill("Si", "gold")}${pill("Re", "green")}${pill("Fa", "red")}
          </div>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Tríada dominante</h3><p>Sol–Si–Re. Mayor: Sol a Si, dos tonos.</p></div>
            <div class="cap-card red cap-anim" style="--i:3"><h3>Séptima menor</h3><p>Sol–Fa. Diez semitonos: la nota que pide bajar.</p></div>
          </div>`,
        cues: [{ at: 5.4, kind: "chord", notes: ["G3", "B3", "D4", "F4"], dur: 1.9, vel: 0.42 }]
      },
      {
        id: "m3l2-02",
        caption: "Tritono interior: sensible (Si) y séptima (Fa). Es la tensión que pide resolver.",
        narrate: "La tensión de la séptima de dominante está en el tritono que forman la sensible, Si, y la séptima, Fa. Esa distancia de tres tonos pide resolver: la sensible sube y la séptima baja.",
        html: `<div class="cap-kicker">El tritono</div>
          <h2 class="cap-h2">Si y Fa: el motor de la tensión</h2>
          <div class="cap-row center" style="margin-top:16px">
            <div class="cap-card red cap-anim" style="--i:0;text-align:center;flex:0 1 180px"><div class="cap-big" style="font-size:2rem">Si</div><p style="margin-top:4px">3.ª · sensible: sube</p></div>
            <div class="cap-big cap-anim" style="--i:1;font-size:1.7rem">⇄</div>
            <div class="cap-card gold cap-anim" style="--i:2;text-align:center;flex:0 1 180px"><div class="cap-big" style="font-size:2rem">Fa</div><p style="margin-top:4px">7.ª: baja</p></div>
          </div>
          <div class="cap-row center" style="margin-top:14px">${pill("6 semitonos", "red")}${pill("3 tonos", "gold")}${pill("Tritono", "red")}</div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["B3", "F4"], dur: 1.9, vel: 0.42 }]
      },
      {
        id: "m3l2-03",
        caption: "Resolución natural: Si↑Do (sensible) y Fa↓Mi (7.ª); Sol→Do, Re→Sol.",
        narrate: "Escucha la resolución natural en Do mayor: el Si sube un semitono a Do; el Fa baja un semitono a Mi; el Sol del bajo salta a Do y el Re salta a Sol. El tritono se abre hacia la tónica completa.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">D7 → T en Do mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "D7 completa → tónica completa")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Si ↑ Do", "gold")}${pill("Fa ↓ Mi", "red")}${pill("Re → Sol", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["G2", "D3", "F3", "B3"], l: "D7", s: "Sol–Re–Fa–Si" },
          { n: ["C3", "G3", "E3", "C4"], l: "T", s: "Do–Sol–Mi–Do" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.8, dur: 1.55, vel: 0.44 }]
      },
      {
        id: "m3l2-04",
        caption: "Sol→Do o se queda · Si↑Do · Re→Do o Sol · Fa↓Mi.",
        narrate: "Cada elemento de la séptima de dominante tiene su tendencia: la fundamental Sol salta a Do o permanece; la sensible Si sube por semitono a Do; la quinta Re baja a Do o salta a Sol; y la séptima Fa baja por grado conjunto a Mi.",
        html: `<div class="cap-kicker">Tendencias de cada nota</div>
          <h2 class="cap-h2">Qué hace cada elemento</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Sol · fundamental", "Salta a Do o permanece.", "gold", 0)}
            ${card("Si · 3.ª", "Sensible: sube por semitono a Do.", "red", 1)}
            ${card("Re · 5.ª", "Baja a Do o salta a Sol.", "green", 2)}
            ${card("Fa · 7.ª", "Baja por grado conjunto a Mi.", "gold", 3)}
          </div>`
      },
      {
        id: "m3l2-05",
        caption: "D7 completa → T incompleta (sin 5.ª, fundamental triplicada). D7 incompleta → T completa.",
        narrate: "En la práctica clásica, una dominante séptima completa resuelve con frecuencia en una tónica incompleta: se omite la quinta y se triplica la fundamental. Si se prefiere una tónica completa, se parte de una dominante incompleta, sin su quinta.",
        html: `<div class="cap-kicker">Completo e incompleto</div>
          <h2 class="cap-h2">Dos caminos para llegar a la tónica</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>D7 completa → T incompleta</h3><p>La D7 lleva su quinta; la tónica omite la quinta y <strong>triplica la fundamental</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>D7 incompleta → T completa</h3><p>La D7 omite su quinta y duplica la fundamental; la tónica aparece <strong>completa</strong>.</p></div>
          </div>`
      },
      {
        id: "m3l2-06",
        caption: "Quintas consecutivas: permitidas si una es disminuida y la otra justa; nunca entre bajo y soprano.",
        narrate: "Cuidado con los paralelismos aparentes: las quintas consecutivas se permiten cuando una es disminuida y la otra justa, siempre que no estén entre bajo y soprano. La resolución natural es la norma y la más segura.",
        html: `<div class="cap-kicker">Cuidado con las paralelas</div>
          <h2 class="cap-h2">Quintas consecutivas</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>Prohibidas</h3><p>Quintas y octavas paralelas; y las quintas consecutivas <strong>entre bajo y soprano</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Permitidas</h3><p>Quintas consecutivas cuando una es <strong>disminuida</strong> y la otra <strong>justa</strong>, fuera de los extremos.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">La sensible sube y la séptima baja: <strong>la resolución natural es la norma</strong>.</p>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C3", "G3", "E4", "C5"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M3L3 · Inversiones de la D7 y resoluciones libres                       */
  /* ---------------------------------------------------------------------- */
  C.m3l3 = {
    id: "m3l3", kicker: "Módulo 03",
    title: "Inversiones de la D7 y resoluciones libres",
    subtitle: "6/5, 4/3 y 2; el tritono siempre resuelve; cuatro licencias de resolución libre.",
    scenes: [
      {
        id: "m3l3-01",
        caption: "Inversiones de D7: 7 (Sol) · 6/5 (Si) · 4/3 (Re) · 2 (Fa).",
        narrate: "La dominante séptima tiene tres inversiones. Si el bajo lleva la tercera, está en seis cinco; si lleva la quinta, cuatro tres; y si lleva la séptima, dos. En Do mayor, sobre Sol, Si, Re, Fa: Sol es fundamental, Si seis cinco, Re cuatro tres y Fa dos.",
        html: `<div class="cap-kicker">Expansión del modo · Cápsula 03</div>
          <h1 class="cap-h1">Inversiones de la D7<br><em>y resoluciones libres</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">La misma D7 en cuatro posiciones: cambia el bajo, no el tritono.</p>
          <div class="cap-grid four" style="margin-top:14px">
            ${card("7", "Sol en el bajo.<br>Fundamental.", "gold", 2)}
            ${card("6/5", "Si en el bajo.<br>3.ª · sensible.", "red", 3)}
            ${card("4/3", "Re en el bajo.<br>5.ª.", "green", 4)}
            ${card("2", "Fa en el bajo.<br>7.ª.", "gold", 5)}
          </div>`
      },
      {
        id: "m3l3-02",
        caption: "En cualquier inversión: la sensible sube a la tónica y la séptima baja a la tercera.",
        narrate: "En cualquier inversión, el tritono se resuelve igual: la sensible sube a la tónica y la séptima baja a la tercera. Lo que cambia con la inversión es el bajo y el color del acorde, no el destino del tritono.",
        html: `<div class="cap-kicker">La regla constante</div>
          <h2 class="cap-h2">El tritono no cambia de destino</h2>
          <div class="cap-row center" style="margin-top:16px">
            <div class="cap-card red cap-anim" style="--i:0;text-align:center;flex:0 1 200px"><div class="cap-big" style="font-size:1.9rem">Sensible ↑</div><p>Si → Do</p></div>
            <div class="cap-big cap-anim" style="--i:1;font-size:1.6rem">+</div>
            <div class="cap-card gold cap-anim" style="--i:2;text-align:center;flex:0 1 200px"><div class="cap-big" style="font-size:1.9rem">7.ª ↓</div><p>Fa → Mi</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:12px">Da igual que la D7 esté en <strong>7, 6/5, 4/3 o 2</strong>: el tritono resuelve siempre igual.</p>`
      },
      {
        id: "m3l3-03",
        caption: "D7 6/5 → T: el bajo Si (sensible) sube a Do; Fa→Mi; Sol se mantiene; Re→Sol.",
        narrate: "Escucha la primera inversión en Do mayor: el bajo Si, que es la sensible, sube a Do; el Fa baja a Mi; el Sol se queda como nota común; y el Re salta a Sol. La D7 en seis cinco resuelve en tónica fundamental.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">D7 en primera inversión (6/5)</h2>
          <div style="margin-top:10px">${staffBox(0, "D7 6/5 → T en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Si ↑ Do", "gold")}${pill("Fa ↓ Mi", "red")}${pill("Sol se queda", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["B2", "D3", "F3", "G3"], l: "D7 6/5", s: "Si en el bajo (sensible)" },
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "resolución" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.75, dur: 1.5, vel: 0.44 }]
      },
      {
        id: "m3l3-04",
        caption: "Resolución libre: la 7.ª sube, la sensible interna salta, la 5.ª del bajo asciende, la 7.ª del bajo baja a la 3.ª.",
        narrate: "La resolución libre no aplica la resolución natural del tritono en alguno de sus elementos. Las cuatro licencias de Lárez son: la séptima sube, en la D7 fundamental que resuelve a tónica en primera inversión; la sensible, si está en voz interna, puede saltar a la quinta de la tónica; la quinta del bajo asciende a la tercera en la D7 cuatro tres; y la séptima del bajo baja a la tercera en la D7 dos.",
        html: `<div class="cap-kicker">Resolución libre</div>
          <h2 class="cap-h2">Cuatro licencias de Lárez</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("1 · La 7.ª sube", "D7 fundamental → T6: Fa sube a Sol, 5.ª de Do.", "gold", 0)}
            ${card("2 · Sensible interna", "En voz interna puede saltar a la 5.ª de la tónica.", "green", 1)}
            ${card("3 · 5.ª del bajo", "D7 4/3 → T6: el bajo asciende a la 3.ª.", "gold", 2)}
            ${card("4 · 7.ª en el bajo", "D7 2 → T6: la séptima baja a la 3.ª.", "red", 3)}
          </div>`
      },
      {
        id: "m3l3-05",
        caption: "D7 fundamental → T6: el bajo Sol→Mi; Fa↑Sol (7.ª que sube); Si↑Do.",
        narrate: "Escucha la resolución libre número uno: la dominante fundamental en Sol resuelve en tónica en primera inversión, con Mi en el bajo. El Fa, que era séptima, no baja: sube a Sol, quinta de la tónica. La sensible Si sube a Do. El bajo Sol baja a Mi.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">La séptima sube: D7 → T6</h2>
          <div style="margin-top:10px">${staffBox(0, "Resolución libre: D7 fundamental → T6")}</div>
          <p class="cap-text" style="margin-top:8px">Bajo <strong>Sol → Mi</strong>; séptima <strong>Fa ↑ Sol</strong>; sensible <strong>Si ↑ Do</strong>.</p>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["G3", "D4", "F4", "B4"], l: "D7", s: "fundamental" },
          { n: ["E3", "C4", "G4", "C5"], l: "T6", s: "la 7.ª Fa sube a Sol" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.8, dur: 1.55, vel: 0.44 }]
      },
      {
        id: "m3l3-06",
        caption: "Natural: norma segura. Libre: si la línea gana. Quintas disminuida–justa permitidas, nunca entre bajo y soprano.",
        narrate: "La resolución natural es la norma y la más segura en los primeros ejercicios; la resolución libre se usa cuando la línea del bajo o del soprano gana con ella. Y recuerda: las quintas consecutivas se admiten si una es disminuida y la otra justa, nunca entre bajo y soprano.",
        html: `<div class="cap-kicker">Cuándo elegir</div>
          <h2 class="cap-h2">Natural o libre</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Resolución natural</h3><p>La norma y la más segura: sensible arriba, séptima abajo. Ideal en los primeros ejercicios.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Resolución libre</h3><p>Cuando la línea del <strong>bajo o del soprano</strong> gana con ella: una séptima que sube, una sensible interna que salta…</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("5.ª disminuida + 5.ª justa: permitidas", "green")}${pill("Nunca entre bajo y soprano", "red")}</div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C4", "E4", "G4", "C5"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M3L4 · La dominante séptima sin fundamental                            */
  /* ---------------------------------------------------------------------- */
  C.m3l4 = {
    id: "m3l4", kicker: "Módulo 03",
    title: "La dominante séptima sin fundamental",
    subtitle: "Si–Re–Fa: tríada disminuida sobre VII con función de dominante (D7 sin fundamental).",
    scenes: [
      {
        id: "m3l4-01",
        caption: "D7 sin fundamental = Si–Re–Fa (tríada disminuida sobre VII); su raíz ausente es el V grado.",
        narrate: "La dominante séptima puede aparecer sin su fundamental. Al quitar el Sol a Sol, Si, Re, Fa queda Si, Re, Fa: una tríada disminuida sobre el séptimo grado. Su verdadera raíz sigue siendo el quinto grado, aunque no suene.",
        html: `<div class="cap-kicker">Expansión del modo · Cápsula 04</div>
          <h1 class="cap-h1">La dominante séptima<br><em>sin fundamental</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Quitar la raíz no quita la función: Si–Re–Fa sigue siendo dominante.</p>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:2"><h3>D7 completa</h3><p><strong>Sol–Si–Re–Fa.</strong> Raíz en el V grado.</p></div>
            <div class="cap-card red cap-anim" style="--i:3"><h3>Sin fundamental</h3><p><strong>Si–Re–Fa.</strong> Tríada disminuida sobre VII; la raíz Sol se sobreentiende.</p></div>
          </div>`,
        cues: [{ at: 5.2, kind: "chord", notes: ["B3", "D4", "F4"], dur: 1.8, vel: 0.4 }]
      },
      {
        id: "m3l4-02",
        caption: "D7 sin fundamental (Re en el bajo) → T con 3.ª duplicada: Si→Do, Fa→Mi, Re→Do.",
        narrate: "En Do mayor, la forma preferida lleva Re en el bajo: Re, Fa, Si, Re. La sensible Si sube a Do; el Fa baja a Mi; el Re del bajo baja a Do; y el Re superior sube a Mi. La tónica resultante duplica la tercera, algo propio de este enlace.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Si–Re–Fa resuelve en Do</h2>
          <div style="margin-top:10px">${staffBox(0, "D7 sin fundamental → T en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Si ↑ Do", "gold")}${pill("Fa ↓ Mi", "red")}${pill("Re ↓ Do", "green")}${pill("3.ª duplicada", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["D3", "F3", "B3", "D4"], l: "D7 sin f.", s: "Re en el bajo (6)" },
          { n: ["C3", "E3", "C4", "E4"], l: "T", s: "Do–Mi–Do–Mi" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.75, dur: 1.5, vel: 0.44 }]
      },
      {
        id: "m3l4-03",
        caption: "Preferida: 6 (Re, 5.ª de D7, en el bajo). Duplica 5.ª o 7.ª, nunca la sensible.",
        narrate: "La forma preferida lleva la quinta de la dominante, Re, en el bajo, y se cifra seis. Se duplica la quinta o la séptima, nunca la sensible. Su resolución es la misma que la de la dominante completa: el Si sube a Do y el Fa baja a Mi.",
        html: `<div class="cap-kicker">Reglas de uso</div>
          <h2 class="cap-h2">Re en el bajo, cifra 6</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Bajo preferido", "La 5.ª de D7: <strong>Re</strong>. Se cifra <strong>6</strong>.", "gold", 0)}
            ${card("Duplicación", "Se duplica la <strong>5.ª</strong> o la <strong>7.ª</strong>. Nunca la sensible.", "green", 1)}
            ${card("Resolución", "La misma de D7: <strong>Si→Do</strong> y <strong>Fa→Mi</strong>.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Aunque parezca un VII disminuido, su raíz ausente es el <strong>V grado</strong>.</p>`
      },
      {
        id: "m3l4-04",
        caption: "T – D7(sin f.) – T6: Do–Re–Mi en el bajo, un acorde de paso de gran fluidez.",
        narrate: "Esta forma es ideal como acorde de paso entre la tónica y su primera inversión: Do, Re, Mi en el bajo. El acorde disminuido actúa como puente y da gran fluidez a la línea.",
        html: `<div class="cap-col">
          <div class="cap-kicker">El acorde de paso perfecto</div>
          <h2 class="cap-h2">T – D7(sin f.) – T6</h2>
          <div style="margin-top:10px">${staffBox(0, "Do–Re–Mi en el bajo: acorde de paso")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Bajo: Do → Re → Mi", "gold")}${pill("T → D7(sin f.) → T6", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "Do" },
          { n: ["D3", "F3", "B3", "D4"], l: "D7 sin f.", s: "Re en el bajo" },
          { n: ["E3", "E3", "G3", "C4"], l: "T6", s: "Do/Mi" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.35, dur: 1.2, vel: 0.44 }]
      },
      {
        id: "m3l4-05",
        caption: "DVII = dominante sin fundamental. Misma función, otra teoría: contiene sensible y séptima.",
        narrate: "Este mismo acorde lo estudiarás en Armonía II como séptimo grado disminuido, DVII. Contiene los elementos esenciales de la dominante, la sensible y la séptima, y anuncia la familia de las dominantes sin fundamental.",
        html: `<div class="cap-kicker">DVII</div>
          <h2 class="cap-h2">Un mismo acorde, dos nombres</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>D7 sin fundamental</h3><p>Piensa la raíz en el <strong>V</strong>: Sol no suena, pero se sobreentiende.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>DVII</h3><p>Tríada disminuida sobre el <strong>VII</strong>: Si–Re–Fa. Misma función dominante.</p></div>
          </div>`
      },
      {
        id: "m3l4-06",
        caption: "Raíz V ausente · Re en el bajo (6) · duplica 5.ª/7.ª · Si→Do, Fa→Mi · bajo por paso.",
        narrate: "En resumen: piensa la fundamental ausente en el quinto grado; prefiere Re en el bajo, cifra seis, duplica quinta o séptima y nunca la sensible; y conduce Si a Do, Fa a Mi y el bajo por grado conjunto.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">D7 sin fundamental</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Qué es", "Si–Re–Fa: tríada disminuida sobre VII.", "gold", 0)}
            ${card("Cómo se usa", "Re en el bajo (6); duplica 5.ª o 7.ª.", "green", 1)}
            ${card("Cómo resuelve", "Si↑Do, Fa↓Mi; el bajo camina por paso.", "red", 2)}
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C3", "E3", "G3", "C4"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M3L5 · Desviación modulativa y modulación                               */
  /* ---------------------------------------------------------------------- */
  C.m3l5 = {
    id: "m3l5", kicker: "Módulo 03",
    title: "Desviación modulativa y modulación",
    subtitle: "Salir de la tonalidad sin abandonarla o cambiar de tonalidad de verdad.",
    scenes: [
      {
        id: "m3l5-01",
        caption: "Desviación: paso pasajero por una tonalidad vecina. Modulación: cambio confirmado por cadencia.",
        narrate: "Salir de una tonalidad puede ser pasajero o definitivo. La desviación modulativa visita una tonalidad vecina, normalmente la dominante o la subdominante, sin abandonar el centro principal. La modulación, en cambio, cambia de tonalidad de verdad y la nueva queda confirmada por una cadencia.",
        html: `<div class="cap-kicker">Expansión del modo · Cápsula 05</div>
          <h1 class="cap-h1">Desviación<br><em>y modulación</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">La misma salida puede ser un viaje de ida y vuelta o una mudanza definitiva.</p>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Desviación modulativa</h3><p>Paso pasajero por una tonalidad vecina. La tónica principal <strong>nunca se pierde</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:3"><h3>Modulación</h3><p>Cambio de tonalidad de verdad: la nueva queda <strong>confirmada por cadencia</strong>.</p></div>
          </div>`
      },
      {
        id: "m3l5-02",
        caption: "T – (D7)S – S – D7 – T: Do7 apunta a Fa; Fa es tónica pasajera.",
        narrate: "Mira una desviación en Do mayor: Do séptima es la dominante de Fa y apunta a la subdominante. Fa aparece como tónica pasajera; después, un Sol séptima normal devuelve la música a Do. La tónica principal nunca se pierde.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Desviación a la subdominante</div>
          <h2 class="cap-h2">T – (D7)S – S – D7 – T</h2>
          <div style="margin-top:10px">${staffBox(0, "Desviación modulativa en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Do7 = (D7)S", "gold")}${pill("Fa = S pasajera", "green")}${pill("Sol7 → Do", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "Do" },
          { n: ["C3", "E3", "G3", "Bb3"], l: "(D7)S", s: "Do7 → apunta a Fa" },
          { n: ["F3", "A3", "C4", "F4"], l: "S", s: "Fa (tónica pasajera)" },
          { n: ["G3", "B3", "D4", "F4"], l: "D7", s: "Sol7 de Do" },
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "Do" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.15, dur: 1.0, vel: 0.44 }]
      },
      {
        id: "m3l5-03",
        caption: "Dominantes secundarias: (D7)D, (D7)SII, (D7)S… Cualquier acorde mayor o menor puede tonicizarse con su dominante o subdominante.",
        narrate: "En Armonía II, cualquier acorde mayor o menor puede convertirse en tónica pasajera y ser confirmado por su propia dominante: son las dominantes secundarias, que se escriben entre paréntesis, por ejemplo dominante de la dominante o dominante de la subdominante. También la subdominante puede actuar como acorde desviativo.",
        html: `<div class="cap-kicker">Dominantes y subdominantes secundarias</div>
          <h2 class="cap-h2">Tonicizar un grado</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("(D7)D", "Dominante de la dominante.<br><strong>Re7 → Sol.</strong>", "gold", 0)}
            ${card("(D7)S", "Dominante de la subdominante.<br><strong>Do7 → Fa.</strong>", "green", 1)}
            ${card("(D7)SII", "Dominante del segundo grado.<br><strong>La7 → Re m.</strong>", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">La función se escribe <strong>entre paréntesis</strong>: la dominante prestada y el grado que toniciza.</p>`
      },
      {
        id: "m3l5-04",
        caption: "Pivote: La menor = VI de Do = II de Sol; Re7 → Sol confirma la modulación.",
        narrate: "La modulación por acorde común usa un acorde que pertenece a las dos tonalidades. Mira: Do mayor, La menor, Re séptima, Sol mayor. La menor es sexto grado de Do y segundo grado de Sol: es el acorde pivote. Re séptima es la dominante de Sol y la llegada a Sol mayor confirma la nueva tonalidad.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Modulación por acorde común</div>
          <h2 class="cap-h2">De Do mayor a Sol mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "Modulación por pivote: Do → La m → Re7 → Sol")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("La menor = VI de Do = II de Sol", "gold")}${pill("Re7 = (D7)D", "red")}${pill("Sol = nueva T", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "Do (I)" },
          { n: ["A3", "C4", "E4", "A4"], l: "TVI/SII", s: "La menor (pivote)" },
          { n: ["D3", "F#3", "A3", "C4"], l: "(D7)D", s: "Re7 → dominante de Sol" },
          { n: ["G3", "B3", "D4", "G4"], l: "T de Sol", s: "Sol mayor" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.35, dur: 1.2, vel: 0.44 }]
      },
      {
        id: "m3l5-05",
        caption: "¿Desviación o modulación? ¿Vuelve pronto? ¿Hay cadencia que confirme? ¿La nueva organiza una sección?",
        narrate: "Para decidir si hay desviación o modulación, pregúntate tres cosas: si la música vuelve pronto a la tonalidad principal; si hay una cadencia que confirme la nueva; y si la nueva tonalidad organiza realmente una sección. Sin confirmación cadencial, mejor hablamos de desviación.",
        html: `<div class="cap-kicker">Cómo decidir</div>
          <h2 class="cap-h2">Tres preguntas</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1 · ¿Vuelve?", "¿Regresa pronto la tonalidad principal o nos quedamos en la nueva?", "gold", 0)}
            ${card("2 · ¿Cadencia?", "¿Hay una cadencia que confirme la nueva tonalidad?", "green", 1)}
            ${card("3 · ¿Sección?", "¿La nueva tonalidad organiza una sección completa?", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Sin cadencia confirmatoria, es preferible hablar de <strong>desviación</strong>.</p>`
      },
      {
        id: "m3l5-06",
        caption: "Vías de modulación: acorde común, acorde cromático, nota común, por frase o enarmónica. Confirma con cadencia.",
        narrate: "Las vías de modulación son varias: por acorde común o pivote, por acorde cromático, por una nota común, por frase o por enarmonía. En todos los casos, la nueva tonalidad debe quedar confirmada y organizar el discurso.",
        html: `<div class="cap-kicker">Vías de modulación</div>
          <h2 class="cap-h2">Cambiar de centro con dirección</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Acorde común", "Un acorde pertenece a las dos tonalidades: pivote.", "gold", 0)}
            ${card("Acorde cromático", "La alteración abre la puerta a la nueva tonalidad.", "green", 1)}
            ${card("Nota común", "Una nota compartida sirve de enlace.", "gold", 2)}
            ${card("Por frase / enarmónica", "La nueva frase o la enarmonía cambian el centro.", "red", 3)}
          </div>`,
        cues: [{ at: 5.2, kind: "chord", notes: ["G3", "B3", "D4", "G4"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M4L1 · Tríadas secundarias y sustitutos funcionales                     */
  /* ---------------------------------------------------------------------- */
  C.m4l1 = {
    id: "m4l1", kicker: "Módulo 04",
    title: "Tríadas secundarias y sustitutos funcionales",
    subtitle: "II, III, VI y VII: parientes cercanos de T, S y D por notas comunes.",
    scenes: [
      {
        id: "m4l1-01",
        caption: "Tríadas secundarias: II, III, VI y VII. Sustituyen a T, S o D por notas comunes.",
        narrate: "Las tríadas secundarias son las construidas sobre los grados segundo, tercero, sexto y séptimo. En la armonía clásica funcionan como sustitutos de las principales porque comparten dos notas con ellas.",
        html: `<div class="cap-kicker">Tonalidad ensanchada · Cápsula 01</div>
          <h1 class="cap-h1">Tríadas secundarias<br><em>y sustitutos funcionales</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Los grados II, III, VI y VII amplían la armonía sin salir de la tonalidad.</p>
          <div class="cap-row center" style="margin-top:14px">${pill("II · SII", "green")}${pill("III · DIII", "gold")}${pill("VI · TVI", "green")}${pill("VII · DVII", "red")}</div>`
      },
      {
        id: "m4l1-02",
        caption: "TVI (La m) · SII (Re m) · DIII (Mi m) · DVII (Si dism.): sustitutos de T, S, D y D sin fundamental.",
        narrate: "Mira los cuatro en Do mayor: La menor comparte Do y Mi con la tónica y se cifra TVI; Re menor comparte Fa y La con la subdominante y se cifra SII; Mi menor comparte Sol y Si con la dominante y se cifra DIII; y Si disminuido, Si, Re, Fa, es la dominante sin fundamental, DVII.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Los cuatro sustitutos en Do mayor</div>
          <h2 class="cap-h2">Cuatro acordes, tres funciones</h2>
          <div style="margin-top:10px">${staffBox(0, "Los cuatro sustitutos en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("TVI → T", "gold")}${pill("SII → S", "green")}${pill("DIII → D", "gold")}${pill("DVII → D sin f.", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["A2", "E3", "A3", "C4"], l: "TVI", s: "La m" },
          { n: ["D3", "A3", "D4", "F4"], l: "SII", s: "Re m" },
          { n: ["E3", "B3", "E4", "G4"], l: "DIII", s: "Mi m" },
          { n: ["B2", "D3", "F3", "D4"], l: "DVII", s: "Si dism." }
        ] }],
        cues: [{ at: 2.0, kind: "staff", slot: 0, each: 1.4, dur: 1.25, vel: 0.43 }]
      },
      {
        id: "m4l1-03",
        caption: "Notas comunes: TVI↔T (Do, Mi) · SII↔S (Fa, La) · DIII↔D (Sol, Si) · DVII↔D7 (sin 5.ª).",
        narrate: "El parentesco se explica por las notas comunes: La menor tiene dos notas de Do mayor; Re menor, dos de Fa mayor; Mi menor, dos de Sol mayor; y Si disminuido contiene la sensible y la séptima de la dominante.",
        html: `<div class="cap-kicker">Parentesco funcional</div>
          <h2 class="cap-h2">Dos notas comunes explican todo</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("TVI ↔ T", "La menor comparte <strong>Do y Mi</strong> con Do mayor.", "gold", 0)}
            ${card("SII ↔ S", "Re menor comparte <strong>Fa y La</strong> con Fa mayor.", "green", 1)}
            ${card("DIII ↔ D", "Mi menor comparte <strong>Sol y Si</strong> con Sol mayor.", "gold", 2)}
            ${card("DVII ↔ D7", "Si–Re–Fa: la dominante <strong>sin fundamental</strong>.", "red", 3)}
          </div>`
      },
      {
        id: "m4l1-04",
        caption: "Uso funcional (sustituto) o independiente (secuencias). La nota modal decide la función.",
        narrate: "Lárez distingue dos usos: funcionalmente, sustituyen a las principales y suavizan el enlace; en las secuencias actúan como acordes independientes. Y la etiqueta funcional depende de la nota modal que contienen: Re menor en Do mayor es SII porque contiene Fa, la tercera de la subdominante mayor.",
        html: `<div class="cap-kicker">Dos maneras de usarlas</div>
          <h2 class="cap-h2">Sustituto o acorde independiente</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Uso funcional</h3><p>Actúan como <strong>suplentes</strong> de T, S o D: añaden color y suavizan el enlace.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Uso independiente</h3><p>En las <strong>secuencias</strong> se encadenan como acordes con valor propio.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">La etiqueta funcional depende de la <strong>nota modal</strong>: Re menor en Do es SII porque contiene Fa, la tercera de la subdominante mayor.</p>`
      },
      {
        id: "m4l1-05",
        caption: "T – SII – D7 – T en Do: Re menor sustituye a la subdominante y conduce a la dominante.",
        narrate: "Escucha el segundo grado en acción: tónica, Re menor, dominante séptima y tónica. La subdominante sustituida lleva suavemente a la dominante y cierra la cadencia en Do.",
        html: `<div class="cap-kicker">SII en acción</div>
          <h2 class="cap-h2">T – SII – D7 – T</h2>
          <div class="cap-row center" style="margin-top:16px">
            ${pill("T", "gold")}${pill("→", "")}${pill("SII", "green")}${pill("→", "")}${pill("D7", "red")}${pill("→", "")}${pill("T", "gold")}
          </div>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Do mayor</h3><p>Do–Mi–Sol</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Re menor</h3><p>Re–Fa–La: sustituye a Fa mayor.</p></div>
          </div>`,
        cues: [{ at: 3.4, kind: "progress", chords: [["C3", "E3", "G3", "C4"], ["D3", "F3", "A3", "D4"], ["G3", "B3", "D4", "F4"], ["C3", "E3", "G3", "C4"]], each: 1.25, dur: 1.1, vel: 0.42 }]
      },
      {
        id: "m4l1-06",
        caption: "II = SII · III = DIII · VI = TVI · VII = DVII. Parientes cercanos de T, S y D.",
        narrate: "Recuerda: segundo grado, SII; tercero, DIII; sexto, TVI; séptimo, DVII. Son parientes cercanos de tónica, subdominante y dominante.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Mapa de las secundarias</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("II · SII", "Sustituto de S. Re–Fa–La.", "green", 0)}
            ${card("III · DIII", "Sustituto de D. Mi–Sol–Si.", "gold", 1)}
            ${card("VI · TVI", "Sustituto de T. La–Do–Mi.", "green", 2)}
            ${card("VII · DVII", "Dominante sin fundamental. Si–Re–Fa.", "red", 3)}
          </div>`,
        cues: [{ at: 4.5, kind: "chord", notes: ["C4", "E4", "G4"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M4L2 · La secuencia                                                     */
  /* ---------------------------------------------------------------------- */
  C.m4l2 = {
    id: "m4l2", kicker: "Módulo 04",
    title: "La secuencia",
    subtitle: "Repetición de un modelo armónico-melódico a distintos grados o alturas.",
    scenes: [
      {
        id: "m4l2-01",
        caption: "Secuencia = repetición de un modelo armónico-melódico a distintas alturas o grados.",
        narrate: "Una secuencia es la repetición de un modelo, armónico y melódico, a diferentes alturas o grados de la escala. No es una repetición literal: cada eslabón se traslada.",
        html: `<div class="cap-kicker">Tonalidad ensanchada · Cápsula 02</div>
          <h1 class="cap-h1">La secuencia</h1>
          <p class="cap-lead cap-anim" style="--i:1">Un modelo que se repite a otra altura: memoria + traslado = impulso.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Modelo", "Un diseño armónico y melódico breve.", "gold", 2)}
            ${card("Traslado", "Se imita a otro grado o altura.", "green", 3)}
            ${card("Cierre", "Suele cerrar con cadencia en la tonalidad principal.", "red", 4)}
          </div>`
      },
      {
        id: "m4l2-02",
        caption: "III–VI–II–V–I: cada fundamental baja una quinta; cierre en I.",
        narrate: "Escucha una secuencia por quintas descendentes: Mi menor, La menor, Re menor, Sol mayor y Do mayor. Cada fundamental baja una quinta: el modelo se imita en los grados tercero, sexto, segundo, quinto y primero, y se cierra con la cadencia en Do.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Secuencia por quintas descendentes</h2>
          <div style="margin-top:10px">${staffBox(0, "Secuencia no modulante por quintas en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("III", "gold")}${pill("VI", "green")}${pill("II", "green")}${pill("V", "red")}${pill("I", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["E3", "B3", "E4", "G4"], l: "III", s: "Mi menor (modelo)" },
          { n: ["A2", "E3", "A3", "C4"], l: "VI", s: "La menor" },
          { n: ["D3", "A3", "D4", "F4"], l: "II", s: "Re menor" },
          { n: ["G2", "D3", "G3", "B3"], l: "V", s: "Sol mayor" },
          { n: ["C3", "E3", "G3", "C4"], l: "I", s: "Do mayor" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.12, dur: 1.0, vel: 0.43 }]
      },
      {
        id: "m4l2-03",
        caption: "No modulante: misma escala (natural/eólica), cierre en la principal. Modulante: cada eslabón confirma tonalidad.",
        narrate: "Una secuencia no modulante permanece en la escala de la tonalidad: en mayor se usa la escala natural y en menor la eólica, con la última repetición adaptada para cerrar. La secuencia modulante, en cambio, confirma una nueva tonalidad en cada eslabón.",
        html: `<div class="cap-kicker">No modulante o modulante</div>
          <h2 class="cap-h2">¿Cambia el centro tonal?</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>No modulante</h3><p>Permanece en la escala: natural en mayor, eólica en menor. La última repetición se adapta para cerrar en la tonalidad principal.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Modulante</h3><p>Cada eslabón <strong>confirma una nueva tonalidad</strong>: la secuencia viaja de centro en centro.</p></div>
          </div>`
      },
      {
        id: "m4l2-04",
        caption: "La secuencia admite 4.ª aumentada, notas de adorno e inversiones, pero el modelo debe reconocerse.",
        narrate: "En las secuencias se relajan algunas reglas: aparecen cuartas aumentadas, notas de adorno, inversiones y duplicaciones que en otro contexto estarían prohibidas, como la del séptimo grado. Pero el modelo debe reconocerse y la secuencia suele cerrarse con una cadencia en la tonalidad principal.",
        html: `<div class="cap-kicker">Libertades y límites</div>
          <h2 class="cap-h2">Qué se relaja y qué no</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>Se permite</h3><p>Cuarta aumentada, notas de adorno, inversiones y duplicaciones antes evitadas (VII).</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>No se olvida</h3><p>El <strong>modelo</strong> debe reconocerse. La secuencia se cierra con una cadencia en la tonalidad principal.</p></div>
          </div>`
      },
      {
        id: "m4l2-05",
        caption: "Análisis: modelo e intervalo de traslado → grados → última repetición → cadencia.",
        narrate: "Para analizar una secuencia: identifica el modelo y el intervalo que lo traslada; numera los eslabones por grados; comprueba si la última repetición se adapta o modula; y busca la cadencia que la cierra.",
        html: `<div class="cap-kicker">Cómo analizarla</div>
          <h2 class="cap-h2">Cuatro preguntas</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("1 · Modelo", "¿Cuál es el diseño que se repite?", "gold", 0)}
            ${card("2 · Intervalo", "¿Cómo se traslada: quinta, grado conjunto?", "green", 1)}
            ${card("3 · Grados", "Numera cada eslabón dentro de la escala.", "gold", 2)}
            ${card("4 · Cierre", "¿Se adapta la última repetición? ¿Dónde cadencia?", "red", 3)}
          </div>`
      },
      {
        id: "m4l2-06",
        caption: "Secuencias por grados conjuntos (muy del Barroco) o por quintas (descenso de quinta).",
        narrate: "Las secuencias más comunes son por grados conjuntos, cuando el modelo sube o baja un grado en cada repetición, y por quintas, cuando desciende una quinta; ambas impulsan el desarrollo y pueden modular.",
        html: `<div class="cap-kicker">Tipos frecuentes</div>
          <h2 class="cap-h2">Dos motores del desarrollo</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Por grados conjuntos</h3><p>El modelo sube o baja un grado en cada repetición. Muy frecuente en el Barroco: recorre la tonalidad.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Por quintas</h3><p>El modelo desciende una quinta en cada eslabón. Impulso armónico y sensación de círculo.</p></div>
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M4L3 · Las tríadas secundarias en modo mayor y en modo menor            */
  /* ---------------------------------------------------------------------- */
  C.m4l3 = {
    id: "m4l3", kicker: "Módulo 04",
    title: "Las tríadas secundarias en modo mayor y en modo menor",
    subtitle: "Duplicaciones, inversiones, cadencia rota y comportamiento de cada escala.",
    scenes: [
      {
        id: "m4l3-01",
        caption: "II, VI, III y VII en acción: duplicaciones, inversiones y cadencias, en modo mayor y menor.",
        narrate: "Ahora en detalle cada tríada secundaria: cómo se duplica, en qué inversión se usa y a dónde resuelve, primero en modo mayor y después en modo menor.",
        html: `<div class="cap-kicker">Tonalidad ensanchada · Cápsula 03</div>
          <h1 class="cap-h1">Secundarias en acción:<br><em>mayor y menor</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Cada secundaria tiene su estado preferido, su duplicación y su resolución típica.</p>
          <div class="cap-row center" style="margin-top:14px">${pill("SII", "green")}${pill("TVI", "gold")}${pill("DIII", "gold")}${pill("DVII", "red")}</div>`
      },
      {
        id: "m4l3-02",
        caption: "SII: 1.ª inv. con 3.ª duplicada → D. sII: disminuida (mayor armónica).",
        narrate: "El segundo grado en modo mayor es Re menor, SII: se usa sobre todo en primera inversión con la tercera duplicada y conduce a la dominante. En la mayor armónica aparece la subdominante menor sobre el segundo grado rebajado: sII, una tríada disminuida.",
        html: `<div class="cap-kicker">El segundo grado</div>
          <h2 class="cap-h2">SII y sII</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>SII · Re menor</h3><p>En Do mayor: Re–Fa–La. Preferentemente en <strong>1.ª inversión con la 3.ª duplicada</strong>; conduce a la dominante.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>sII · Re disminuido</h3><p>En la mayor armónica: Re–Fa–La♭. Es la <strong>subdominante menor</strong> rebajada.</p></div>
          </div>`
      },
      {
        id: "m4l3-03",
        caption: "TVI: sustituto de T con 3.ª duplicada; destino de D7→TVI (cadencia rota). SVI: débil de S.",
        narrate: "El sexto grado en modo mayor es La menor, TVI: sustituto de la tónica, suele llevar la tercera duplicada y es el destino de la cadencia rota, Sol séptima a La menor. La subdominante del sexto grado, SVI, es un sustituto más débil de la subdominante.",
        html: `<div class="cap-kicker">El sexto grado</div>
          <h2 class="cap-h2">TVI y SVI</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>TVI · La menor</h3><p>Sustituto de T. Con <strong>3.ª duplicada</strong>. Destino de la <strong>cadencia rota D7 → TVI</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>SVI · sustituto débil de S</h3><p>El sexto grado puede actuar como <strong>subdominante débil</strong>; comparte notas con S.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">La cadencia rota: <strong>Sol7 → La menor</strong>; la sensible Si sube a Do.</p>`
      },
      {
        id: "m4l3-04",
        caption: "DIII: 1.ª inv. con 3.ª duplicada, sustituye a D. DVII: 1.ª inv., sensible al bajo, 3.ª duplicada.",
        narrate: "El tercer grado es Mi menor, DIII: sustituto de la dominante, se usa en primera inversión con la tercera duplicada. El séptimo grado es Si disminuido, DVII: dominante sin fundamental, casi exclusivamente en primera inversión, con la sensible en el bajo y la tercera duplicada.",
        html: `<div class="cap-kicker">El tercer y el séptimo grado</div>
          <h2 class="cap-h2">DIII y DVII</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>DIII · Mi menor</h3><p>En Do: Mi–Sol–Si. Sustituto de D; <strong>1.ª inversión con 3.ª duplicada</strong>.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>DVII · Si disminuido</h3><p>En Do: Si–Re–Fa. Dominante sin fundamental; <strong>1.ª inversión</strong>, sensible al bajo y <strong>3.ª duplicada</strong>.</p></div>
          </div>`
      },
      {
        id: "m4l3-05",
        caption: "DIII 6 con 3.ª duplicada → T completa: Si↑Do, Re↓Do, Sol se mantiene.",
        narrate: "Escucha Mi menor en primera inversión con Si en el bajo: Si, Re, Sol, Si. La sensible Si está duplicada en el bajo y en el soprano; ambas suben a Do; el Sol se mantiene y el Re baja a Do. El resultado es un Do mayor completo.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">DIII 6 con la 3.ª duplicada</h2>
          <div style="margin-top:10px">${staffBox(0, "DIII 6 → T completa en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Si ↑ Do (×2)", "gold")}${pill("Re ↓ Do", "green")}${pill("Sol se mantiene", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["B3", "D4", "G4", "B4"], l: "DIII 6", s: "Mi menor, Si en el bajo" },
          { n: ["C4", "E4", "G4", "C5"], l: "T", s: "Do mayor completo" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.7, dur: 1.45, vel: 0.44 }]
      },
      {
        id: "m4l3-06",
        caption: "En modo menor: II cambia según la escala (sII / SII); VII natural no tiene función dominante.",
        narrate: "En modo menor, la disponibilidad de cada secundaria depende de la escala. El segundo grado es el gran protagonista: en la menor armónica y en la eólica es Si, Re, Fa, una tríada disminuida, sII; en la menor dórica, con Fa sostenido, se vuelve Si, Re, Fa sostenido, SII menor. El séptimo grado natural no tiene función dominante porque no contiene la sensible.",
        html: `<div class="cap-kicker">Las secundarias en modo menor</div>
          <h2 class="cap-h2">La escala decide el acorde</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Menor armónica", "sII: Si–Re–Fa disminuida, casi siempre en 1.ª inv. con 3.ª duplicada.", "red", 0)}
            ${card("Menor eólica", "tVI: Fa–La–Do mayor; VII natural sin función dominante.", "gold", 1)}
            ${card("Menor dórica", "SII: Si–Re–Fa♯ menor; el Fa♯ es la sexta dórica y debe subir a la sensible.", "green", 2)}
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M4L4 · Dominantes y subdominantes secundarias; secuencias modulantes    */
  /* ---------------------------------------------------------------------- */
  C.m4l4 = {
    id: "m4l4", kicker: "Módulo 04",
    title: "Dominantes y subdominantes secundarias; secuencias modulantes",
    subtitle: "Tonicizar cualquier grado con su propia dominante o subdominante.",
    scenes: [
      {
        id: "m4l4-01",
        caption: "Cualquier acorde mayor o menor puede tonicizarse con su dominante o su subdominante: tonalidad ensanchada.",
        narrate: "La tonalidad se ensancha cuando cualquier acorde mayor o menor puede ser confirmado por su propia dominante o su subdominante, aunque sea por un momento. Así nacen las dominantes y subdominantes secundarias.",
        html: `<div class="cap-kicker">Tonalidad ensanchada · Cápsula 04</div>
          <h1 class="cap-h1">Dominantes y subdominantes<br><em>secundarias</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Cada acorde puede tener su propia dominante: el centro tonal se amplía sin perderse.</p>
          <div class="cap-row center" style="margin-top:14px">${pill("Tonicizar = confirmar un grado", "gold")}${pill("Dominante prestada", "red")}${pill("Subdominante prestada", "green")}</div>`
      },
      {
        id: "m4l4-02",
        caption: "T – (D7)SII – SII – D7 – T: La7 toniciza Re menor; D7 devuelve todo a Do.",
        narrate: "Mira esta frase en Do mayor: La séptima es la dominante de Re menor. Su Do sostenido, sensible de Re, sube a Re; el Sol baja a Fa. Re menor es una tónica pasajera, el segundo grado de Do; después Sol séptima devuelve todo a Do.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Dominante de SII</div>
          <h2 class="cap-h2">T – (D7)SII – SII – D7 – T</h2>
          <div style="margin-top:10px">${staffBox(0, "La7 → Re menor → Sol7 → Do")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("La7 = (D7)SII", "gold")}${pill("Re menor = SII", "green")}${pill("Do♯ ↑ Re", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "Do" },
          { n: ["A2", "G3", "C#4", "E4"], l: "(D7)SII", s: "La7: dominante de Re" },
          { n: ["D3", "A3", "D4", "F4"], l: "SII", s: "Re menor (tónica pasajera)" },
          { n: ["G2", "D3", "F3", "B3"], l: "D7", s: "dominante de Do" },
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "Do" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.15, dur: 1.0, vel: 0.43 }]
      },
      {
        id: "m4l4-03",
        caption: "(D7)SII La7→Re m · (D7)TVI Mi7→La m · (D7)DIII Si7→Mi m · (D7)S Do7→Fa · (D7)D Re7→Sol.",
        narrate: "Se escriben con la dominante entre paréntesis y la función tonicizada a continuación: dominante del segundo grado, de la subdominante, del sexto, del tercero o de la dominante. Son acordes mayores con séptima menor que contienen una nota alterada y suelen resolver descendiendo su fundamental una quinta.",
        html: `<div class="cap-kicker">Notación</div>
          <h2 class="cap-h2">Dominantes secundarias en Do mayor</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("(D7)SII · La7", "Do♯ como sensible de Re.<br><strong>Resuelve en Re menor.</strong>", "gold", 0)}
            ${card("(D7)TVI · Mi7", "Sol♯ sensible de La.<br><strong>Resuelve en La menor.</strong>", "red", 1)}
            ${card("(D7)D · Re7", "Fa♯ sensible de Sol.<br><strong>Resuelve en Sol mayor.</strong>", "green", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">También <strong>(D7)S</strong> Do7 → Fa y <strong>(D7)DIII</strong> Si7 → Mi menor. La nota alterada es la <strong>sensible secundaria</strong>.</p>`
      },
      {
        id: "m4l4-04",
        caption: "Secuencia modulante: cada eslabón toniciza un grado con su dominante o subdominante.",
        narrate: "Con estos acordes se construyen secuencias modulantes: cada eslabón toniciza un grado distinto y se encadena con su dominante o su subdominante. La desviación no abandona el centro principal, pero lo amplía con tónicas pasajeras.",
        html: `<div class="cap-kicker">Secuencia modulante</div>
          <h2 class="cap-h2">Cadena de tonicizaciones</h2>
          <div class="cap-row center" style="margin-top:14px">
            ${pill("(D7)SII → SII", "gold")}${pill("→", "")}${pill("(D7)TVI → TVI", "green")}${pill("→", "")}${pill("(D7)DIII → DIII", "gold")}${pill("→", "")}${pill("D7 → T", "red")}
          </div>
          <p class="cap-text cap-anim" style="--i:1;margin-top:12px">Cada eslabón presenta una tónica pasajera confirmada por su dominante. La cadena puede llevar lejos, pero <strong>Do sigue siendo el centro</strong> si volvemos a su dominante y a su tónica.</p>`
      },
      {
        id: "m4l4-05",
        caption: "Dominante retrógrada: primero suena la tónica supuesta y después su dominante desviativa.",
        narrate: "Las dominantes retrógradas son las que aparecen después de su propia tónica: primero se presenta el acorde como tónica y luego suena su dominante desviativa. Se anotan indicando primero la tónica supuesta y la dominante entre paréntesis; suelen tener un efecto de apertura o de giro inesperado.",
        html: `<div class="cap-kicker">Dominantes retrógradas</div>
          <h2 class="cap-h2">Primero la tónica, después su dominante</h2>
          <div class="cap-row center" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:0;text-align:center;flex:0 1 180px"><div class="cap-big" style="font-size:1.8rem">T pasajera</div><p>Re menor</p></div>
            <div class="cap-big cap-anim" style="--i:1;font-size:1.6rem">→</div>
            <div class="cap-card red cap-anim" style="--i:2;text-align:center;flex:0 1 180px"><div class="cap-big" style="font-size:1.8rem">(D7 → t)</div><p>La7, su dominante</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">La dominante retrógrada produce un giro inesperado porque la dominante aparece <strong>después</strong> de su tónica.</p>`
      },
      {
        id: "m4l4-06",
        caption: "Pista: acorde mayor + 7.ª menor, nota alterada ajena, resuelve 5.ª abajo. Si no resuelve: (D7 → …).",
        narrate: "Para reconocer una dominante secundaria busca un acorde mayor con séptima menor, con una nota alterada ajena a la tonalidad, que resuelve descendiendo su fundamental una quinta. Si no resuelve en su tónica, se anota entre paréntesis con una flecha.",
        html: `<div class="cap-kicker">Cómo reconocerla</div>
          <h2 class="cap-h2">Tres señales</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1 · Estructura", "Acorde <strong>mayor con 7.ª menor</strong>.", "gold", 0)}
            ${card("2 · Alteración", "Contiene una nota <strong>alterada ajena</strong> a la tonalidad.", "red", 1)}
            ${card("3 · Resolución", "Su fundamental <strong>desciende una quinta</strong> hacia su tónica.", "green", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Si no resuelve en su tónica: <strong>(D7 → …)</strong> entre paréntesis, indicando la resolución frustrada.</p>`,
        cues: [{ at: 4.8, kind: "progress", chords: [["A2", "C#4", "E4", "G4"], ["D3", "F3", "A3", "C4"]], each: 1.3, dur: 1.15, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M4L5 · El napolitano y las tríadas rebajadas                            */
  /* ---------------------------------------------------------------------- */
  C.m4l5 = {
    id: "m4l5", kicker: "Módulo 04",
    title: "El napolitano y las tríadas rebajadas",
    subtitle: "sII♭ (sexta napolitana), tVI♭ y tIII♭: cromatismo modal con color subdominante.",
    scenes: [
      {
        id: "m4l5-01",
        caption: "Napolitano sII♭: Re♭–Fa–La♭ en Do; tríada mayor sobre el II rebajado, igual en mayor y menor.",
        narrate: "El acorde napolitano es una tríada mayor construida sobre el segundo grado rebajado. En Do, sea mayor o menor, es Re bemol, Fa, La bemol. Tiene función de subdominante menor y da un color oscuro y expresivo.",
        html: `<div class="cap-kicker">Tonalidad ensanchada · Cápsula 05</div>
          <h1 class="cap-h1">El napolitano<br><em>y las tríadas rebajadas</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Un acorde mayor sobre el II rebajado: Re♭–Fa–La♭ en Do, en modo mayor o menor.</p>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:2"><h3>sII♭</h3><p>Re♭–Fa–La♭. Función de <strong>subdominante menor</strong>.</p></div>
            <div class="cap-card red cap-anim" style="--i:3"><h3>Color</h3><p>Oscuro, expresivo, dramático: Barroco, Clasicismo y Romanticismo.</p></div>
          </div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["Db3", "F3", "Ab3"], dur: 1.8, vel: 0.4 }]
      },
      {
        id: "m4l5-02",
        caption: "Sexta napolitana: sII♭6 (Fa en el bajo, 3.ª duplicada). Fa↑Sol; Re♭↓Si; La♭↓Sol.",
        narrate: "Su forma habitual es la sexta napolitana: el bajo lleva Fa y se duplica la tercera. La resolución convencional va a la dominante: el bajo sube por segunda de Fa a Sol, el Re bemol desciende una tercera disminuida a Si, la sensible de Sol, y el La bemol baja a Sol.",
        html: `<div class="cap-kicker">La sexta napolitana</div>
          <h2 class="cap-h2">sII♭6: Fa en el bajo</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Bajo", "<strong>Fa → Sol</strong> por segunda ascendente.", "gold", 0)}
            ${card("Re♭", "Baja una 3.ª disminuida a <strong>Si</strong>, la sensible.", "red", 1)}
            ${card("La♭ y Fa", "La♭ baja a <strong>Sol</strong>; Fa se mantiene.", "green", 2)}
          </div>
          <div class="cap-row center" style="margin-top:10px">${pill("Re♭–Fa–La♭", "gold")}${pill("con Fa en el bajo", "green")}${pill("→ Sol mayor", "red")}</div>`
      },
      {
        id: "m4l5-03",
        caption: "Do menor: t – sII♭6 – D – t. Fa–Re♭–Fa–La♭ → Sol–Si–Re–Sol; suena igual en Do mayor.",
        narrate: "Escucha el napolitano en Do menor: tónica menor, sexta napolitana, dominante y tónica. El bajo camina Fa, Sol; el Re bemol baja a Si, el La bemol baja a Sol y el Fa se mantiene como nota común. El mismo acorde suena igual en Do mayor.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Napolitano en Do menor</h2>
          <div style="margin-top:10px">${staffBox(0, "Sexta napolitana en Do menor: t – sII♭6 – D – t")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("t", "gold")}${pill("sII♭6", "gold")}${pill("D", "red")}${pill("t", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: -3, events: [
          { n: ["C3", "Eb3", "G3", "C4"], l: "t", s: "Do menor" },
          { n: ["F3", "Db4", "F4", "Ab4"], l: "sII♭6", s: "Fa en el bajo" },
          { n: ["G3", "B3", "D4", "G4"], l: "D", s: "Sol mayor" },
          { n: ["C3", "Eb3", "G3", "C4"], l: "t", s: "Do menor" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.35, dur: 1.2, vel: 0.44 }]
      },
      {
        id: "m4l5-04",
        caption: "Tríadas rebajadas prestadas del modo menor: tVI♭ (La♭–Do–Mi♭) y tIII♭ (Mi♭–Sol–Si♭).",
        narrate: "Además del napolitano, Lárez estudia dos tríadas mayores rebajadas, tomadas del modo menor homónimo: La bemol, Do, Mi bemol, el sexto grado rebajado, y Mi bemol, Sol, Si bemol, el tercero rebajado. Funcionan como tónicas menores prestadas y enriquecen el color modal.",
        html: `<div class="cap-kicker">Tríadas rebajadas</div>
          <h2 class="cap-h2">Prestadas del modo menor</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>tVI♭ · La♭–Do–Mi♭</h3><p>Tríada mayor sobre el sexto rebajado. Tónica menor prestada; suele resolver a <strong>s</strong> (Fa menor), D o t.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>tIII♭ · Mi♭–Sol–Si♭</h3><p>Tríada mayor sobre el tercero rebajado. Tónica menor prestada; suele resolver a s, tVI♭ o D.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">El <strong>cromatismo modal</strong> cambia la nota en la misma voz para evitar falsas relaciones.</p>`
      },
      {
        id: "m4l5-05",
        caption: "Napolitano: color subdominante y dramático. tVI♭ y tIII♭ amplían la tónica sin salir del centro.",
        narrate: "El napolitano aparece ya en el Barroco y se vuelve un recurso expresivo central del Clasicismo y el Romanticismo, como en la Patética de Beethoven o en Chopin. Las tríadas rebajadas amplían la tónica y la subdominante sin salir del centro tonal.",
        html: `<div class="cap-kicker">Un color para cada época</div>
          <h2 class="cap-h2">Expresión y amplitud tonal</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Napolitano</h3><p>Color subdominante y dramático: de Bach a Beethoven y Chopin.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Rebajadas</h3><p>tVI♭ y tIII♭ amplían la tónica y la subdominante con color modal.</p></div>
          </div>`
      },
      {
        id: "m4l5-06",
        caption: "Cromatismo en la misma voz; evita falsas relaciones y quintas paralelas al resolver.",
        narrate: "Recuerda: en todo cambio cromático, mueve la nota alterada en la misma voz para evitar falsas relaciones cromáticas, y cuida las quintas paralelas al resolver el napolitano. El color es valioso solo si la conducción de voces es limpia.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Cromatismo con buenas voces</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Misma voz", "El semitono cambia dentro de la misma voz.", "gold", 0)}
            ${card("Sin falsas relaciones", "Evita que el cromatismo salte de una voz a otra.", "green", 1)}
            ${card("Sin paralelas", "Cuida las quintas al resolver el napolitano.", "red", 2)}
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C3", "Eb3", "G3", "C4"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M4L6 · Sextas aumentadas y otros acordes cromáticos (ESPECIAL)          */
  /* ---------------------------------------------------------------------- */
  C.m4l6 = {
    id: "m4l6", kicker: "Módulo 04", destacada: true,
    title: "Sextas aumentadas y otros acordes cromáticos",
    subtitle: "Italiana, francesa y alemana; supertónica y submediante elevadas.",
    scenes: [
      {
        id: "m4l6-01",
        caption: "La sexta aumentada nace del VI♭ y el ♯IV: La♭ y Fa♯ tienden a Sol.",
        narrate: "La sexta aumentada nace del encuentro entre el sexto grado rebajado, La bemol, y el cuarto grado elevado, Fa sostenido. Entre ellos hay tres tonos: una disonancia que se abre hacia la dominante.",
        html: `<div class="cap-kicker">Tonalidad ensanchada · Cápsula 06</div>
          <h1 class="cap-h1">Sextas aumentadas:<br><em>la disonancia que se abre</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">La♭ y Fa♯ se separan hasta una octava de Sol: la tensión se resuelve ensanchándose.</p>
          <div class="cap-row center" style="margin-top:14px">${pill("VI♭: La♭", "red")}${pill("♯IV: Fa♯", "gold")}${pill("→ Sol", "green")}</div>`,
        cues: [{ at: 5.2, kind: "chord", notes: ["Ab4", "C5", "F#5"], dur: 1.9, vel: 0.42 }]
      },
      {
        id: "m4l6-02",
        caption: "La♭ ↓ Sol y Fa♯ ↑ Sol: la sexta aumentada se abre en octava sobre la dominante.",
        narrate: "Escucha cómo La bemol y Fa sostenido se separan: La bemol baja a Sol y Fa sostenido sube a Sol. Las dos notas se abren en una octava. Esa apertura es el gesto de la sexta aumentada: una tensión que se resuelve ensanchándose sobre la dominante.",
        html: `<div class="cap-showcase cap-anim step-notes" style="--i:0">
          <div class="cap-show-head"><span class="cap-show-tag">Animación especial</span><span class="cap-show-title">La sexta aumentada se abre en octava</span></div>
          <div class="cap-track" aria-hidden="true">
            <div class="cap-track-axis"></div>
            <div class="cap-acc-note note-ab"><span class="cap-note-pre">La♭<small>VI♭</small></span><span class="cap-note-alt">Sol<small>5.ª</small></span></div>
            <div class="cap-acc-note note-fs"><span class="cap-note-pre">Fa♯<small>♯IV</small></span><span class="cap-note-alt">Sol<small>5.ª</small></span></div>
            <div class="cap-acc-arrow arrow-ab">↓</div>
            <div class="cap-acc-arrow arrow-fs">↑</div>
          </div>
          <div class="cap-acc-badge"><span class="cap-badge-pre">6.ª aumentada · 3 tonos</span><span class="cap-badge-post">Octava · Sol–Sol</span></div>
          <div class="cap-show-foot"><span>La♭ → Sol</span><span class="cap-show-plus">+</span><span>Fa♯ → Sol</span><span class="cap-show-eq">=</span><span class="cap-show-out">octava</span></div>
        </div>`,
        steps: [{ at: 0.8, add: "step-notes" }, { at: 4.9, add: "step-tritone" }, { at: 8.8, add: "step-resolve" }, { at: 11.4, add: "step-arrive" }]
      },
      {
        id: "m4l6-03",
        caption: "Italiana: La♭–Do–Fa♯ · Francesa: +Re · Alemana: +Mi♭ (enarmónica de La♭7).",
        narrate: "Hay tres formas clásicas: la italiana, La bemol, Do, Fa sostenido; la francesa añade Re; y la alemana añade Mi bemol. La alemana es enarmónica de una séptima de dominante, La bemol séptima, y puede reinterpretarse para modular.",
        html: `<div class="cap-kicker">Tres formas clásicas</div>
          <h2 class="cap-h2">Italiana, francesa y alemana</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Italiana", "<strong>La♭–Do–Fa♯</strong><br>Tres notas.", "gold", 0)}
            ${card("Francesa", "<strong>La♭–Do–Re–Fa♯</strong><br>Añade Re.", "green", 1)}
            ${card("Alemana", "<strong>La♭–Do–Mi♭–Fa♯</strong><br>Añade Mi♭; enarmónica de La♭7.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">La alemana contiene una <strong>séptima de dominante encubierta</strong>: por eso puede reinterpretarse y modular.</p>`
      },
      {
        id: "m4l6-04",
        caption: "Italiana, francesa y alemana → Sol: La♭↓Sol, Fa♯↑Sol; Mi♭↓Re en la alemana.",
        narrate: "Escucha las tres variantes: italiana, francesa y alemana, cada una resolviendo en la dominante, Sol mayor. La bemol baja siempre a Sol y Fa sostenido sube a Sol; Do permanece como nota común en la italiana y la francesa, y en la alemana Mi bemol baja a Re.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Las tres resuelven en la dominante</h2>
          <div style="margin-top:10px">${staffBox(0, "Sextas aumentadas: italiana, francesa y alemana → Sol")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("La♭ ↓ Sol", "gold")}${pill("Fa♯ ↑ Sol", "red")}${pill("Mi♭ ↓ Re", "green")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["Ab4", "C5", "F#5"], l: "It.", s: "La♭–Do–Fa♯" },
          { n: ["G4", "B4", "D5", "G5"], l: "D", s: "Sol" },
          { n: ["Ab4", "C5", "D5", "F#5"], l: "Fr.", s: "+Re" },
          { n: ["G4", "B4", "D5", "G5"], l: "D", s: "Sol" },
          { n: ["Ab4", "C5", "Eb5", "F#5"], l: "Al.", s: "+Mi♭" },
          { n: ["G4", "B4", "D5", "G5"], l: "D", s: "Sol" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.15, dur: 1.0, vel: 0.43 }]
      },
      {
        id: "m4l6-05",
        caption: "II♯ = V/V (Re→Sol) · VI♯ = V/ii (La→Re m) · III♯ = V/vi (Mi→La m).",
        narrate: "Piston estudia también los acordes de supertónica y submediante elevadas: Re mayor es la dominante de Sol; La mayor, la dominante de Re menor; Mi mayor, la dominante de La menor. Son dominantes secundarias alteradas cromáticamente.",
        html: `<div class="cap-kicker">Supertónica y submediante elevadas</div>
          <h2 class="cap-h2">Dominantes secundarias con otra piel</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("II♯ · (D)D = V/V", "Re–Fa♯–La (o Re7).<br><strong>Resuelve en Sol mayor.</strong>", "gold", 0)}
            ${card("VI♯ · (D)SII = V/ii", "La–Do♯–Mi (o La7).<br><strong>Resuelve en Re menor.</strong>", "green", 1)}
            ${card("III♯ · (D)TVI = V/vi", "Mi–Sol♯–Si (o Mi7).<br><strong>Resuelve en La menor.</strong>", "red", 2)}
          </div>`
      },
      {
        id: "m4l6-06",
        caption: "El cromatismo tiene dirección: cada nota alterada resuelve por semitono; abre modulaciones enarmónicas.",
        narrate: "Junto a las sextas aumentadas y las dominantes secundarias existen dominantes con quinta alterada y otros acordes cromáticos. Todos amplían la tonalidad y hacen posibles modulaciones enarmónicas. Escucha el intervalo, busca hacia dónde tiende cada nota y conduce las voces por semitono.",
        html: `<div class="cap-kicker">Cromatismo con dirección</div>
          <h2 class="cap-h2">Hacia dónde va cada nota</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Escucha", "La 6.ª aumentada suena como una 7.ª menor amplia e inestable.", "gold", 0)}
            ${card("Resuelve", "La♭↓Sol y Fa♯↑Sol: se abre en octava.", "green", 1)}
            ${card("Reinterpreta", "La alemana es enarmónica de La♭7: puerta a modulaciones.", "red", 2)}
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["G4", "B4", "D5", "G5"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M4L7 · Taller de tonalidad ensanchada: análisis y práctica              */
  /* ---------------------------------------------------------------------- */
  C.m4l7 = {
    id: "m4l7", kicker: "Módulo 04",
    title: "Taller de tonalidad ensanchada: análisis y práctica",
    subtitle: "Integrar secundarias, dominantes, napolitano y sextas aumentadas en el análisis.",
    scenes: [
      {
        id: "m4l7-01",
        caption: "Mapa de recursos: tríadas secundarias, dominantes/subdominantes secundarias, secuencias, napolitano y sextas aumentadas.",
        narrate: "Antes de analizar, recuerda el mapa de recursos de la tonalidad ensanchada: tríadas secundarias que sustituyen funciones, dominantes y subdominantes secundarias que tonicizan grados, secuencias, napolitano y sextas aumentadas.",
        html: `<div class="cap-kicker">Tonalidad ensanchada · Cápsula 07</div>
          <h1 class="cap-h1">Taller de tonalidad<br><em>ensanchada</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Integrar los recursos por función y resolución, no como una lista de acordes.</p>
          <div class="cap-row center" style="margin-top:14px">${pill("Secundarias", "green")}${pill("Dominantes 2.ª", "gold")}${pill("Secuencias", "green")}${pill("Napolitano", "red")}${pill("6.ª aumentada", "gold")}</div>`
      },
      {
        id: "m4l7-02",
        caption: "Tonicización: dominante secundaria + tónica pasajera. Intercambio modal: acorde prestado. Modulación: nueva tonalidad confirmada.",
        narrate: "Distingue tres cosas: la tonicización presenta una dominante secundaria y una tónica pasajera, sin cambiar de centro; el intercambio modal toma acordes prestados del modo homónimo; y la modulación confirma una nueva tonalidad con cadencia y organización.",
        html: `<div class="cap-kicker">Tres conceptos</div>
          <h2 class="cap-h2">Tonicizar, prestar, modular</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Tonicización", "Dominante secundaria + tónica pasajera; el centro no cambia.", "gold", 0)}
            ${card("Intercambio modal", "Acorde prestado del modo homónimo: sII♭, tVI♭, tIII♭.", "green", 1)}
            ${card("Modulación", "Nueva tonalidad confirmada por cadencia y sección.", "red", 2)}
          </div>`
      },
      {
        id: "m4l7-03",
        caption: "Método en 5 pasos: tonalidad → esqueleto diatónico → cromatismos → clasificación → efecto global.",
        narrate: "Aplica este método: primero identifica la tonalidad de partida y de llegada; marca el esqueleto diatónico y las funciones; localiza alteraciones, tritonos y acordes extraños; clasifícalos como secundaria, napolitano, sexta aumentada o préstamo; y decide si hay simple tonicización o modulación.",
        html: `<div class="cap-kicker">Método en cinco pasos</div>
          <h2 class="cap-h2">Analizar una frase cromática</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("1 · Tonalidad", "Partida y llegada: tónica, armadura y cadencias.", "gold", 0)}
            ${card("2 · Esqueleto", "Marca los acordes diatónicos y su función T/S/D.", "gold", 1)}
            ${card("3 · Cromatismos", "Localiza alteraciones, tritonos y acordes extraños.", "green", 2)}
            ${card("4 · Clasifica", "Secundaria, napolitano, 6.ª aumentada, préstamo…", "green", 3)}
            ${card("5 · Efecto", "¿Tonicización simple o modulación confirmada?", "red", 4)}
          </div>`
      },
      {
        id: "m4l7-04",
        caption: "I – V7/II – II – N6 – V7 – I: tonicización, napolitano y cadencia final.",
        narrate: "Mira esta frase cromática en Do mayor: tónica, La séptima como dominante del segundo grado, Re menor séptima, el napolitano en primera inversión, Sol séptima y tónica. La dominante secundaria conduce a Re menor; el napolitano aporta color subdominante; y Sol séptima resuelve en Do.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Frase cromática en Do mayor</div>
          <h2 class="cap-h2">I – V7/II – II – N6 – V7 – I</h2>
          <div style="margin-top:10px">${staffBox(0, "Frase cromática en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("I", "gold")}${pill("V7/II", "red")}${pill("II", "green")}${pill("N6", "gold")}${pill("V7", "red")}${pill("I", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "Do mayor" },
          { n: ["A2", "G3", "C#4", "E4"], l: "V7/II", s: "La7" },
          { n: ["D3", "F3", "A3", "C4"], l: "II", s: "Re−7" },
          { n: ["F3", "Ab3", "Db4", "F4"], l: "N6", s: "Re♭/Fa" },
          { n: ["G2", "B3", "D4", "F4"], l: "V7", s: "Sol7" },
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "Do" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.12, dur: 1.0, vel: 0.43 }]
      },
      {
        id: "m4l7-05",
        caption: "Errores: analizar solo por el bajo, confundir D7 con 6.ª alemana, mala ortografía, cromatismo sin dirección.",
        narrate: "Errores frecuentes: analizar solo por la nota del bajo sin leer el acorde completo; confundir una dominante séptima con una sexta alemana por enarmonía; no distinguir una nota extraña de un acorde alterado; o no justificar hacia dónde tiende cada alteración.",
        html: `<div class="cap-kicker">Errores frecuentes</div>
          <h2 class="cap-h2">Lo que conviene evitar</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>Leer solo el bajo</h3><p>Un mismo bajo puede sostener acordes distintos: lee el acorde completo.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Confundir por enarmonía</h3><p>Sol7 y La♭–Do–Mi♭–Fa♯ suenan igual, pero se escriben y resuelven distinto.</p></div>
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Mala ortografía</h3><p>Sol♭ en lugar de Fa♯ cuando la nota debe ascender.</p></div>
            <div class="cap-card gold cap-anim" style="--i:3"><h3>Cromatismo sin dirección</h3><p>Si todo es excepcional, nada se percibe como excepcional.</p></div>
          </div>`
      },
      {
        id: "m4l7-06",
        caption: "Cromatismo con dirección: resuelve por semitono, cuida ortografía y conducción; integra por función.",
        narrate: "El oído tolera el cromatismo cuando percibe hacia dónde va. Cada nota alterada debe resolver por semitono o formar parte de un acorde con dirección clara. La ortografía y la conducción de voces son decisivas: integra los recursos por función, no como una lista de acordes.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Cromatismo con dirección</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Dirección", "Cada alteración tiende a resolver por semitono.", "gold", 0)}
            ${card("Ortografía", "Escribe la nota según su resolución y función.", "green", 1)}
            ${card("Conducción", "Mueve el cromatismo en la misma voz; cuida las paralelas.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">La pregunta clave: <strong>¿qué función cumple este acorde en esta frase?</strong></p>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C3", "G3", "E4", "C5"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M5L1 · La novena de dominante (D9)                                      */
  /* ---------------------------------------------------------------------- */
  C.m5l1 = {
    id: "m5l1", kicker: "Módulo 05",
    title: "La novena de dominante (D9)",
    subtitle: "Una péntada sobre el V grado: reglas de disposición, inversiones y resolución de la novena.",
    scenes: [
      {
        id: "m5l1-01",
        caption: "D7 + una tercera = péntada D9: Sol–Si–Re–Fa–La en Do. La novena añade una disonancia más.",
        narrate: "Si a la séptima de dominante le añades otra tercera obtienes una péntada: el acorde de novena de dominante. Sobre Sol, en Do mayor, suena Sol, Si, Re, Fa, La. Es el color de la música clásica y romántica por excelencia.",
        html: `<div class="cap-kicker">Acordes extendidos · Cápsula 01</div>
          <h1 class="cap-h1">La novena<br><em>de dominante</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">D7 + una tercera superpuesta = péntada sobre el V grado.</p>
          <div class="cap-row center" style="margin-top:14px">
            ${pill("Sol · 1", "gold")}${pill("Si · 3", "gold")}${pill("Re · 5", "green")}${pill("Fa · 7", "red")}${pill("La · 9", "gold")}
          </div>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("D7", "Sol–Si–Re–Fa: tétrada de dominante.", "gold", 2)}
            ${card("+ 3.ª", "Se añade otra tercera: la novena.", "green", 3)}
            ${card("D9", "Sol–Si–Re–Fa–La. Cifra 9/7.", "red", 4)}
          </div>`,
        cues: [{ at: 5.2, kind: "chord", notes: ["G3", "B3", "F4", "A4"], dur: 1.9, vel: 0.42 }]
      },
      {
        id: "m5l1-02",
        caption: "Novena mayor en mayor natural (Sol–La) y novena menor en menor armónica (Sol–La♭). A cuatro voces se omite la quinta.",
        narrate: "En la escala mayor natural la novena es mayor: Sol a La, y el acorde se cifra D9. En la menor armónica y en la mayor armónica la novena es menor: Sol a La bemol. A cuatro voces se suprime la quinta, Re, y quedan fundamental, tercera, séptima y novena.",
        html: `<div class="cap-kicker">Dos sabores de novena</div>
          <h2 class="cap-h2">Novena mayor o novena menor</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("D9", "Sol–Si–Re–Fa–La.<br><strong>Novena mayor</strong> en mayor natural.", "gold", 0)}
            ${card("D9 con 9ª menor", "Sol–Si–Re–Fa–La♭.<br><strong>Novena menor</strong> en menor armónica.", "red", 1)}
            ${card("A cuatro voces", "Se omite la 5.ª (Re):<br><strong>Sol–Si–Fa–La</strong>.", "green", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">La quinta es el elemento que no crea ninguna disonancia: suprimirla deja aire para la novena.</p>`,
        cues: [{ at: 3.2, kind: "progress", chords: [["G3", "B3", "F4", "A4"], ["G3", "B3", "F4", "Ab4"]], each: 1.5, dur: 1.35, vel: 0.42 }]
      },
      {
        id: "m5l1-03",
        caption: "La novena va por encima de la fundamental, a distancia mínima de novena y nunca en el bajo; resuelve bajando a la 5.ª de la tónica.",
        narrate: "Tres reglas de disposición: la novena debe ir por encima de la fundamental, nunca en el bajo; debe sonar a distancia mínima de novena, no pegada como una segunda; y resuelve descendiendo por grado conjunto hasta la quinta de la tónica.",
        html: `<div class="cap-kicker">Reglas de disposición</div>
          <h2 class="cap-h2">La novena, arriba y a distancia</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1 · Arriba", "La novena va por encima de la fundamental: <strong>nunca en el bajo</strong>.", "gold", 0)}
            ${card("2 · A distancia", "Mínimo una novena respecto de la fundamental: nada de segundas pegadas.", "green", 1)}
            ${card("3 · Resuelve abajo", "La novena baja a la <strong>5.ª de la tónica</strong>; los demás elementos siguen las reglas de la D7.", "red", 2)}
          </div>
          <div class="cap-row center" style="margin-top:12px">${pill("Cifra 9/7 en estado fundamental", "gold")}${pill("En menor: signo de la sensible", "green")}</div>`
      },
      {
        id: "m5l1-04",
        caption: "D9 → T en Do: Sol–Si–Fa–La → Do–Do–Mi–Sol. Si↑Do, Fa↓Mi, La↓Sol; la fundamental salta a Do.",
        narrate: "Escucha la resolución natural. La sensible Si sube a Do; la séptima Fa baja a Mi; la novena La baja a Sol, quinta de la tónica; y la fundamental Sol salta a Do. El resultado es una tónica completa.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">D9 → T en Do mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "D9 sin quinta → tónica en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Si ↑ Do", "gold")}${pill("Fa ↓ Mi", "red")}${pill("La ↓ Sol (5.ª)", "green")}${pill("Sol → Do", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["G2", "B3", "F4", "A4"], l: "D9", s: "Sol–Si–Fa–La (sin 5ª)" },
          { n: ["C3", "C4", "E4", "G4"], l: "T", s: "Do–Do–Mi–Sol" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.85, dur: 1.6, vel: 0.44 }]
      },
      {
        id: "m5l1-05",
        caption: "Inversiones: 1.ª (3.ª en el bajo, 7/6/5) y 3.ª (7.ª en el bajo, 4/2 con 10). La fundamental al tenor, la novena al soprano.",
        narrate: "La D9 tiene tres posiciones según la nota del soprano: de tercera, de séptima o de novena. En las inversiones, la primera lleva la tercera en el bajo y se cifra siete seis cinco; la tercera lleva la séptima en el bajo y se cifra cuatro dos con diez. La fundamental queda en el tenor y la novena en el soprano.",
        html: `<div class="cap-kicker">Inversiones</div>
          <h2 class="cap-h2">Cambia el bajo, no la tensión</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>1.ª inversión · 7/6/5</h3><p><strong>Tercera en el bajo</strong> (Si en Do). Resuelve en tónica fundamental o en primera inversión, con la fundamental o la quinta duplicada.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>3.ª inversión · 4/2 (+10)</h3><p><strong>Séptima en el bajo</strong> (Fa en Do). Resuelve en la <strong>primera inversión</strong> de la tónica.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Fundamental al tenor", "gold")}${pill("Novena al soprano", "green")}${pill("Novena en el bajo: rarísima (retardo 9–8)", "red")}</div>`
      },
      {
        id: "m5l1-06",
        caption: "Usos melódicos: la novena como retardo 9–8 (D9–8) o desplegada en arpegio; la D9 puede convertirse en D7.",
        narrate: "La novena también se usa melódicamente: como retardo de la fundamental, cuando el La baja a Sol dentro de la misma dominante, o formando parte de un arpegio. Es muy frecuente que la D9 se convierta en D7 al bajar la novena a la fundamental, o que desaparezca al resolver en una dominante incompleta.",
        html: `<div class="cap-kicker">La novena en la melodía</div>
          <h2 class="cap-h2">Retardo 9–8 y arpegios</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Retardo 9–8 · D9–8</h3><p>La novena (<strong>La</strong>) suena arriba y baja a la fundamental (<strong>Sol</strong>) del mismo acorde: <strong>D9–8</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Arpegio y D7</h3><p>La novena se despliega en la melodía; a menudo la D9 se vuelve <strong>D7</strong> o pierde la novena al resolver.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">Si escribieras la novena pegada a la fundamental, sería una tensión mal dispuesta: <strong>arriba y a distancia de novena</strong>.</p>`,
        cues: [{ at: 4.4, kind: "progress", chords: [["G2", "B3", "F4", "A4"], ["G2", "B3", "F4", "G4"]], each: 1.35, dur: 1.2, vel: 0.42 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M5L2 · La dominante novena sin fundamental (D/9)                        */
  /* ---------------------------------------------------------------------- */
  C.m5l2 = {
    id: "m5l2", kicker: "Módulo 05",
    title: "La dominante novena sin fundamental (D/9)",
    subtitle: "De Si–Re–Fa a la tétrada completa: D/9 (semidisminuida) y D/9♭ (séptima disminuida).",
    scenes: [
      {
        id: "m5l2-01",
        caption: "D9 sin fundamental = tétrada sobre la sensible: D/9 (Si–Re–Fa–La, semidisminuida) o D/9♭ (Si–Re–Fa–La♭, séptima disminuida).",
        narrate: "Si a la dominante novena le quitas la fundamental, Sol, queda una tétrada sobre la sensible: Si, Re, Fa, La, o Si, Re, Fa, La bemol. Son la séptima semidisminuida y la séptima disminuida, dos acordes riquísimos y muy versátiles.",
        html: `<div class="cap-kicker">Acordes extendidos · Cápsula 02</div>
          <h1 class="cap-h1">Dominante novena<br><em>sin fundamental</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Quitar el Sol de la D9 deja una tétrada sobre la sensible: el VII grado.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("D/9 · Si–Re–Fa–La", "Tríada disminuida + 7.ª menor: <strong>semidisminuida</strong> (dm). Solo en modo mayor.", "gold", 2)}
            ${card("D/9♭ · Si–Re–Fa–La♭", "Tríada disminuida + 7.ª disminuida: <strong>séptima disminuida</strong> (dd). En mayor y en menor.", "red", 3)}
          </div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["B2", "F3", "A3", "D4"], dur: 1.9, vel: 0.42 }]
      },
      {
        id: "m5l2-02",
        caption: "D/9 → T en Do mayor: Si–Fa–La–Re → Do–Mi–Sol–Do. Si↑Do, Fa↓Mi, La↓Sol, Re→Do; tónica completa.",
        narrate: "Escucha el D/9 en Do mayor: Si, Fa, La, Re, sin el Sol. La sensible Si sube a Do; la séptima Fa baja a Mi; la novena La baja a Sol; y el Re, que está por encima de la novena, resuelve a Do. El resultado es una tónica completa.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">D/9 → T en Do mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "D/9 (semidisminuida) → T completa")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Si ↑ Do", "gold")}${pill("Fa ↓ Mi", "red")}${pill("La ↓ Sol", "green")}${pill("Re → Do", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["B2", "F3", "A3", "D4"], l: "D/9", s: "Si–Fa–La–Re (sin Sol)" },
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "Do–Mi–Sol–Do" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.85, dur: 1.6, vel: 0.44 }]
      },
      {
        id: "m5l2-03",
        caption: "D/9♭ → t en Do menor: Si–Fa–La♭–Re → Do–Mi♭–Sol–Do. Dos tritonos (Si–Fa y Re–La♭) y séptima disminuida.",
        narrate: "En Do menor, la novena baja a La bemol: Si, Re, Fa, La bemol. El acorde tiene dos tritonos, Si con Fa y Re con La bemol, y una séptima disminuida, lo que lo vuelve más tenso. Resuelve en tónica menor: Si sube a Do, Fa baja a Mi bemol, La bemol baja a Sol y Re resuelve a Do.",
        html: `<div class="cap-col">
          <div class="cap-kicker">El color más oscuro</div>
          <h2 class="cap-h2">D/9♭ → t en Do menor</h2>
          <div style="margin-top:10px">${staffBox(0, "D/9♭ (séptima disminuida) → t menor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("2 tritonos: Si–Fa · Re–La♭", "red")}${pill("La♭ ↓ Sol", "gold")}${pill("Fa ↓ Mi♭", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: -3, events: [
          { n: ["B2", "F3", "Ab3", "D4"], l: "D/9♭", s: "Si–Fa–La♭–Re (sin Sol)" },
          { n: ["C3", "Eb3", "G3", "C4"], l: "t", s: "Do–Mi♭–Sol–Do" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.85, dur: 1.6, vel: 0.44 }]
      },
      {
        id: "m5l2-04",
        caption: "Resolución: sensible ↑ tónica, 7.ª ↓ 3.ª, 9.ª ↓ 5.ª. La quinta (Re) sube a la 3.ª si está bajo la novena, para evitar quintas paralelas.",
        narrate: "Las tres tendencias son las mismas: la sensible sube a la tónica, la séptima baja a la tercera y la novena baja a la quinta. La quinta del acorde, Re, merece atención: si va por encima de la novena baja a la fundamental o salta a la quinta; si va por debajo, sube a la tercera para evitar quintas paralelas con la novena.",
        html: `<div class="cap-kicker">Reglas de resolución</div>
          <h2 class="cap-h2">Qué hace cada nota</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Sensible · Si", "Sube a la <strong>fundamental</strong> de la tónica.", "gold", 0)}
            ${card("Séptima · Fa", "Baja a la <strong>tercera</strong> de la tónica.", "red", 1)}
            ${card("Novena · La", "Baja a la <strong>quinta</strong> de la tónica.", "green", 2)}
          </div>
          <div class="cap-grid two" style="margin-top:10px">
            <div class="cap-card gold cap-anim" style="--i:3"><h3>Quinta por encima de la 9.ª</h3><p>Resuelve a la fundamental o salta a la 5.ª de la tónica.</p></div>
            <div class="cap-card green cap-anim" style="--i:4"><h3>Quinta por debajo de la 9.ª</h3><p>Sube a la <strong>3.ª</strong> de la tónica: la tónica queda con la tercera duplicada.</p></div>
          </div>`
      },
      {
        id: "m5l2-05",
        caption: "Inversiones del D/9: Si (7) → T · Re (6/5) → T6 · Fa (4/3) → T6 · La (4/2) → T6; la 4.ª suele ser retardo 9–8.",
        narrate: "Lárez numera las inversiones por la nota que queda en el bajo. Con la sensible Si en el bajo, se cifra como un acorde de séptima fundamental y resuelve en tónica fundamental. Con Re en el bajo, seis cinco, resuelve en tónica en primera inversión. Con Fa, cuatro tres, también en primera inversión. Y con La, cuatro dos, en segunda inversión, aunque casi siempre es un retardo nueve ocho.",
        html: `<div class="cap-kicker">Inversiones</div>
          <h2 class="cap-h2">Del bajo de séptima al de novena</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Si · 7", "Sensible en el bajo.<br>→ <strong>T fundamental</strong>.", "gold", 0)}
            ${card("Re · 6/5", "Quinta en el bajo.<br>→ <strong>T6</strong>, 3.ª duplicada.", "green", 1)}
            ${card("Fa · 4/3", "Séptima en el bajo.<br>→ <strong>T6</strong>.", "gold", 2)}
            ${card("La · 4/2", "Novena en el bajo.<br>→ <strong>T6</strong>; rara: retardo 9–8.", "red", 3)}
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:10px">La forma más frecuente: <strong>Si en el bajo</strong>, cifrada como séptima.</p>`
      },
      {
        id: "m5l2-06",
        caption: "D/9 = séptima semidisminuida (también SII7 de La menor y VII de Do mayor). D/9♭ = séptima disminuida simétrica, que resuelve a cuatro tonalidades.",
        narrate: "Recuerda los dos nombres. El D/9 es la séptima semidisminuida, que también aparece como segundo grado séptima de La menor o como séptimo grado de Do mayor. El D/9 bemol es la séptima disminuida, simétrica y ambigua: según cómo la escribas puede resolver a cuatro tonalidades distintas.",
        html: `<div class="cap-kicker">Dos tétradas, dos personalidades</div>
          <h2 class="cap-h2">Semidisminuida o disminuida</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>D/9 · semidisminuida</h3><p><strong>Si–Re–Fa–La.</strong> Tríada disminuida + 7.ª menor. También es <strong>SII7</strong> de La menor y <strong>VII7</strong> de Do mayor.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>D/9♭ · séptima disminuida</h3><p><strong>Si–Re–Fa–La♭.</strong> Simétrica y ambigua: puede resolver a <strong>cuatro tonalidades</strong> según su escritura. No se omite ningún elemento.</p></div>
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["B2", "D3", "F3", "Ab3"], dur: 1.9, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M5L3 · Tríadas con sexta añadida                                       */
  /* ---------------------------------------------------------------------- */
  C.m5l3 = {
    id: "m5l3", kicker: "Módulo 05",
    title: "Tríadas con sexta añadida",
    subtitle: "T6, S6, s6 y d6: la sexta como disonancia que asciende a la tercera del acorde siguiente.",
    scenes: [
      {
        id: "m5l3-01",
        caption: "Tríada con sexta añadida = fundamental + 3.ª + 5.ª + 6.ª: T6 (Do–Mi–Sol–La), S6 (Fa–La–Do–Re), s6, d6.",
        narrate: "A partir del siglo dieciocho se usa otro acorde de cuatro sonidos: la tríada con una sexta añadida sobre la fundamental. En Do mayor son Do, Mi, Sol, La, la tónica con sexta, y Fa, La, Do, Re, la subdominante con sexta. La sexta es la nota disonante y expresiva.",
        html: `<div class="cap-kicker">Acordes extendidos · Cápsula 03</div>
          <h1 class="cap-h1">Tríadas con<br><em>sexta añadida</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">A la tríada se le suma una sexta: dulce, disonante y con ganas de subir.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("T6 · Do–Mi–Sol–La", "Tónica con sexta añadida. La sexta La sube a <strong>Si</strong>, 3.ª de D.", "gold", 2)}
            ${card("S6 · Fa–La–Do–Re", "Subdominante con sexta. La sexta Re sube a <strong>Mi</strong>, 3.ª de T.", "green", 3)}
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C3", "E3", "G3", "A3"], dur: 1.9, vel: 0.42 }]
      },
      {
        id: "m5l3-02",
        caption: "T6 → D: Do–Mi–Sol–La → Sol–Re–Sol–Si. La sexta La sube a Si y el acorde resuelve a una 5.ª ascendente.",
        narrate: "Escucha la tónica con sexta resolviendo en la dominante. La sexta La sube por grado conjunto a Si, tercera de Sol; el Do baja a Sol en el bajo, Mi baja a Re y Sol se mantiene. La disonancia La contra Sol se convierte en la consonancia Si contra Sol.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">T6 → D en Do mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "T6 → D: la sexta La asciende a Si")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("La ↑ Si (3.ª de D)", "gold")}${pill("Do → Sol (bajo)", "green")}${pill("Mi ↓ Re", "red")}${pill("Sol se mantiene", "gold")}</div>
        </div>`,
        staff: [{ clef: "bass", key: 0, events: [
          { n: ["C3", "E3", "G3", "A3"], l: "T6", s: "Do–Mi–Sol–La" },
          { n: ["G2", "D3", "G3", "B3"], l: "D", s: "Sol–Re–Sol–Si" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.85, dur: 1.6, vel: 0.44 }]
      },
      {
        id: "m5l3-03",
        caption: "S6 → T: cadencia plagal con sexta añadida. Fa–La–Do–Re → Do–Sol–Do–Mi; Re↑Mi y La↓Sol.",
        narrate: "La subdominante con sexta resuelve en la tónica: es la cadencia plagal con sexta añadida, de sonido inconfundiblemente eclesiástico y romántico. La sexta Re, en el soprano, sube a Mi, tercera de la tónica; el La baja a Sol, el Do se mantiene y el bajo Fa desciende a Do.",
        html: `<div class="cap-col">
          <div class="cap-kicker">La cadencia plagal con 6.ª</div>
          <h2 class="cap-h2">S6 → T en Do mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "S6 → T: cadencia plagal con sexta añadida")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Re ↑ Mi (3.ª de T)", "gold")}${pill("La ↓ Sol", "green")}${pill("Fa → Do (bajo)", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["F3", "A3", "C4", "D4"], l: "S6", s: "Fa–La–Do–Re" },
          { n: ["C3", "G3", "C4", "E4"], l: "T", s: "Do–Sol–Do–Mi" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.85, dur: 1.6, vel: 0.44 }]
      },
      {
        id: "m5l3-04",
        caption: "Cifrado: la 6.ª sobre la fundamental se cifra 6/5 (como una 7.ª en 1.ª inv.); 1.ª inv. → 4/3, 2.ª → 2, 3.ª → 7. La 6.ª suele ir al soprano.",
        narrate: "El cifrado coincide con el de una séptima en otra inversión, porque el bajo cifrado solo indica intervalos sobre el bajo. La sexta sobre la fundamental se cifra seis cinco; con la tercera en el bajo, cuatro tres; con la quinta, dos; y con la sexta en el bajo, siete. La sexta suele colocarse en el soprano para que se oiga su resolución.",
        html: `<div class="cap-kicker">Cifrado y disposición</div>
          <h2 class="cap-h2">Suena a tríada, se cifra como séptima</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("6.ª sobre la 1.ª", "Se cifra <strong>6/5</strong>.<br>Como una 7.ª en 1.ª inv.", "gold", 0)}
            ${card("3.ª en el bajo", "Se cifra <strong>4/3</strong>.", "green", 1)}
            ${card("5.ª en el bajo", "Se cifra <strong>2</strong>.", "gold", 2)}
            ${card("6.ª en el bajo", "Se cifra <strong>7</strong>.", "red", 3)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("La 6.ª, preferentemente al soprano", "gold")}${pill("Resolución libre: la 6.ª puede saltar a la 5.ª", "green")}</div>`
      },
      {
        id: "m5l3-05",
        caption: "En menor: t6 con 6.ª dórica (Fa♯↑Sol♯) o con 6.ª menor (Fa♮→Mi); s6 → t y d6 → II. La D6 solo se usa en secuencias.",
        narrate: "En modo menor, la tónica con sexta puede llevar sexta dórica, Fa sostenido en La menor, que sube directamente a la sensible Sol sostenido; o sexta menor, Fa natural, que resuelve en Mi y evita la segunda aumentada mediante un retardo o una escapada. La subdominante con sexta resuelve en tónica menor y la dominante menor con sexta en el segundo grado.",
        html: `<div class="cap-kicker">El modo menor</div>
          <h2 class="cap-h2">La sexta y la sensible</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("t6 con 6.ª dórica", "La–Do–Mi–<strong>Fa♯</strong> → D.<br>Fa♯ sube a Sol♯, sensible.", "gold", 0)}
            ${card("t6 con 6.ª menor", "La–Do–Mi–<strong>Fa♮</strong> → D.<br>Fa resuelve en Mi; Sol♯ llega por retardo o escapada.", "green", 1)}
            ${card("s6 y d6", "s6 (Re–Fa–La–Si) → t.<br><strong>d6</strong> → II grado.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">En mayor, <strong>D6 no se usa</strong> fuera de secuencias: resolvería en el II grado, un enlace no funcional.</p>`
      },
      {
        id: "m5l3-06",
        caption: "La 6.ª asciende por grado conjunto a la 3.ª del acorde siguiente: T6 → D, S6 → T, t6 → D. La disonancia se resuelve subiendo.",
        narrate: "Para reconocer una sexta añadida, escucha una tríada con un color dulce y una nota que pide subir por grado conjunto. Esa nota está a una sexta de la fundamental, o a una tercera por debajo si suena en el soprano. Tónica con sexta va a la dominante; subdominante con sexta, a la tónica.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Una sexta que pide subir</h2>
          <div class="cap-row center" style="margin-top:14px">
            ${pill("T6 → D", "gold")}${pill("→", "")}${pill("S6 → T", "green")}${pill("→", "")}${pill("t6 → D", "gold")}${pill("→", "")}${pill("d6 → II", "red")}
          </div>
          <p class="cap-text cap-anim" style="--i:1;margin-top:12px">La sexta es la disonancia: <strong>sube por grado conjunto a la tercera</strong> del acorde siguiente. El acorde resuelve a una quinta ascendente.</p>`,
        cues: [{ at: 4.4, kind: "progress", chords: [["F3", "A3", "C4", "D4"], ["C3", "G3", "C4", "E4"]], each: 1.45, dur: 1.3, vel: 0.42 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M5L4 · Séptimas y novenas en todos los grados. Extensiones              */
  /* ---------------------------------------------------------------------- */
  C.m5l4 = {
    id: "m5l4", kicker: "Módulo 05",
    title: "Séptimas y novenas en todos los grados. Extensiones",
    subtitle: "T7, SII7, DIII7… calidades y resoluciones; novenas sobre cualquier grado; undécima y decimotercera.",
    scenes: [
      {
        id: "m5l4-01",
        caption: "Sobre cada grado se apila una tercera más: T7 (MM), SII7 (mm), D7 (Mm), DVII7 (dm/dd)… misma ley, distintas calidades.",
        narrate: "La dominante séptima no es el único acorde de séptima. Sobre cada grado de la escala se superponen tres terceras y se obtiene una tétrada con su propia calidad. Las condiciones de disposición, cifra y resolución son las mismas que en la D7: solo cambian las dimensiones de los intervalos.",
        html: `<div class="cap-kicker">Acordes extendidos · Cápsula 04</div>
          <h1 class="cap-h1">Séptimas y novenas<br><em>en todos los grados</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Cada grado de la escala tiene su séptima: cambia la calidad, no la lógica.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("T7 · MM", "Do–Mi–Sol–Si.<br>Mayor + 7.ª mayor.", "gold", 2)}
            ${card("SII7 · mm", "Re–Fa–La–Do.<br>Menor + 7.ª menor.", "green", 3)}
            ${card("D7 · Mm", "Sol–Si–Re–Fa.<br>Mayor + 7.ª menor.", "red", 4)}
          </div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C3", "E3", "G3", "B3"], dur: 1.9, vel: 0.42 }]
      },
      {
        id: "m5l4-02",
        caption: "Séptimas diatónicas en Do: I T7 (MM) · II SII7 (mm) · III DIII7 (mm) · IV S7 (MM) · V D7 (Mm) · VI TVI7 (mm) · VII DVII7 (dm).",
        narrate: "Mira las séptimas diatónicas en Do mayor. Sobre el primero, Do, Mi, Sol, Si, es mayor con séptima mayor. Sobre el segundo, Re, Fa, La, Do, es menor con séptima menor. El cuarto es mayor con séptima mayor; el quinto es la dominante; el sexto es menor con séptima menor; y el séptimo, Si, Re, Fa, La, es semidisminuido.",
        html: `<div class="cap-kicker">El mapa diatónico</div>
          <h2 class="cap-h2">Siete grados, cuatro calidades</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("I · T7", "Do–Mi–Sol–Si<br><strong>MM</strong> · maj7", "gold", 0)}
            ${card("II · SII7", "Re–Fa–La–Do<br><strong>mm</strong> · m7", "green", 1)}
            ${card("III · DIII7", "Mi–Sol–Si–Re<br><strong>mm</strong> · m7", "gold", 2)}
            ${card("IV · S7", "Fa–La–Do–Mi<br><strong>MM</strong> · maj7", "green", 3)}
            ${card("V · D7", "Sol–Si–Re–Fa<br><strong>Mm</strong> · 7", "red", 4)}
            ${card("VI · TVI7", "La–Do–Mi–Sol<br><strong>mm</strong> · m7", "gold", 5)}
            ${card("VII · DVII7", "Si–Re–Fa–La<br><strong>dm</strong> · ø7 = D/9", "red", 6)}
          </div>`
      },
      {
        id: "m5l4-03",
        caption: "Toda séptima resuelve por grado conjunto: a una 5.ª ascendente (natural), a una 2.ª ascendente o a una 3.ª descendente. La 7.ª baja a la 3.ª del siguiente.",
        narrate: "Lárez resume tres resoluciones para cualquier acorde de séptima. La natural: el acorde va a otro situado una quinta por debajo y la séptima desciende por grado conjunto a la tercera del siguiente. La segunda: el acorde se mueve una segunda ascendente y la séptima puede bajar o subir. La tercera: el acorde se mueve una tercera descendente y la séptima resuelve igualmente por grado conjunto.",
        html: `<div class="cap-kicker">Tres caminos de resolución</div>
          <h2 class="cap-h2">La séptima siempre baja por grado</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("A una 5.ª ascendente", "Resolución <strong>natural</strong>: la 7.ª baja a la 3.ª del siguiente acorde.", "gold", 0)}
            ${card("A una 2.ª ascendente", "La 7.ª resuelve bajando o subiendo por grado conjunto.", "green", 1)}
            ${card("A una 3.ª descendente", "La 7.ª resuelve igualmente por grado conjunto.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Así funcionan las <strong>dominantes aparentes</strong>: T7→S, SII7→D… y las secuencias por quintas.</p>`,
        cues: [{ at: 5.0, kind: "progress", chords: [["D3", "F3", "A3", "C4"], ["G2", "D3", "F3", "B3"], ["C3", "E3", "G3", "C4"]], each: 1.35, dur: 1.2, vel: 0.42 }]
      },
      {
        id: "m5l4-04",
        caption: "Secuencias con séptimas: T7 – TVI7 – SII7 – D7 – T. Cada séptima se convierte en la tercera del acorde siguiente.",
        narrate: "Escucha una cadena de séptimas: Do séptima, La menor séptima, Re menor séptima, Sol séptima y Do. En cada paso la séptima baja por grado conjunto y se convierte en la tercera del acorde siguiente. La fundamental va bajando por quintas hasta cerrar en la tónica.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">T7 – TVI7 – SII7 – D7 – T</h2>
          <div style="margin-top:10px">${staffBox(0, "Séptimas diatónicas en Do: cadena por quintas")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("T7", "gold")}${pill("TVI7", "gold")}${pill("SII7", "green")}${pill("D7", "red")}${pill("T", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "E3", "G3", "B3"], l: "T7", s: "Do maj7" },
          { n: ["A2", "E3", "G3", "C4"], l: "TVI7", s: "La m7" },
          { n: ["D3", "A3", "C4", "F4"], l: "SII7", s: "Re m7" },
          { n: ["G2", "D3", "F3", "B3"], l: "D7", s: "Sol 7" },
          { n: ["C3", "E3", "G3", "C4"], l: "T", s: "Do" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.25, dur: 1.1, vel: 0.43 }]
      },
      {
        id: "m5l4-05",
        caption: "Novenas sobre otros grados: resolución natural a una 4.ª ascendente; péntadas naturales D9 (mayor), S9 (dórica) y dVI9 (eólica).",
        narrate: "También se forman novenas sobre los demás grados añadiendo una tercera a cualquier séptima. La resolución natural es la misma: a un acorde situado una cuarta ascendente; la novena baja a la quinta, la séptima a la tercera y la tercera sube o se mantiene. Son péntadas naturales la D9 en mayor, la S9 en menor dórica y la dVI9 en menor eólica.",
        html: `<div class="cap-kicker">Novenas en todos los grados</div>
          <h2 class="cap-h2">La misma ley, otra altura</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("D9", "En Do mayor natural.<br>Péntada natural.", "gold", 0)}
            ${card("S9", "En La menor dórica.<br>Domina el VII grado.", "green", 1)}
            ${card("dVI9", "En La menor eólica.<br>Domina el III grado.", "red", 2)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Resuelve a una 4.ª ascendente", "gold")}${pill("9.ª ↓ 5.ª", "green")}${pill("7.ª ↓ 3.ª", "red")}${pill("A 4 voces, sin quinta", "gold")}</div>`
      },
      {
        id: "m5l4-06",
        caption: "Extensiones: la 11.ª (4.ª) choca con la 3.ª: va sobre menores o como sus4. La 13.ª (6.ª) es el color de la dominante: G13 omite la 11.ª.",
        narrate: "Siguiendo la serie de terceras aparecen la undécima y la decimotercera. La undécima choca con la tercera del acorde mayor, por eso se usa sobre acordes menores o como suspensión. La decimotercera es el color de la dominante: un Sol trece contiene todas las notas, pero en la práctica se omite la undécima y a menudo la novena o la quinta.",
        html: `<div class="cap-kicker">Undécima y decimotercera</div>
          <h2 class="cap-h2">Más allá de la novena</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>11.ª · la 4.ª</h3><p>Choca con la 3.ª del acorde mayor (<strong>Do–Fa</strong>). Por eso va sobre acordes menores o como <strong>sus4</strong>.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>13.ª · la 6.ª</h3><p>Color de la dominante: <strong>Sol13</strong> = Sol–Si–Re–Fa–La–Do–Mi. Se omite la 11.ª y, a menudo, la 9.ª o la 5.ª.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("G13", "gold")}${pill("G9", "green")}${pill("G7♭9", "red")}${pill("G7♯11", "gold")}${pill("Cada 3.ª añadida = color", "green")}</div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["G3", "B3", "F4", "E5"], dur: 1.9, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M5L5 · El acorde chopiniano y las resoluciones irregulares              */
  /* ---------------------------------------------------------------------- */
  C.m5l5 = {
    id: "m5l5", kicker: "Módulo 05",
    title: "El acorde chopiniano y las resoluciones irregulares",
    subtitle: "D7 con sexta en lugar de quinta; resoluciones irregulares de la dominante según Piston.",
    scenes: [
      {
        id: "m5l5-01",
        caption: "Acorde chopiniano = D7 sin 5.ª + 6.ª: Sol–Si–Fa–Mi en Do. La 6.ª Mi salta una 3.ª descendente a Do.",
        narrate: "Cerramos el módulo con un acorde muy querido por Chopin y los románticos: la dominante séptima a la que se le quita la quinta y se le pone una sexta. En Do mayor, Sol, Si, Fa, Mi. Suena a la vez dulce y tensa, y la sexta Mi salta una tercera descendente hasta Do.",
        html: `<div class="cap-kicker">Acordes extendidos · Cápsula 05</div>
          <h1 class="cap-h1">El acorde<br><em>chopiniano</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">D7 sin quinta + sexta: Sol–Si–Fa–Mi. Una dominante «con luz» antes de la tónica.</p>
          <div class="cap-row center" style="margin-top:14px">${pill("Sol · 1", "gold")}${pill("Si · 3", "gold")}${pill("Fa · 7", "red")}${pill("Mi · 6 (13)", "green")}</div>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Sin quinta", "Se suprime Re y entra Mi: la sexta sustituye a la quinta.", "gold", 2)}
            ${card("Resolución", "La 6.ª Mi salta una <strong>3.ª descendente</strong> a Do (T o TVI).", "red", 3)}
          </div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["G3", "B3", "F4", "E5"], dur: 1.9, vel: 0.42 }]
      },
      {
        id: "m5l5-02",
        caption: "D7(6.ª) → T en Do: Sol–Si–Fa–Mi → Do–Mi–Sol–Do. Si↑Do, Fa↓Mi, Sol→Do y la sexta Mi salta ↓ a Do.",
        narrate: "Escucha la resolución. La sensible Si sube a Do; la séptima Fa baja a Mi, tercera de la tónica; el Sol salta a Do en el bajo; y la sexta Mi salta una tercera descendente hasta Do. La disonancia se resuelve con un gesto melódico inconfundible.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Sol–Si–Fa–Mi → Do</h2>
          <div style="margin-top:10px">${staffBox(0, "Acorde chopiniano en Do mayor: la 6.ª Mi salta a Do")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Si ↑ Do", "gold")}${pill("Fa ↓ Mi", "red")}${pill("Mi ↓ Do (3.ª)", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["G3", "B3", "F4", "E5"], l: "D7 (6.ª)", s: "Sol–Si–Fa–Mi" },
          { n: ["C4", "E4", "G4", "C5"], l: "T", s: "la 6.ª Mi salta a Do" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.9, dur: 1.65, vel: 0.44 }]
      },
      {
        id: "m5l5-03",
        caption: "La 6.ª es mayor en mayor y menor en menor; se analiza como apoyatura no resuelta o escapada; se escribe como 13.ª respecto al bajo, casi siempre en el soprano.",
        narrate: "La sexta del acorde chopiniano es mayor en modo mayor y menor en modo menor. Puede analizarse como una apoyatura que no resuelve o como una escapada. En el bajo cifrado aparece como treceava respecto al bajo, es decir una sexta octavada, y generalmente en el soprano. Resuelve saltando una tercera descendente a la fundamental de la tónica o a la tercera del sexto grado.",
        html: `<div class="cap-kicker">Cómo se escribe y se entiende</div>
          <h2 class="cap-h2">Una sexta con nombre de treceava</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("6.ª mayor o menor", "Mayor en modo mayor; menor en modo menor.", "gold", 0)}
            ${card("Apoyatura o escapada", "Una apoyatura no resuelta de la 5.ª, o una escapada.", "green", 1)}
            ${card("13.ª en el bajo cifrado", "Sexta octavada respecto al bajo, casi siempre en el <strong>soprano</strong>.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Salta una <strong>3.ª descendente</strong> a Do: fundamental de T o tercera de TVI (La menor).</p>`
      },
      {
        id: "m5l5-04",
        caption: "Resoluciones irregulares (Piston, cap. 17): deceptiva o rota, elidida, retardada, por cambio de función e irregular de la sensible.",
        narrate: "Piston llama resoluciones irregulares a las formas en que la dominante evita su resolución natural sin dejar de ser tonal. La deceptiva o rota va a un acorde distinto de la tónica, como el sexto grado. La elidida salta a otro acorde sin que aparezca la tónica. La retardada prolonga la dominante con interpolaciones. También están el cambio de función y la sensible interna que desciende o salta en lugar de subir.",
        html: `<div class="cap-kicker">Piston · capítulo 17</div>
          <h2 class="cap-h2">Cinco modos de no resolver (del todo)</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Deceptiva o rota", "Sol7 → La menor (TVI). La sensible sube y la 7.ª baja.", "gold", 0)}
            ${card("Elidida", "La dominante salta a otro acorde que inicia nueva frase: Sol7 → Re7 → Sol.", "green", 1)}
            ${card("Retardada", "Se prolonga con acordes de paso o retardos y resuelve después.", "gold", 2)}
            ${card("Cambio de función", "La dominante se reinterpreta como otro acorde: séptima secundaria.", "red", 3)}
            ${card("Sensible irregular", "En voz interna, la sensible desciende o salta en vez de subir a la tónica.", "red", 4)}
          </div>`
      },
      {
        id: "m5l5-05",
        caption: "Cadencia rota en Do: Sol7 → La menor (TVI). Si↑Do y Fa↓Mi; la disonancia se resuelve, pero la tónica no llega.",
        narrate: "Escucha una resolución deceptiva en Do mayor. La dominante séptima, Sol, Si, Re, Fa, resuelve en La menor: la sensible Si sube a Do y la séptima Fa baja a Mi, exactamente como manda la regla. La disonancia se resuelve, pero la tónica no aparece: la llegada queda suspendida.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Resolución deceptiva</div>
          <h2 class="cap-h2">Sol7 → La menor</h2>
          <div style="margin-top:10px">${staffBox(0, "Cadencia rota: D7 → TVI")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Si ↑ Do", "gold")}${pill("Fa ↓ Mi", "red")}${pill("La menor: TVI", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["G2", "D3", "F3", "B3"], l: "D7", s: "Sol–Re–Fa–Si" },
          { n: ["A2", "C3", "E3", "A3"], l: "TVI", s: "La–Do–Mi–La" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.9, dur: 1.65, vel: 0.44 }]
      },
      {
        id: "m5l5-06",
        caption: "Mapa del cromatismo: subdominantes alteradas, dominantes secundarias, dominantes extendidas y préstamos modales.",
        narrate: "Con los acordes extendidos queda completo el vocabulario de la tonalidad expandida. Ordenado por función: subdominantes alteradas, como el napolitano o las sextas aumentadas; dominantes secundarias y dominantes sin fundamental; dominantes extendidas, como la novena, el acorde chopiniano o la decimotercera; y préstamos modales.",
        html: `<div class="cap-kicker">Síntesis del cromatismo armónico</div>
          <h2 class="cap-h2">El mapa completo, ordenado por función</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Subdominantes alteradas", "sII, sII♭, s, sextas aumentadas, SII7…", "gold", 0)}
            ${card("Dominantes secundarias", "(D7)D, (D7)S, (D7)SII… y D/9, D/9♭.", "red", 1)}
            ${card("Dominantes extendidas", "D9, D7(6.ª), D13, D7 con 5.ª alterada.", "green", 2)}
            ${card("Préstamos modales", "tVI♭, tIII♭, s, S, SII… según el modo.", "gold", 3)}
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:10px">El compositor del siglo XX hereda este vocabulario y lo lleva más allá: <strong>disuelve la tonalidad</strong>.</p>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C3", "E3", "G3", "C4"], dur: 1.8, vel: 0.4 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M6L1 · La polifonía del siglo XVI: modos, finalis y música ficta        */
  /* ---------------------------------------------------------------------- */
  C.m6l1 = {
    id: "m6l1", kicker: "Módulo 08",
    title: "La polifonía del siglo XVI: modos, finalis y música ficta",
    subtitle: "Qué es el contrapunto; los modos eclesiásticos en la práctica polifónica; alteraciones no escritas.",
    scenes: [
      {
        id: "m6l1-01",
        caption: "Contrapunto = melodías independientes que suenan a la vez. Astor lo estudia en tres bloques: severo, libre e imitado.",
        narrate: "El contrapunto es el arte de combinar dos o más melodías independientes que suenan simultáneamente. A diferencia de la armonía de acordes, cada voz conserva un perfil melódico propio. Astor lo estudia en tres bloques: contrapunto severo, libre e imitado.",
        html: `<div class="cap-kicker">Contrapunto modal · Cápsula 01</div>
          <h1 class="cap-h1">Contrapunto modal:<br><em>el arte de la línea</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Varias melodías independientes suenan a la vez; la consonancia está al servicio de la línea.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Severo", "Consonancia y disonancia sobre un cantus firmus: 1:1, 2:1, 4:1, retardos.", "gold", 2)}
            ${card("Libre", "Sin cantus firmus: cadencias, forma y tránsitos modales.", "green", 3)}
            ${card("Imitado", "Una voz propone una idea y las demás la retoman: prepara el motete.", "red", 4)}
          </div>`
      },
      {
        id: "m6l1-02",
        caption: "Cinco modos en uso: dórico (Re), frigio (Mi), mixolidio (Sol), eólico (La) y jónico (Do); se transportan a la cuarta con un bemol.",
        narrate: "En el siglo dieciséis se usaban cinco modos principalmente: dórico sobre Re, frigio sobre Mi, mixolidio sobre Sol, eólico sobre La y jónico sobre Do. Cada uno se define por su finalis, la nota de reposo, y por su escala; y podía transportarse a la cuarta superior con un bemol en la armadura.",
        html: `<div class="cap-kicker">Los cinco modos</div>
          <h2 class="cap-h2">Finalis y color</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Dórico · Re", "3ª menor, 6ª mayor.", "gold", 0)}
            ${card("Frigio · Mi", "2ª menor; su sensible es Fa.", "red", 1)}
            ${card("Mixolidio · Sol", "3ª mayor, 7ª menor.", "green", 2)}
            ${card("Eólico · La", "6ª y 7ª menores.", "gold", 3)}
            ${card("Jónico · Do", "3ª y 7ª mayores: germen del modo mayor.", "green", 4)}
          </div>`
      },
      {
        id: "m6l1-03",
        caption: "Modo dórico en Re: Re–Mi–Fa–Sol–La–Si–Do–Re. Finalis Re; dominante (recitación) La; en cadencias, Do♯ por música ficta.",
        narrate: "Escucha el modo dórico en Re: Re, Mi, Fa, Sol, La, Si, Do, Re. La finalis es Re y la dominante, la nota de recitación de la salmodia, es La. Es un modo menor por su tercera Fa, pero tiene sexta mayor, Si. En las cadencias se introduce Do sostenido como sensible mediante música ficta.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Dórico en Re: finalis y dominante</h2>
          <div style="margin-top:10px">${staffBox(0, "Modo dórico en Re (1.ª mitad)")}${staffBox(1, "Modo dórico en Re (2.ª mitad)")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Finalis: Re", "gold")}${pill("Dominante: La", "green")}${pill("Sensible ficta: Do♯", "red")}</div>
        </div>`,
        staff: [
          { clef: "treble", key: 0, events: [
            { n: ["D4"], l: "Finalis", s: "Re" }, { n: ["E4"], s: "II" }, { n: ["F4"], s: "III" }, { n: ["G4"], s: "IV" }
          ] },
          { clef: "treble", key: 0, events: [
            { n: ["A4"], l: "Dominante", s: "La" }, { n: ["B4"], s: "VI" }, { n: ["C5"], s: "VII" }, { n: ["D5"], l: "Finalis", s: "VIII" }
          ] }
        ],
        cues: [
          { at: 1.8, kind: "staff", slot: 0, each: 0.42, dur: 0.46, vel: 0.42 },
          { at: 4.4, kind: "staff", slot: 1, each: 0.42, dur: 0.46, vel: 0.42 }
        ]
      },
      {
        id: "m6l1-04",
        caption: "Música ficta: alteraciones no escritas que se aplican al cantar. Si♭ evita el tritono; Do♯, Sol♯ o Fa♯ forman la sensible en las cadencias.",
        narrate: "Los compositores del siglo dieciséis no escribían todas las alteraciones que se cantaban. La música ficta, o semitonía subintelecta, reúne esas alteraciones aplicadas en la ejecución: rebajar el Si a Si bemol para evitar el tritono, o subir Fa a Fa sostenido, Do a Do sostenido o Sol a Sol sostenido para formar la sensible en las cadencias.",
        html: `<div class="cap-kicker">Música ficta</div>
          <h2 class="cap-h2">Lo que suena y no se escribe</h2>
          <p class="cap-text" style="margin-bottom:10px"><em>Semitonía subintelecta</em>: alteraciones que el intérprete aplica sin verlas escritas.</p>
          <div class="cap-grid three" style="margin-top:10px">
            ${card("Evitar el tritono", "Se rebaja <strong>Si → Si♭</strong>, sobre todo en el modo de Re.", "gold", 0)}
            ${card("Formar la sensible", "<strong>Do♯</strong> en Re, <strong>Sol♯</strong> en La, <strong>Fa♯</strong> en Sol.", "green", 1)}
            ${card("Corregir relaciones", "Evita falsas relaciones e intervalos melódicos incómodos.", "red", 2)}
          </div>`,
        cues: [{ at: 4.8, kind: "progress", chords: [["B3", "F4"], ["Bb3", "F4"]], each: 1.35, dur: 1.2, vel: 0.42 }]
      },
      {
        id: "m6l1-05",
        caption: "Modalidad = sistema abierto: se cadencia en Re, Sol o La sin cambiar de centro («total modal»). La tonalidad es un sistema cerrado.",
        narrate: "La tonalidad es un sistema cerrado: se está en Do o en La, pero no en ambas a la vez. La modalidad es un sistema abierto: se puede cadencia en Re, después en Sol y en La, y seguir discurriendo como si nada hubiera pasado. Astor habla de un total modal, por analogía con el total cromático. Una cadencia modal no implica modulación.",
        html: `<div class="cap-kicker">Sistema abierto, sistema cerrado</div>
          <h2 class="cap-h2">Cadencia no es modulación</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>Modalidad · abierta</h3><p>Se cadencia en <strong>Re</strong>, luego en <strong>Sol</strong> o <strong>La</strong>, y se sigue en el mismo material modal. Un <strong>total modal</strong>.</p></div>
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Tonalidad · cerrada</h3><p>Se está en Do o en La, <strong>no en ambas</strong> a la vez: un centro único y jerárquico.</p></div>
          </div>
          <div class="cap-row center" style="margin-top:12px">${pill("Cadencia en Re", "gold")}${pill("→", "")}${pill("Cadencia en Sol", "green")}${pill("→", "")}${pill("Cadencia en La", "gold")}${pill("mismo modo", "green")}</div>`
      },
      {
        id: "m6l1-06",
        caption: "Voces: soprano, contralto, tenor y bajo; claves modernas de sol y fa. Cláusula modal: una voz desciende por grado y otra sube por semitono.",
        narrate: "Las melodías se mueven en el ámbito de la voz humana: soprano, contralto, tenor y bajo. Astor permite escribir con las claves modernas de sol y fa. La cláusula o cadencia modal es el gesto con el que las voces llegan a la finalis: una voz desciende por grado conjunto y otra asciende por semitono.",
        html: `<div class="cap-kicker">Voces y cláusula</div>
          <h2 class="cap-h2">Cómo llega la polifonía a su reposo</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Cuatro voces</h3><p><strong>Soprano, contralto, tenor y bajo</strong>, en <strong>claves modernas</strong> de sol y fa. Notación mensural blanca pasada a notación moderna.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Cláusula modal</h3><p>Una voz <strong>desciende por grado conjunto</strong> hacia la finalis; otra <strong>sube por semitono</strong> (sensible, a menudo ficta).</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Una voz baja por grado", "gold")}${pill("Otra sube por semitono", "green")}${pill("Movimiento convergente", "red")}</div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M6L2 · Reglas de construcción melódica                                   */
  /* ---------------------------------------------------------------------- */
  C.m6l2 = {
    id: "m6l2", kicker: "Módulo 08",
    title: "Reglas de construcción melódica",
    subtitle: "Intervalos permitidos, orden de los saltos, equilibrio, clímax, comienzo y final.",
    scenes: [
      {
        id: "m6l2-01",
        caption: "La melodía modal es un arco: empieza por 1.º o 5.º grado, alcanza un clímax único, desciende y termina en la finalis con sensible.",
        narrate: "Antes de combinar melodías hay que saber escribir una sola. La melodía del siglo dieciséis no es una sucesión arbitraria de notas: es un arco cuidado que comienza por el primero o el quinto grado, alcanza un clímax único y desciende hacia la finalis precedida por la sensible.",
        html: `<div class="cap-kicker">Contrapunto modal · Cápsula 02</div>
          <h1 class="cap-h1">Construir<br><em>una melodía modal</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">La línea es un arco: comienzo, clímax único y reposo en la finalis.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Comienzo", "Por el <strong>1.º o 5.º grado</strong> del modo.", "gold", 2)}
            ${card("Clímax", "Se alcanza <strong>una sola vez</strong>, hacia el centro o los dos tercios.", "green", 3)}
            ${card("Final", "En la <strong>finalis</strong>, precedida por la sensible.", "red", 4)}
          </div>`
      },
      {
        id: "m6l2-02",
        caption: "Intervalos válidos: 2.ª M/m, 3.ª M/m, 4.ª J, 5.ª J, 6.ª menor ascendente y 8.ª J. Prohibidos: tritono, 2.ª aumentada, 6.ª mayor, 7.ª, 9.ª.",
        narrate: "En los ejercicios en redondas se admiten la segunda mayor o menor, la tercera mayor o menor, la cuarta justa, la quinta justa, la sexta menor ascendente y la octava justa. Quedan fuera el tritono, la segunda aumentada, la sexta mayor, la séptima y la novena, y tampoco dos saltos pueden sumar séptima o novena.",
        html: `<div class="cap-kicker">Intervalos melódicos</div>
          <h2 class="cap-h2">Lo que canta la línea</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card green cap-anim" style="--i:0"><h3>Permitidos</h3><p><strong>2ª M/m · 3ª M/m · 4ª J · 5ª J · 6ª menor ascendente · 8ª J.</strong> El cromatismo queda excluido en los ejercicios.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Prohibidos</h3><p><strong>Tritono, 2ª aumentada, 5ª disminuida</strong>; 6ª mayor, 7.ª y 9.ª. Dos saltos no pueden sumar 7.ª o 9.ª.</p></div>
          </div>
          <div class="cap-row" style="margin-top:12px">${pill("Grado conjunto: textura básica", "gold")}${pill("Salto: recurso a equilibrar", "green")}</div>`
      },
      {
        id: "m6l2-03",
        caption: "Orden interválico: al subir, los saltos grandes van antes que los pequeños; al bajar, los pequeños antes que los grandes. Máximo dos saltos seguidos.",
        narrate: "Astor resume el orden y el equilibrio. En las líneas ascendentes, los intervalos grandes preceden a los pequeños; en las descendentes, los pequeños preceden a los grandes. No más de dos saltos consecutivos en la misma dirección, sin formar séptimas ni novenas, y todo salto se compensa después con grado conjunto en sentido contrario.",
        html: `<div class="cap-kicker">Orden y equilibrio</div>
          <h2 class="cap-h2">Saltar para luego caminar</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Si sube", "Primero los intervalos <strong>grandes</strong>; después los pequeños.", "gold", 0)}
            ${card("Si baja", "Primero los <strong>pequeños</strong>; al final, los grandes.", "green", 1)}
            ${card("Máximo dos saltos", "En la misma dirección. Prohibido que sumen <strong>7ª o 9ª</strong>.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Todo salto se compensa con <strong>grado conjunto en dirección contraria</strong>: después de subir, se baja por grados.</p>`,
        cues: [{ at: 4.8, kind: "seq", notes: ["D4", "F4", "E4", "D4", "G4", "A4"], step: 0.36, dur: 0.42, vel: 0.42 }]
      },
      {
        id: "m6l2-04",
        caption: "Melodía modelo en Re dórico: Re–Fa–Mi–Re–Sol–La (clímax)–Sol–Fa–Do♯–Re. Arco equilibrado y cláusula final.",
        narrate: "Escucha un extracto de la melodía modelo en Re dórico. Comienza en la finalis, salta al principio y compensa con grados conjuntos, alcanza el clímax La una sola vez y desciende hasta la cláusula final: Do sostenido, sensible ficta, que sube a Re.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Un arco en Re dórico</h2>
          <div style="margin-top:10px">${staffBox(0, "Melodía modal en Re dórico (1.ª parte)")}${staffBox(1, "Melodía modal en Re dórico (2.ª parte)")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Comienzo: finalis", "gold")}${pill("Clímax único: La", "green")}${pill("Cláusula: Do♯ → Re", "red")}</div>
        </div>`,
        staff: [
          { clef: "treble", key: 0, events: [
            { n: ["D4"], l: "Finalis", s: "inicio" }, { n: ["F4"] }, { n: ["E4"] }, { n: ["D4"] }, { n: ["G4"] }
          ] },
          { clef: "treble", key: 0, events: [
            { n: ["A4"], l: "Clímax", s: "único" }, { n: ["G4"] }, { n: ["F4"] },
            { n: ["C#4"], l: "Sensible", s: "ficta" }, { n: ["D4"], l: "Finalis", s: "final" }
          ] }
        ],
        cues: [
          { at: 1.8, kind: "staff", slot: 0, each: 0.38, dur: 0.42, vel: 0.44 },
          { at: 4.9, kind: "staff", slot: 1, each: 0.38, dur: 0.42, vel: 0.44 }
        ]
      },
      {
        id: "m6l2-05",
        caption: "Frigio: la sensible está en el II grado (Fa→Mi). El clímax va una sola vez; el perfil más equilibrado es el arco.",
        narrate: "El comienzo es siempre el primero o el quinto grado. El final termina en la tónica precedida por la sensible; en el modo frigio, la sensible está en el segundo grado: Fa que baja a Mi. El punto culminante se alcanza una sola vez por ejercicio, y el perfil más equilibrado es el arco: ascenso gradual, clímax y descenso.",
        html: `<div class="cap-kicker">Detalles que deciden</div>
          <h2 class="cap-h2">Comienzo, clímax y final</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Comienzo", "Por el <strong>1.º o 5.º grado</strong> del modo.", "gold", 0)}
            ${card("Clímax", "Una sola vez; en el centro o en los dos tercios.", "green", 1)}
            ${card("Final", "En la finalis con sensible. En <strong>frigio: Fa → Mi</strong>.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">El perfil ideal: registro medio-grave, <strong>ascenso gradual</strong>, clímax, descenso y reposo.</p>`
      },
      {
        id: "m6l2-06",
        caption: "La prueba definitiva es cantarla: si un salto incomoda, el clímax se repite o el final no reposa, la regla escrita no basta.",
        narrate: "La prueba definitiva de una melodía modal es cantarla. Si al cantarla un salto te resulta incómodo, si el clímax llega dos veces o si el final no reposa, la regla escrita no basta. Victoria y Palestrina escribían para voces humanas: la melodía debe respirar como una frase hablada.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Una melodía que se canta</h2>
          <div class="cap-row center" style="margin-top:14px">
            ${pill("2.ª, 3.ª, 4.ª, 5.ª y 6.ª menor ascendente", "gold")}${pill("Sin tritonos", "red")}${pill("Dos saltos como máximo", "green")}
          </div>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Arco</h3><p>Subir, culminar una vez, bajar y reposar en la finalis.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Cantabilidad</h3><p>La línea debe respirar como una frase hablada.</p></div>
          </div>`,
        cues: [{ at: 4.8, kind: "seq", notes: ["C#4", "D4"], step: 0.55, dur: 0.6, vel: 0.42 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M6L3 · Modelo 1:1: consonancias a dos voces                              */
  /* ---------------------------------------------------------------------- */
  C.m6l3 = {
    id: "m6l3", kicker: "Módulo 08",
    title: "Modelo 1:1: consonancias a dos voces",
    subtitle: "Nota contra nota sobre un cantus firmus: consonancias, intervalos prohibidos, movimiento de las voces y cláusula.",
    scenes: [
      {
        id: "m6l3-01",
        caption: "Modelo 1:1: redonda contra redonda. Solo consonancias: 3.ª, 6.ª, 5.ª J, 8.ª J y unísono. La 2.ª, la 7.ª, el tritono y la 4.ª sobre el bajo no.",
        narrate: "El primer ejercicio de contrapunto severo es una nota contra una nota, redondas contra redondas. Se usan solo intervalos consonantes: tercera y sexta mayores o menores, quinta justa, octava justa y unísono. Quedan fuera la segunda, la séptima, el tritono y la cuarta justa sobre el bajo, que a dos voces no es consonancia.",
        html: `<div class="cap-kicker">Contrapunto modal · Cápsula 03</div>
          <h1 class="cap-h1">Modelo 1:1:<br><em>nota contra nota</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Solo consonancias, pero cada elección condiciona la siguiente. Piensa dos melodías a la vez.</p>
          <div class="cap-row center" style="margin-top:14px">${pill("3ª", "gold")}${pill("6ª", "gold")}${pill("5ª J", "green")}${pill("8ª J", "green")}${pill("Unísono", "green")}</div>
          <div class="cap-row center" style="margin-top:8px">${pill("Prohibidas: 2ª · 7ª · tritono · 4ª sobre el bajo", "red")}</div>`
      },
      {
        id: "m6l3-02",
        caption: "Contrapunto 1:1 sobre cantus firmus dórico (extracto): 5ª, 8ª, 3ª, 5ª, 3ª, 3ª. La voz superior es también una melodía.",
        narrate: "Escucha las primeras notas del modelo sobre el cantus firmus dórico. La voz inferior canta Re, Fa, Mi, Re, Sol, Fa. La superior responde La, Fa, Sol, La, Si, La. Los intervalos verticales son quinta, octava, tercera, quinta, tercera y tercera: todas consonancias, y la voz superior tiene vida propia.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">1:1 sobre cantus firmus dórico</h2>
          <div style="margin-top:10px">${staffBox(0, "Modelo 1:1 sobre CF dórico (compases 1–6)")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("5ª · 8ª · 3ª", "gold")}${pill("5ª · 3ª · 3ª", "green")}${pill("Sin paralelas", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["D3", "A4"], l: "1", s: "5ª" }, { n: ["F3", "F4"], l: "2", s: "8ª" }, { n: ["E3", "G4"], l: "3", s: "3ª" },
          { n: ["D3", "A4"], l: "4", s: "5ª" }, { n: ["G3", "B4"], l: "5", s: "3ª" }, { n: ["F3", "A4"], l: "6", s: "3ª" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 0.95, dur: 0.85, vel: 0.44 }]
      },
      {
        id: "m6l3-03",
        caption: "Cláusula final: la voz superior sube por semitono (Do→Re) y el cantus firmus baja por grado conjunto (Mi→Re): movimiento contrario hacia la octava.",
        narrate: "Mira el final del modelo: la voz superior canta Re, Do, Re mientras el cantus firmus hace Fa, Mi, Re. Las verticales son sexta, sexta y octava. En la cláusula, la voz superior sube por semitono, Do a Re, y el cantus firmus baja por grado conjunto, Mi a Re: movimiento contrario hacia la octava.",
        html: `<div class="cap-col">
          <div class="cap-kicker">La cláusula</div>
          <h2 class="cap-h2">Dos voces convergen en la octava</h2>
          <div style="margin-top:10px">${staffBox(0, "Cláusula final sobre Re: 6ª–6ª–8ª")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Do ↑ Re", "gold")}${pill("Mi ↓ Re", "green")}${pill("Movimiento contrario", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["F3", "D4"], l: "9", s: "6ª" }, { n: ["E3", "C4"], l: "10", s: "6ª" }, { n: ["D3", "D4"], l: "11", s: "8ª · cláusula" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.44 }]
      },
      {
        id: "m6l3-04",
        caption: "Prohibiciones: 5.ª y 8.ª consecutivas (también por movimiento contrario), directas por salto, unísono directo y falsas relaciones de tritono o cromáticas.",
        narrate: "Las prohibiciones son claras: nada de quintas u octavas consecutivas, ni siquiera por movimiento contrario; nada de llegar por salto a una quinta u octava por movimiento directo; el unísono se alcanza por movimiento contrario u oblicuo; y se evitan las falsas relaciones de tritono o cromáticas entre voces distintas.",
        html: `<div class="cap-kicker">Lo que delata al principiante</div>
          <h2 class="cap-h2">Paralelas, directas y falsas relaciones</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>5.ª y 8.ª consecutivas</h3><p>Prohibidas aunque las voces vayan en <strong>direcciones opuestas</strong>.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Directas por salto</h3><p>Evita llegar por salto a una 5.ª u 8.ª. La 8.ª directa entre extremos solo si la voz superior va por grado conjunto.</p></div>
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Unísono</h3><p>No se entra ni se sale por movimiento directo: contrario u oblicuo.</p></div>
            <div class="cap-card gold cap-anim" style="--i:3"><h3>Falsa relación</h3><p>Tritono o cromatismo entre voces distintas: se corrige con ficta o grado conjunto.</p></div>
          </div>`
      },
      {
        id: "m6l3-05",
        caption: "Error típico: elegir cada intervalo aislado y olvidar la melodía. Antes de las consonancias, tararea la voz superior: ¿clímax único? ¿cláusula final?",
        narrate: "El error típico del principiante es elegir cada intervalo de forma aislada y olvidar que la voz superior debe ser una melodía con sentido. Antes de comprobar las consonancias, tararea la voz superior sola: debe cumplir las reglas melódicas, tener un clímax único y terminar en la finalis precedida por la sensible.",
        html: `<div class="cap-kicker">Pensar en dos melodías</div>
          <h2 class="cap-h2">La prueba de tararear</h2>
          <div class="cap-row center" style="margin-top:14px">${pill("¿Canta sola la voz superior?", "gold")}${pill("¿Clímax único?", "green")}${pill("¿Termina con cláusula?", "red")}</div>
          <p class="cap-text cap-anim" style="--i:1;margin-top:12px">Cada voz, por separado, debe ser una buena melodía. La consonancia vertical es la consecuencia, no la excusa.</p>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Cruce de voces", "Se admite el cruce; la nota común no se mantiene más de un compás.", "gold", 2)}
            ${card("Música ficta", "Corrige tritonos y forma sensibles de cadencia.", "green", 3)}
          </div>`,
        cues: [{ at: 4.6, kind: "chord", notes: ["D3", "A4"], dur: 1.8, vel: 0.4 }]
      },
      {
        id: "m6l3-06",
        caption: "En resumen: consonancias 3.ª, 6.ª, 5.ª J, 8.ª J y unísono; sin paralelas ni directas por salto; cláusula por movimiento contrario.",
        narrate: "En resumen: en el modelo uno a uno solo suenan terceras, sextas, quintas justas, octavas justas y unísonos. Evita las sucesiones de quintas y octavas, también por movimiento contrario, y las directas por salto. Y cuida la cláusula final, preferentemente por movimiento contrario y grado conjunto hacia la octava.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">1:1 en tres ideas</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Consonancias", "3.ª, 6.ª, 5.ª J, 8.ª J y unísono. Nada más.", "gold", 0)}
            ${card("Sin paralelas", "Ni 5.ª/8.ª consecutivas, ni directas por salto.", "red", 1)}
            ${card("Cláusula", "Octava final por movimiento contrario y grado conjunto.", "green", 2)}
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M6L4 · Disonancias melódicas: el modelo 2:1                              */
  /* ---------------------------------------------------------------------- */
  C.m6l4 = {
    id: "m6l4", kicker: "Módulo 08",
    title: "Disonancias melódicas: el modelo 2:1",
    subtitle: "Dos notas contra una: notas de paso y bordaduras inferiores en la parte débil.",
    scenes: [
      {
        id: "m6l4-01",
        caption: "Modelo 2:1: dos valores contra una redonda. En los puntos fuertes hay consonancia; en la parte débil, notas de paso y bordaduras inferiores.",
        narrate: "Con el modelo dos a uno empieza el movimiento. Frente a cada redonda del cantus firmus, la voz contrapuntante presenta dos valores, normalmente dos blancas. En los puntos fuertes sigue habiendo consonancia, pero en las partes débiles pueden aparecer disonancias melódicas: notas de paso y bordaduras inferiores.",
        html: `<div class="cap-kicker">Contrapunto modal · Cápsula 04</div>
          <h1 class="cap-h1">Modelo 2:1:<br><em>el movimiento empieza</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Dos notas contra una: el tiempo fuerte es consonante; la parte débil puede ser disonante.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Punto fuerte", "Consonancia con el cantus firmus.", "gold", 2)}
            ${card("Parte débil", "<strong>Nota de paso</strong> o <strong>bordadura inferior</strong>: disonancia melódica.", "green", 3)}
          </div>`
      },
      {
        id: "m6l4-02",
        caption: "Modelo 2:1 sobre CF dórico: D3–A4, D3–G4 (Sol es nota de paso), F3–F4, F3–A4… y final D3–F4–D4. Las notas de paso descienden por grado.",
        narrate: "Escucha el modelo dos a uno sobre un cantus firmus en Re dórico. La voz superior canta La, Sol, Fa, La; el Sol es una nota de paso que desciende por grado conjunto desde La hasta Fa. Después sigue Si, Sol, Fa, Re, con todas las notas de los tiempos fuertes consonantes, y termina en la finalis Re.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">2:1 sobre cantus firmus en Re</h2>
          <div style="margin-top:10px">${staffBox(0, "2:1 sobre CF dórico (primera mitad)")}${staffBox(1, "2:1 sobre CF dórico (final)")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Sol: nota de paso", "gold")}${pill("Fuertes: consonancia", "green")}${pill("Final: Re", "red")}</div>
        </div>`,
        staff: [
          { clef: "grand", key: 0, events: [
            { n: ["D3", "A4"], l: "1", s: "cons." }, { n: ["D3", "G4"], l: "p", s: "nota de paso" },
            { n: ["F3", "F4"], l: "2", s: "cons." }, { n: ["F3", "A4"], s: "cons." }
          ] },
          { clef: "grand", key: 0, events: [
            { n: ["E3", "B4"], l: "3", s: "cons." }, { n: ["E3", "G4"], s: "cons." },
            { n: ["D3", "F4"], l: "4", s: "cons." }, { n: ["D3", "D4"], s: "final" }
          ] }
        ],
        cues: [
          { at: 1.8, kind: "staff", slot: 0, each: 0.95, dur: 0.85, vel: 0.43 },
          { at: 7.4, kind: "staff", slot: 1, each: 0.95, dur: 0.85, vel: 0.43 }
        ]
      },
      {
        id: "m6l4-03",
        caption: "Bordadura inferior: Sol–Fa–Sol sobre Do. Sale de la consonancia, baja un grado en parte débil y regresa; la bordadura superior es inusual en este modelo.",
        narrate: "La bordadura inferior sale de la consonancia, baja un grado y vuelve. Sobre un Do grave, la voz superior canta Sol, Fa, Sol: el Fa es una disonancia melódica pasajera en la parte débil y la línea regresa a Sol. La bordadura superior, Sol, La, Sol, es posible técnicamente, pero muy inusual en este modelo.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Bordadura inferior</div>
          <h2 class="cap-h2">Salir, bajar un grado y volver</h2>
          <div style="margin-top:10px">${staffBox(0, "Bordadura inferior: Sol–Fa–Sol sobre Do")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Sol: consonancia", "gold")}${pill("Fa: disonancia débil", "red")}${pill("Sol: regreso", "green")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C4", "G4"], l: "cons.", s: "5ª" }, { n: ["C4", "F4"], l: "b", s: "bordadura inferior" }, { n: ["C4", "G4"], l: "cons.", s: "regreso" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.44 }]
      },
      {
        id: "m6l4-04",
        caption: "Dos valores por compás: dos blancas, o blanca con puntillo consonante + negra disonante. En los puntos fuertes, siempre consonancia.",
        narrate: "Las reglas del dos a uno: dos valores por compás, dos blancas contra la redonda, o blanca con puntillo consonante más negra disonante, ocupando la negra la parte débil. En los puntos fuertes la voz debe ser consonante con el cantus firmus. Además de las consonancias se usan la nota de paso, ascendente o descendente, y la bordadura inferior.",
        html: `<div class="cap-kicker">Reglas del 2:1</div>
          <h2 class="cap-h2">Blancas, negras y puntos fuertes</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Dos valores", "Dos blancas por compás; o <strong>blanca con puntillo + negra</strong>.", "gold", 0)}
            ${card("Disonancia en débil", "La negra disonante ocupa la parte débil.", "green", 1)}
            ${card("Fuerte consonante", "La primera mitad del compás siempre consonante.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">La melodía de la voz contrapuntante sigue las reglas melódicas del capítulo anterior: <strong>intervalos y saltos equilibrados</strong>.</p>`
      },
      {
        id: "m6l4-05",
        caption: "Quintas u octavas consecutivas en 2:1: solo cuentan si no están separadas por al menos dos blancas; hay excepciones por movimiento contrario o con una tratada como disonancia.",
        narrate: "Cuidado con los paralelismos escondidos. En el dos a uno, las sucesiones de quintas u octavas solo cuentan si no están separadas por al menos dos blancas. Astor admite excepciones si los paralelismos ocurren por movimiento contrario o si una de las dos está tratada como consonancia disonante, es decir como nota de paso o bordadura. Compara siempre las verticales de los tiempos fuertes.",
        html: `<div class="cap-kicker">Paralelismos escondidos</div>
          <h2 class="cap-h2">Mira los tiempos fuertes</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>Sucesión prohibida</h3><p>Dos quintas u octavas en los tiempos fuertes de compases consecutivos, sin dos blancas de separación.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Excepciones de Astor</h3><p>Si el movimiento es contrario, o si una de ellas se trata como <strong>nota de paso o bordadura</strong>.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">Revisa también que las notas de paso no formen <strong>tritonos ni saltos extraños</strong> con el cantus firmus.</p>`
      },
      {
        id: "m6l4-06",
        caption: "2:1 = dos blancas (o blanca con puntillo + negra) contra redonda; paso y bordadura inferior; fuertes consonantes; la línea debe ser buena melodía.",
        narrate: "En resumen: dos valores por compás, con el tiempo fuerte consonante y la disonancia melódica en la parte débil. Se permiten la nota de paso y la bordadura inferior. Y no lo olvides: la línea del contrapunto debe ser, por sí misma, una buena melodía.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">2:1 en tres ideas</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Dos por compás", "Dos blancas; o blanca con puntillo + negra.", "gold", 0)}
            ${card("Paso y bordadura", "Disonancias melódicas en la parte débil.", "green", 1)}
            ${card("Fuerte consonante", "Y revisa las 5.ª/8.ª escondidas entre blancas.", "red", 2)}
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M6L5 · El retardo: disonancias armónicas (la «cuarta especie»)           */
  /* ---------------------------------------------------------------------- */
  C.m6l5 = {
    id: "m6l5", kicker: "Módulo 08",
    title: "El retardo: disonancias armónicas (la «cuarta especie»)",
    subtitle: "Preparación, suspensión y resolución: retardos 4–3, 7–6, 2–3, 9–8… y por qué se estudian antes que el 4:1.",
    scenes: [
      {
        id: "m6l5-01",
        caption: "Retardo = disonancia armónica en tiempo fuerte: preparación (consonancia en parte débil), suspensión ligada y resolución descendente por grado conjunto.",
        narrate: "Con el retardo entran las disonancias armónicas: suenan en el tiempo fuerte contra el cantus firmus. La fórmula tiene tres momentos: preparación, cuando el sonido suena como consonancia en la parte débil anterior; disonancia, cuando se prolonga ligado y choca con la nueva nota del cantus firmus; y resolución, cuando desciende por grado conjunto hasta una consonancia.",
        html: `<div class="cap-kicker">Contrapunto modal · Cápsula 05</div>
          <h1 class="cap-h1">El retardo:<br><em>preparar, suspender, resolver</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Una consonancia se prolonga ligada hasta el tiempo fuerte, allí choca y baja por grado conjunto.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("1 · Preparación", "Consonancia en la <strong>parte débil</strong> anterior.", "gold", 2)}
            ${card("2 · Disonancia", "Se prolonga ligada y choca en el <strong>tiempo fuerte</strong>.", "red", 3)}
            ${card("3 · Resolución", "<strong>Desciende por grado conjunto</strong> a una consonancia.", "green", 4)}
          </div>`
      },
      {
        id: "m6l5-02",
        caption: "Retardo 4–3: Sol4 preparado como 3.ª sobre Mi3; ligado sobre Re3 forma 4.ª disonante; resuelve bajando a Fa4, 3.ª sobre Re.",
        narrate: "Escucha el retardo estrella: la suspensión cuatro tres. Sol está preparado como consonancia, tercera sobre Mi. Se prolonga ligado y choca como cuarta disonante sobre Re. Después resuelve descendiendo por grado conjunto hasta Fa, tercera sobre Re. Es la famosa suspensión de las cadencias desde el siglo quince.",
        html: `<div class="cap-col">
          <div class="cap-kicker">La suspensión 4–3</div>
          <h2 class="cap-h2">Preparación · Retardo · Resolución</h2>
          <div style="margin-top:10px">${staffBox(0, "Retardo 4–3: Sol preparado, ligado y resuelto a Fa")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Preparación: 3ª", "gold")}${pill("Retardo: 4ª ligada", "red")}${pill("Resolución: 3ª", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["E3", "G4"], l: "Prep.", s: "3ª" },
          { n: ["D3", "G4"], l: "Retardo", s: "4ª ligada" },
          { n: ["D3", "F4"], l: "Resol.", s: "3ª" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.75, dur: 1.55, vel: 0.44 }]
      },
      {
        id: "m6l5-03",
        caption: "Retardo 7–6: Fa4 preparado como 6.ª menor sobre La3; ligado sobre Sol3 forma 7.ª menor; resuelve bajando a Mi4, 6.ª mayor.",
        narrate: "El siguiente retardo preferido con el cantus firmus en el bajo es el siete seis. Fa suena como sexta menor sobre La; se prolonga ligado y forma séptima menor sobre Sol; después baja por grado conjunto hasta Mi, sexta mayor. Las dos consonancias de llegada y partida son imperfectas, como Astor prefiere.",
        html: `<div class="cap-col">
          <div class="cap-kicker">La otra suspensión preferida</div>
          <h2 class="cap-h2">Retardo 7–6 sobre el bajo</h2>
          <div style="margin-top:10px">${staffBox(0, "Retardo 7–6: Fa preparado sobre La, ligado sobre Sol, resuelto a Mi")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Preparación: 6.ª menor", "gold")}${pill("Retardo: 7.ª menor", "red")}${pill("Resolución: 6.ª mayor", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["A3", "F4"], l: "Prep.", s: "6ª menor" },
          { n: ["G3", "F4"], l: "Retardo", s: "7ª menor" },
          { n: ["G3", "E4"], l: "Resol.", s: "6ª mayor" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.75, dur: 1.55, vel: 0.44 }]
      },
      {
        id: "m6l5-04",
        caption: "Con el CF en el bajo: 4–3, 7–6, 9–8 y 6–5. Con el CF arriba: 2–3, 5–6, 4–5 y 7–8. Las resoluciones en 3.ª o 6.ª son las preferidas.",
        narrate: "Según dónde esté el cantus firmus, cambian los retardos usuales. Con el cantus firmus en el bajo se usan sobre todo cuatro tres, siete seis, nueve ocho y seis cinco. Con el cantus firmus en la voz superior, dos tres, cinco seis, cuatro cinco y siete ocho. Astor insiste: las resoluciones en tercera o sexta son las más estilísticas; las que llegan a octava o quinta no están prohibidas, pero son menos apreciadas.",
        html: `<div class="cap-kicker">Tipos de retardo</div>
          <h2 class="cap-h2">Según dónde esté el cantus firmus</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>CF en el bajo</h3><p><strong>4–3</strong> (el más usado), <strong>7–6</strong>, 9–8 y 6–5.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>CF en la voz superior</h3><p><strong>2–3</strong>, 5–6, 4–5 y 7–8. La voz que retarda queda debajo.</p></div>
          </div>
          <div class="cap-row center" style="margin-top:12px">${pill("Preferidas: resuelven en 3.ª o 6.ª", "green")}${pill("En 5.ª u 8.ª: posibles, menos apreciadas", "red")}</div>`
      },
      {
        id: "m6l5-05",
        caption: "El retardo siempre se prepara y resuelve bajando; las preparaciones cuentan para las 5.ª/8.ª consecutivas. Encadenar retardos 9–8 produce octavas paralelas.",
        narrate: "Dos reglas de oro: el retardo debe estar preparado como consonancia en la segunda mitad del compás anterior y debe resolver descendiendo por grado conjunto. Además, las preparaciones cuentan para las sucesiones de quintas u octavas consecutivas, mientras que la disonancia en sí es válida. Por eso no conviene encadenar retardos nueve ocho: producirían octavas consecutivas. El cuatro tres es el más utilizado, y Victoria emplea con gran drama el retardo de tercera por cuarta aumentada.",
        html: `<div class="cap-kicker">Reglas de oro</div>
          <h2 class="cap-h2">Cómo se encadena un retardo</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Siempre preparado", "La nota ya sonó como consonancia en la segunda mitad del compás anterior.", "gold", 0)}
            ${card("Siempre baja", "Resuelve descendiendo por grado conjunto; la disonancia va ligada.", "green", 1)}
            ${card("Ojo con las paralelas", "Las preparaciones cuentan para 5.ª/8.ª consecutivas: evita encadenar 9–8.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px"><strong>4–3</strong>: el más usado desde el siglo XV y en cualquier momento del discurso con Palestrina.</p>`
      },
      {
        id: "m6l5-06",
        caption: "Retardo ≠ apoyatura: el retardo se prepara y se liga; la apoyatura aparece sin preparación. En este estilo, el retardo debe estar preparado.",
        narrate: "No confundas el retardo con una apoyatura. En el retardo, la nota disonante ya sonaba como consonancia en el compás anterior y se prolonga ligada; si la disonancia aparece directamente en el tiempo fuerte sin preparación, es una apoyatura, propia de otros estilos. En el contrapunto modal, el retardo debe estar preparado.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Retardo no es apoyatura</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Retardo</h3><p>Consonancia preparada en parte débil → <strong>síncopa ligada</strong> en tiempo fuerte → resolución descendente.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Apoyatura</h3><p>Disonancia <strong>sin preparación</strong> en el tiempo fuerte: pertenece a otros estilos.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("3 momentos: prep. → disonancia → resolución", "gold")}${pill("Resuelve en 3.ª o 6.ª", "green")}</div>`,
        cues: [{ at: 4.6, kind: "progress", chords: [["D3", "G4"], ["D3", "F4"]], each: 1.45, dur: 1.3, vel: 0.42 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M6L6 · El modelo 4:1: cambiata y anticipación                            */
  /* ---------------------------------------------------------------------- */
  C.m6l6 = {
    id: "m6l6", kicker: "Módulo 08",
    title: "El modelo 4:1: cambiata y anticipación",
    subtitle: "Cuatro notas contra una: disonancia en parte más débil, figura de la cambiata y anticipaciones ornamentadas.",
    scenes: [
      {
        id: "m6l6-01",
        caption: "Modelo 4:1: cuatro negras contra una redonda; el más difícil y artificial. En él nacen la cambiata y la anticipación.",
        narrate: "El modelo cuatro a uno, la antigua tercera especie, es para Astor el más difícil y el más irreal del contrapunto severo. Cuatro negras contra cada redonda del cantus firmus llevan las disonancias a partes más débiles. De él se extraen dos figuras esenciales: la cambiata y la anticipación.",
        html: `<div class="cap-kicker">Contrapunto modal · Cápsula 06</div>
          <h1 class="cap-h1">Modelo 4:1:<br><em>cambiata y anticipación</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Cuatro notas contra una: la disonancia se vuelve gesto melódico.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Cambiata", "Figura de cuatro notas: consonante, disonante, salto de 3.ª y grado contrario.", "gold", 2)}
            ${card("Anticipación", "Simple o doble, siempre ornamentada con bordadura inferior en corcheas.", "green", 3)}
          </div>`
      },
      {
        id: "m6l6-02",
        caption: "4:1: cuatro negras (o tres negras + dos corcheas) contra la redonda. Se admiten paso, bordadura inferior, cambiata breve y anticipación simple o doble.",
        narrate: "En el cuatro a uno la voz contrapuntante presenta cuatro negras contra la redonda del cantus firmus, o tres negras y dos corcheas en la parte débil. Además de las consonancias se usan la nota de paso, la bordadura inferior, la nota cambiata breve y la anticipación simple y doble. La escapada no es utilizada por Victoria en este estilo.",
        html: `<div class="cap-kicker">Reglas del 4:1</div>
          <h2 class="cap-h2">Cuatro valores, más libertad vigilada</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Ritmo</h3><p><strong>Cuatro negras</strong> contra la redonda, o <strong>tres negras + dos corcheas</strong> en la parte débil (anticipación).</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Disonancias admitidas</h3><p>Nota de paso, bordadura inferior, <strong>cambiata breve</strong>, anticipación simple y doble.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("La escapada no se usa en este estilo", "red")}${pill("Disonancia en parte más débil", "gold")}</div>`
      },
      {
        id: "m6l6-03",
        caption: "Cambiata ascendente sobre Re: Fa (cons.) – Sol (disc., sube un grado) – Si (cons., salta 3ª) – La (cons., baja un grado).",
        narrate: "Escucha la cambiata breve ascendente sobre un cantus firmus en Re. Fa es consonante; Sol es disonante y se alcanza subiendo un grado; Si es consonante y se alcanza saltando una tercera en la misma dirección; y La, también consonante, llega bajando un grado en dirección contraria.",
        html: `<div class="cap-col">
          <div class="cap-kicker">La cambiata breve</div>
          <h2 class="cap-h2">Consonante, disonante, salto, grado</h2>
          <div style="margin-top:10px">${staffBox(0, "Cambiata ascendente sobre cantus firmus en Re")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Fa: cons.", "gold")}${pill("Sol: disc.", "red")}${pill("Si: salto de 3ª", "green")}${pill("La: grado contrario", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["D3", "F4"], l: "1ª", s: "consonante" },
          { n: ["D3", "G4"], l: "2ª", s: "disonante (sube un grado)" },
          { n: ["D3", "B4"], l: "3ª", s: "consonante (salto de 3ª)" },
          { n: ["D3", "A4"], l: "4ª", s: "consonante (grado contrario)" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.0, dur: 0.85, vel: 0.44 }]
      },
      {
        id: "m6l6-04",
        caption: "Cambiata: 1.ª consonante · 2.ª disonante alcanzada por grado · 3.ª consonante por salto de 3.ª en la misma dirección · 4.ª consonante por grado en dirección contraria.",
        narrate: "Fija el patrón de la cambiata: primera nota consonante; segunda disonante, alcanzada por grado conjunto desde la primera; tercera consonante, alcanzada por salto de tercera en la misma dirección; y cuarta consonante, alcanzada por grado conjunto en dirección contraria. El movimiento contrario después de la tercera nota es obligatorio.",
        html: `<div class="cap-kicker">El patrón que hay que oír</div>
          <h2 class="cap-h2">Cuatro notas, una silueta</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("1 · Consonante", "Punto de partida estable.", "gold", 0)}
            ${card("2 · Disonante", "Sube o baja por <strong>grado conjunto</strong>.", "red", 1)}
            ${card("3 · Salto de 3ª", "Consonante, en la <strong>misma dirección</strong>.", "green", 2)}
            ${card("4 · Grado contrario", "Consonante; el gesto gira y sigue la línea.", "gold", 3)}
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:10px">Es una figura ágil y expresiva que evita la rigidez de cuatro notas por grado conjunto.</p>`
      },
      {
        id: "m6l6-05",
        caption: "Anticipación simple: la parte débil se subdivide en dos corcheas (bordadura inferior + nota anticipada). La doble: dos anticipaciones, la 1.ª sin ornamentar y la 2.ª con bordadura.",
        narrate: "La anticipación adelanta en la parte débil una nota consonante que pertenece al pulso siguiente, siempre ornamentada con bordadura inferior en corcheas. En la anticipación simple la parte débil son dos corcheas: bordadura inferior y nota anticipada. En la doble hay dos anticipaciones: la primera sin ornamentar y la segunda con bordadura. Solo es posible si la primera y la tercera negra del grupo son consonantes con el cantus firmus.",
        html: `<div class="cap-kicker">La anticipación</div>
          <h2 class="cap-h2">Adelantar la nota, con bordadura</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Simple</h3><p>La parte débil se divide en <strong>dos corcheas</strong>: bordadura inferior y nota anticipada.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Doble</h3><p>Dos anticipaciones: la primera <strong>sin ornamentar</strong>, la segunda <strong>con bordadura</strong>.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("1.ª y 3.ª negra consonantes con el CF", "gold")}${pill("Mismo giro melódico siempre", "green")}${pill("Solo con bordadura inferior", "red")}</div>`
      },
      {
        id: "m6l6-06",
        caption: "En el 4:1 la disonancia es ornamento: paso, bordadura, cambiata y anticipación. Es el estilo más artificial; en el repertorio predominan blancas y valores mayores.",
        narrate: "En el cuatro a uno la disonancia deja de ser solo un paso entre consonancias: se convierte en un gesto con forma propia, la cambiata, o en una manera de adelantar la nota siguiente, la anticipación. Es el más artificial de los estilos severos: en la música real predominan las blancas y los valores largos, sobre todo a más de dos voces.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">4:1 en tres ideas</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Ritmo", "Cuatro negras, o tres negras + dos corcheas para la anticipación.", "gold", 0)}
            ${card("Cambiata", "Consonante → disonante por grado → salto de 3ª → grado contrario.", "green", 1)}
            ${card("Estilo artificial", "En Victoria predominan blancas y valores mayores; a más voces, más aún.", "red", 2)}
          </div>`,
        cues: [{ at: 4.8, kind: "seq", notes: ["F4", "G4", "B4", "A4"], step: 0.34, dur: 0.4, vel: 0.42 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M7L1 · Mezcla de disonancias y estilo polifónico                         */
  /* ---------------------------------------------------------------------- */
  C.m7l1 = {
    id: "m7l1", kicker: "Módulo 10",
    title: "Mezcla de disonancias y estilo polifónico",
    subtitle: "Combinar modelos a tres voces y dar ritmo a la línea: de la quinta especie de Fux al estilo polifónico de Astor.",
    scenes: [
      {
        id: "m7l1-01",
        caption: "Los modelos 1:1, 2:1, 4:1 y retardos son laboratorios: la música real los mezcla. Mezcla de disonancias y estilo polifónico.",
        narrate: "Los modelos uno a uno, dos a uno, cuatro a uno y los retardos son laboratorios: aíslan un fenómeno cada uno. La música real de Victoria los combina. Astor llama mezcla de disonancias a los ejercicios con dos voces contrapuntantes sobre un mismo cantus firmus, y estilo polifónico a la escritura en la que la línea respira con valores rítmicos variados.",
        html: `<div class="cap-kicker">Del florido al motete · Cápsula 01</div>
          <h1 class="cap-h1">Mezcla de disonancias<br><em>y estilo polifónico</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Los modelos aislados se encuentran en la música real: dos voces que dialogan sobre el cantus firmus.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Mezcla de disonancias", "Dos voces contrapuntantes con técnicas distintas frente al <strong>mismo cantus firmus</strong>.", "gold", 2)}
            ${card("Estilo polifónico", "La antigua quinta especie: la línea con <strong>ritmo variado</strong> que respira y se mueve.", "green", 3)}
          </div>`
      },
      {
        id: "m7l1-02",
        caption: "Combinaciones recomendadas: melódicas 2:1 + melódicas 4:1 (alta) y retardos + melódicas 4:1 (muy alta). Cuida también la consonancia entre las voces superiores.",
        narrate: "Se pueden combinar las familias de disonancias con el cantus firmus en el bajo. Las combinaciones más recomendadas son una voz en estilo dos a uno y otra en estilo cuatro a uno, o una voz con retardos y otra con disonancias melódicas de cuatro a uno. El ejercicio consiste en escribir esas dos voces cuidando que la consonancia entre ellas, no solo con el bajo, sea correcta.",
        html: `<div class="cap-kicker">Mezcla de disonancias</div>
          <h2 class="cap-h2">Dos voces, dos modelos, un CF</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>2:1 + 4:1 + CF</h3><p><strong>Alta (recomendada).</strong> Una voz en dos a uno y otra en cuatro a uno: ritmos complementarios.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Retardos + 4:1 + CF</h3><p><strong>Muy alta (recomendada).</strong> Una voz con suspensiones y otra con movimiento en negras.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">No basta la consonancia con el bajo: <strong>las dos voces superiores también</strong> deben sonar correctamente entre sí.</p>`
      },
      {
        id: "m7l1-03",
        caption: "Estilo polifónico: arco rítmico largo → corto → largo (clímax) → corto → largo. Más movimiento antes y después del clímax.",
        narrate: "La quinta especie de Fux, que Astor prefiere llamar estilo polifónico, no es una regla de figuras sino la esencia rítmica de la línea. La música empieza con valores largos, añade valores cortos al acercarse al clímax, vuelve a valores largos en el clímax, y repite el juego al descender y al cerrar: largo, corto, largo, corto, largo.",
        html: `<div class="cap-kicker">La línea con ritmo</div>
          <h2 class="cap-h2">Largo → corto → largo → corto → largo</h2>
          <div class="cap-row center" style="margin-top:14px">${pill("Largo", "gold")}${pill("→", "")}${pill("Corto", "green")}${pill("→", "")}${pill("Largo · clímax", "gold")}${pill("→", "")}${pill("Corto", "green")}${pill("→", "")}${pill("Largo", "gold")}</div>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:1"><h3>Antes del clímax</h3><p>Redondas y blancas al inicio; grupos de <strong>negras</strong> al acercarse al clímax.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Clímax y final</h3><p>Valor largo en el clímax; después cortos al bajar y largos para cerrar.</p></div>
          </div>`,
        cues: [{ at: 5.0, kind: "seq", notes: ["D4", "F4", "E4", "D4", "G4", "A4", "G4", "D4"], step: 0.3, dur: 0.36, vel: 0.42 }]
      },
      {
        id: "m7l1-04",
        caption: "Reglas: no repetir grupos rítmicos; ligaduras solo de un valor a su mitad; grupos de 2 a 8 negras; bordadura superior permitida; se practica a tres y cuatro voces.",
        narrate: "Astor da varios principios. Los grupos rítmicos no deben repetirse sucesivamente. Las ligaduras unen un valor con su mitad. Las negras van en grupos de dos a ocho, preferentemente de negra débil a negra débil y seguidos de síncopa; las corcheas sustituyen la negra débil por grado conjunto. La bordadura superior sí se admite en este estilo. Y se trabaja a tres y cuatro voces.",
        html: `<div class="cap-kicker">Reglas del estilo polifónico</div>
          <h2 class="cap-h2">Lo que hace respirar la línea</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Grupos y ligaduras</h3><p>No repetir grupos rítmicos; ligaduras solo de un valor a su mitad; negras: <strong>de 2 a 8</strong>, de débil a débil y seguidas de síncopa.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Corcheas y bordadura</h3><p>Las corcheas sustituyen la negra débil por grado conjunto. La <strong>bordadura superior</strong> se permite aquí.</p></div>
            <div class="cap-card gold cap-anim" style="--i:2"><h3>El predominio</h3><p>Manda la unidad de tiempo (redonda o blanca); las negras escasean <strong>a más voces</strong>.</p></div>
            <div class="cap-card red cap-anim" style="--i:3"><h3>Evita</h3><p>La negra con puntillo seguida de corchea es rarísima: Victoria no la usa.</p></div>
          </div>`
      },
      {
        id: "m7l1-05",
        caption: "Contorno polifónico en Re dórico: inicio con valores largos, movimiento en negras cerca del clímax La, valores largos en el clímax y cierre Do♯–Re.",
        narrate: "Escucha el contorno de una línea polifónica en Re dórico. El mismo arco de siempre, ahora imaginado con ritmo: las primeras notas serían redondas y blancas; al acercarse al clímax La aparecerían grupos de negras; el clímax volvería a un valor largo, y el descenso hacia Do sostenido y Re combinaría negras y blancas hasta cerrar con valores largos.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Contorno polifónico en Re dórico</h2>
          <div style="margin-top:10px">${staffBox(0, "Contorno polifónico en Re dórico (1.ª parte)")}${staffBox(1, "Contorno polifónico en Re dórico (2.ª parte)")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Inicio: valor largo", "gold")}${pill("Clímax: La", "green")}${pill("Final: Do♯ → Re", "red")}</div>
        </div>`,
        staff: [
          { clef: "treble", key: 0, events: [
            { n: ["D4"], l: "inicio", s: "largo" }, { n: ["F4"] }, { n: ["E4"] }, { n: ["D4"] }, { n: ["G4"] }
          ] },
          { clef: "treble", key: 0, events: [
            { n: ["A4"], l: "clímax", s: "movimiento" }, { n: ["G4"] }, { n: ["F4"] },
            { n: ["C#4"], l: "sensible" }, { n: ["D4"], l: "final", s: "largos" }
          ] }
        ],
        cues: [
          { at: 1.8, kind: "staff", slot: 0, each: 0.38, dur: 0.42, vel: 0.44 },
          { at: 4.9, kind: "staff", slot: 1, each: 0.38, dur: 0.42, vel: 0.44 }
        ]
      },
      {
        id: "m7l1-06",
        caption: "El ritmo como forma: la misma economía del arco melódico aplicada al tiempo. Largo, corto, largo, corto, largo.",
        narrate: "Fíjate en la simetría que describe Astor: largo, corto, largo en el clímax, corto, largo. Es la misma economía del arco melódico aplicada al ritmo. Una línea así respira y hace que el oyente perciba el clímax sin necesidad de que suene más fuerte. Se practica a tres y cuatro voces, con una voz florida sobre las demás o con texturas mixtas.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">El ritmo como forma</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Mezcla", "Dos modelos distintos sobre el mismo CF: 2:1 + 4:1 o retardos + 4:1.", "gold", 0)}
            ${card("Estilo polifónico", "Largo → corto → largo (clímax) → corto → largo.", "green", 1)}
            ${card("A tres y cuatro voces", "Una voz florida y las demás en redondas, o texturas mixtas.", "red", 2)}
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["D3", "A3", "D4"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M7L2 · Contrapunto libre: cadencias y tránsitos modales                  */
  /* ---------------------------------------------------------------------- */
  C.m7l2 = {
    id: "m7l2", kicker: "Módulo 10",
    title: "Contrapunto libre: cadencias y tránsitos modales",
    subtitle: "Sin cantus firmus: cadencias como signos de puntuación, tránsitos entre modos dentro de los macromodos y recursos especiales.",
    scenes: [
      {
        id: "m7l2-01",
        caption: "Contrapunto libre: sin cantus firmus, la forma se construye con cadencias y tránsitos modales. Se relajan algunas reglas del estilo severo.",
        narrate: "El contrapunto libre es el momento de demostrar el dominio de lo aprendido sin la red del cantus firmus. La música gana libertad y responsabilidad: ya no hay una voz que fije la consonancia, así que hay que crear la forma, las cadencias y las transiciones. Se relajan algunas reglas, como las quintas y octavas separadas por una sola consonancia, y se abren recursos expresivos nuevos.",
        html: `<div class="cap-kicker">Del florido al motete · Cápsula 02</div>
          <h1 class="cap-h1">Contrapunto libre:<br><em>cadencias y tránsitos</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Sin cantus firmus, la música se organiza por sí misma: frases que se abren y se cierran.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Sin red", "No hay cantus firmus que fije la consonancia.", "gold", 2)}
            ${card("Forma", "Cadencias que puntúan frases y secciones.", "green", 3)}
            ${card("Libertad", "Se relajan algunas reglas; se ganan recursos expresivos.", "red", 4)}
          </div>`
      },
      {
        id: "m7l2-02",
        caption: "Dos macromodos: sin alteraciones (cadencias en Do, Fa, Re, Sol y La) y con un bemol (Fa, Si♭, Sol, Do y Re). Una cadencia no implica modulación.",
        narrate: "Astor retoma la idea de De la Motte: la modalidad polifónica del siglo dieciséis se mueve en dos grandes ámbitos, los macromodos. El primero, sin alteraciones, permite cadenciar en Do, Fa, Re, Sol y La. El segundo, con un bemol, en Fa, Si bemol, Sol, Do y Re. Son las mismas finalis transportadas a la cuarta. Lo esencial: una cadencia no implica modulación.",
        html: `<div class="cap-kicker">Dos macromodos</div>
          <h2 class="cap-h2">Un solo material, varias finalis</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Sin alteraciones</h3><p>Cadencias en <strong>Do, Fa, Re, Sol y La</strong>.<br>Jónico, dórico, frigio, mixolidio y eólico.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Con un bemol (Si♭)</h3><p>Cadencias en <strong>Fa, Si♭, Sol, Do y Re</strong>.<br>Los mismos modos transportados a la 4.ª.</p></div>
          </div>
          <div class="cap-row center" style="margin-top:12px">${pill("Cadencia en Re → Sol → La", "gold")}${pill("mismo material modal", "green")}${pill("sin modulación", "red")}</div>`
      },
      {
        id: "m7l2-03",
        caption: "Cadencias como signos de puntuación: finales (punto y final), mediales (punto y seguido, voces concluyen a la vez) y desfasadas o suspensivas.",
        narrate: "Astor compara las cadencias con los signos de puntuación. Las finales cierran la obra, a menudo con una cadencia plagal. Las mediales separan frases, y en ellas todas o casi todas las voces concluyen a la vez. Las desfasadas o suspensivas son más ricas: una voz comienza la sección siguiente mientras otra todavía está cerrando, y el texto parece continuar.",
        html: `<div class="cap-kicker">Cadencias como puntuación</div>
          <h2 class="cap-h2">Coma, punto y seguido, punto final</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Finales · punto final", "Cierran la obra. Frecuente la <strong>cadencia plagal</strong>.", "gold", 0)}
            ${card("Mediales · punto y seguido", "Separan frases; las voces concluyen <strong>simultáneamente</strong>.", "green", 1)}
            ${card("Desfasadas · suspensivas", "Una voz abre la sección siguiente mientras otra aún cierra.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">La cláusula típica es un movimiento convergente: una voz desciende por grado conjunto hacia la finalis; otra asciende por semitono.</p>`
      },
      {
        id: "m7l2-04",
        caption: "Cláusula en Re dórico: Do♯4 ↑ Re4 (sensible ficta) y Mi5 ↓ Re5 convergen en la octava sobre la finalis. Puede aparecer en cualquier voz y centro.",
        narrate: "Escucha la cláusula cadencial en Re dórico. El Do sostenido, sensible ficta, sube por semitono a Re; el Mi superior baja por grado conjunto a Re. Las dos voces convergen en una octava sobre la finalis. Este gesto es el ADN de la cadencia modal: puede aparecer en cualquier voz y en cualquier centro, con su sensible correspondiente.",
        html: `<div class="cap-col">
          <div class="cap-kicker">La cláusula modal</div>
          <h2 class="cap-h2">Dos voces convergen en la finalis</h2>
          <div style="margin-top:10px">${staffBox(0, "Cláusula en Re dórico: Do♯–Mi → Re–Re")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Do♯ ↑ Re (sensible)", "gold")}${pill("Mi ↓ Re (grado conjunto)", "green")}${pill("Octava sobre Re", "red")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C#4", "E5"], l: "Preparación", s: "sensible ficta y voz superior" },
          { n: ["D4", "D5"], l: "Cláusula", s: "octava sobre la finalis Re" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.7, dur: 1.5, vel: 0.44 }]
      },
      {
        id: "m7l2-05",
        caption: "Recursos especiales del contrapunto libre: quintas y octavas más libres, cromatismo ocasional, cambios de registro, pedales y cadencias eludidas.",
        narrate: "El contrapunto libre permite recursos que no cabían en el marco del cantus firmus: quintas y octavas separadas por una sola consonancia o menos; cromatismo ocasional y expresivo, siempre con prudencia; cambios de registro y de tesitura para contrastar secciones; pedales y notas mantenidas; y movimientos cadenciales que no siguen el esquema estándar o que se eluden.",
        html: `<div class="cap-kicker">Recursos especiales</div>
          <h2 class="cap-h2">Lo que el cantus firmus no dejaba hacer</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("5.ª y 8.ª libres", "Separadas por una sola consonancia o menos, sobre todo con paso rápido o textura imitativa.", "gold", 0)}
            ${card("Cromatismo ocasional", "Uso expresivo de las alteraciones, siempre con prudencia.", "green", 1)}
            ${card("Cambios de registro", "Tesituras distintas para crear contraste entre secciones.", "red", 2)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Pedales y notas mantenidas", "gold")}${pill("Cadencias eludidas o prolongadas", "green")}</div>`
      },
      {
        id: "m7l2-06",
        caption: "Antes de escribir, divide el texto en secciones y decide dónde cadencia cada una. El ejercicio: dos o tres voces, dos cadencias y un tránsito modal.",
        narrate: "Antes de escribir notas, divide el texto o el espacio musical en secciones y decide en qué grado va a cadencia cada una. Si usas un texto latino, su puntuación te guía: las comas piden cadencias mediales suaves; el punto final, una cadencia conclusiva en la finalis. El ejercicio pide componer dos o tres voces breves con al menos dos cadencias y un tránsito a otro centro modal dentro del mismo macromodo.",
        html: `<div class="cap-kicker">Pensar en secciones</div>
          <h2 class="cap-h2">La forma empieza antes de las notas</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Lee la puntuación</h3><p><strong>Comas</strong> → cadencias mediales suaves. <strong>Punto final</strong> → cadencia conclusiva en la finalis.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>El ejercicio</h3><p>Dos o tres voces breves, <strong>dos cadencias</strong> (medial y final) y un tránsito a otro centro modal del mismo macromodo.</p></div>
          </div>
          <div class="cap-row center" style="margin-top:12px">${pill("Finalis: Do, Re, Mi, Sol o La", "gold")}${pill("Cadencia ≠ modulación", "red")}</div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["D4", "D5"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M7L3 · Contrapunto imitado, canon y composición de motete                */
  /* ---------------------------------------------------------------------- */
  C.m7l3 = {
    id: "m7l3", kicker: "Módulo 10",
    title: "Contrapunto imitado, canon y composición de motete",
    subtitle: "Una idea que viaja de voz en voz: imitación, canon, puntos imitativos y plan formal de un motete al estilo de Victoria.",
    scenes: [
      {
        id: "m7l3-01",
        caption: "Imitación: una voz propone el sujeto (duce) y las demás lo retoman (comes). El canon es imitación estricta y continuada; el motete, su forma vocal.",
        narrate: "La imitación es el gran motor de la polifonía renacentista: una voz enuncia una idea y las demás la recogen, como en un diálogo. Cuando la imitación se vuelve estricta y continuada nace el canon. Y cuando se aplica a un texto religioso en latín, con varios puntos imitativos y cadencias que siguen la puntuación, nace el motete.",
        html: `<div class="cap-kicker">Del florido al motete · Cápsula 03</div>
          <h1 class="cap-h1">Imitación, canon<br><em>y motete</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Una idea viaja de voz en voz: el sujeto propone y la respuesta recoge.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Imitación", "Una voz presenta el <strong>sujeto</strong>; las demás lo retoman.", "gold", 2)}
            ${card("Canon", "Imitación estricta y continuada con un desfase fijo.", "green", 3)}
            ${card("Motete", "Texto latino, puntos imitativos y cadencias según la puntuación.", "red", 4)}
          </div>`
      },
      {
        id: "m7l3-02",
        caption: "Sujeto e imitación a la quinta: Re–Fa–Sol–La → La–Do–Re–Mi. El contorno (3ª menor y dos grados conjuntos) se reproduce exactamente desde La.",
        narrate: "Escucha un sujeto en Re dórico: Re, Fa, Sol, La. Su contorno es una tercera menor ascendente y dos grados conjuntos. La imitación a la quinta superior comienza en La y reproduce exactamente el mismo contorno: La, Do, Re, Mi. En una pieza real, la respuesta entraría antes de que el sujeto termine, superponiéndose a él.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Sujeto y respuesta</div>
          <h2 class="cap-h2">Imitación a la quinta</h2>
          <div style="margin-top:10px">${staffBox(0, "Sujeto en Re dórico")}${staffBox(1, "Imitación a la 5.ª superior")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Sujeto: Re–Fa–Sol–La", "gold")}${pill("Respuesta: La–Do–Re–Mi", "green")}${pill("A la 5.ª superior", "red")}</div>
        </div>`,
        staff: [
          { clef: "treble", key: 0, events: [
            { n: ["D4"], l: "Sujeto", s: "Re" }, { n: ["F4"] }, { n: ["G4"] }, { n: ["A4"] }
          ] },
          { clef: "treble", key: 0, events: [
            { n: ["A4"], l: "Imitación", s: "La" }, { n: ["C5"] }, { n: ["D5"] }, { n: ["E5"] }
          ] }
        ],
        cues: [
          { at: 1.8, kind: "staff", slot: 0, each: 0.95, dur: 0.85, vel: 0.44 },
          { at: 7.0, kind: "staff", slot: 1, each: 0.95, dur: 0.85, vel: 0.44 }
        ]
      },
      {
        id: "m7l3-03",
        caption: "Tipos de imitación: por intervalo (unísono, octava, quinta), por tiempo (después o en estrecho), por fidelidad (estricta o libre) y por dirección (normal, invertida, retrógrada).",
        narrate: "La imitación se clasifica por el intervalo: al unísono, a la octava, a la quinta; por el tiempo: la respuesta entra después de que el sujeto termina o antes, en estrecho; por la fidelidad: estricta o libre, con ajustes de música ficta; y por la dirección: normal, invertida, retrógrada o con aumento y disminución rítmica.",
        html: `<div class="cap-kicker">Cómo se clasifica</div>
          <h2 class="cap-h2">Cuatro preguntas sobre la respuesta</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Por el intervalo</h3><p>Al unísono, a la octava, a la quinta o cuarta. Las más habituales: unísono, octava y quinta.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Por el tiempo</h3><p>Después de que el sujeto termina, o <strong>antes</strong>: imitación en estrecho.</p></div>
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Por la fidelidad</h3><p><strong>Estricta</strong> (mismos intervalos, con ajustes de ficta) o <strong>libre</strong> (mismo contorno, otros intervalos).</p></div>
            <div class="cap-card red cap-anim" style="--i:3"><h3>Por la dirección</h3><p>Normal, <strong>invertida</strong>, retrógrada, aumentada o disminuida.</p></div>
          </div>`
      },
      {
        id: "m7l3-04",
        caption: "Canon: una voz persigue a otra con un desfase fijo, de forma continuada. Infinito o finito; exige contrapunto invertible (una 5.ª se vuelve 4.ª).",
        narrate: "El canon es la forma más estricta de imitación: una voz persigue a otra reproduciendo la misma melodía con un desfase temporal fijo, y de manera continuada. Si puede repetirse indefinidamente es infinito o cíclico; si tiene final, finito. Exige contrapunto invertible, porque cuando la voz que imita pasa a ser superior o inferior, una quinta se convierte en cuarta y una tercera en sexta.",
        html: `<div class="cap-kicker">El canon</div>
          <h2 class="cap-h2">Perseguirse sin fin</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Regla del canon</h3><p>Misma melodía con un <strong>desfase fijo</strong> y de forma continuada. <strong>Infinito</strong> (cíclico) o <strong>finito</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Contrapunto invertible</h3><p>Al intercambiar las voces, una <strong>5.ª se vuelve 4.ª</strong> y una 3.ª, 6.ª. Hay que elegir consonancias seguras.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">Cánones célebres en misas y motetes renacentistas; en el Barroco, los de la <strong>Ofrenda Musical</strong> de Bach.</p>`
      },
      {
        id: "m7l3-05",
        caption: "El motete: texto latino religioso en miembros, cada uno con su punto imitativo; contrapunto libre y cadencias entre puntos; textura flexible; la música expresa el texto.",
        narrate: "El motete es una composición vocal polifónica sobre un texto latino, casi siempre religioso. El texto se divide en miembros y cada uno suele tener su propio punto imitativo: un sujeto breve que las voces presentan por turno. Entre puntos, las voces continúan con contrapunto libre y cadencias que marcan la puntuación. La textura es flexible, con dúos, tercetos o todas las voces, y la música expresa el sentido del texto. Victoria es uno de sus grandes maestros.",
        html: `<div class="cap-kicker">El motete del siglo XVI</div>
          <h2 class="cap-h2">La forma nace del texto</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Miembros y puntos</h3><p>Cada frase del texto tiene su <strong>punto imitativo</strong>: sujeto breve presentado por turno, a menudo por pares.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Contrapunto y cadencias</h3><p>Entre puntos, contrapunto libre; cadencias mediales (a menudo desfasadas) y final en la finalis.</p></div>
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Textura flexible</h3><p>Dúos, tercetos, todas las voces: el contraste de texturas da forma al conjunto.</p></div>
            <div class="cap-card red cap-anim" style="--i:3"><h3>Música que significa</h3><p>Ascensos, descensos, cromatismos y cadencias enfáticas <strong>sirven a las palabras</strong>.</p></div>
          </div>`
      },
      {
        id: "m7l3-06",
        caption: "Plan de un motete: modo y texto → voces y tesitura → sujeto breve por miembro → entradas imitativas → cadencias y contrapunto → expresividad y cierre.",
        narrate: "Para componer un motete a dos o tres voces, Astor propone un plan: elige el modo y el texto y divídelo en miembros; decide la plantilla de voces; inventa un sujeto breve de dos a cuatro compases para cada miembro; planifica quién presenta el sujeto, quién responde y a qué intervalo; marca las cadencias; escribe el contrapunto y revisa la expresividad, los acentos del texto, el clímax y el final. Después, canta el resultado.",
        html: `<div class="cap-kicker">Plan de composición</div>
          <h2 class="cap-h2">Seis pasos para un motete</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1 · Modo y texto", "Finalis, macromodo y miembros según la puntuación.", "gold", 0)}
            ${card("2 · Voces", "Plantilla de dos o tres voces y su tesitura.", "gold", 1)}
            ${card("3 · Sujeto breve", "De 2 a 4 compases por miembro, con carácter y reglas melódicas.", "green", 2)}
            ${card("4 · Entradas", "Quién presenta, quién responde, a qué intervalo y distancia.", "green", 3)}
            ${card("5 · Cadencias y contrapunto", "Medial o desfasada; final en la finalis. Cuida consonancias y disonancias.", "red", 4)}
            ${card("6 · Expresividad y cierre", "Acentos, clímax, variedad de texturas, final claro. Cántalo.", "red", 5)}
          </div>`,
        cues: [{ at: 4.6, kind: "seq", notes: ["D4", "F4", "G4", "A4"], step: 0.4, dur: 0.46, vel: 0.42 }]
      }
    ]
  };

  window.COURSE_CAPSULES = C;
})();
