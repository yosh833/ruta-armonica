/* ==========================================================================
   Ruta Armónica · Cápsulas animadas nativas
   Módulos 00–10 y 23–25 · Curso general de armonía, contrapunto y análisis + itinerario de guitarra clásica
   (instrumento, repertorio y composición por estilos)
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

  /* ---------------------------------------------------------------------- */
  /*  M11L1 · Disposición y movimiento de las voces (Módulo 06)                */
  /* ---------------------------------------------------------------------- */
  C.m11l1 = {
    id: "m11l1", kicker: "Módulo 06",
    title: "Disposición y movimiento de las voces",
    subtitle: "Las cuatro voces, la duplicación, las disposiciones cerrada y abierta y las relaciones prohibidas.",
    scenes: [
      {
        id: "m11l1-01",
        caption: "Escritura a cuatro voces: soprano (melodía), contralto, tenor y bajo. Movimiento directo, contrario y oblicuo.",
        narrate: "Rimsky-Korsakov abre su Tratado práctico con las nociones preliminares: colocar cuatro voces y moverlas sin errores. Soprano, contralto, tenor y bajo. La voz superior es la melodía; las demás forman el relleno armónico. El movimiento puede ser directo, cuando todas van en la misma dirección; contrario, cuando una sube y otra baja; u oblicuo, cuando una voz se queda quieta.",
        html: `<div class="cap-kicker">Armonía práctica · Cápsula 01</div>
          <h1 class="cap-h1">Cuatro voces:<br><em>disposición y movimiento</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Antes de cadencias y modulaciones: colocar las voces y conducirlas sin errores.</p>
          <div class="cap-row center" style="margin-top:14px">${pill("Soprano", "gold")}${pill("Contralto", "green")}${pill("Tenor", "red")}${pill("Bajo", "gold")}</div>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Directo", "Todas las voces suben o bajan. Si conservan los intervalos: <strong>paralelo</strong>.", "gold", 2)}
            ${card("Contrario", "Una voz sube mientras la otra baja.", "green", 3)}
            ${card("Oblicuo", "Una voz se mueve y la otra permanece.", "red", 4)}
          </div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["C3", "G3", "C4", "E4"], dur: 1.9, vel: 0.42 }]
      },
      {
        id: "m11l1-02",
        caption: "Cerrada: voces superiores a 4.ª y 3.ª (Sol–Do–Mi). Abierta: a 5.ª y 6.ª (Do–Sol–Mi). Ambas duplican la fundamental.",
        narrate: "Mira las dos disposiciones de Do mayor. En la cerrada, tenor, contralto y soprano cantan Sol, Do, Mi, a distancias de cuarta y tercera. En la abierta, las mismas tres voces se reparten a quinta y sexta: Do, Sol, Mi. En los dos casos el bajo es Do y la fundamental está duplicada; solo cambia el reparto del espacio entre las voces.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Cerrada y abierta: mismo acorde</h2>
          <div style="margin-top:10px">${staffBox(0, "Do mayor a cuatro voces: cerrada y abierta")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Cerrada: 3.ª y 4.ª", "gold")}${pill("Abierta: 5.ª y 6.ª", "green")}${pill("Duplican la fundamental", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "C4", "E4"], l: "Cerrada", s: "Sol3–Do4–Mi4" },
          { n: ["C3", "C4", "G4", "E5"], l: "Abierta", s: "Do4–Sol4–Mi5" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.9, dur: 1.65, vel: 0.44 }]
      },
      {
        id: "m11l1-03",
        caption: "Posición melódica según la soprano: de 3.ª (Mi), de 5.ª (Sol) o de 8.ª (Do). El acorde es el mismo Do mayor en disposición cerrada.",
        narrate: "La posición melódica la define la nota del acorde que lleva la soprano. Si canta Do, el acorde está en posición de octava; si canta Mi, en posición de tercera; si canta Sol, en posición de quinta. Escucha las tres posiciones del mismo Do mayor, todas en disposición cerrada. Un acorde completo pasa con facilidad de cerrado a abierto, y también cambia de posición sin salir del mismo acorde.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Posición melódica</div>
          <h2 class="cap-h2">La soprano decide la posición</h2>
          <div style="margin-top:10px">${staffBox(0, "Do mayor: posición de 3.ª, de 5.ª y de 8.ª")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Pos. 3.ª: Mi en soprano", "gold")}${pill("Pos. 5.ª: Sol en soprano", "green")}${pill("Pos. 8.ª: Do en soprano", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "C4", "E4"], l: "Pos. 3ª", s: "Mi en soprano" },
          { n: ["C3", "C4", "E4", "G4"], l: "Pos. 5ª", s: "Sol en soprano" },
          { n: ["C3", "E4", "G4", "C5"], l: "Pos. 8ª", s: "Do en soprano" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.5, dur: 1.3, vel: 0.44 }]
      },
      {
        id: "m11l1-04",
        caption: "Enlace armónico: un sonido común permanece quieto en la misma voz. Enlace melódico: ninguna voz queda fija. Las superiores no saltan más de una 3.ª.",
        narrate: "Enlazar dos acordes es conducir sus voces hasta el siguiente. En el enlace armónico un sonido común permanece quieto en la misma voz; en el melódico, ninguna voz queda fija. En las tríadas perfectas, las voces superiores no deben saltar más de una tercera. Entre fundamentales a distancia de cuarta o quinta valen los dos enlaces; a distancia de segunda, solo el melódico, con las voces superiores en dirección contraria al bajo y sin cambiar de disposición; a distancia de tercera, el melódico alterna cerrada y abierta.",
        html: `<div class="cap-kicker">Enlace armónico y melódico</div>
          <h2 class="cap-h2">Dos maneras de pasar al siguiente acorde</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Armónico</h3><p>Un sonido común a los dos acordes <strong>permanece en la misma voz</strong>.</p><p style="margin-top:5px">I → IV o I → V pueden ser armónicos o melódicos.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Melódico</h3><p><strong>Ninguna voz queda fija</strong>: todas se mueven. Si las fundamentales distan una segunda (IV → V), el enlace es siempre melódico y contrario al bajo.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Voces superiores: salto máximo de 3.ª", "gold")}${pill("A distancia de 2.ª: solo melódico", "green")}${pill("A distancia de 3.ª: alterna cerrada/abierta", "red")}</div>`
      },
      {
        id: "m11l1-05",
        caption: "Relaciones prohibidas: quintas, octavas y unísonos paralelos, intervalos aumentados y el paso por 2.ª aumentada en los modos armónicos.",
        narrate: "Cuando dos acordes perfectos se suceden en la misma posición melódica aparecen las quintas y octavas paralelas: el Tratado las considera absolutamente prohibidas, igual que los unísonos paralelos. También se prohíbe el movimiento por intervalos aumentados, incluido el paso por segunda aumentada en los modos mayor y menor armónicos. El origen del defecto está en enlazar dos tríadas con la misma posición y todas las voces en la misma dirección.",
        html: `<div class="cap-kicker">Lo que delata al principiante</div>
          <h2 class="cap-h2">Relaciones prohibidas</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>5.ª, 8.ª y unísono paralelos</h3><p>Dos voces forman el intervalo perfecto y lo repiten en la misma dirección.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Intervalos aumentados</h3><p>Incluido el paso por <strong>2.ª aumentada</strong> de los modos mayor y menor armónicos.</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">Si repites la misma posición melódica y las voces marchan en la misma dirección, el defecto aparece casi inevitablemente.</p>`
      },
      {
        id: "m11l1-06",
        caption: "Resumen: cuatro voces; cerrada a 3.ª/4.ª, abierta a 5.ª/6.ª; enlace armónico o melódico; prohibidos los paralelos y los aumentados.",
        narrate: "Recuerda: cuatro voces, con la soprano como melodía. La disposición es cerrada si las voces superiores están a terceras o cuartas, y abierta si están a quintas o sextas. El enlace es armónico cuando una nota común permanece, y melódico cuando todas se mueven. Y quedan prohibidos los paralelismos de quinta, octava y unísono, los intervalos aumentados y el descuido de la posición melódica.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">La base de todo el Tratado</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Disposición", "Cerrada: 3.ª/4.ª entre superiores. Abierta: 5.ª/6.ª.", "gold", 0)}
            ${card("Enlace", "Armónico: común quieta. Melódico: todas se mueven.", "green", 1)}
            ${card("Prohibido", "5.ª/8.ª/unísonos paralelos e intervalos aumentados.", "red", 2)}
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C3", "G3", "E4", "C5"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M11L2 · Enlazar acordes principales y armonizar corales                  */
  /* ---------------------------------------------------------------------- */
  C.m11l2 = {
    id: "m11l2", kicker: "Módulo 06",
    title: "Enlazar acordes principales y armonizar corales",
    subtitle: "Enlaces por cuartas, quintas, segundas y terceras; cadencias, semicadencia y frase; el 6/4 y las sucesiones frigias.",
    scenes: [
      {
        id: "m11l2-01",
        caption: "Tríadas principales: I, IV y V. Secundarias: II, III y VI. En las sextas de IV y V se duplica la fundamental o la quinta, nunca la sensible.",
        narrate: "Rimsky-Korsakov dedica el capítulo segundo a la armonización con acordes de una misma tonalidad. Las tres tríadas perfectas principales son las del primero, cuarto y quinto grado; el segundo, tercero y sexto son secundarias. En las sextas de cuarto y quinto se duplica la fundamental o la quinta, nunca la sensible, que es la tercera del quinto grado.",
        html: `<div class="cap-kicker">Armonía práctica · Cápsula 02</div>
          <h1 class="cap-h1">Enlazar acordes<br><em>y armonizar corales</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Con las reglas de conducción ya se pueden encadenar los acordes principales.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Principales · I, IV, V", "Tríadas perfectas de tónica, subdominante y dominante.", "gold", 2)}
            ${card("Secundarias · II, III, VI", "Completan el vocabulario diatónico.", "green", 3)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("No dupliques la sensible en IV6 y V6", "red")}</div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C3", "E3", "G3", "C4"], dur: 1.8, vel: 0.42 }]
      },
      {
        id: "m11l2-02",
        caption: "I–IV–V–I en Do: Do común en soprano (enlace armónico); IV→V melódico con las superiores contrarias al bajo; V→I cadencia perfecta auténtica.",
        narrate: "Escucha los enlaces principales en Do mayor. De la tónica a la subdominante, el Do permanece en el soprano: es un enlace armónico. De la subdominante a la dominante no hay notas comunes: el enlace es melódico, con las voces superiores en sentido contrario al bajo. Y de la dominante a la tónica, ambos acordes fundamentales, se forma una cadencia perfecta auténtica.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">I – IV – V – I en Do mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "Enlaces en Do mayor: I–IV–V–I")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("I → IV: armónico", "gold")}${pill("IV → V: melódico", "green")}${pill("V → I: cadencia perfecta", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "T", s: "I" },
          { n: ["F3", "A3", "F4", "C5"], l: "S", s: "IV" },
          { n: ["G3", "B3", "D4", "G4"], l: "D", s: "V" },
          { n: ["C3", "G3", "E4", "C5"], l: "T", s: "I" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.35, dur: 1.18, vel: 0.44 }]
      },
      {
        id: "m11l2-03",
        caption: "Enlaces entre fundamentales: a 4.ª o 5.ª, armónico o melódico; a 2.ª, solo melódico y contrario al bajo; a 3.ª, armónico o melódico alternando disposición.",
        narrate: "El tipo de enlace depende de la distancia entre las fundamentales. A cuarta o quinta, como de tónica a subdominante o dominante, se puede enlazar armónica o melódicamente. A segunda, como de subdominante a dominante, solo cabe el enlace melódico: las tres voces superiores van en sentido contrario al bajo y conservan su disposición. A tercera caben los dos: el armónico no varía la disposición y el melódico pasa de abierta a cerrada o al revés.",
        html: `<div class="cap-kicker">Tres distancias</div>
          <h2 class="cap-h2">Cómo enlazar según la fundamental</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("4.ª o 5.ª", "I–IV, I–V.<br><strong>Armónico o melódico.</strong>", "gold", 0)}
            ${card("2.ª", "IV–V.<br><strong>Solo melódico</strong>; superiores contrarias al bajo, misma disposición.", "green", 1)}
            ${card("3.ª", "I–VI, I–III.<br><strong>Armónico o melódico</strong>; el melódico alterna cerrada y abierta.", "red", 2)}
          </div>`
      },
      {
        id: "m11l2-04",
        caption: "Cadencias: perfecta auténtica V→I, plagal IV→I, compuesta S→D→T (con o sin I6/4). Semicadencia: suspensión en V (o IV) que deja la frase abierta.",
        narrate: "Rimsky-Korsakov distingue las cadencias por su función. La perfecta auténtica es quinta a primera, ambos en estado fundamental y la tónica en el soprano. La plagal es cuarta a primera, de reposo más suave. La compuesta es subdominante, dominante y tónica, con o sin la cuarta y sexta del primer grado antes de la dominante. La semicadencia se detiene en la dominante, o menos veces en la subdominante, y deja la frase abierta.",
        html: `<div class="cap-kicker">Cadencias y semicadencia</div>
          <h2 class="cap-h2">Puntuar la frase</h2>
          <div class="cap-grid four" style="margin-top:12px">
            ${card("Perfecta auténtica", "V → I, fundamentales y tónica en soprano.", "gold", 0)}
            ${card("Plagal", "IV → I: reposo más suave.", "green", 1)}
            ${card("Compuesta", "S → D → T, con o sin I6/4.", "gold", 2)}
            ${card("Semicadencia", "Se detiene en V (o IV): la frase queda abierta.", "red", 3)}
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:10px">La frase suele tener dos miembros: el primero en semicadencia y el segundo con cadencia perfecta.</p>`
      },
      {
        id: "m11l2-05",
        caption: "I6/4 cadencial: entre S y V, doble apoyatura sobre el bajo. I6/4 de paso: en tiempo débil, entre I y I6 (Do–Re–Mi). En La menor: i–III–iv, cadencia frigia de 1.ª especie.",
        narrate: "La cuarta y sexta del primer grado puede ser cadencial o de paso. En la cadencia compuesta se coloca entre la subdominante y la dominante: sus notas son de tónica, pero el bajo las convierte en una doble apoyatura que resuelve en la dominante. De paso, en tiempo débil, aparece entre un acorde y su primera inversión: Do, Re, Mi en el bajo. Escucha la cadencia frigia de primera especie en La menor: i, tercero natural, iv.",
        html: `<div class="cap-split">
          <div>
            <div class="cap-kicker">La cuarta y sexta</div>
            <h2 class="cap-h2">I6/4: cadencial o de paso</h2>
            <div class="cap-grid two" style="margin-top:12px">
              ${card("Cadencial", "I6/4 entre S y D. Doble apoyatura que resuelve en V.", "gold", 0)}
              ${card("De paso", "Tiempo débil, entre I y I6: Do–Re–Mi en el bajo.", "green", 1)}
            </div>
            <p class="cap-text cap-anim" style="--i:2;margin-top:10px">En La menor: <strong>i – III – iv</strong> es la cadencia frigia de 1.ª especie.</p>
          </div>
          ${staffBox(0, "Cadencia frigia en La menor: i–III–iv")}
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["A2", "E3", "C4", "A4"], l: "i", s: "La menor" },
          { n: ["C3", "G3", "E4", "C5"], l: "III", s: "Do mayor natural" },
          { n: ["D3", "A3", "F4", "D5"], l: "iv", s: "Re menor" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.44 }]
      },
      {
        id: "m11l2-06",
        caption: "Coral: sin cadencia perfecta auténtica en el interior, I6/4 solo al final, variedad de cadencias; si empieza al alzar, dominante o su sexta. VII natural: cadencia frigia de 2.ª especie (i–VII–iv6).",
        narrate: "Rimsky-Korsakov cierra el capítulo con la armonización de corales. Sus indicaciones son concretas: evita la cadencia perfecta auténtica en el interior; usa la cuarta y sexta solo al final; busca variedad de cadencias. Si el coral empieza al alzar, hazlo generalmente con la dominante o su sexta, y rara vez con la subdominante. En modo menor, el séptimo grado natural protagoniza la cadencia frigia de segunda especie: i, séptimo natural, sexta del cuarto; y puede sustituirse por la sexta del quinto natural con la quinta duplicada.",
        html: `<div class="cap-kicker">El coral como taller</div>
          <h2 class="cap-h2">Consejos prácticos para el coral</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Ritmo y cadencias</h3><p>Sin perfecta auténtica en el interior. <strong>I6/4 solo al final.</strong> Variedad de cadencias. Si empieza al alzar: <strong>V o V6</strong>, rara vez S.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Cadencia frigia de 2.ª especie</h3><p>En menor: <strong>i – VII natural – iv6</strong>. El VII natural puede sustituirse por <strong>V6</strong> con la quinta duplicada.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("II: menor o disminuida, muy usada antes de V", "gold")}${pill("VI: cadencia evitada y enlace con IV", "green")}${pill("V6 con 5.ª duplicada", "red")}</div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M11L3 · Séptimas y novenas: construcción y resolución                   */
  /* ---------------------------------------------------------------------- */
  C.m11l3 = {
    id: "m11l3", kicker: "Módulo 06",
    title: "Séptimas y novenas: construcción y resolución",
    subtitle: "La séptima de dominante y sus inversiones, la séptima de sensible, la del II grado, la novena y la cadena de séptimas.",
    scenes: [
      {
        id: "m11l3-01",
        caption: "D7 = Sol–Si–Re–Fa: tríada mayor + 7.ª menor. Tritono Si–Fa. Cuatro disposiciones según el bajo: 7 (Sol), 6/5 (Si), 4/3 (Re), 2 (Fa).",
        narrate: "La séptima de dominante se forma añadiendo a la tríada mayor del quinto grado su séptima menor. En Do mayor: Sol, Si, Re, Fa. Contiene un tritono entre la tercera, Si, y la séptima, Fa, que es el responsable de su tensión. Tiene cuatro disposiciones según la nota del bajo: fundamental sobre Sol, seis cinco sobre Si, cuatro tres sobre Re y dos sobre Fa.",
        html: `<div class="cap-kicker">Armonía práctica · Cápsula 03</div>
          <h1 class="cap-h1">Séptimas y novenas:<br><em>tensión y resolución</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">La D7 y sus inversiones son el motor de la armonía tonal de Rimsky-Korsakov.</p>
          <div class="cap-grid four" style="margin-top:14px">
            ${card("7", "Sol en el bajo.<br>Fundamental.", "gold", 2)}
            ${card("6/5", "Si en el bajo.<br>Tercera.", "red", 3)}
            ${card("4/3", "Re en el bajo.<br>Quinta.", "green", 4)}
            ${card("2", "Fa en el bajo.<br>Séptima.", "gold", 5)}
          </div>`,
        cues: [{ at: 5.0, kind: "chord", notes: ["G2", "B3", "D4", "F4"], dur: 1.9, vel: 0.42 }]
      },
      {
        id: "m11l3-02",
        caption: "Inversiones de la D7: el bajo decide el estado. La segunda proveniente de invertir la séptima queda arriba en 6/5, en el centro en 4/3 y abajo en 2.",
        narrate: "Escucha la D7 en sus cuatro disposiciones. La nota del bajo determina el estado: Sol fundamental, Si primera inversión, Re segunda y Fa tercera. La característica de cada inversión es el intervalo de segunda que proviene de invertir la séptima: en la seis cinco queda arriba; en la cuatro tres, en el centro; y en la dos, abajo, entre el bajo y la voz inmediata.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Las cuatro disposiciones de D7</h2>
          <div style="margin-top:10px">${staffBox(0, "D7 de Do mayor: 7, 6/5, 4/3 y 2")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Bajo Sol → 7", "gold")}${pill("Bajo Si → 6/5", "red")}${pill("Bajo Re → 4/3", "green")}${pill("Bajo Fa → 2", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["G2", "B3", "D4", "F4"], l: "D7", s: "fundamental (bajo Sol)" },
          { n: ["B2", "D4", "F4", "G4"], l: "D6/5", s: "1.ª inversión (bajo Si)" },
          { n: ["D3", "F4", "G4", "B4"], l: "D4/3", s: "2.ª inversión (bajo Re)" },
          { n: ["F3", "G4", "B4", "D5"], l: "D2", s: "3.ª inversión (bajo Fa)" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.35, dur: 1.18, vel: 0.44 }]
      },
      {
        id: "m11l3-03",
        caption: "Resolución de la D7: la sensible sube a la tónica, la séptima baja por grado a la 3.ª de la tónica y la quinta desciende a la fundamental (o se omite). La séptima no se duplica nunca.",
        narrate: "La resolución es la de siempre: la sensible, tercera del acorde, asciende a la tónica; la séptima desciende un grado a la tercera de la tónica; y la quinta desciende a la fundamental, o se omite en el acorde de llegada si se duplica la fundamental. La séptima no se duplica nunca y no debe resolverse hacia arriba. La tercera inversión exige cuidar la resolución del bajo, que lleva la séptima y debe bajar.",
        html: `<div class="cap-kicker">Resolución</div>
          <h2 class="cap-h2">Qué hace cada nota de la D7</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Sensible · 3.ª", "Sube por semitono a la <strong>tónica</strong>.", "gold", 0)}
            ${card("Séptima · 7.ª", "Baja un grado a la <strong>3.ª de la tónica</strong>.", "red", 1)}
            ${card("Quinta · 5.ª", "Desciende a la <strong>fundamental</strong> o se omite si se duplica la tónica.", "green", 2)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("No dupliques la séptima", "red")}${pill("No la resuelvas hacia arriba", "red")}${pill("En la inversión 2, el bajo baja", "gold")}</div>`,
        cues: [{ at: 4.8, kind: "progress", chords: [["G2", "B3", "D4", "F4"], ["C3", "C4", "E4", "G4"]], each: 1.45, dur: 1.3, vel: 0.42 }]
      },
      {
        id: "m11l3-04",
        caption: "VII7: semidisminuida en mayor natural (Si–Re–Fa–La) y disminuida en menor armónico (Sol♯–Si–Re–Fa). II7 en Do: Re–Fa–La–Do; tras IV o VI, antes de V.",
        narrate: "La séptima sobre la sensible tiene dos formas. En mayor natural es semidisminuida: Si, Re, Fa, La. En menor armónico, o en mayor armónico, la séptima se rebaja y resulta disminuida: Sol sostenido, Si, Re, Fa. Resuelve en la tónica con la sensible ascendiendo, la séptima bajando y la tercera duplicada. La séptima del segundo grado en Do mayor es Re, Fa, La, Do: menor con séptima menor; se coloca tras el cuarto o el sexto y antes de la dominante.",
        html: `<div class="cap-kicker">Sobre la sensible y sobre el II</div>
          <h2 class="cap-h2">VII7 y II7</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>VII7 · séptima de sensible</h3><p><strong>Si–Re–Fa–La</strong> (semidisminuida) en Do mayor;<br><strong>Sol♯–Si–Re–Fa</strong> (disminuida) en La menor armónico. Tónica con la <strong>3.ª duplicada</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>II7 · séptima del II grado</h3><p><strong>Re–Fa–La–Do</strong> en Do mayor (mm);<br><strong>Si–Re–Fa–La</strong> en La menor (semidisminuida). Tras IV o VI, antes de V.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Inversiones usadas como paso o enlace", "gold")}${pill("Prepara y resuelve con cuidado", "red")}</div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["B2", "D3", "F3", "A3"], dur: 1.9, vel: 0.4 }]
      },
      {
        id: "m11l3-05",
        caption: "Novena: Sol–Si–Re–Fa–La (mayor) o …La♭ (menor). A cuatro voces se omite la quinta: fundamental, 3.ª, 7.ª y 9.ª. La novena resuelve bajando y no se duplica.",
        narrate: "Añadiendo otra tercera a la séptima de dominante se obtiene la novena: Sol, Si, Re, Fa, La en Do mayor, con novena mayor; o con La bemol en Do menor armónico y en mayor armónico, con novena menor. A cuatro voces se omite la quinta y quedan fundamental, tercera, séptima y novena. La novena resuelve descendiendo por grado conjunto, la séptima también baja y la sensible asciende. La novena no se duplica.",
        html: `<div class="cap-kicker">La novena</div>
          <h2 class="cap-h2">Una tercera más sobre la D7</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("D9 mayor", "Sol–Si–Re–Fa–La.<br>En el V de la escala mayor natural.", "gold", 0)}
            ${card("D9 con 9.ª menor", "Sol–Si–Re–Fa–La♭.<br>En modo menor armónico y mayor armónico.", "red", 1)}
            ${card("A cuatro voces", "Se omite la 5.ª: Sol–Si–Fa–La.<br>La novena no se duplica.", "green", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px"><strong>La novena ↓ grado conjunto</strong> (La → Sol); la séptima ↓; la sensible ↑ a la tónica.</p>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["G2", "B3", "F4", "A4"], dur: 1.9, vel: 0.4 }]
      },
      {
        id: "m11l3-06",
        caption: "Cadena de séptimas: VI7 → II7 → V7 → I7 (La7–Re7–Sol7–Do7). Cada fundamental baja una quinta y la 3.ª de un acorde se vuelve 7.ª del siguiente.",
        narrate: "Uno de los puntos más característicos del capítulo es la cadena de séptimas. Cada séptima resuelve en otro acorde situado una cuarta más arriba o una quinta más abajo, y la tercera de cada acorde prepara la séptima del siguiente: el mismo sonido permanece en la misma voz. Escucha en Do mayor: La menor séptima, Re menor séptima, Sol séptima y Do mayor séptima. Do pasa de tercera a séptima; Fa, de tercera de Re a séptima de Sol; y Si, de tercera de Sol a séptima de Do.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Cadena de séptimas: VI7 → II7 → V7 → I7</h2>
          <div style="margin-top:10px">${staffBox(0, "Cadena de séptimas diatónicas en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("La → Re → Sol → Do", "gold")}${pill("Cada 3.ª se vuelve 7.ª", "green")}${pill("Sonidos comunes en la misma voz", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["A2", "C4", "E4", "G4"], l: "VI7", s: "La–Do–Mi–Sol" },
          { n: ["D3", "C4", "F4", "A4"], l: "II7", s: "Re–Fa–La–Do" },
          { n: ["G3", "B3", "D4", "F4"], l: "V7", s: "Sol–Si–Re–Fa" },
          { n: ["C3", "B3", "E4", "G4"], l: "I7", s: "Do–Mi–Sol–Si" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.55, dur: 1.35, vel: 0.44 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M11L4 · Modulación: vecindades, fórmulas y pedal                        */
  /* ---------------------------------------------------------------------- */
  C.m11l4 = {
    id: "m11l4", kicker: "Módulo 06",
    title: "Modulación: vecindades, fórmulas y pedal",
    subtitle: "Tonalidades vecinas, modulación diatónica, desarrollada, inmediata y cromática; falsas relaciones y bajos pedal.",
    scenes: [
      {
        id: "m11l4-01",
        caption: "Modulación: pasar de una tonalidad a otra. Gradual: parentesco y acordes comunes. Inmediata: procedimientos falsos o enarmónicos.",
        narrate: "La modulación es la acción por la cual se pasa de una tonalidad a otra. Rimsky-Korsakov distingue dos clases. La gradual llega a la nueva tonalidad por el parentesco entre tonalidades, mediante acordes comunes. La inmediata se apoya en procedimientos falsos, como el cromatismo o los acordes alterados, o en la enarmonía. El tono de partida se llama antecedente y el de llegada, consecuente.",
        html: `<div class="cap-kicker">Armonía práctica · Cápsula 04</div>
          <h1 class="cap-h1">Modulación:<br><em>vecindades y pedal</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Cambiar el centro de gravedad: primero por parentesco; después por cromatismo o enarmonía.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Gradual", "Por <strong>parentesco</strong> entre tonalidades y acordes comunes.", "gold", 2)}
            ${card("Inmediata", "Por procedimientos <strong>falsos</strong> (cromatismo, alterados) o enarmónicos.", "green", 3)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Antecedente → consecuente", "gold")}</div>`
      },
      {
        id: "m11l4-02",
        caption: "Seis tonalidades vecinas de Do mayor: La menor (relativa), Sol mayor (D), Fa mayor (S), Fa menor (S menor), Mi menor (III) y Re menor (II).",
        narrate: "Las tonalidades cercanas o de primer grado de vecindad son seis: sus acordes perfectos de tónica están incluidos en la tonalidad de partida. En Do mayor: La menor, la relativa; Sol mayor, la dominante; Fa mayor, la subdominante; Fa menor, la subdominante menor; Mi menor, la superdominante menor; y Re menor, el segundo grado. Todas las demás son lejanas, de segundo o tercer grado.",
        html: `<div class="cap-kicker">Las seis vecinas de Do mayor</div>
          <h2 class="cap-h2">Primer grado de vecindad</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("La menor", "Relativa menor.<br>La–Do–Mi.", "gold", 0)}
            ${card("Sol mayor", "Dominante.<br>Sol–Si–Re.", "green", 1)}
            ${card("Fa mayor", "Subdominante.<br>Fa–La–Do.", "gold", 2)}
            ${card("Fa menor", "Subdominante menor.<br>Fa–La♭–Do.", "red", 3)}
            ${card("Mi menor", "Superdominante menor.<br>Mi–Sol–Si.", "green", 4)}
            ${card("Re menor", "Superdominante menor.<br>Re–Fa–La.", "gold", 5)}
          </div>`
      },
      {
        id: "m11l4-03",
        caption: "Modulación diatónica Do→Sol: Do es I; La menor es VI de Do y II de Sol (acorde común); Re7 (dominante de Sol) y Sol confirman.",
        narrate: "En la modulación diatónica se toma un acorde común, el puente, y se interpreta como grado de la nueva tonalidad; después se confirma con su cadencia. Escucha de Do mayor a Sol mayor. Do es la tónica de partida; La menor es el sexto grado de Do y el segundo de Sol: el puente. Llega Re séptima, dominante de Sol, y después Sol mayor, la nueva tónica. También se puede ir a La menor si Do funciona como tercero, o a Fa mayor si Do es quinto.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">De Do mayor a Sol mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "Modulación diatónica Do → Sol: La menor como acorde común")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Do: I", "gold")}${pill("Do: VI = Sol: II", "green")}${pill("Re7 → Sol", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "Do: I", s: "tónica de partida" },
          { n: ["A2", "E3", "C4", "A4"], l: "Do: VI = Sol: II", s: "acorde común" },
          { n: ["D3", "F#4", "A4", "C5"], l: "Sol: D7", s: "dominante de Sol" },
          { n: ["G2", "D3", "B3", "G4"], l: "Sol: I", s: "nueva tónica" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.44 }]
      },
      {
        id: "m11l4-04",
        caption: "Desarrollada: pasa por tonos intermedios (La menor → Fa mayor → Re menor). Inmediata: presenta un acorde de la nueva tonalidad. Evita falsas relaciones: Fa♮ y Fa♯ en voces u octavas distintas.",
        narrate: "La modulación desarrollada aparece cuando no basta un acorde común y se pasa por una o varias tonalidades intermedias; para ir de La menor a Re menor, por ejemplo, se pasa por Fa mayor. La inmediata abandona la tonalidad sin preparación gradual y presenta directamente un acorde de la nueva. El cromatismo introduce acordes alterados, pero evita las falsas relaciones: que una nota alterada aparezca en una voz mientras otra voz u otra octava acaba de dar su forma natural. Suavízalo si la alteración entra en la misma voz.",
        html: `<div class="cap-kicker">Modulación desarrollada e inmediata</div>
          <h2 class="cap-h2">Puentes, saltos y falsas relaciones</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Desarrollada", "Pasa por tonos intermedios: La menor → <strong>Fa mayor</strong> → Re menor.", "gold", 0)}
            ${card("Inmediata", "Presenta directamente un acorde de la nueva tonalidad: procedimientos falsos o enarmónicos.", "green", 1)}
            ${card("Falsas relaciones", "Fa♮ y Fa♯ en voces u octavas distintas. Evítalas, sobre todo entre extremos.", "red", 2)}
          </div>`
      },
      {
        id: "m11l4-05",
        caption: "Fórmulas: a 2 alteraciones de diferencia, un tono intermedio (Do→Re por Sol o Mi menor; prefiere Mi menor). A 3 o más, IV menor o V mayor del menor armónico. Perfecta con cadencia; imperfecta insinuada.",
        narrate: "Cuanto más difieren las armaduras, más intermediarios hacen falta. Si difieren en dos alteraciones, como de Do a Re, se pasa por un tono intermedio, Sol o Mi menor; el Tratado prefiere Mi menor porque alterna el modo. Si difieren en tres o más, se usa la subdominante menor o la dominante mayor del modo menor armónico: de Do a Fa menor y Re bemol; o de Do a Mi menor y Si mayor. La modulación perfecta queda confirmada con cadencia; la imperfecta solo se insinúa.",
        html: `<div class="cap-kicker">Fórmulas y tonos lejanos</div>
          <h2 class="cap-h2">Cuántos puentes hacen falta</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Dos alteraciones", "Do → Re: tono intermedio <strong>Sol</strong> o <strong>Mi menor</strong> (preferido).", "gold", 0)}
            ${card("Tres o más", "IV menor o V mayor del menor armónico: Do → <strong>Fa menor → Re♭</strong>.", "green", 1)}
            ${card("Perfecta o imperfecta", "Con cadencia que confirma, o solo insinuada como paso.", "red", 2)}
          </div>`
      },
      {
        id: "m11l4-06",
        caption: "Bajo pedal de tónica en Do: Do permanece en el bajo mientras arriba suceden T, S y D; al final resuelve. El pedal de dominante y los pedales interiores también exigen preparación.",
        narrate: "El pedal u órgano es una nota sostenida, normalmente en el bajo, mientras la armonía superior cambia. Escucha un pedal de tónica en Do mayor: el bajo mantiene Do mientras arriba suceden tónica, subdominante y dominante; la armonía cambia, pero el pedal afirma la tónica y da cohesión. El pedal de dominante sostiene la dominante; los pedales interiores pasan a una voz media. Se preparan con un acorde en el que la nota sea fundamental o quinta y se resuelven con cuidado.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Bajo pedal de tónica en Do mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "Pedal de tónica: T – S – D – T sobre Do")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("T", "gold")}${pill("S sobre Do", "green")}${pill("D sobre Do", "red")}${pill("T: resolución", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "T", s: "Do mayor" },
          { n: ["C3", "A3", "F4", "C5"], l: "S", s: "Fa mayor sobre pedal" },
          { n: ["C3", "G3", "B3", "D4"], l: "D", s: "Sol mayor sobre pedal" },
          { n: ["C3", "G3", "E4", "C5"], l: "T", s: "resolución" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.35, dur: 1.18, vel: 0.44 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M11L5 · Figuración melódica: paso, auxiliares y retardos                */
  /* ---------------------------------------------------------------------- */
  C.m11l5 = {
    id: "m11l5", kicker: "Módulo 06",
    title: "Figuración melódica: paso, auxiliares y retardos",
    subtitle: "Notas de paso diatónicas y cromáticas, auxiliares, retardos descendentes y ascendentes, y su empleo en corales.",
    scenes: [
      {
        id: "m11l5-01",
        caption: "Tres familias de sonidos extraños: notas de paso (entre dos sonidos del acorde), auxiliares (salen y vuelven) y retardos (se prolongan y resuelven).",
        narrate: "La armonía a cuatro voces en valores largos es solo el esqueleto. Rimsky-Korsakov dedica el capítulo cuarto a la figuración melódica: los sonidos extraños al acorde que dan movimiento y carácter a las voces. Los agrupa en tres familias: notas de paso, que pasan por grado conjunto entre dos sonidos del acorde; notas auxiliares, que salen de un sonido y vuelven a él; y retardos, que se prolongan desde el acorde anterior, chocan y se resuelven.",
        html: `<div class="cap-kicker">Armonía práctica · Cápsula 05</div>
          <h1 class="cap-h1">Figuración melódica:<br><em>paso, adorno y retardo</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">La línea se mueve entre acordes lentos sin destruir la claridad armónica.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Nota de paso", "Une por grado conjunto dos sonidos del acorde.", "gold", 2)}
            ${card("Auxiliar", "Sale de un sonido del acorde y vuelve a él.", "green", 3)}
            ${card("Retardo", "Se prolonga, choca como disonancia y resuelve.", "red", 4)}
          </div>`,
        cues: [{ at: 5.0, kind: "seq", notes: ["C4", "D4", "E4", "D4", "C4"], step: 0.38, dur: 0.45, vel: 0.42 }]
      },
      {
        id: "m11l5-02",
        caption: "Notas de paso: Re5 diatónica entre Mi5 y Do5; Si♭4 cromática entre Si4 y La4. Al subir se escribe con ♯ (Fa♯); al bajar, con ♭ (Sol♭).",
        narrate: "La nota de paso une por grado conjunto dos sonidos del acorde, normalmente en parte débil. Puede ser diatónica o cromática. En la escala cromática ascendente las notas nuevas se escriben con sostenidos y en la descendente con bemoles: entre Fa y Sol ascendiendo se escribe Fa sostenido, y bajando de Sol a Fa se escribe Sol bemol. Escucha la línea: Mi, Re de paso, Do, Si, Si bemol cromática, La. No se salta hacia una nota de paso ni desde ella.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Paso diatónico y paso cromático</h2>
          <div style="margin-top:10px">${staffBox(0, "Notas de paso: Mi–Re–Do–Si–Si♭–La")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Re: paso diatónico", "gold")}${pill("Si♭: paso cromático", "green")}${pill("Ascender con ♯ · bajar con ♭", "red")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, time: [4, 4], barLabels: ["1", "2", "3"], events: [
          { n: ["E5"], d: 2 }, { n: ["D5"], d: 1 }, { n: ["C5"], d: 1 },
          { n: ["C5"], d: 2 }, { n: ["B4"], d: 1 }, { n: ["Bb4"], d: 1 }, { n: ["A4"], d: 4 }
        ] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, beat: 0.36, vel: 0.43 }]
      },
      {
        id: "m11l5-03",
        caption: "Auxiliares: superior Do–Re–Do; inferior Do–Si–Do; dobles o combinados Do–Re–Do–Si–Do. En parte débil; no confundir con la apoyatura.",
        narrate: "Los sonidos auxiliares o notas de adorno son sonidos extraños que aparecen entre dos repeticiones de un mismo sonido del acorde. Se colocan en parte débil y a distancia de segunda. El auxiliar superior hace Do, Re, Do; el inferior, Do, Si, Do. Pueden ser dobles o combinados: Do, Re, Do, Si, Do. Si varias voces los usan a la vez, conviene que vayan por terceras o sextas paralelas o en movimiento contrario. La auxiliar va después del sonido principal; la apoyatura iría antes, en parte fuerte.",
        html: `<div class="cap-kicker">Sonidos auxiliares</div>
          <h2 class="cap-h2">Salir y volver al mismo sonido</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Auxiliar superior", "Do–<strong>Re</strong>–Do.<br>Segunda superior.", "gold", 0)}
            ${card("Auxiliar inferior", "Do–<strong>Si</strong>–Do.<br>Sobre Do menor o adorno cromático.", "green", 1)}
            ${card("Doble o combinado", "Do–Re–Do–Si–Do.<br>Los adornos se enlazan.", "red", 2)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("En parte débil", "gold")}${pill("Simultáneas: por 3.ª/6.ª o contrario", "green")}${pill("No es una apoyatura", "red")}</div>`
      },
      {
        id: "m11l5-04",
        caption: "Retardo: preparación consonante en el acorde anterior, suspensión disonante en el siguiente y resolución por grado conjunto. Descendentes (4–3, 7–6, 9–8), ascendentes o compuestos.",
        narrate: "El retardo es una disonancia que nace de prolongar un sonido consonante del acorde anterior. Tiene tres momentos: preparación, cuando el sonido aparece en el acorde anterior formando consonancia; suspensión, cuando se mantiene en el acorde siguiente y choca como disonancia; y resolución, cuando sale por grado conjunto hacia una nota del acorde. Los más frecuentes son descendentes, como cuatro tres, siete seis o nueve ocho; los hay ascendentes y compuestos o simultáneos.",
        html: `<div class="cap-kicker">Retardos</div>
          <h2 class="cap-h2">Preparar, suspender, resolver</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Preparación", "El sonido suena como consonancia en el acorde anterior, en la misma voz.", "gold", 0)}
            ${card("Suspensión", "Se mantiene en el acorde siguiente y choca como disonancia.", "red", 1)}
            ${card("Resolución", "Sale por grado conjunto, en la dirección convenida.", "green", 2)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Descendentes: 4–3, 7–6, 9–8, 2–3", "gold")}${pill("Ascendentes: 7–8, 2–3", "green")}${pill("Compuestos o simultáneos", "red")}</div>`
      },
      {
        id: "m11l5-05",
        caption: "Retardo 4–3 sobre la tónica: Fa4 se prepara como consonancia en Fa mayor (IV); al cambiar a Do mayor queda suspendido como cuarta; resuelve bajando a Mi4.",
        narrate: "Escucha el modelo de los retardos descendentes. Fa está preparado como consonancia en el acorde de Fa mayor, cuarto grado. Al cambiar la armonía a Do mayor, Fa queda suspendido como cuarta sobre el bajo Do: es la disonancia del retardo. Finalmente resuelve descendiendo por grado conjunto hasta Mi, la tercera de la tónica.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Retardo 4–3 sobre la tónica</h2>
          <div style="margin-top:10px">${staffBox(0, "Fa mayor → Do con Fa suspendido → Do con Mi")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Preparación: Fa en IV", "gold")}${pill("Suspensión: Fa sobre Do", "red")}${pill("Resolución: Fa ↓ Mi", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["F3", "A3", "C4", "F4"], l: "Prep.", s: "Fa consonante en IV" },
          { n: ["C3", "G3", "C4", "F4"], l: "Retardo 4–3", s: "Fa suspendido sobre Do" },
          { n: ["C3", "G3", "C4", "E4"], l: "Resol.", s: "Fa desciende a Mi" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.75, dur: 1.55, vel: 0.44 }]
      },
      {
        id: "m11l5-06",
        caption: "En corales y melodías, cada sonido extraño se trata según su posición y movimiento. La disonancia se prepara y resuelve; la figuración libre pertenece ya a la composición.",
        narrate: "Rimsky-Korsakov muestra cómo emplear la figuración al armonizar corales y melodías. Los sonidos extraños de la melodía se tratan como notas de paso, auxiliares o retardos según su posición y su movimiento, y la armonía cambia en los puntos adecuados para que las disonancias queden preparadas y resueltas. Los retardos pueden encadenarse, por ejemplo un cuatro tres seguido de un siete seis. La figuración libre, sin resolución regular, pertenece ya a la composición, no al ejercicio escolar. La riqueza melódica no debe destruir la claridad armónica.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Figuración con claridad armónica</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>En el coral</h3><p>Clasifica el sonido extraño: <strong>paso, auxiliar o retardo</strong>. Cambia la armonía donde corresponda para prepararlo y resolverlo.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>En cadenas</h3><p>Los retardos encadenados, como <strong>4–3 y luego 7–6</strong>, sostienen la tensión entre acordes.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("La disonancia conserva sus leyes", "gold")}${pill("El oyente debe percibir los acordes", "green")}${pill("Figuración libre: composición", "red")}</div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M11L6 · Acordes alterados, enarmonía y sucesiones de engaño             */
  /* ---------------------------------------------------------------------- */
  C.m11l6 = {
    id: "m11l6", kicker: "Módulo 06",
    title: "Acordes alterados, enarmonía y sucesiones de engaño",
    subtitle: "Falsas séptimas, séptima disminuida sobre el II, napolitano, quintas y sextas aumentadas, modulaciones improvisas y cadencia de engaño.",
    scenes: [
      {
        id: "m11l6-01",
        caption: "Acordes alterados de 1.ª categoría: falsas séptimas de dominante, séptima disminuida sobre el II y napolitano. De 2.ª categoría: quinta aumentada y sextas aumentadas.",
        narrate: "El último capítulo del Tratado estudia los acordes alterados, la enarmonía y las sucesiones de engaño. Las notas de paso cromáticas pueden formar acordes completos con vida propia. Rimsky-Korsakov los divide en dos categorías: la primera reúne los que no forman combinaciones nuevas, como las falsas séptimas, la séptima disminuida sobre el segundo grado y el napolitano; la segunda comprende los que abren sonoridades nuevas: la quinta aumentada y las sextas aumentadas.",
        html: `<div class="cap-kicker">Armonía práctica · Cápsula 06</div>
          <h1 class="cap-h1">Acordes alterados<br><em>y enarmonía</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">El cromatismo genera acordes nuevos y abre modulaciones instantáneas.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("1.ª categoría", "Falsas séptimas, séptima disminuida sobre el II, <strong>napolitano</strong>, D7 con 5.ª rebajada.", "gold", 2)}
            ${card("2.ª categoría", "Combinaciones nuevas: <strong>5.ª aumentada</strong> y <strong>6.ª aumentada</strong> (italiana, francesa, alemana).", "green", 3)}
          </div>`
      },
      {
        id: "m11l6-02",
        caption: "Falso D7 sobre II: Re–Fa♯–La–Do → I6/4 o V. Séptima disminuida sobre II: Re–Fa♯–La♭–Do → I6/4. Napolitano: Re♭–Fa–La♭, con Fa en el bajo → I6/4 o tónica.",
        narrate: "El falso acorde de séptima de dominante se forma alterando ascendentemente la tercera del séptimo grado sobre el segundo grado: en Do mayor, Re, Fa sostenido, La, Do. Suena como una séptima de dominante y resuelve en la cuarta y sexta del primer grado o en el quinto grado. Si a la alteración anterior se añade La bemol, resulta Re, Fa sostenido, La bemol, Do: una séptima disminuida sobre el segundo, que resuelve en el seis cuatro cadencial. El napolitano es el acorde mayor sobre el segundo rebajado, Re bemol, Fa, La bemol, preferentemente en sexta con Fa en el bajo.",
        html: `<div class="cap-kicker">Primera categoría</div>
          <h2 class="cap-h2">Falsas séptimas, VII°7/II y napolitano</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Falso D7 sobre II</h3><p><strong>Re–Fa♯–La–Do.</strong> Resuelve en el <strong>I6/4</strong> cadencial o en el V.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>VII°7 sobre II</h3><p><strong>Re–Fa♯–La♭–Do.</strong> Séptima disminuida; resuelve en el <strong>I6/4</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Napolitano</h3><p><strong>Re♭–Fa–La♭.</strong> Preferentemente 6.ª con Fa en el bajo y 3.ª duplicada; va al I6/4 o a la tónica.</p></div>
            <div class="cap-card gold cap-anim" style="--i:3"><h3>D7 con 5.ª rebajada</h3><p><strong>Sol–Si–Re♭–Fa.</strong> Se prepara y resuelve con cuidado: hay una 3.ª disminuida.</p></div>
          </div>`
      },
      {
        id: "m11l6-03",
        caption: "Sextas aumentadas en Do: italiana La♭–Do–Fa♯; francesa +Re; alemana +Mi♭ (enarmónica de La♭7). Todas resuelven en Sol: La♭↓Sol y Fa♯↑Sol.",
        narrate: "Las tres sextas aumentadas se construyen sobre el sexto grado rebajado, con una sexta aumentada que se expande hacia la octava del quinto grado. En Do mayor: la italiana, La bemol, Do, Fa sostenido; la francesa añade Re; y la alemana añade Mi bemol. Todas resuelven normalmente en la dominante: La bemol baja a Sol y Fa sostenido sube a Sol. La alemana es enarmónica de una séptima de dominante, La bemol séptima, y esa doble lectura es la base de la modulación improvisa.",
        html: `<div class="cap-kicker">Segunda categoría</div>
          <h2 class="cap-h2">Italiana, francesa y alemana</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Italiana", "La♭–Do–Fa♯.<br>Tres sonidos.", "gold", 0)}
            ${card("Francesa", "La♭–Do–Re–Fa♯.<br>Añade Re.", "green", 1)}
            ${card("Alemana", "La♭–Do–Mi♭–Fa♯.<br>Enarmónica de La♭7.", "red", 2)}
          </div>
          <div class="cap-row center" style="margin-top:10px">${pill("La♭ ↓ Sol", "gold")}${pill("Fa♯ ↑ Sol", "green")}${pill("Resuelven en el V", "red")}</div>`
      },
      {
        id: "m11l6-04",
        caption: "La 6.ª alemana La♭–Do–Mi♭–Fa♯ resuelve en Sol; reescrita como La♭7 (Fa♯ = Sol♭) modula a Re♭ mayor. Esa doble lectura enarmónica es la modulación improvisa.",
        narrate: "Escucha la sexta alemana en Do mayor: La bemol, Do, Mi bemol, Fa sostenido, que resuelve en Sol. Ahora reescribe el mismo Fa sostenido como Sol bemol: la sonoridad es La bemol séptima, la séptima de dominante de Re bemol mayor. La misma música cambia de función y de destino. Esa doble lectura enarmónica es el fundamento de la modulación inmediata o improvisa, y también del intercambio de tritonos del jazz.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">De sexta alemana a séptima de dominante</h2>
          <div style="margin-top:10px">${staffBox(0, "La misma sonoridad: 6.ª aumentada en Do y La♭7 hacia Re♭")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("6.ª aumentada → Sol", "gold")}${pill("La♭7 → Re♭", "green")}${pill("Fa♯ = Sol♭", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["Ab2", "C4", "Eb4", "F#4"], l: "6.ª aumentada", s: "en Do, resuelve en Sol" },
          { n: ["Ab2", "C4", "Eb4", "Gb4"], l: "= La♭7", s: "dominante de Re♭" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.95, dur: 1.7, vel: 0.44 }]
      },
      {
        id: "m11l6-05",
        caption: "Enarmonía: la 6.ª aumentada se reescribe como 7.ª de dominante; la séptima disminuida admite cuatro lecturas y hasta 24 resoluciones; el acorde aumentado es simétrico.",
        narrate: "La modulación enarmónica aprovecha la ambigüedad de los acordes simétricos o alterados. Una sexta aumentada puede reescribirse como séptima de dominante y resolver en una tonalidad distinta. La séptima disminuida, con sus cuatro sonidos equidistantes, admite cuatro lecturas enarmónicas y hasta veinticuatro resoluciones posibles. El acorde perfecto aumentado, simétrico, también permite varias reescrituras. En la práctica, el compositor toma un acorde de su tonalidad, lo reescribe enarmónicamente y lo resuelve según su nueva función.",
        html: `<div class="cap-kicker">Modulación improvisa</div>
          <h2 class="cap-h2">Un mismo sonido, otro destino</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("6.ª aumentada", "Se reescribe como <strong>7.ª de dominante</strong> y resuelve en otra tonalidad.", "gold", 0)}
            ${card("7.ª disminuida", "Cuatro lecturas enarmónicas; hasta <strong>24 resoluciones</strong> posibles.", "green", 1)}
            ${card("Acorde aumentado", "Simétrico: tres reescrituras y múltiples resoluciones.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">La enarmonía no cambia los sonidos: cambia <strong>la función y el destino</strong>.</p>`
      },
      {
        id: "m11l6-06",
        caption: "Sucesión de engaño: voces por grado conjunto y sonidos comunes en la misma voz. Cadencia de engaño en Do: V7 (Sol–Si–Re–Fa) → VI♭ (La♭–Do–Mi♭) con la 3.ª duplicada.",
        narrate: "Rimsky-Korsakov llama sucesión de engaño a toda combinación de acordes pertenecientes a tonalidades o modos diversos. Exige dos condiciones: movimiento de las voces por grado conjunto en lo posible, y conservación de los sonidos comunes en la misma voz. La cadencia de engaño más característica del tratado es la dominante que no resuelve en la tónica, sino en el sexto grado rebajado mayor, con la tercera duplicada. En Do mayor: Sol séptima resuelve en La bemol mayor. El Si sube a Do, el Fa baja a Mi bemol y el bajo Sol sube a La bemol.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Cadencia de engaño: V7 → VI♭</h2>
          <div style="margin-top:10px">${staffBox(0, "Cadencia de engaño en Do: Sol7 → La♭")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Voces por grado conjunto", "gold")}${pill("Comunes en la misma voz", "green")}${pill("3.ª duplicada en La♭", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["G2", "B3", "D4", "F4"], l: "V7", s: "Sol–Si–Re–Fa" },
          { n: ["Ab2", "C4", "Eb4", "C5"], l: "VI♭", s: "La♭–Do–Mi♭, 3.ª duplicada" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.95, dur: 1.7, vel: 0.44 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M11L7 · Taller de armonización: del bajo cifrado al coral terminado     */
  /* ---------------------------------------------------------------------- */
  C.m11l7 = {
    id: "m11l7", kicker: "Módulo 06",
    title: "Taller de armonización: del bajo cifrado al coral terminado",
    subtitle: "Método práctico para realizar un coral a cuatro voces: leer el bajo cifrado, elegir la soprano, completar las voces, revisar y cantar.",
    scenes: [
      {
        id: "m11l7-01",
        caption: "Método en ocho pasos: leer bajo y tonalidad; funciones y plan; posición; diseñar soprano; completar contralto y tenor; conducir; revisar; escuchar y cantar.",
        narrate: "Llegó el momento de aplicar todo lo aprendido. Armonizar un coral exige planificar la forma y conducir cuatro voces con fluidez. El método tiene ocho pasos: leer el bajo y la tonalidad; identificar funciones y plan tonal; elegir la posición; diseñar una soprano cantable; completar contralto y tenor; conducir las voces; revisar paralelas, duplicaciones y tesituras; y escuchar y cantar cada voz y el conjunto.",
        html: `<div class="cap-kicker">Armonía práctica · Cápsula 07</div>
          <h1 class="cap-h1">Del bajo cifrado<br><em>al coral terminado</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Ocho pasos para convertir un bajo cifrado en un coral a cuatro voces.</p>
          <div class="cap-row" style="margin-top:14px">${pill("1 Leer", "gold")}${pill("2 Funciones", "green")}${pill("3 Posición", "red")}${pill("4 Soprano", "gold")}${pill("5 Rellenar", "green")}${pill("6 Conducir", "red")}${pill("7 Revisar", "gold")}${pill("8 Cantar", "green")}</div>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Planificar", "Armadura, notas del bajo, cifrado, funciones y plan tonal.", "gold", 2)}
            ${card("Escribir y revisar", "Soprano cantable y voces interiores; después, revisar y cantar.", "green", 3)}
          </div>`
      },
      {
        id: "m11l7-02",
        caption: "Coral en Do: I–IV–V7–I. Si3 sensible sube a Do4; Fa4 séptima baja a Mi4; Re5 baja a Do5; el bajo Sol2 salta a Do3.",
        narrate: "Escucha una realización a cuatro voces de tónica, subdominante, dominante séptima y tónica. La sensible Si del tenor sube a Do; la séptima Fa del alto baja a Mi; el Re del soprano desciende a Do; y el bajo salta de Sol a Do. Observa cómo la voz superior forma una línea sencilla y cantable. Las cuatro voces están presentes en cada acorde.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Coral en Do mayor: I – IV – V7 – I</h2>
          <div style="margin-top:10px">${staffBox(0, "Coral a cuatro voces: I–IV–V7–I")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Si ↑ Do", "gold")}${pill("Fa ↓ Mi", "red")}${pill("Re ↓ Do", "green")}${pill("Sol → Do (bajo)", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "Do–Sol–Mi–Do" },
          { n: ["F3", "A3", "F4", "C5"], l: "IV", s: "Fa–La–Fa–Do" },
          { n: ["G2", "B3", "F4", "D5"], l: "V7", s: "Sol–Si–Fa–Re" },
          { n: ["C3", "C4", "E4", "C5"], l: "I", s: "Do–Do–Mi–Do" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.5, dur: 1.3, vel: 0.44 }]
      },
      {
        id: "m11l7-03",
        caption: "Conducción: duplica fundamental y quinta, no la sensible ni la séptima; sensible asciende; séptima desciende; movimiento contrario entre extremos; sin 5.ª/8.ª paralelas.",
        narrate: "Reglas prácticas de conducción. En tríadas fundamentales duplica la fundamental y la quinta; evita duplicar la sensible y la séptima. En acordes de séptima deben estar las cuatro notas, o se omite la quinta. La sensible asciende a la tónica; la séptima desciende un grado. Entre soprano y bajo prefiere el movimiento contrario, evita llegar en la misma dirección a una quinta u octava directa. Y cuida las tesituras: soprano y contralto cómodas, tenor y bajo sin forzar.",
        html: `<div class="cap-kicker">Reglas de conducción</div>
          <h2 class="cap-h2">Cómo mover las cuatro voces</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Duplicación", "Fundamental y quinta.<br><strong>Nunca</strong> sensible ni séptima.", "gold", 0)}
            ${card("Tendencias", "Sensible <strong>sube</strong>; séptima <strong>baja</strong> por grado conjunto.", "green", 1)}
            ${card("Extremos", "Prefiere el <strong>movimiento contrario</strong> entre soprano y bajo.", "red", 2)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Sin 5.ª/8.ª paralelas", "gold")}${pill("Sin directas por salto", "red")}${pill("Tesituras cómodas", "green")}</div>`
      },
      {
        id: "m11l7-04",
        caption: "Errores frecuentes: duplicar la sensible, no resolver la séptima, espaciar las voces superiores más de una octava, cruzar voces, soprano errática u olvidar el ritmo armónico.",
        narrate: "Los errores frecuentes tienen corrección. Duplicar la sensible suele producir quintas u octavas paralelas al resolver: cámbiala por la fundamental o la quinta. No resolver la séptima deja una disonancia flotante: desciende la voz. Espaciar las voces superiores más de una octava, cruzar voces o escribir una soprano errática rompe el coral. Y no olvides el ritmo armónico: un acorde por negra o por compás debe sostenerse con coherencia.",
        html: `<div class="cap-kicker">Lo que conviene evitar</div>
          <h2 class="cap-h2">Errores frecuentes</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Duplicar la sensible", "Produce paralelas al resolver. Usa fundamental o quinta.", "red", 0)}
            ${card("No resolver la séptima", "Deja una disonancia flotante. Baja la voz un grado.", "red", 1)}
            ${card("Espaciar de más", "Entre voces superiores, no pases de una <strong>octava</strong>.", "gold", 2)}
            ${card("Cruzar voces", "Mantén el orden soprano–contralto–tenor–bajo.", "gold", 3)}
            ${card("Soprano errática", "Si salta sin cesar, pierde línea: cántala y suaviza los saltos.", "green", 4)}
            ${card("Olvidar el ritmo", "Un acorde por negra o compás debe sostenerse con coherencia.", "green", 5)}
          </div>`
      },
      {
        id: "m11l7-05",
        caption: "Correcciones: sensible que salta a la 5.ª → ajustar la voz; séptima que sube → bajarla; paralelas → cambiar duplicación o inversión; hueco de 10.ª → redistribuir.",
        narrate: "Para revisar, compara cada problema con su remedio. Si la sensible salta a la quinta en lugar de subir, ajusta esa voz al resolver. Si la séptima se mantiene o sube, bájala un grado. Ante quintas u octavas paralelas, cambia la duplicación o la inversión. Si hay un hueco de décima entre voces superiores, redistribuye las notas del acorde. Y si la soprano no canta, simplifica y usa grados conjuntos.",
        html: `<div class="cap-kicker">Revisión y corrección</div>
          <h2 class="cap-h2">Problema → remedio</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Sensible y séptima</h3><p>Sensible salta a la 5.ª → <strong>ajustar la voz</strong>. Séptima se mantiene o sube → <strong>bajarla un grado</strong>.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Paralelas</h3><p>Cambiar la <strong>duplicación</strong> o la <strong>inversión</strong>; invertir la dirección de las voces.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Espaciado</h3><p>Hueco de décima → <strong>redistribuir</strong> las notas del acorde entre las voces.</p></div>
            <div class="cap-card gold cap-anim" style="--i:3"><h3>Línea</h3><p>Soprano con saltos sin compensar → simplificar y usar <strong>grados conjuntos</strong>.</p></div>
          </div>`
      },
      {
        id: "m11l7-06",
        caption: "Canta o toca cada voz: soprano sola, bajo, voces internas y conjunto. La armonía se escribe para que las voces suenen bien por separado y juntas.",
        narrate: "Antes de dar por bueno un coral, canta o toca la soprano sola, luego el bajo y después las voces internas. Si una voz tiene saltos raros, intervalos aumentados o tritones sin resolver, revísala. La armonía se escribe para que las voces suenen bien por separado y en conjunto. Con esto completas el taller de Rimsky-Korsakov: método, conducción y oído al servicio de cuatro líneas que respiran juntas.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Un coral se comprueba cantándolo</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Planifica", "Bajo, tonalidad, funciones y plan tonal antes de escribir.", "gold", 0)}
            ${card("Conduce", "Fundamental y 5.ª: sensible ↑, séptima ↓, extremos contrarios.", "green", 1)}
            ${card("Revisa y canta", "Sin paralelas ni cruzamientos; cada voz y el conjunto deben sonar bien.", "red", 2)}
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C3", "G3", "E4", "C5"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M15L1 · La armonía como práctica histórica (Módulo 07)                   */
  /* ---------------------------------------------------------------------- */
  C.m15l1 = {
    id: "m15l1", kicker: "Módulo 07",
    title: "La armonía como práctica histórica: herramientas para el siglo XIX",
    subtitle: "De la Motte y la armonía en su historia; cifrado y Schenker; pilares de tónica, Kopfton, líneas de tercera y niveles.",
    scenes: [
      {
        id: "m15l1-01",
        caption: "La armonía es una práctica histórica que cambia con los compositores y las épocas (De la Motte). Damschroder une cifrado por grados y conducción de voces.",
        narrate: "La armonía del siglo diecinueve ya no cabe en el esquema de tres funciones y siete grados. De la Motte la presenta como una práctica en transformación constante: la práctica determina y explica la teoría, no al revés. Damschroder, para Chopin, combina dos tradiciones que suelen enseñarse separadas: el cifrado por grados y la conducción de voces de Schenker, con sus líneas estructurales y sus niveles.",
        html: `<div class="cap-kicker">Armonía tardorromántica · Cápsula 01</div>
          <h1 class="cap-h1">La armonía como<br><em>práctica histórica</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Herramientas para leer el siglo XIX: cifrado por grados y conducción de voces.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("De la Motte", "La armonía cambia con la práctica. No hay reglas atemporales.", "gold", 2)}
            ${card("Damschroder", "Cifrado por grados + línea estructural y niveles schenkerianos.", "green", 3)}
          </div>`
      },
      {
        id: "m15l1-02",
        caption: "De la Motte recorre compositores y épocas: Lasso, Palestrina (1600); Bach, Händel; Haydn, Mozart, Beethoven; Schubert, Schumann, Wagner, Liszt, Debussy; Schönberg, Webern, Hindemith, Messiaen.",
        narrate: "De la Motte rechaza la idea de una teoría armónica atemporal. Su Armonía recorre la música a través de los compositores y de sus épocas: Lasso, Palestrina y Cavalieri hacia mil seiscientos; Bach, Händel y Vivaldi; Haydn, Mozart y Beethoven; Schubert, Schumann, Wagner, Liszt y Debussy; y, por último, Schönberg, Webern, Hindemith y Messiaen. Las reglas del período clásico se amplían, se reinterpretan o se suspenden.",
        html: `<div class="cap-kicker">Una historia en movimiento</div>
          <h2 class="cap-h2">La práctica decide la teoría</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Hacia 1600", "Lasso, Palestrina, Lechner, Cavalieri.", "gold", 0)}
            ${card("Barroco y Clasicismo", "Bach, Händel, Vivaldi, Telemann; Haydn, Mozart, Beethoven.", "green", 1)}
            ${card("Siglo XIX", "Schubert, Schumann, Wagner, Liszt, Debussy.", "gold", 2)}
            ${card("Siglo XX", "Schönberg, Webern, Hindemith, Messiaen.", "red", 3)}
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:10px">Estudiar armonía tardorromántica es estudiar cómo cada compositor <strong>negocia con la tonalidad heredada</strong>.</p>`
      },
      {
        id: "m15l1-03",
        caption: "Términos schenkerianos: Kopfton (Mi o Sol en Do mayor), línea de tercera 3–2–1, línea interrumpida, y niveles: fondo, nivel medio y primer plano.",
        narrate: "La conducción de voces de Schenker organiza la música en niveles. En el más profundo, una línea superior desciende por grados hasta la tónica. El Kopfton es su primera nota estructural, a menudo el tercero o el quinto grado: Mi o Sol en Do mayor. La línea de tercera es el descenso tres, dos, uno que confirma la tónica, y puede interrumpirse y recomenzar. Los niveles son fondo, nivel medio y primer plano.",
        html: `<div class="cap-kicker">Schenker: la línea estructural</div>
          <h2 class="cap-h2">Kopfton y línea de tercera</h2>
          <div class="cap-row center" style="margin-top:14px">
            ${pill("Mi (3.º)", "gold")}${pill("→", "")}${pill("Re (2.º)", "green")}${pill("→", "")}${pill("Do (1.º)", "red")}
          </div>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Kopfton", "Nota de cabeza de la línea superior: 3.º o 5.º grado.", "gold", 0)}
            ${card("Línea de tercera", "3–2–1. Puede ser interrumpida y recomenzar.", "green", 1)}
            ${card("Niveles", "Fondo, nivel medio y primer plano.", "red", 2)}
          </div>`,
        cues: [{ at: 4.6, kind: "seq", notes: ["E5", "D5", "C5"], step: 0.55, dur: 0.6, vel: 0.42 }]
      },
      {
        id: "m15l1-04",
        caption: "Pilar de tónica: frase que concluye con cadencia perfecta en la tónica. En Do: I (Kopfton Mi) – IV – V (Re) – I (Do).",
        narrate: "La herramienta central que Damschroder aplica a las mazurcas de Chopin es el pilar de tónica: una frase o un grupo de frases que concluye con una cadencia perfecta en el tono de tónica. Normalmente empieza con el acorde de tónica o cerca de él, aunque el inicio puede retrasarse. El pilar proyecta una línea de tercera: en Do mayor, Mi sobre tónica, Re sobre dominante y Do sobre tónica. Los acordes de segundo o cuarto grado suelen ser intermediarios.",
        html: `<div class="cap-col">
          <div class="cap-kicker">El pilar de tónica</div>
          <h2 class="cap-h2">I – IV – V – I con Kopfton Mi</h2>
          <div style="margin-top:10px">${staffBox(0, "Pilar de tónica en Do mayor: Mi–Re–Do")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Mi: Kopfton sobre I", "gold")}${pill("Re: sobre V", "green")}${pill("Do: cierre sobre I", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "Kopfton: Mi (3.ª)" },
          { n: ["F3", "A3", "C4", "F4"], l: "IV", s: "intermediario" },
          { n: ["G2", "D3", "B3", "D4"], l: "V", s: "Re (2.ª)" },
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "Do (1.ª)" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.35, dur: 1.18, vel: 0.44 }]
      },
      {
        id: "m15l1-05",
        caption: "Convenciones de Damschroder: Do–Mi–Sol simultáneo; Do–Re–Mi sucesivo; < y > para direcciones; flecha para relaciones V(7)–I; romanos para funciones y plicas para voces.",
        narrate: "Conocer las convenciones de notación ayuda a leer cualquier análisis moderno. Damschroder escribe las simultaneidades con guiones: Do, Mi, Sol. Las sucesiones, con rayas: Do, Re, Mi. Las direcciones ascendentes o descendentes, con signos de menor y mayor; y las relaciones de quinta descendente que emulan una cadencia, con una flecha. Los números romanos se reservan para la función, y las líneas con plicas para la conducción de voces.",
        html: `<div class="cap-kicker">Cómo se escribe el análisis</div>
          <h2 class="cap-h2">Leer la notación de Damschroder</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Simultáneo y sucesivo</h3><p><strong>Do–Mi–Sol</strong>: un acorde.<br><strong>Do–Re–Mi</strong>: una sucesión.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Direcciones</h3><p><strong>&lt;</strong> y <strong>&gt;</strong> para el ascenso y el descenso; flecha para la relación de quinta.</p></div>
            <div class="cap-card gold cap-anim" style="--i:2"><h3>Romanos y plicas</h3><p>Números romanos para la función; plicas y líneas para la conducción de las voces.</p></div>
            <div class="cap-card red cap-anim" style="--i:3"><h3>V(7)–I</h3><p>La flecha señala una relación que <strong>emula</strong> la cadencia dominante–tónica.</p></div>
          </div>`
      },
      {
        id: "m15l1-06",
        caption: "Resumen: la armonía como práctica; cifrado + Schenker; Kopfton y línea de 3.ª; pilar de tónica; niveles de fondo, medio y primer plano.",
        narrate: "En resumen: la armonía es una práctica histórica. Damschroder une el cifrado por grados con la conducción de voces de Schenker. El Kopfton, tercera o quinta de la línea estructural, desciende por la línea de tercera hasta la tónica. El pilar de tónica concluye con una cadencia perfecta y puede proyectar esa línea. Y el análisis se organiza en tres niveles: fondo, nivel medio y primer plano.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Cuatro herramientas para el siglo XIX</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Práctica histórica", "La música cambia; la teoría describe esa práctica.", "gold", 0)}
            ${card("Cifrado + Schenker", "Romanos y funciones + líneas y niveles.", "green", 1)}
            ${card("Línea de tercera", "3–2–1, con posible interrupción.", "red", 2)}
            ${card("Pilar de tónica", "Concluye con cadencia perfecta en la tónica.", "gold", 3)}
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C3", "G3", "E4", "C5"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M15L2 · Pilares regulares, trayectorias tonales y pilares irregulares   */
  /* ---------------------------------------------------------------------- */
  C.m15l2 = {
    id: "m15l2", kicker: "Módulo 07",
    title: "Pilares regulares, trayectorias tonales y pilares irregulares",
    subtitle: "Las mazurcas de Chopin según Damschroder: pilares de tónica, trayectorias entre pilares, alternativas a la cadencia perfecta y colisiones.",
    scenes: [
      {
        id: "m15l2-01",
        caption: "43 mazurcas publicadas por Chopin como laboratorio: 27 pilares de tónica regulares estudiados; entre pilares hay trayectorias tonales.",
        narrate: "Las cuarenta y tres mazurcas que Chopin publicó en vida son, para Damschroder, un laboratorio de armonía. En lugar de aplicarles un esquema rígido, propone seguirlas pilar a pilar: cómo se afirma la tónica, qué camino tonal se recorre entre un pilar y el siguiente y qué ocurre cuando la cadencia esperada no llega. Todas contienen al menos un pilar de tónica regular; Damschroder estudia veintisiete de ellos.",
        html: `<div class="cap-kicker">Armonía tardorromántica · Cápsula 02</div>
          <h1 class="cap-h1">Pilares y trayectorias<br><em>en las mazurcas</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">43 mazurcas publicadas, 27 pilares regulares estudiados: la forma como diálogo entre estabilidad e inestabilidad.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("43 mazurcas", "Publicadas en vida: el corpus de Damschroder.", "gold", 2)}
            ${card("27 pilares", "Pilares de tónica regulares estudiados.", "green", 3)}
            ${card("Pilar a pilar", "Tónica, trayectoria y llegada.", "red", 4)}
          </div>`
      },
      {
        id: "m15l2-02",
        caption: "Pilares regulares: línea de 3.ª completa o interrumpida, tónica inicial diferida (pedal, introducción, acorde ambiguo) y trayectorias secuenciales.",
        narrate: "Los pilares regulares concluyen con una cadencia perfecta en la tónica y presentan una gran variedad dentro del patrón. Unos completan la línea de tercera tres, dos, uno; otros la interrumpen y la recomienzan. La tónica inicial puede diferirse, si el pilar empieza con un pedal, una introducción o un acorde ambiguo que se interpreta retrospectivamente como tónica. También hay trayectorias secuenciales antes de confirmarla.",
        html: `<div class="cap-kicker">Pilares regulares</div>
          <h2 class="cap-h2">El mismo patrón, muchas formas</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Línea completa", "3–2–1 dentro del pilar, a menudo con I–V–I y II o IV como intermediarios.", "gold", 0)}
            ${card("Línea interrumpida", "Empieza 3–2, se interrumpe y recomienza para completarse.", "green", 1)}
            ${card("Tónica inicial diferida", "Pedal, introducción o acorde ambiguo que se lee como tónica después.", "gold", 2)}
            ${card("Trayectoria secuencial", "El pilar recorre un camino secuencial antes de confirmar la tónica.", "red", 3)}
          </div>`
      },
      {
        id: "m15l2-03",
        caption: "Trayectorias entre pilares: mantener el tono (a veces cambiando de modo), ir a la dominante u otra vecina y volver, o seguir rutas cromáticas y no diatónicas.",
        narrate: "Entre un pilar de tónica y el siguiente, la música recorre un episodio con una trayectoria tonal. Las más comunes son mantener el tono, a veces con un cambio de modo; ir a la dominante u otra tonalidad vecina y regresar; y, menos a menudo, trazar rutas cromáticas o no diatónicas que amplían el espacio tonal. Cada mazurca combina estos episodios de manera original: la forma es una conversación entre la estabilidad de los pilares y la inestabilidad de las trayectorias.",
        html: `<div class="cap-kicker">Entre pilares</div>
          <h2 class="cap-h2">¿Qué camino tonal se recorre?</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Mantener el tono", "Permanecer en la tónica; a veces cambio de modo, de mayor a menor o al contrario.", "gold", 0)}
            ${card("Ir y volver", "Ir a la dominante u otra tonalidad vecina y regresar.", "green", 1)}
            ${card("Rutas cromáticas", "Trayectorias no diatónicas, menos frecuentes, que amplían el espacio tonal.", "red", 2)}
          </div>`
      },
      {
        id: "m15l2-04",
        caption: "Pilares irregulares: cadencia evitada o engañosa, cambio de modo en la llegada, resolución cromática o alterada, colisiones entre dos entidades sintácticas.",
        narrate: "No todos los pilares cierran con una cadencia perfecta. Damschroder llama pilares irregulares a los que concluyen con otras fórmulas: cadencias evitadas o engañosas, cambios de modo en la llegada con tercera picarda, resoluciones cromáticas o alteradas. También describe colisiones: dos entidades sintácticas que suenan a la vez, por ejemplo una mano izquierda que sostiene la tónica mientras la derecha proyecta una función dominante emergente. El análisis exige interpretación imaginativa, no literalismo.",
        html: `<div class="cap-kicker">Alternativas a la cadencia perfecta</div>
          <h2 class="cap-h2">Pilares irregulares y colisiones</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Cadencia evitada o engañosa", "La dominante no resuelve en la tónica esperada.", "gold", 0)}
            ${card("Cambio de modo", "La tónica llega en modo contrario o con tercera picarda.", "green", 1)}
            ${card("Resolución cromática", "Acordes alterados que sustituyen la cadencia perfecta.", "gold", 2)}
            ${card("Colisión", "Dos entidades sintácticas suenan a la vez: tónica sostenida y dominante emergente.", "red", 3)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Interpretación imaginativa", "gold")}${pill("Frente al literalismo", "red")}</div>`
      },
      {
        id: "m15l2-05",
        caption: "Cadencia evitada que prolonga el pilar: I – V7 – VI (cadencia evitada) – II – V7 – I. El V7 resuelve primero en VI y la llegada se aplaza.",
        narrate: "Escucha una cadencia evitada que prolonga el pilar de tónica. La dominante séptima no resuelve en la tónica, sino en el sexto grado, La menor: el pilar se alarga y la llegada se aplaza. Después un segundo grado prepara la dominante y esta vez Sol séptima cierra en Do. La cadencia perfecta final confirma el pilar.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">I – V7 – VI – II – V7 – I</h2>
          <div style="margin-top:10px">${staffBox(0, "Cadencia evitada que prolonga el pilar de tónica")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("V7 → VI: evitada", "gold")}${pill("II: prepara", "green")}${pill("V7 → I: perfecta", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "tónica" },
          { n: ["G2", "F4", "B3", "D4"], l: "V7", s: "dominante" },
          { n: ["A2", "E3", "C4", "A4"], l: "VI", s: "cadencia evitada" },
          { n: ["D3", "F4", "A4", "C5"], l: "II", s: "preparación" },
          { n: ["G2", "F4", "B3", "D4"], l: "V7", s: "dominante" },
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "cadencia perfecta" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.1, dur: 0.98, vel: 0.43 }]
      },
      {
        id: "m15l2-06",
        caption: "Trayectoria entre pilares al estilo Chopin: I – VI – II7 – V7 – I. El Kopfton Mi se prolonga y la línea desciende hasta Do al final.",
        narrate: "Escucha un esquema de trayectoria entre pilares al estilo de las mazurcas: tónica, sexto grado, segundo séptimo, dominante séptima y tónica. No es una cita, sino un modelo para practicar el método. Fíjate en el Kopfton Mi, que se prolonga por la trayectoria, y en el descenso hacia Do al final. Entre los dos pilares de tónica, la música visitó La menor y preparó la dominante.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Esquema didáctico</div>
          <h2 class="cap-h2">Trayectoria I – VI – II7 – V7 – I</h2>
          <div style="margin-top:10px">${staffBox(0, "Trayectoria entre pilares en una mazurca (esquema)")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Pilar I", "gold")}${pill("VI: trayectoria", "green")}${pill("II7 – V7", "red")}${pill("Pilar I", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "Pilar I", s: "Kopfton Mi (3.ª)" },
          { n: ["A2", "E3", "C4", "A4"], l: "VI", s: "trayectoria hacia La menor" },
          { n: ["D3", "F3", "C4", "E4"], l: "II−7", s: "prepara la dominante" },
          { n: ["G2", "B3", "D4", "F4"], l: "V7", s: "pilar de dominante" },
          { n: ["C3", "G3", "E4", "C5"], l: "Pilar I", s: "retorno y cierre" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.3, dur: 1.15, vel: 0.43 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M15L3 · De Schubert a Schumann: la ampliación cromática                  */
  /* ---------------------------------------------------------------------- */
  C.m15l3 = {
    id: "m15l3", kicker: "Módulo 07",
    title: "De Schubert a Schumann: la ampliación cromática de la armonía",
    subtitle: "Correspondencia de tercera, transformación cromática nota a nota, series de séptimas de libre función y liberación de la tónica.",
    scenes: [
      {
        id: "m15l3-01",
        caption: "Schubert y Beethoven amplían el espacio tonal: correspondencia de tercera, correspondencia de sensibles y transformación cromática del acorde nota a nota.",
        narrate: "En los primeros decenios del siglo diecinueve la armonía empieza a salir del círculo de las quintas. De la Motte muestra cómo Schubert y Beethoven amplían el espacio tonal con relaciones de tercera, cromatismos y acordes que cambian de función al alterarse uno de sus sonidos. El color y la sorpresa pasan a ser valores compositivos de primer orden.",
        html: `<div class="cap-kicker">Armonía tardorromántica · Cápsula 03</div>
          <h1 class="cap-h1">De Schubert<br><em>a Schumann</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Salir del círculo de quintas: terceras, cromatismo nota a nota y séptimas de libre función.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Correspondencia de tercera", "Acordes y tonalidades relacionados por terceras: Terzverwandtschaft.", "gold", 2)}
            ${card("Transformación cromática", "Un sonido cambia y el mismo acorde pasa a otra función.", "green", 3)}
          </div>`
      },
      {
        id: "m15l3-02",
        caption: "En Do mayor, relacionados por tercera: La menor (relativa), La♭ mayor/menor, Mi mayor/menor y Mi♭ mayor/menor. Más la correspondencia de sensibles y la transformación nota a nota.",
        narrate: "En la armonía clásica los acordes se relacionan sobre todo por quintas. En Schubert cobra protagonismo la correspondencia de tercera: acordes y tonalidades relacionados por terceras. En Do mayor son La menor, la relativa; La bemol mayor y menor, el relativo de la tónica menor; Mi mayor y menor; y Mi bemol mayor y menor. A estas relaciones se suman la correspondencia de sensibles, por semitonos entre fundamentales, y la transformación cromática del acorde nota a nota.",
        html: `<div class="cap-kicker">Correspondencia de tercera</div>
          <h2 class="cap-h2">Acordes vecinos por terceras</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("La menor", "Relativo menor de Do mayor.", "gold", 0)}
            ${card("La♭ M / m", "«Contraacorde»: relativo de la tónica menor.", "green", 1)}
            ${card("Mi M / m", "Mediante: tercera mayor.", "gold", 2)}
            ${card("Mi♭ M / m", "Mediante rebajada.", "red", 3)}
            ${card("Correspondencia de sensibles", "Relación por semitonos entre fundamentales.", "green", 4)}
            ${card("Transformación nota a nota", "Se altera un sonido y cambia la función.", "gold", 5)}
          </div>`
      },
      {
        id: "m15l3-03",
        caption: "Correspondencia de tercera en Do: Do mayor → La♭ mayor → Mi mayor. Las fundamentales no siguen el círculo de quintas: el efecto es color y sorpresa.",
        narrate: "Escucha tres acordes mayores encadenados por terceras: Do mayor, La bemol mayor y Mi mayor. Las fundamentales ya no siguen el círculo de quintas: Do a La bemol desciende una tercera mayor; La bemol a Mi desciende otra tercera mayor. Es la correspondencia de tercera schubertiana. El efecto es de color y sorpresa, y Chopin y los románticos lo usaron con frecuencia.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Do mayor → La♭ mayor → Mi mayor</h2>
          <div style="margin-top:10px">${staffBox(0, "Correspondencia de tercera en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Do · I", "gold")}${pill("La♭ · ♭VI", "green")}${pill("Mi · III", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "Do mayor", s: "I" },
          { n: ["Ab2", "Eb3", "C4", "Ab4"], l: "La♭ mayor", s: "♭VI (tercera)" },
          { n: ["E3", "B3", "G#4", "B4"], l: "Mi mayor", s: "III (tercera)" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.55, dur: 1.35, vel: 0.44 }]
      },
      {
        id: "m15l3-04",
        caption: "Schumann: séries de séptimas de dominante de libre función (no resuelven en su tónica), superposición inferior de terceras y liberación de la tónica (Fantasía op. 17).",
        narrate: "De la Motte señala dos rasgos del lenguaje de Schumann. Primero, series de séptimas de dominante de libre función: séptimas que no resuelven en su tónica, sino que se encadenan libremente o se presentan en paralelo como puro color armónico. Segundo, la superposición inferior de terceras y la liberación de la tónica, que se evita, se aplaza o se sustituye por acordes que giran a su alrededor. Cita la Fantasía opus diecisiete, donde el acorde inicial se transforma lentamente antes de modular.",
        html: `<div class="cap-kicker">Schumann</div>
          <h2 class="cap-h2">Séptimas libres y tónica liberada</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Séptimas de libre función", "No resuelven en su tónica: se encadenan o se presentan en paralelo como color.", "gold", 0)}
            ${card("Superposición de terceras", "Bajo un acorde se añaden sonidos a distancia de tercera; 7.ª y 9.ª con gran libertad.", "green", 1)}
            ${card("Liberación de la tónica", "Se evita, se aplaza o se rodea. Fantasía op. 17.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">La armonía deja de ser una escalera de funciones: es un <strong>espacio de colores y tensiones</strong>.</p>`
      },
      {
        id: "m15l3-05",
        caption: "Ópera italiana: trazado armónico amplio al servicio de la melodía y el drama; la sensible descendente italiana baja en vez de subir y anticipa a Wagner.",
        narrate: "En la ópera italiana de la primera mitad del siglo diecinueve, Rossini, Bellini, Donizetti y Verdi, De la Motte observa un trazado armónico amplio, al servicio de la melodía vocal y de la situación dramática. Describe también la sensible descendente italiana: un giro cromático expresivo en el que una voz superior o interior desciende en lugar de subir, con un efecto de ternura o dolor. Más tarde lo recogerá Wagner.",
        html: `<div class="cap-kicker">La ópera italiana</div>
          <h2 class="cap-h2">Armonía escénica y sensible descendente</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Amplio trazo</h3><p>La armonía sirve a la <strong>melodía vocal</strong> y a la situación dramática; los giros se vuelven gesto escénico.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Sensible descendente italiana</h3><p>La voz superior o interior <strong>desciende</strong> en lugar de subir. Efecto de ternura o dolor; Wagner lo recogerá.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Rossini", "gold")}${pill("Bellini", "green")}${pill("Donizetti", "gold")}${pill("Verdi", "red")}</div>`
      },
      {
        id: "m15l3-06",
        caption: "Escuchar la tercera: si las fundamentales se mueven por terceras y no por quintas, el color cambia sin modular con claridad. Puente hacia Wagner y el análisis de Damschroder.",
        narrate: "Cuando oigas un pasaje que cambia de color sin modular con claridad, pregúntate si las fundamentales se mueven por terceras en lugar de por quintas. Prueba a tocar Do, La bemol, Do o Do, Mi, Do: aunque las notas no sean diatónicas, el encadenamiento suena natural y evocador. Schubert y Schumann abren así el camino al cromatismo de Wagner y al análisis de Damschroder.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Del color a Wagner</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Terceras", "Correspondencia de tercera y de sensibles.", "gold", 0)}
            ${card("Séptimas libres", "Color y tensión por encima de la función.", "green", 1)}
            ${card("Sensible italiana", "Giro cromático descendente y expresivo.", "red", 2)}
          </div>`,
        cues: [{ at: 4.8, kind: "progress", chords: [["C3", "G3", "E4", "C5"], ["Ab2", "Eb3", "C4", "Ab4"], ["E3", "B3", "G#4", "B4"]], each: 1.25, dur: 1.1, vel: 0.42 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M15L4 · Wagner, Liszt y Debussy: del cromatismo al espacio atónico      */
  /* ---------------------------------------------------------------------- */
  C.m15l4 = {
    id: "m15l4", kicker: "Módulo 07",
    title: "Wagner, Liszt y Debussy: del cromatismo al espacio atónico",
    subtitle: "Cadencias en espacio atónico y acorde de Tristán; tonalidad como recuerdo en Liszt; slendro, tonos enteros y texturas en Debussy.",
    scenes: [
      {
        id: "m15l4-01",
        caption: "Wagner: cadencias en espacio atónico. Liszt: la tonalidad como recuerdo. Debussy: la armonía como color, textura y estructura.",
        narrate: "El camino que va de Schubert a Debussy es el de la disolución de la tonalidad funcional. De la Motte lo recorre a través de tres nombres decisivos: Wagner, que lleva el cromatismo al borde del espacio atónico; Liszt, que convierte la tonalidad en un recuerdo; y Debussy, que sustituye las funciones por escalas, texturas y colores.",
        html: `<div class="cap-kicker">Armonía tardorromántica · Cápsula 04</div>
          <h1 class="cap-h1">Del cromatismo<br><em>al espacio atónico</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Wagner, Liszt y Debussy: tres maneras de llevar la tonalidad hasta su límite.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Wagner", "Cadencias en espacio atónico y acorde de Tristán.", "gold", 2)}
            ${card("Liszt", "La tonalidad como recuerdo: Il penseroso.", "green", 3)}
            ${card("Debussy", "Slendro, tonos enteros, texturas y mixturas.", "red", 4)}
          </div>`
      },
      {
        id: "m15l4-02",
        caption: "Acorde de Tristán: Fa–Si–Re♯–Sol♯. Función ambigua (semidisminuida, 6.ª aumentada o dominante alterada); resuelve en Mi7, dominante de La, sin llegar a la tónica.",
        narrate: "Wagner llevó la armonía más lejos que sus contemporáneos. De la Motte describe sus cadencias en espacio atónico: procesos que se interrumpen, se desvían o no llegan a confirmar la tonalidad. El acorde de Tristán, Fa, Si, Re sostenido, Sol sostenido, condensa ese arte: una disonancia de función ambigua que puede entenderse como semidisminuida, sexta aumentada o dominante alterada. Escucha cómo resuelve en Mi séptima, dominante de La menor, sin que la tónica llegue a confirmarse.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">El acorde de Tristán y su resolución</h2>
          <div style="margin-top:10px">${staffBox(0, "Tristán: Fa–Si–Re♯–Sol♯ → Mi7")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Fa–Si–Re♯–Sol♯", "gold")}${pill("Función ambigua", "green")}${pill("→ Mi7, sin tónica", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["F3", "B3", "D#4", "G#4"], l: "Acorde de Tristán", s: "Fa–Si–Re♯–Sol♯" },
          { n: ["E3", "G#3", "B3", "D4"], l: "Resolución", s: "Mi7 (dominante de La)" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.95, dur: 1.7, vel: 0.44 }]
      },
      {
        id: "m15l4-03",
        caption: "Escala de tonos enteros: Do–Re–Mi–Fa♯–Sol♯–La♯–Do. Seis notas equidistantes, sin semitonos ni sensible: ninguna funciona como centro tonal.",
        narrate: "Escucha la escala de tonos enteros: Do, Re, Mi, Fa sostenido, Sol sostenido, La sostenido, Do. Divide la octava en seis distancias iguales. Al no haber semitonos ni jerarquía entre sus notas, desaparecen la sensible y las funciones tonales tradicionales. Es uno de los recursos con que Debussy difumina la tonalidad: los acordes construidos sobre ella se repiten por simetría y pierden dirección.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Seis notas equidistantes</h2>
          <div style="margin-top:10px">${staffBox(0, "Escala de tonos enteros: Do–Re–Mi–Fa♯–Sol♯–La♯–Do")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Sin semitonos", "gold")}${pill("Sin sensible", "green")}${pill("Sin centro tonal", "red")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, events: [
          { n: ["C4"], l: "1", s: "Do" }, { n: ["D4"], l: "2", s: "Re" }, { n: ["E4"], l: "3", s: "Mi" },
          { n: ["F#4"], l: "4", s: "Fa♯" }, { n: ["G#4"], l: "5", s: "Sol♯" }, { n: ["A#4"], l: "6", s: "La♯" },
          { n: ["C5"], l: "8", s: "Do" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 0.42, dur: 0.46, vel: 0.44 }]
      },
      {
        id: "m15l4-04",
        caption: "Liszt: la tonalidad como recuerdo en Il penseroso; dos caminos hacia la atonalidad: saturación cromática (Wagner, Liszt, Schönberg) y disolución en color y textura (Debussy, Scriabin).",
        narrate: "En Liszt, De la Motte analiza Il penseroso como una música en la que la tonalidad funciona como recuerdo: el centro tonal no se afirma al principio ni se sostiene con cadencias, sino que aparece evocado o añorado, a menudo al final, tras un recorrido cromático e inestable. De la Motte distingue dos caminos hacia la atonalidad: uno por saturación cromática de la tonalidad, con Wagner, Liszt y Schönberg; y otro por disolución de la sintaxis funcional en favor del color y la textura, con Debussy y Scriabin.",
        html: `<div class="cap-kicker">Liszt y los dos caminos</div>
          <h2 class="cap-h2">La tonalidad como recuerdo</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Il penseroso</h3><p>El centro tonal no se afirma al inicio: se <strong>evoca o añora</strong>, a menudo al final, tras un recorrido cromático.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Saturación cromática</h3><p>Camino de <strong>Wagner, Liszt y Schönberg</strong>: la tonalidad se satura de cromatismo.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Color y textura</h3><p>Camino de <strong>Debussy y Scriabin</strong>: la sintaxis funcional se disuelve en color, resonancia y textura.</p></div>
          </div>`
      },
      {
        id: "m15l4-05",
        caption: "Debussy: slendro y pelog (escalas javanesas y balinesas), pentatonismo, texturas y mixturas de cuartas y segundas. La armonía se vuelve color y estructura.",
        narrate: "De la Motte explica cómo Debussy busca fuera del sistema tonal europeo nuevos materiales: el slendro y el pelog javaneses y balineses, el pentatonismo y la escala de tonos enteros. Añade texturas y mixturas: acordes paralelos, superposiciones de cuartas o segundas, mezclas de timbres y registros. La armonía se convierte en estructura compositiva unida a la invención melódica y rítmica. No es música sin armonía: es una armonía cuyo criterio ya no es la función, sino el color, la resonancia y la forma.",
        html: `<div class="cap-kicker">Debussy</div>
          <h2 class="cap-h2">Escalas, texturas y color</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Slendro y pelog", "Sistemas javaneses y balineses: la octava dividida en cinco o siete distancias.", "gold", 0)}
            ${card("Pentatonismo", "Escalas de cinco sonidos, cercanas al slendro; Debussy y Ravel.", "green", 1)}
            ${card("Tonos enteros", "Seis notas equidistantes: sin semitonos ni sensible.", "gold", 2)}
            ${card("Texturas y mixturas", "Acordes paralelos, superposición de 4.ª o 2.ª, mezcla de timbres y registros.", "red", 3)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("El color y la resonancia mandan", "gold")}${pill("La armonía como estructura", "green")}</div>`
      },
      {
        id: "m15l4-06",
        caption: "De Schönberg a Messiaen: Skriabin y el acorde místico; Webern (serie y timbre); Hindemith (Series I y II); Messiaen (modos de transposición limitada y acordes-tema).",
        narrate: "De la Motte cierra su recorrido con el siglo veinte. En Skriabin y Schönberg la armonía ya no se explica por funciones tonales; en Webern, la serie y el timbre organizan el acorde; en Hindemith, la teoría de las Series primera y segunda asigna grados de tensión y reposo; y en Messiaen, los modos de transposición limitada y los acordes-tema convierten la armonía en material generador de la forma. La armonía contemporánea es un campo de poéticas que el analista reconstruye en cada obra.",
        html: `<div class="cap-kicker">Hacia el siglo XX</div>
          <h2 class="cap-h2">Otros modos de organizar la altura</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Skriabin y Schönberg", "Armonía atonal: el acorde ya no se explica por funciones tonales.", "gold", 0)}
            ${card("Webern", "La serie y el timbre organizan la armonía.", "green", 1)}
            ${card("Hindemith", "Series I y II: fuerza armónica, grados de tensión y reposo.", "gold", 2)}
            ${card("Messiaen", "Modos de transposición limitada y acordes-tema como material de la forma.", "red", 3)}
          </div>
          <p class="cap-text cap-anim" style="--i:4;margin-top:10px">La armonía contemporánea no es un conjunto de reglas únicas: es un <strong>campo de poéticas</strong>.</p>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M15L5 · Chopin: obras maestras y síntesis del método                     */
  /* ---------------------------------------------------------------------- */
  C.m15l5 = {
    id: "m15l5", kicker: "Módulo 07",
    title: "Chopin: obras maestras y síntesis del método",
    subtitle: "Cómo Damschroder analiza las grandes obras de Chopin: colisiones, armonías que emulan funciones y el diálogo con otros analistas.",
    scenes: [
      {
        id: "m15l5-01",
        caption: "La segunda parte de Harmony in Chopin analiza obras maestras en diálogo con analistas anteriores: Phipps, Salzer, Lerdahl, Hood, Eigeldinger, Smith, Laufer y Rink.",
        narrate: "La segunda parte de Harmony in Chopin analiza obras maestras en diálogo con otros analistas. Cada capítulo es una respuesta a una lectura anterior: el Estudio en Do menor opus diez número doce frente a Phipps; el Nocturno opus veintisiete frente a Salzer; los Preludios frente a Lerdahl, Hood y Eigeldinger; la Balada opus cincuenta y dos frente a Laufer; y la Barcarola opus sesenta frente a Rink. Analizar estas obras es aprender a discutir con otros oyentes.",
        html: `<div class="cap-kicker">Armonía tardorromántica · Cápsula 05</div>
          <h1 class="cap-h1">Chopin:<br><em>obras maestras y método</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Cada análisis del libro responde a otro analista: la interpretación como diálogo.</p>
          <div class="cap-row center" style="margin-top:14px">${pill("Phipps", "gold")}${pill("Salzer", "green")}${pill("Lerdahl", "gold")}${pill("Hood", "red")}${pill("Laufer", "green")}${pill("Rink", "gold")}</div>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Obras maestras", "Estudio op. 10/12, Nocturno op. 27/1, Preludios op. 28 y 45, Balada op. 52, Barcarola op. 60.", "gold", 2)}
            ${card("Diálogo", "Cada capítulo ilumina lo que otro análisis dejó en sombra.", "green", 3)}
          </div>`
      },
      {
        id: "m15l5-02",
        caption: "Obras y sus interlocutores: Estudio op. 10/12 (Phipps); Nocturno op. 27/1 (Salzer); Preludios op. 28/9, 4 (Lerdahl) y op. 28/22 (Hood); Preludio op. 45 (Eigeldinger y Smith); Balada op. 52 (Laufer); Barcarola op. 60 (Rink).",
        narrate: "El corpus de la segunda parte es exigente. El Estudio en Do menor opus diez número doce responde a Graham Phipps. El Nocturno en Do sostenido menor opus veintisiete número uno dialoga con Felix Salzer. Los Preludios en Mi mayor y Mi menor opus veintiocho números nueve y cuatro responden a Fred Lerdahl; el Preludio en Sol menor número veintidós, a Alison Hood. El Preludio opus cuarenta y cinco se confronta con Eigeldinger y Charles Smith. La Balada en Fa menor opus cincuenta y dos responde a Edward Laufer; y la Barcarola opus sesenta, a John Rink.",
        html: `<div class="cap-kicker">El corpus y sus interlocutores</div>
          <h2 class="cap-h2">Siete capítulos, siete diálogos</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Estudio op. 10/12", "Do menor. Respuesta a Graham H. Phipps.", "gold", 0)}
            ${card("Nocturno op. 27/1", "Do♯ menor. Respuesta a Felix Salzer.", "green", 1)}
            ${card("Preludios op. 28/9 y 4", "Mi mayor y Mi menor. Respuesta a Fred Lerdahl.", "gold", 2)}
            ${card("Preludio op. 28/22", "Sol menor. Respuesta a Alison Hood.", "red", 3)}
            ${card("Preludio op. 45", "Do♯ menor. Respuesta a Eigeldinger y Smith.", "green", 4)}
            ${card("Balada op. 52 y Barcarola op. 60", "Fa menor y Fa♯ mayor. Respuesta a Laufer y Rink.", "gold", 5)}
          </div>`
      },
      {
        id: "m15l5-03",
        caption: "Conceptos clave: colisión, armonías que emulan funciones, línea de tercera interrumpida, tónica inicial diferida y cromatismo al servicio de la forma.",
        narrate: "La síntesis del método se concentra en varios conceptos. La colisión: dos entidades sintácticas suenan a la vez, por ejemplo una tónica que se mantiene mientras otra voz proyecta una dominante emergente. Las armonías que emulan funciones: acordes que, sin ser la dominante o la tónica oficiales, se comportan como si lo fueran. La línea de tercera interrumpida, la tónica inicial diferida y los pilares irregulares. Y el cromatismo al servicio de la forma: los acordes alterados, las terceras y las enarmonías son agentes del proceso tonal, no adornos.",
        html: `<div class="cap-kicker">Conceptos clave</div>
          <h2 class="cap-h2">Herramientas para leer a Chopin</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Colisión", "Dos entidades sintácticas a la vez: tónica sostenida y función emergente.", "gold", 0)}
            ${card("Armonías que emulan funciones", "Un acorde se comporta como dominante o tónica sin serlo «oficialmente».", "green", 1)}
            ${card("Línea interrumpida", "El descenso 3–2 se interrumpe y recomienza hasta completarse.", "gold", 2)}
            ${card("Cromatismo y forma", "Alteraciones, terceras y enarmonías como agentes del proceso tonal.", "red", 3)}
          </div>`
      },
      {
        id: "m15l5-04",
        caption: "Método en seis pasos: escuchar con partitura; marcar cadencias y pilares; dibujar la línea estructural; anotar cromatismos; señalar trayectorias; comparar con otros análisis.",
        narrate: "Para estudiar una obra con este método: escúchala repetidamente con la partitura; marca cadencias y pilares de tónica, regulares e irregulares; dibuja la línea estructural, pregunta cuál es el Kopfton y si la línea de tercera se interrumpe; anota los acordes cromáticos, las enarmonías y las relaciones de tercera; señala los episodios y las trayectorias entre pilares; y compara tu análisis con el de otros autores para decidir qué lectura explica mejor lo que oyes.",
        html: `<div class="cap-kicker">Cómo estudiar una obra</div>
          <h2 class="cap-h2">Seis pasos de análisis</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1 · Escuchar con partitura", "Toca o escucha la obra completa varias veces.", "gold", 0)}
            ${card("2 · Cadencias y pilares", "Marca los pilares regulares e irregulares.", "green", 1)}
            ${card("3 · Línea estructural", "Kopfton, línea de tercera, interrupciones.", "gold", 2)}
            ${card("4 · Cromatismos", "Alteraciones, enarmonías y relaciones de tercera.", "red", 3)}
            ${card("5 · Trayectorias", "Episodios y caminos tonales entre pilares.", "green", 4)}
            ${card("6 · Comparar", "Dialoga con otros análisis y decide qué explica mejor lo que oyes.", "gold", 5)}
          </div>`
      },
      {
        id: "m15l5-05",
        caption: "Color modal en Chopin: I – IV – iv – I. El préstamo de la subdominante menor (La → La♭) tiñe de melancolía la vuelta a la tónica.",
        narrate: "Escucha un recurso típico del siglo diecinueve: el préstamo modal. En Do mayor, la subdominante mayor, Fa, La, Do, se transforma en subdominante menor al bajar La a La bemol: Fa, La bemol, Do. Ese cambio cromático de una sola nota tiñe de melancolía la vuelta a la tónica. El análisis debe registrar tanto el cifrado, cuarto mayor, cuarto menor, primero, como el efecto expresivo.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Color modal: I – IV – iv – I</h2>
          <div style="margin-top:10px">${staffBox(0, "Préstamo de la subdominante menor: IV → iv → I")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("IV: Fa mayor", "gold")}${pill("iv: Fa menor (La♭)", "red")}${pill("I: Do mayor", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "Do mayor" },
          { n: ["F3", "A3", "C4", "F4"], l: "IV", s: "Fa mayor" },
          { n: ["F3", "Ab3", "C4", "F4"], l: "iv", s: "Fa menor (préstamo)" },
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "Do mayor" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.45, dur: 1.25, vel: 0.44 }]
      },
      {
        id: "m15l5-06",
        caption: "Balada op. 52 y Barcarola op. 60 (esquema): I – ♭VI – V/V – V7 – I. Pilares amplios y color; el análisis afina la escucha.",
        narrate: "El esquema inspirado en la Balada opus cincuenta y dos y la Barcarola opus sesenta muestra trayectorias amplias: tónica, sexto grado rebajado como pilar irregular y color, dominante de la dominante como tensión, dominante séptima y cierre. El mayor aprendizaje de Damschroder es que el análisis no sustituye a la escucha: la afina. Un mismo pasaje puede tener varias lecturas válidas; elegir entre ellas es una decisión musical.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Esquema didáctico</div>
          <h2 class="cap-h2">Trayectorias amplias: I – ♭VI – V/V – V7 – I</h2>
          <div style="margin-top:10px">${staffBox(0, "Balada op. 52 y Barcarola op. 60: esquema de trayectoria")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("♭VI: color", "gold")}${pill("V/V: tensión", "red")}${pill("V7 → I: cauce", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "pilar de tónica" },
          { n: ["Ab2", "Eb3", "C4", "Ab4"], l: "♭VI", s: "pilar irregular / color" },
          { n: ["D3", "F#3", "C4", "A4"], l: "V/V", s: "tensión hacia la dominante" },
          { n: ["G2", "B3", "D4", "F4"], l: "V7", s: "resolución esperada" },
          { n: ["C3", "G3", "E4", "C5"], l: "I", s: "cierre" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.3, dur: 1.15, vel: 0.43 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M15L6 · Schoenberg: tonalidad suspendida, cuartas y melodía de timbres  */
  /* ---------------------------------------------------------------------- */
  C.m15l6 = {
    id: "m15l6", kicker: "Módulo 07",
    title: "Schoenberg: tonalidad suspendida, acordes por cuartas y melodía de timbres",
    subtitle: "El Tratado de armonía de Schoenberg (1911/1922): crisis de la tonalidad, tonalidad fluctuante y suspendida, acordes errantes, cuartas, tonos enteros y melodía de timbres.",
    scenes: [
      {
        id: "m15l6-01",
        caption: "Schoenberg, Harmonielehre (1911/1922): la armonía es práctica histórica, no un recetario eterno. «Lo único que es eterno es el cambio».",
        narrate: "Arnold Schoenberg escribió su Tratado de armonía en mil novecientos once y lo revisó en mil novecientos veintidós. No es un recetario de acordes, sino una reflexión sobre la armonía como práctica histórica. En el prólogo, Ramón Barce resume su actitud: lo único que es eterno es el cambio. La emancipación de la disonancia no significa que todas sean equivalentes, sino que dejan de necesitar una resolución obligatoria dentro de un sistema jerárquico.",
        html: `<div class="cap-kicker">Armonía tardorromántica · Cápsula 06</div>
          <h1 class="cap-h1">Schoenberg:<br><em>tonalidad suspendida</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">El Tratado de armonía como laboratorio conceptual de la crisis de la tonalidad.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Práctica histórica", "La armonía cambia con las obras: no hay reglas eternas.", "gold", 2)}
            ${card("Emancipación de la disonancia", "La disonancia deja de exigir resolución obligatoria dentro de una jerarquía.", "green", 3)}
          </div>`
      },
      {
        id: "m15l6-02",
        caption: "Tonalidad fluctuante: el foco oscila entre centros. Tonalidad suspendida: el centro se pierde pero quedan tensiones. Acordes errantes: alterados o simétricos sin función fija. Escala cromática como fundamento.",
        narrate: "Schoenberg observa que la tonalidad puede debilitarse sin desaparecer de golpe. En la tonalidad fluctuante, el foco oscila entre dos o más centros sin que ninguno se confirme del todo. En la tonalidad suspendida, el centro se pierde o se interrumpe, pero las relaciones armónicas siguen siendo inteligibles como tensiones y direcciones. Los acordes errantes, alterados o simétricos, deambulan sin función fija. Y la escala cromática, al ampliar la tonalidad a los doce sonidos, relativiza la jerarquía diatónica y abre la puerta a la atonalidad.",
        html: `<div class="cap-kicker">Grados de debilitamiento</div>
          <h2 class="cap-h2">Fluctuante, suspendida, errante</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Tonalidad fluctuante</h3><p>El foco oscila entre dos o más centros sin que ninguno se confirme del todo.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Tonalidad suspendida</h3><p>El centro se pierde, pero las relaciones siguen siendo inteligibles como <strong>tensiones y direcciones</strong>.</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>Acordes errantes</h3><p>Alterados o simétricos, sin función clara: séptimas disminuidas, dominantes alteradas, acordes de paso.</p></div>
            <div class="cap-card gold cap-anim" style="--i:3"><h3>Escala cromática</h3><p>Los doce sonidos relativizan la jerarquía diatónica y preparan la atonalidad.</p></div>
          </div>`
      },
      {
        id: "m15l6-03",
        caption: "Tonalidad suspendida: CMaj7 – A♭Maj7 – E7 – B♭7 – CMaj7. Acordes encadenados por cromatismo y terceras; suena a Do, pero las funciones se vuelven movedizas.",
        narrate: "Escucha un esquema de tonalidad suspendida: Do séptima mayor, La bemol séptima mayor, Mi séptima, Si bemol séptima y vuelta a Do. No es una cadencia funcional. Los acordes se encadenan por relaciones cromáticas y de tercera: suena a Do, pero las funciones tradicionales se han vuelto movedizas. El retorno a Do séptima mayor no es una cadencia, sino un posible retorno entre acordes errantes.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Acordes errantes sin cadencia funcional</h2>
          <div style="margin-top:10px">${staffBox(0, "Tonalidad suspendida: CMaj7–A♭Maj7–E7–B♭7–CMaj7")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("CMaj7", "gold")}${pill("A♭Maj7", "green")}${pill("E7", "red")}${pill("B♭7", "gold")}${pill("CMaj7", "green")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "B3", "E4"], l: "CMaj7", s: "punto de partida" },
          { n: ["Ab2", "Eb3", "C4", "G4"], l: "A♭Maj7", s: "color lejano (♭VI)" },
          { n: ["E3", "B3", "D4", "G#4"], l: "E7", s: "dominante sin destino fijo" },
          { n: ["Bb2", "F3", "D4", "Ab4"], l: "B♭7", s: "acorde errante" },
          { n: ["C3", "G3", "B3", "E4"], l: "CMaj7", s: "posible retorno, no cadencia" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.15, dur: 1.0, vel: 0.43 }]
      },
      {
        id: "m15l6-04",
        caption: "Acordes por cuartas: Re–Sol–Do–Fa–Si♭ y Sol–Do–Fa–Si♭–Mi♭. No son séptimas ni tríadas funcionales: sonoridad abierta y modal (Hindemith, Debussy).",
        narrate: "Los capítulos finales del Tratado exploran materiales que se resisten a la tonalidad. Los acordes por cuartas apilan cuartas perfectas o aumentadas en lugar de terceras. Escucha Re, Sol, Do, Fa, Si bemol, y Sol, Do, Fa, Si bemol, Mi bemol. No son acordes de séptima ni tríadas funcionales: su sonoridad es abierta y ambigua, y se acerca a la armonía modal y a la técnica de Hindemith y Debussy.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Pilas de cuartas</h2>
          <div style="margin-top:10px">${staffBox(0, "Acordes por cuartas: Re–Sol–Do–Fa–Si♭ y Sol–Do–Fa–Si♭–Mi♭")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Re–Sol–Do–Fa–Si♭", "gold")}${pill("Sol–Do–Fa–Si♭–Mi♭", "green")}${pill("Sonoridad abierta", "red")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["D3", "G3", "C4", "F4", "Bb4"], l: "Cuartas 1", s: "Re–Sol–Do–Fa–Si♭" },
          { n: ["G2", "C3", "F3", "Bb3", "Eb4"], l: "Cuartas 2", s: "Sol–Do–Fa–Si♭–Mi♭" },
          { n: ["D3", "G3", "C4", "F4", "Bb4"], l: "Cuartas 1", s: "retorno" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.7, dur: 1.45, vel: 0.44 }]
      },
      {
        id: "m15l6-05",
        caption: "Tonos enteros: seis sonidos equidistantes, sin semitonos ni sensible. Acordes de 5, 6 y más sonidos: Klang y valor estético. Melodía de timbres: Klangfarbenmelodie.",
        narrate: "Otros materiales escapan a la función tonal. La escala de tonos enteros tiene seis sonidos equidistantes, sin semitonos ni sensible; los acordes construidos sobre ella se repiten por simetría y pierden dirección. Schoenberg se pregunta también por el valor estético de los acordes de cinco, seis y más sonidos, más cerca de una sonoridad compleja que de una función. Y en la melodía de timbres, Klangfarbenmelodie, la sucesión de colores instrumentales funciona como una melodía en sí misma.",
        html: `<div class="cap-kicker">Materiales que resisten a la tonalidad</div>
          <h2 class="cap-h2">Tonos enteros, Klang y timbres</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Tonos enteros", "Seis sonidos equidistantes; sin sensible; simetría; Debussy.", "gold", 0)}
            ${card("Acordes de 5, 6 y más sonidos", "Más cerca del <strong>Klang</strong>, de la sonoridad compleja, que de la función.", "green", 1)}
            ${card("Melodía de timbres", "Klangfarbenmelodie: la sucesión de colores instrumentales como melodía.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">No son un método cerrado de composición atonal: son <strong>puertas</strong> que el siglo XX atravesará de distintas maneras.</p>`
      },
      {
        id: "m15l6-06",
        caption: "Resumen: práctica histórica; tonalidad fluctuante y suspendida; acordes errantes; cuartas; tonos enteros; melodía de timbres. Puente hacia el Módulo 13.",
        narrate: "En resumen: Schoenberg entiende la armonía como práctica histórica. La tonalidad fluctuante y la suspendida describen grados de debilitamiento del centro. Los acordes errantes, las cuartas, los tonos enteros y los acordes de seis o más sonidos amplían el material más allá de la tríada funcional. La melodía de timbres convierte el color instrumental en parámetro compositivo. En el Módulo trece aplicarás estas ideas a la música atonal y dodecafónica.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">El mapa de Schoenberg</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Fluctuante y suspendida", "El foco oscila o se pierde, pero quedan tensiones y direcciones.", "gold", 0)}
            ${card("Acordes errantes", "Alterados o simétricos sin función fija; séptimas disminuidas, dominantes alteradas.", "green", 1)}
            ${card("Cuartas y tonos enteros", "Superposición de cuartas y seis notas equidistantes sin sensible.", "red", 2)}
            ${card("Klang y melodía de timbres", "Sonoridad compleja y color instrumental como melodía.", "gold", 3)}
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M15L7 · Taller de análisis chopiniano: una mazurca paso a paso           */
  /* ---------------------------------------------------------------------- */
  C.m15l7 = {
    id: "m15l7", kicker: "Módulo 07",
    title: "Taller de análisis chopiniano: una mazurca paso a paso",
    subtitle: "Aplicar el método de Damschroder a una mazurca: pilares, líneas de tercera, trayectorias, colisiones y guía de escucha.",
    scenes: [
      {
        id: "m15l7-01",
        caption: "Preparar el análisis: escuchar con partitura (A–B–A′, 3/4), delimitar frases, semifrases y cadencias, plan tonal y reducción de la textura.",
        narrate: "Ya conoces las herramientas de Damschroder y De la Motte; ahora se aplican a una mazurca. Primero, prepara el análisis: escucha la obra con la partitura y anota la forma, a menudo un retorno A, B, A prima, en compás de tres cuartos; delimita frases, semifrases y cadencias; observa los acentos desplazados de la danza; traza el plan tonal; y reduce la textura al bajo, la línea superior y las notas estructurales.",
        html: `<div class="cap-kicker">Armonía tardorromántica · Cápsula 07</div>
          <h1 class="cap-h1">Taller de análisis:<br><em>una mazurca paso a paso</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Escuchar con mapa: pilares, líneas de tercera, trayectorias y colisiones.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Escuchar y mirar", "Obra completa con partitura: forma A–B–A′, compás 3/4 y carácter.", "gold", 2)}
            ${card("Delimitar", "Frases, semifrases, cadencias y acentos rítmicos de la mazurca.", "green", 3)}
            ${card("Reducir", "Bajo, línea superior y notas estructurales; fuera adornos.", "red", 4)}
          </div>`
      },
      {
        id: "m15l7-02",
        caption: "Preguntas del método: pilares de tónica e irregulares; línea de tercera y Kopfton; trayectorias (quintas, terceras, cromatismo); colisiones y armonías que emulan funciones.",
        narrate: "Con la reducción delante, aplica las preguntas del método. ¿Dónde se afirma la tónica, como pilar regular o irregular? ¿Qué voz conduce el movimiento estructural y hay una línea de tercera que se prolonga o se interrumpe? ¿Cómo se pasa de un pilar a otro: por quintas, por terceras o por cromatismo? ¿Hay colisiones entre capas armónicas o melódicas? ¿Y algún acorde que imite la función de otro, como una dominante que no es dominante oficial?",
        html: `<div class="cap-kicker">Las preguntas de Damschroder</div>
          <h2 class="cap-h2">Cuatro preguntas para la reducción</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Pilares", "¿Dónde se afirma la tónica como reposo? ¿Hay pilares irregulares?", "gold", 0)}
            ${card("Línea de tercera", "¿Qué voz conduce el movimiento estructural? ¿Hay un Kopfton? ¿Se interrumpe la línea?", "green", 1)}
            ${card("Trayectorias", "¿Cómo se pasa de un pilar a otro: por quintas, terceras o cromatismo?", "gold", 2)}
            ${card("Colisiones y funciones emuladas", "¿Chocan dos capas? ¿Algún acorde suena como dominante sin serlo?", "red", 3)}
          </div>`
      },
      {
        id: "m15l7-03",
        caption: "Modelo de mazurca en Do (8 compases): I – VI – II – ♭VI – V7 – I. El ♭VI (La♭) es pilar irregular y color; colisiona con la tónica de fondo y prepara el cierre.",
        narrate: "Analiza un modelo didáctico de ocho compases en Do mayor; no es una cita de Chopin, sino una reducción para practicar. Empieza con el pilar de tónica en Do; sigue La menor como color y trayectoria hacia la subdominante; Re menor prepara la dominante. Entonces aparece La bemol mayor: un pilar irregular y color lejano por correspondencia de tercera, que colisiona con la tónica de fondo. Sol séptima prepara el retorno y Do cierra como pilar final. La trayectoria no es un simple primero, cuarto, quinto, primero.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Modelo guiado</div>
          <h2 class="cap-h2">I – VI – II – ♭VI – V7 – I</h2>
          <div style="margin-top:10px">${staffBox(0, "Modelo didáctico de mazurca en Do mayor")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("I: pilar inicial", "gold")}${pill("VI – II: trayectoria", "green")}${pill("♭VI: pilar irregular", "red")}${pill("V7 – I: cierre", "gold")}</div>
        </div>`,
        staff: [{ clef: "grand", key: 0, events: [
          { n: ["C3", "G3", "E4", "C5"], l: "I: pilar", s: "tónica inicial" },
          { n: ["A2", "E3", "C4", "A4"], l: "VI", s: "trayectoria" },
          { n: ["D3", "F3", "A3", "C4"], l: "II", s: "preparación" },
          { n: ["Ab2", "Eb3", "C4", "Ab4"], l: "♭VI", s: "pilar irregular / color" },
          { n: ["G2", "B3", "D4", "F4"], l: "V7", s: "dominante" },
          { n: ["C3", "G3", "E4", "C5"], l: "I: pilar", s: "retorno y cierre" }
        ] }],
        cues: [{ at: 1.9, kind: "staff", slot: 0, each: 1.1, dur: 0.98, vel: 0.43 }]
      },
      {
        id: "m15l7-04",
        caption: "Guía de escucha: Estudio op. 10/12 (ímpetu y cromatismo sobre una trayectoria); Nocturno op. 27/1 (línea de tercera y funciones emuladas); Preludios (cada compás, un problema); Balada op. 52 y Barcarola op. 60 (trayectorias amplias).",
        narrate: "Damschroder dedica la segunda parte a obras como el Estudio opus diez número doce, el Nocturno opus veintisiete número uno, los Preludios, el Preludio opus cuarenta y cinco, la Balada opus cincuenta y dos y la Barcarola opus sesenta. Al escucharlas, aplica el método: en el Estudio, observa cómo el ímpetu rítmico y el cromatismo se sostienen sobre una trayectoria armónica; en el Nocturno, atiende a la línea de tercera y a los acordes que emulan funciones; en los Preludios, cada compás condensa un problema; y en la Balada y la Barcarola, sigue las trayectorias amplias y la integración de forma y armonía.",
        html: `<div class="cap-kicker">Guía de escucha</div>
          <h2 class="cap-h2">Qué escuchar en cada obra</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Estudio op. 10/12", "Ímpetu rítmico y cromatismo sobre una trayectoria armónica: busca pilares y tensiones.", "gold", 0)}
            ${card("Nocturno op. 27/1", "Contexto lírico: línea de tercera y acordes que emulan funciones.", "green", 1)}
            ${card("Preludios op. 28 y 45", "Piezas breves: cada compás condensa un problema; pilar inicial y cierre.", "gold", 2)}
            ${card("Balada op. 52 y Barcarola op. 60", "Trayectorias amplias entre pilares e integración de forma y armonía.", "red", 3)}
          </div>`
      },
      {
        id: "m15l7-05",
        caption: "Tabla de observables: pilares (calma y retorno), línea de tercera (voz estructural), trayectorias (bajos y color), pilares irregulares y colisiones (tensión), forma y danza (3/4, acentos).",
        narrate: "La tabla del taller resume qué mirar y qué escuchar. En los pilares: repeticiones de tónica, cadencias y acordes que sustituyen el reposo; marca los momentos de calma y retorno. En la línea de tercera: sigue la voz superior o el bajo estructural. En las trayectorias: fíjate en los bajos, las correspondencias de tercera y los cromatismos. En los pilares irregulares y colisiones: escucha la tensión antes del retorno. Y en la forma: siente el tres por cuatro y los acentos desplazados de la danza.",
        html: `<div class="cap-kicker">Qué observar</div>
          <h2 class="cap-h2">Tabla del taller</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Pilares", "¿Dónde reposa la tónica? Repeticiones, cadencias, sustitutos del reposo.", "gold", 0)}
            ${card("Línea de tercera", "¿Qué voz conduce el movimiento? Líneas Mi–Re–Do, saltos compensados.", "green", 1)}
            ${card("Trayectorias", "Correspondencias de tercera, cromatismos, dominantes secundarias. Mira los bajos.", "gold", 2)}
            ${card("Irregulares y colisiones", "Acordes prestados, armonías que emulan funciones. Escucha la tensión antes del retorno.", "red", 3)}
            ${card("Forma y danza", "Frases simétricas o asimétricas, acentos desplazados. Siente el 3/4.", "green", 4)}
          </div>`
      },
      {
        id: "m15l7-06",
        caption: "Analizar es escuchar con mapa: el análisis debe explicar por qué la trayectoria, el pilar irregular o la colisión importan en la forma y la expresión. No es una etiqueta para cerrar la obra.",
        narrate: "Un análisis de Chopin no debe quedarse en una lista de acordes: debe explicar por qué esa trayectoria, ese pilar irregular o esa colisión importan en la forma y en la expresión. En el modelo, el pilar inicial es Do, el irregular es La bemol y el final vuelve a Do. Usa el análisis como mapa para escuchar mejor, no como etiqueta para cerrar la obra. Entrena la mirada para detectar pilares, líneas y trayectorias por ti mismo.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Escuchar con mapa</h2>
          <div class="cap-row center" style="margin-top:14px">
            ${pill("I: pilar inicial", "gold")}${pill("→", "")}${pill("VI – II", "green")}${pill("→", "")}${pill("♭VI: pilar irregular", "red")}${pill("→", "")}${pill("V7 – I", "gold")}
          </div>
          <div class="cap-grid two" style="margin-top:14px">
            <div class="cap-card gold cap-anim" style="--i:1"><h3>El análisis ilumina</h3><p>Explica la trayectoria, la colisión y el color <strong>en la forma y la expresión</strong>.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>La escucha decide</h3><p>Varias lecturas pueden ser válidas; elegir es una <strong>decisión musical</strong>.</p></div>
          </div>`,
        cues: [{ at: 4.8, kind: "chord", notes: ["C3", "G3", "E4", "C5"], dur: 1.8, vel: 0.38 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M10L1 · El sistema de especies y el estilo de Palestrina (Módulo 09)     */
  /* ---------------------------------------------------------------------- */
  C.m10l1 = {
    id: "m10l1", kicker: "Módulo 09",
    title: "El sistema de especies y el estilo de Palestrina",
    subtitle: "Qué es el contrapunto severo, las cinco especies de Fux y la frontera entre consonancia y disonancia.",
    scenes: [
      {
        id: "m10l1-01",
        caption: "El contrapunto severo educa el oído melódico dentro de la polifonía vocal clásica de Palestrina: cantable, fluida, interesante e independiente.",
        narrate: "El Manual de contrapunto severo de Rafael Fernández de Larrinoa ordena el estudio según las cinco especies clásicas, con Palestrina como referencia. Persigue dos objetivos: sensibilizar el oído melódico, que la armonía de escuela marginó, y hacerlo dentro de un estilo histórico concreto. La polifonía vocal clásica se caracteriza por la cantabilidad, la fluidez, el interés y la independencia entre las voces.",
        html: `<div class="cap-kicker">Taller de contrapunto · Cápsula 01</div>
          <h1 class="cap-h1">Las cinco especies:<br><em>el estilo de Palestrina</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Contrapunto severo: melodías que se cantan, fluyen, interesan y conservan su independencia.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Cantabilidad", "Los intervalos se eligen para que cantar no resulte incómodo ni antinatural.", "gold", 2)}
            ${card("Fluidez", "Sin discontinuidades ni efectos atropellados o llamativos.", "green", 3)}
            ${card("Interés e independencia", "La línea varía y cada voz hace valer sus cualidades sin quedar subordinada.", "red", 4)}
          </div>`
      },
      {
        id: "m10l1-02",
        caption: "Cinco especies: 1.ª redondas (nota contra nota); 2.ª blancas (nota de paso); 3.ª negras (floreo y cambiata); 4.ª síncopas (retardos); 5.ª contrapunto florido.",
        narrate: "Una especie es un conjunto de reglas de construcción melódica. El nombre y la ordenación proceden de Fux, en el siglo dieciocho. El Manual conserva las cinco especies: primera, redondas, una nota contra una; segunda, blancas, que introduce la nota de paso; tercera, negras, con el floreo y la cambiata; cuarta, síncopas de redonda, con la disonancia armónica y el retardo; y quinta, el contrapunto florido, que combina las cuatro anteriores.",
        html: `<div class="cap-kicker">El sistema de especies</div>
          <h2 class="cap-h2">De nota contra nota al contrapunto florido</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1.ª · Redondas", "Nota contra nota: solo consonancias.", "gold", 0)}
            ${card("2.ª · Blancas", "Dos notas contra cada redonda: nace la nota de paso.", "green", 1)}
            ${card("3.ª · Negras", "Cuatro notas contra la redonda: floreo y cambiata.", "gold", 2)}
            ${card("4.ª · Síncopas", "Síncopas y retardos: preparar, chocar, resolver.", "red", 3)}
            ${card("5.ª · Florido", "Síntesis de las cuatro especies en estilo palestriniano.", "green", 4)}
          </div>`
      },
      {
        id: "m10l1-03",
        caption: "Consonancias perfectas: unísono, octava y 5.ª justa. Imperfectas: 3.ª y 6.ª. Disonancias: 2.ª, 7.ª y aumentados/disminuidos. Disonancias condicionales: 4.ª justa, tritono y 5.ª aumentada.",
        narrate: "Las reglas se definen a partir de las nociones de consonancia y disonancia. Son consonancias perfectas el unísono, la octava y la quinta justa: estables pero pobres armónicamente. Son imperfectas las terceras y sextas mayores y menores: las más ricas, base de la escritura a dos voces. Son disonantes las segundas, séptimas y todos los intervalos aumentados y disminuidos. La cuarta justa, el tritono y la quinta aumentada son disonancias condicionales: a dos voces se tratan como disonantes, pero a tres o más voces pueden ser consonantes siempre que no se formen contra el bajo.",
        html: `<div class="cap-kicker">Consonancia y disonancia</div>
          <h2 class="cap-h2">Clases de intervalos</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Consonancias perfectas</h3><p><strong>Unísono, octava y 5.ª justa.</strong> Estables, pero armónicamente pobres.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Consonancias imperfectas</h3><p><strong>3.ª y 6.ª mayores y menores.</strong> Las más ricas; base a dos voces.</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>Disonancias</h3><p><strong>2.ª, 7.ª</strong> y todos los intervalos aumentados y disminuidos.</p></div>
            <div class="cap-card gold cap-anim" style="--i:3"><h3>Disonancias condicionales</h3><p><strong>4.ª justa, tritono y 5.ª aumentada</strong>: disonantes a dos voces; consonantes a 3 o más si no se forman contra el bajo.</p></div>
          </div>`
      },
      {
        id: "m10l1-04",
        caption: "Primera especie en Re dórico: La4 sobre Re3 forma una 12.ª (5.ª compuesta); Fa4 sobre Fa3 forma una octava. La voz superior baja, el cantus firmus sube: movimiento contrario.",
        narrate: "Escucha un fragmento de primera especie. El pentagrama superior, en clave de sol, lleva el contrapunto; el inferior, en clave de fa, el cantus firmus. En el primer compás, La sobre Re forma una duodécima, quinta compuesta: consonancia perfecta. En el segundo, Fa sobre Fa forma una octava, y la voz superior desciende mientras el cantus firmus asciende: movimiento contrario. Así se leen los ejemplos del módulo: las notas del contrapunto llevan plica hacia arriba.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Primera especie: contrapunto y cantus firmus</h2>
          <div style="margin-top:10px">${staffBox(0, "Primera especie: La4–Fa4 sobre Re3–Fa3")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("La sobre Re: 12.ª", "gold")}${pill("Fa sobre Fa: 8.ª", "green")}${pill("Movimiento contrario", "red")}</div>
        </div>`,
        staff: [{ staves: [
          { clef: "treble", events: [{ n: ["A4"], d: 4 }, { n: ["F4"], d: 4 }], stem: "up" },
          { clef: "bass", events: [{ n: ["D3"], d: 4 }, { n: ["F3"], d: 4 }], stem: "down" }
        ], barLabels: ["1", "2"] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, beat: 0.5, vel: 0.45 }]
      },
      {
        id: "m10l1-05",
        caption: "El Manual conserva las especies de Fux, pero insiste: el contrapunto severo enseña a escribir melodías que interactúan. 1.ª: dos líneas; 2.ª–3.ª: disonancias melódicas; 4.ª: armónicas; 5.ª: síntesis.",
        narrate: "El nombre y el orden de las especies vienen de Fux, pero el Manual insiste en que el contrapunto severo es un medio para aprender a escribir melodías que interactúan. La primera especie enseña a pensar dos líneas a la vez; la segunda y la tercera añaden las disonancias melódicas; la cuarta, las disonancias armónicas; y la quinta es la síntesis. Es un taller, no un tratado cerrado, que dialoga con Astor y Victoria en el módulo ocho.",
        html: `<div class="cap-kicker">Un taller, no un tratado cerrado</div>
          <h2 class="cap-h2">Qué enseña cada especie</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("1.ª: dos líneas a la vez", "Pensar el contrapunto y el cantus firmus como melodías simultáneas.", "gold", 0)}
            ${card("2.ª y 3.ª: disonancias melódicas", "Nota de paso, floreo y cambiata en partes débiles.", "green", 1)}
            ${card("4.ª: disonancias armónicas", "La síncopa y el retardo: preparación, choque y resolución.", "gold", 2)}
            ${card("5.ª: síntesis", "El contrapunto florido reúne todas las anteriores.", "red", 3)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Manual: cinco especies, Palestrina", "gold")}${pill("Astor: modelos 1:1, 2:1, 4:1 y retardos, Victoria", "green")}</div>`
      },
      {
        id: "m10l1-06",
        caption: "Resumen: contrapunto severo, cinco especies, consonancias perfectas e imperfectas, disonancias condicionales, y melodías cantables, fluidas e interesantes.",
        narrate: "En resumen: el contrapunto severo entrena el oído melódico y la independencia de las voces dentro del estilo de Palestrina. Cinco especies: redondas, blancas, negras, síncopas y contrapunto florido. Perfectas son unísono, quinta y octava; imperfectas, terceras y sextas; y la cuarta justa, el tritono y la quinta aumentada son disonancias condicionales a dos voces. Toda melodía debe ser cantable, fluida e interesante.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">El punto de partida</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Cinco especies", "Redondas, blancas, negras, síncopas y contrapunto florido.", "gold", 0)}
            ${card("Consonancias", "Perfectas: 1, 5, 8. Imperfectas: 3, 6.", "green", 1)}
            ${card("Condicionales", "4.ª justa, tritono y 5.ª aumentada: a 2 voces son disonantes.", "red", 2)}
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M10L2 · Reglas comunes a las cinco especies                              */
  /* ---------------------------------------------------------------------- */
  C.m10l2 = {
    id: "m10l2", kicker: "Módulo 09",
    title: "Reglas comunes a las cinco especies",
    subtitle: "Voces y distancias, octavas y quintas paralelas, sucesivas e intermitentes, cruzamientos, unísonos, inicio y final y criterios positivos.",
    scenes: [
      {
        id: "m10l2-01",
        caption: "Voces: cantus, altus, tenor y bassus. Las voces adyacentes no deben separarse más de una oncena; excepcionalmente sí por una buena línea. El cruzamiento está permitido.",
        narrate: "Antes de entrar en cada especie, el Manual reúne las reglas comunes. Los contrapuntos se asignan a cuatro registros: cantus o soprano, altus o contralto, tenor y bassus o bajo. Las voces adyacentes no deben separarse más de una oncena, salvo excepcionalmente si se obtiene una buena línea; en estilo instrumental el máximo puede llegar a dos octavas. Y el cruzamiento de voces no solo está permitido: amplía el registro y redunda en independencia melódica.",
        html: `<div class="cap-kicker">Taller de contrapunto · Cápsula 02</div>
          <h1 class="cap-h1">Reglas comunes<br><em>a las cinco especies</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Prohibiciones y criterios positivos que valen en todas las especies.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Voces y distancia", "Cantus, altus, tenor y bassus. Voces adyacentes: hasta una oncena.", "gold", 2)}
            ${card("Cruzamiento", "Permitido: usa el registro completo y gana independencia.", "green", 3)}
          </div>`
      },
      {
        id: "m10l2-02",
        caption: "Octavas y quintas: paralelas (por movimiento directo) prohibidas; sucesivas (por movimiento contrario) permitidas si son eventuales; intermitentes reglamentadas por especie.",
        narrate: "El Manual distingue tres fenómenos que suelen confundirse. Las octavas y quintas paralelas repiten el intervalo por movimiento directo y están estrictamente prohibidas. Las sucesivas lo repiten por movimiento contrario: se permiten en el contrapunto severo si son eventuales. Las intermitentes vuelven a formar el intervalo después de que una voz pasó por otras notas, y se reglamentan especie por especie. La octava incluye unísono y quince; la quinta, cinco y doce.",
        html: `<div class="cap-kicker">Tres fenómenos, tres nombres</div>
          <h2 class="cap-h2">Octavas y quintas</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Paralelas", "Repiten 8.ª o 5.ª por movimiento <strong>directo</strong>.<br>Prohibidas.", "red", 0)}
            ${card("Sucesivas", "Repiten el intervalo por movimiento <strong>contrario</strong>. Permitidas si son eventuales.", "gold", 1)}
            ${card("Intermitentes", "Vuelven al intervalo tras otras notas. Reglamentadas por especie.", "green", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">La formación de 8.ª o 5.ª por movimiento directo está prohibida en todas las especies: su pobreza armónica queda más en evidencia.</p>`
      },
      {
        id: "m10l2-03",
        caption: "Inicio y final: consonancia perfecta. Contrapunto inferior: solo unísono u octava. Si termina en 8.ª o unísono, la penúltima nota es la sensible (salvo en frigio). Evita saltos simultáneos y unísonos por directo.",
        narrate: "La primera y la última nota del contrapunto deben formar consonancia perfecta con el cantus firmus. Si el contrapunto es superior: unísono, quinta u octava; si es inferior, solo unísono u octava, porque la quinta alteraría el modo. Cuando termina en unísono u octava, la penúltima nota debe ser la sensible del modo; en frigio no se usa, porque daría una segunda aumentada. Conviene evitar que cantus firmus y contrapunto salten a la vez en la misma dirección; si ocurre, ninguno debe superar la cuarta, salvo la octava. Los unísonos se evitan al formarse por movimiento directo.",
        html: `<div class="cap-kicker">Inicio y final</div>
          <h2 class="cap-h2">Entrar y llegar</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Primera y última nota</h3><p>Consonancia perfecta: superior 1, 5 u 8; inferior solo 1 u 8. Si termina en 8.ª o unísono: <strong>penúltima = sensible</strong> (salvo frigio: Fa → Mi).</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Saltos y unísonos</h3><p>Evita saltos simultáneos en la misma dirección; si ocurren, máximo una 4.ª (la 8.ª es válida). Unísonos: evita formarlos por directo.</p></div>
          </div>`
      },
      {
        id: "m10l2-04",
        caption: "Inicio y final en Re dórico: el contrapunto inferior empieza en octava (Sol3/Sol4) y termina en unísono Re4, alcanzado desde Do♯4 (sensible ficta) que sube un semitono mientras el cantus firmus baja Mi→Re.",
        narrate: "Escucha un contrapunto inferior en modo dórico sobre Re. Empieza en octava, Sol, y termina en unísono Re. La penúltima nota es Do sostenido, sensible ficta que no se escribe en la armadura: sube un semitono mientras el cantus firmus desciende de Mi a Re. Observa que el contrapunto inferior solo usa unísono y octava en los extremos.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Contrapunto inferior en modo dórico</h2>
          <div style="margin-top:10px">${staffBox(0, "Inicio y final: Sol3–La3–Do♯4–Re4 bajo Sol4–Fa4–Mi4–Re4")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Inicio: octava Sol", "gold")}${pill("Do♯: sensible ficta", "red")}${pill("Final: unísono Re", "green")}</div>
        </div>`,
        staff: [{ staves: [
          { clef: "treble", events: [{ n: ["G4"], d: 4 }, { n: ["F4"], d: 4 }, { n: ["E4"], d: 4 }, { n: ["D4"], d: 4 }], stem: "up" },
          { clef: "bass", events: [{ n: ["G3"], d: 4 }, { n: ["A3"], d: 4 }, { n: ["C#4"], d: 4 }, { n: ["D4"], d: 4 }], stem: "down" }
        ], barLabels: ["1", "2", "3", "4"] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, beat: 0.4, vel: 0.44 }]
      },
      {
        id: "m10l2-05",
        caption: "Criterios positivos: movimiento contrario; línea por grado conjunto; gran salto y cruzamiento; clímax único (o anticlímax inferior); clímax gradual. Evita repetir la nota límite.",
        narrate: "Cumplir las reglas no basta. El Manual propone cinco criterios positivos. Movimiento contrario, sobre todo donde el cantus firmus salta. Tramos de grado conjunto que tracen una gran línea ascendente o descendente. Un gran salto con cruzamiento para dar vuelo melódico. Un clímax alcanzado una sola vez, preferentemente en el segundo tercio, o un anticlímax en el contrapunto inferior. Y el clímax gradual, una progresión de clímax cada vez más intensos. Evita, en cambio, repetir una y otra vez la nota límite.",
        html: `<div class="cap-kicker">Criterios positivos de realización</div>
          <h2 class="cap-h2">Más allá de las reglas</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Contrario y grado conjunto", "Independencia entre las voces; grandes líneas por grados.", "gold", 0)}
            ${card("Gran salto y cruzamiento", "3.ª, 6.ª ascendente u 8.ª: vuelo melódico y expresividad.", "green", 1)}
            ${card("Clímax único", "Una sola vez, hacia el segundo tercio; inferior: anticlímax.", "red", 2)}
            ${card("Clímax gradual", "Una progresión de clímax cada vez más intensos.", "gold", 3)}
            ${card("Repetición límite", "Evita acceder repetidamente a la misma nota extrema.", "red", 4)}
          </div>`
      },
      {
        id: "m10l2-06",
        caption: "Resumen: adyacentes hasta una oncena; paralelas prohibidas, sucesivas eventuales, intermitentes por especie; inicio y final en consonancia perfecta; cruzamientos permitidos; clímax único y gradual.",
        narrate: "En resumen: las voces adyacentes no se separan más de una oncena. Las octavas y quintas paralelas están prohibidas; las sucesivas se permiten si son eventuales; las intermitentes las regula cada especie. Inicio y final en consonancia perfecta, con sensible en la penúltima nota cuando se termina en octava o unísono. El cruzamiento está permitido, y los criterios positivos piden movimiento contrario, buenas líneas, un clímax único o gradual y no abusar de la nota límite.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Lo común a todas las especies</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Distancia y cruce", "Adyacentes ≤ oncena; el cruzamiento es válido.", "gold", 0)}
            ${card("5.ª y 8.ª", "Paralelas prohibidas; sucesivas eventuales; intermitentes según especie.", "red", 1)}
            ${card("Extremos y clímax", "Inicio y final perfectos; clímax único o gradual; evita la nota límite.", "green", 2)}
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M10L3 · La línea melódica: saltos, compensación, varietas, modos, ficta  */
  /* ---------------------------------------------------------------------- */
  C.m10l3 = {
    id: "m10l3", kicker: "Módulo 09",
    title: "La línea melódica: saltos, compensación, varietas, modos y ficta",
    subtitle: "Intervalos que puede cantar una voz, compensación de saltos, varietas, modos naturales y transportados, y música ficta.",
    scenes: [
      {
        id: "m10l3-01",
        caption: "Saltos permitidos: 3.ª M/m, 4.ª y 5.ª justas, 6.ª menor ascendente y 8.ª justa. Excluidos: aumentados y disminuidos (tritono), la mayoría de 6.ª, 7.ª y >8.ª.",
        narrate: "El contrapunto severo es, ante todo, un arte de la melodía. El movimiento procede principalmente por grados conjuntos para garantizar la continuidad, pero el empleo dosificado de saltos es indispensable para ganar variedad y expresividad. Se permiten terceras mayores y menores, cuartas y quintas justas, la sexta menor ascendente y la octava justa. Quedan excluidos los intervalos aumentados y disminuidos, incluido el tritono, la mayor parte de las sextas, todas las séptimas y los intervalos superiores a la octava.",
        html: `<div class="cap-kicker">Taller de contrapunto · Cápsula 03</div>
          <h1 class="cap-h1">La línea melódica:<br><em>saltos y compensación</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Grado conjunto como textura; el salto, dosificado, como recurso expresivo.</p>
          <div class="cap-row center" style="margin-top:14px">${pill("3.ª M/m", "gold")}${pill("4.ª J", "green")}${pill("5.ª J", "gold")}${pill("6.ª menor ↑", "green")}${pill("8.ª J", "red")}</div>
          <div class="cap-row center" style="margin-top:8px">${pill("Prohibidos: tritono · sextas mayores · 7.ª · >8.ª", "red")}</div>`
      },
      {
        id: "m10l3-02",
        caption: "Compensación rigurosa: el salto Re4→La4 (5.ª) queda rodeado por Mi→Re antes y La→Sol después, grados conjuntos en sentido contrario. La línea termina en Re.",
        narrate: "Compensar un salto es precederlo y continuarlo con movimiento en sentido contrario. La forma rigurosa rodea el salto de grados conjuntos por delante y por detrás. Escucha esta línea en blancas: Fa, Mi, Re, La, Sol, Fa, Mi, Re. El salto Re a La, una quinta justa ascendente, está compensado antes por Mi a Re y después por La a Sol, ambos por grado conjunto descendente. La línea termina en la finalis Re.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Compensación rigurosa de una quinta</h2>
          <div style="margin-top:10px">${staffBox(0, "Línea en blancas: Fa–Mi–Re–La–Sol–Fa–Mi–Re")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Antes: Mi → Re", "gold")}${pill("Salto: Re ↑ La", "red")}${pill("Después: La → Sol", "green")}</div>
        </div>`,
        staff: [{ clef: "treble", key: 0, time: [4, 4], barLabels: ["1", "2", "3", "4"], events: [
          { n: ["F4"], d: 2 }, { n: ["E4"], d: 2 }, { n: ["D4"], d: 2 }, { n: ["A4"], d: 2 },
          { n: ["G4"], d: 2 }, { n: ["F4"], d: 2 }, { n: ["E4"], d: 2 }, { n: ["D4"], d: 2 }
        ] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, beat: 0.3, vel: 0.44 }]
      },
      {
        id: "m10l3-03",
        caption: "La compensación es más rigurosa cuanto más breves son los valores: 6.ª y 8.ª por delante y por detrás; 3.ª, 4.ª y 5.ª admiten flexibilidad. Saltos compuestos: 3+3, 4+3, 5+4; máximo dos saltos en la misma dirección.",
        narrate: "La compensación debe ser tanto más rigurosa cuanto más breves sean los valores. Un salto de sexta u octava conviene compensarlo rigurosamente por delante y por detrás; los de tercera, cuarta o quinta admiten más flexibilidad. La excepción son los saltos compuestos: dos saltos sucesivos en la misma dirección que forman un salto permitido, como dos terceras, o cuarta y tercera, o quinta y cuarta. En estilo palestriniano el salto más estrecho suele ir debajo del más amplio. Y nunca tres saltos sucesivos en la misma dirección.",
        html: `<div class="cap-kicker">Compensación y saltos compuestos</div>
          <h2 class="cap-h2">Cuánto rigor y cuántos saltos</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("3.ª, 4.ª, 5.ª", "Compensación flexible: un extremo riguroso basta.", "gold", 0)}
            ${card("6.ª u 8.ª", "Compensación rigurosa por delante y por detrás.", "red", 1)}
            ${card("Saltos compuestos", "5.ª compuesta = 3+3; 6.ª = 4+3; 8.ª = 5+4. El salto estrecho, debajo.", "green", 2)}
            ${card("Límite", "Máximo dos saltos en la misma dirección; nunca tres.", "gold", 3)}
          </div>`
      },
      {
        id: "m10l3-04",
        caption: "Varietas: el contrapunto no debe estancarse repitiendo notas ni realizar secuencias o progresiones melódicas. Sol–La–Si durante tres compases y dos progresiones es insatisfactorio.",
        narrate: "La varietas, enunciada por Tinctoris, es uno de los valores estéticos de la polifonía vocal clásica. En el contrapunto severo se concreta en dos criterios: el contrapunto no debe estancarse repitiendo una o varias notas, y están prohibidas las secuencias o progresiones melódicas, es decir, repetir un modelo a distintas alturas. Un contrapunto que se queda en Sol, La, Si durante tres compases y luego encadena dos progresiones es insatisfactorio aunque cumpla las demás reglas.",
        html: `<div class="cap-kicker">Varietas</div>
          <h2 class="cap-h2">No estancarse ni repetir modelos</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>No estancarse</h3><p>Repetir una o varias notas durante varios compases agota la línea.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Sin secuencias</h3><p>Prohibido repetir un modelo melódico a distintas alturas (progresiones).</p></div>
          </div>
          <p class="cap-text cap-anim" style="--i:2;margin-top:10px">La melodía debe ganar <strong>variedad e interés</strong> sin caer en el amaneramiento.</p>`
      },
      {
        id: "m10l3-05",
        caption: "Seis modos naturales (Re, Mi, Fa, Sol, La, Do) y seis transportados a la cuarta con Si♭. En la práctica: Sol dórico, Fa jónico (muy usado) y Re eólico.",
        narrate: "El sistema modal renacentista contemplaba seis modos naturales sin armadura: dórico o de Re, frigio o de Mi, lidio o de Fa, mixolidio o de Sol, eólico o de La y jónico o de Do. Otros seis se obtenían transportándolos una cuarta superior, con la armadura de un bemol. En la práctica solo se usaron algunos: Sol dórico, Fa jónico, que era muy utilizado aunque la teoría lo llamaba Fa lidio, y Re eólico.",
        html: `<div class="cap-kicker">Modos naturales y transportados</div>
          <h2 class="cap-h2">Del sistema a la práctica</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Seis naturales", "Dórico (Re), frigio (Mi), lidio (Fa), mixolidio (Sol), eólico (La), jónico (Do).", "gold", 0)}
            ${card("Seis transportados", "A la cuarta superior, con armadura de Si♭.", "green", 1)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Sol dórico (♭)", "gold")}${pill("Fa jónico (♭): muy usado", "green")}${pill("Re eólico (♭)", "red")}</div>`
      },
      {
        id: "m10l3-06",
        caption: "Música ficta: sostenidos para sensibles artificiales (Do♯, Fa♯, Sol♯) y acordes finales mayores; bemoles (Si♭, Mi♭) contra el tritono. Fa♯4 sobre La3 → Sol4 sobre Sol3 en Sol dórico.",
        narrate: "El sistema modal admitía alteraciones accidentales con funciones precisas. Sostenidos para obtener sensibles artificiales: Do sostenido en Re, Fa sostenido en Sol y Sol sostenido en La; también para acordes finales mayores. El bemol de Si, y a veces de Mi, evita tritonos. La mayor parte no se escribía: los cantores la aplicaban según reglas de tradición oral, la música ficta. Escucha a Fa sostenido, sensible artificial de Sol dórico: forma sexta mayor sobre La y resuelve subiendo por semitono a Sol, sobre Sol.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Sensible artificial: Fa♯ → Sol</h2>
          <div style="margin-top:10px">${staffBox(0, "Música ficta en Sol dórico: Fa♯4 sobre La3 → Sol4 sobre Sol3")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Sensibles: Do♯, Fa♯, Sol♯", "gold")}${pill("Finales mayores", "green")}${pill("Si♭ contra el tritono", "red")}</div>
        </div>`,
        staff: [{ staves: [
          { clef: "treble", events: [{ n: ["F#4"], d: 4 }, { n: ["G4"], d: 4 }], stem: "up" },
          { clef: "bass", events: [{ n: ["A3"], d: 4 }, { n: ["G3"], d: 4 }], stem: "down" }
        ], barLabels: ["1", "2"] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, beat: 0.5, vel: 0.45 }]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M10L4 · Primera especie: nota contra nota en redondas                    */
  /* ---------------------------------------------------------------------- */
  C.m10l4 = {
    id: "m10l4", kicker: "Módulo 09",
    title: "Primera especie: nota contra nota en redondas",
    subtitle: "Solo consonancias, unísonos en el borde, contraposición, alternancia de terceras y sextas y la cláusula final.",
    scenes: [
      {
        id: "m10l4-01",
        caption: "Primera especie: una redonda contra cada redonda. Solo consonancias; unísonos solo en la primera y última nota; sin abusar de terceras o sextas paralelas; repetir nota, excepcional.",
        narrate: "La primera especie es el ejercicio fundacional: una redonda contra cada redonda del cantus firmus. Solo hay consonancias, así que toda la atención se concentra en la línea melódica y en la relación entre las dos voces. Los unísonos solo pueden producirse en la primera y la última nota. No conviene mantener demasiado tiempo terceras o sextas paralelas, para no destruir la independencia. Excepcionalmente se puede repetir una nota.",
        html: `<div class="cap-kicker">Taller de contrapunto · Cápsula 04</div>
          <h1 class="cap-h1">Primera especie:<br><em>nota contra nota</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Dos melodías simultáneas en redondas: solo consonancias y una línea que se canta.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Solo consonancias", "Sin notas de paso ni floreos: 3.ª, 6.ª, 5.ª, 8.ª o unísono.", "gold", 2)}
            ${card("Unísonos en los bordes", "Solo en la primera y la última nota; la nota repetida es excepcional.", "green", 3)}
          </div>`
      },
      {
        id: "m10l4-02",
        caption: "Contraposición: movimiento contrario por grado conjunto que enlaza dos terceras. No es obligatorio en todos los compases, pero ayuda donde el cantus firmus salta.",
        narrate: "Un caso especialmente recomendable de movimiento contrario es la contraposición: el movimiento contrario por grado conjunto que enlaza dos terceras. Por ejemplo, si el cantus firmus hace Do, La y el contrapunto realiza el movimiento contrario por grados, pasando de una tercera a otra. Es una pequeña joya de independencia y equilibrio. En general, el movimiento contrario no es obligatorio en todos los compases, pero ayuda a tomar decisiones sobre todo donde el cantus firmus salta.",
        html: `<div class="cap-kicker">Contraposición</div>
          <h2 class="cap-h2">Dos terceras en movimiento contrario</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Qué es</h3><p>Movimiento contrario <strong>por grado conjunto</strong> que enlaza dos terceras entre sí.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Cuándo</h3><p>No en todos los compases, pero sí sobre todo donde el cantus firmus salta.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Independencia y equilibrio", "gold")}${pill("Sensible en la penúltima nota", "red")}${pill("Inicio y final: consonancia perfecta", "green")}</div>`
      },
      {
        id: "m10l4-03",
        caption: "Primera especie en Re dórico (8 compases): CF Re–Fa–Mi–Re–Sol–Fa–Mi–Re; contrapunto La3–La4–Sol4–Fa4–D4–La3–Do♯4–Re4. Verticales: 5.ª, 3.ª, 3.ª, 3.ª, 5.ª, 3.ª, 6.ª, 8.ª.",
        narrate: "Escucha la primera especie completa en Re dórico, dividida en dos pentagramas. El cantus firmus hace Re, Fa, Mi, Re, Sol, Fa, Mi, Re. El contrapunto empieza en La3, salta a La4, y desciende por grados hasta Re4, alternando terceras y sextas con el cantus firmus. La cláusula final es Do sostenido contra Mi, que resuelve en Re contra Re: la sensible sube por semitono mientras el cantus firmus baja por grado conjunto, con movimiento contrario hacia la octava.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Primera especie sobre cantus firmus en Re dórico</h2>
          <div style="margin-top:10px">${staffBox(0, "Compases 1–4: La3–La4–Sol4–Fa4")}${staffBox(1, "Compases 5–8: Re4–La3–Do♯4–Re4")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Compases 1–4: 5.ª, 3.ª, 3.ª, 3.ª", "gold")}${pill("Compases 5–8: 5.ª, 3.ª, 6.ª, 8.ª", "green")}${pill("Cláusula: Do♯ ↑ Re / Mi ↓ Re", "red")}</div>
        </div>`,
        staff: [
          { staves: [
            { clef: "treble", events: [{ n: ["A3"], d: 4 }, { n: ["A4"], d: 4 }, { n: ["G4"], d: 4 }, { n: ["F4"], d: 4 }], stem: "up" },
            { clef: "bass", events: [{ n: ["D3"], d: 4 }, { n: ["F3"], d: 4 }, { n: ["E3"], d: 4 }, { n: ["D3"], d: 4 }], stem: "down" }
          ], barLabels: ["1", "2", "3", "4"] },
          { staves: [
            { clef: "treble", events: [{ n: ["D4"], d: 4 }, { n: ["A3"], d: 4 }, { n: ["C#4"], d: 4 }, { n: ["D4"], d: 4 }], stem: "up" },
            { clef: "bass", events: [{ n: ["G3"], d: 4 }, { n: ["F3"], d: 4 }, { n: ["E3"], d: 4 }, { n: ["D3"], d: 4 }], stem: "down" }
          ], barLabels: ["5", "6", "7", "8"] }
        ],
        cues: [
          { at: 1.8, kind: "staff", slot: 0, beat: 0.42, vel: 0.44 },
          { at: 9.5, kind: "staff", slot: 1, beat: 0.42, vel: 0.44 }
        ]
      },
      {
        id: "m10l4-04",
        caption: "Terceras y sextas: los intervalos más ricos; no mantenerlas en paralelo demasiado tiempo. Alternar 3.ª y 6.ª por grados conjuntos suaviza los saltos del cantus firmus.",
        narrate: "Las terceras y las sextas son los intervalos consonantes más ricos, y por eso conviene favorecer su uso. Sin embargo, mantener un movimiento paralelo de terceras o sextas acabaría con la independencia de las voces. Uno de sus mejores empleos consiste en construir líneas por grados conjuntos que compensen los saltos del cantus firmus alternando terceras y sextas. Así, cuando el cantus firmus salta, el contrapunto suaviza el salto cambiando el tipo de consonancia imperfecta.",
        html: `<div class="cap-kicker">Terceras y sextas</div>
          <h2 class="cap-h2">Alternar para suavizar</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Riqueza</h3><p>Terceras y sextas son los intervalos consonantes más ricos: favorece su uso.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Alternancia</h3><p>No abuses de las paralelas; alterna 3.ª y 6.ª por grados conjuntos cuando el cantus firmus salta.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Movimiento contrario", "gold")}${pill("Grado conjunto", "green")}${pill("Sin estancarse en paralelas", "red")}</div>`
      },
      {
        id: "m10l4-05",
        caption: "Cómo construirla: escribe el CF y sus saltos; decide tu clímax; empieza y termina en consonancia perfecta; alterna 3.ª y 6.ª por grado; revisa saltos y paralelas; canta solo y con el CF.",
        narrate: "Para construir una primera especie, escribe el cantus firmus en redondas y marca sus saltos. Decide el clímax de tu contrapunto: una nota aguda, una sola vez, hacia el segundo tercio. Empieza y termina en consonancia perfecta, con la sensible en el penúltimo compás. Recorre las notas intermedias alternando terceras y sextas, preferentemente por grado conjunto y en movimiento contrario. Revisa que no haya quintas ni octavas, ni directas, y que cada salto esté compensado. Después, canta tu contrapunto solo y con el cantus firmus.",
        html: `<div class="cap-kicker">Método de trabajo</div>
          <h2 class="cap-h2">Seis pasos</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("1 · CF y saltos", "Copia el cantus firmus y marca sus saltos.", "gold", 0)}
            ${card("2 · Clímax", "Una nota aguda, una sola vez, hacia el segundo tercio.", "green", 1)}
            ${card("3 · Extremos", "Inicio y final en consonancia perfecta; sensible penúltima.", "red", 2)}
            ${card("4 · Interiores", "Alterna 3.ª y 6.ª por grado conjunto y en movimiento contrario.", "gold", 3)}
            ${card("5 · Revisa", "Sin 5.ª/8.ª directas o paralelas; saltos compensados.", "green", 4)}
            ${card("6 · Canta", "Primero el contrapunto solo; después con el CF.", "red", 5)}
          </div>`
      },
      {
        id: "m10l4-06",
        caption: "Manual y Astor: cinco especies frente a modelos 1:1, 2:1, 4:1 y retardos; Palestrina frente a Victoria; unísonos solo en extremos o con reglas; el Manual prohíbe estrictamente las directas.",
        narrate: "El Manual y Astor comparten la esencia, pero difieren en la organización y el rigor. El Manual sigue las cinco especies de Fux y toma a Palestrina como referencia; Astor trabaja modelos uno a uno, dos a uno, cuatro a uno y retardos, con Victoria. En primera especie, el Manual solo admite unísonos en los extremos y prohíbe estrictamente las octavas directas; Astor las admite entre voces extremas si la voz superior llega por grado conjunto. Cuando practiques, elige un método y sé coherente con él.",
        html: `<div class="cap-kicker">Dos métodos, una esencia</div>
          <h2 class="cap-h2">Manual y Astor</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Manual · Palestrina</h3><p>Cinco especies. Unísonos solo en la primera y última nota. <strong>Directas prohibidas</strong> en general. Repetir nota, excepcional.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Astor · Victoria</h3><p>Modelos 1:1, 2:1, 4:1 y retardos. Unísono con reglas; la 8.ª directa entre extremos se admite si una voz, sobre todo la superior, llega por grado conjunto.</p></div>
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M10L5 · Segunda especie: las blancas y la nota de paso                   */
  /* ---------------------------------------------------------------------- */
  C.m10l5 = {
    id: "m10l5", kicker: "Módulo 09",
    title: "Segunda especie: las blancas y la nota de paso",
    subtitle: "Dos notas contra cada redonda: consonancias en la parte fuerte, notas de paso en la débil, errores típicos y criterios de fluidez.",
    scenes: [
      {
        id: "m10l5-01",
        caption: "Segunda especie: dos blancas contra cada redonda. El arsis (1.ª blanca) siempre consonante; la thesis (2.ª) consonante o disonante, pero solo como nota de paso. Unísonos en extremos o thesis.",
        narrate: "Con la segunda especie aparece el movimiento: dos blancas contra cada redonda del cantus firmus. La primera mitad del compás, el arsis, debe ser siempre consonante. La segunda, la thesis, puede ser consonante o disonante, pero la disonancia solo se admite como nota de paso. Los unísonos pueden usarse en el primer y último compás; en el resto no aparecen en el arsis, pero sí en la thesis. También se puede iniciar en la thesis, dejando un silencio en el arsis, u optar por una redonda en el compás de la sensible.",
        html: `<div class="cap-kicker">Taller de contrapunto · Cápsula 05</div>
          <h1 class="cap-h1">Segunda especie:<br><em>blancas y nota de paso</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Dos blancas contra cada redonda: el arsis es consonante; la thesis admite la nota de paso.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Arsis · 1.ª blanca", "Siempre <strong>consonancia</strong> con el cantus firmus.", "gold", 2)}
            ${card("Thesis · 2.ª blanca", "Consonancia o disonancia, pero la disonancia <strong>solo como nota de paso</strong>.", "green", 3)}
          </div>`
      },
      {
        id: "m10l5-02",
        caption: "Segunda especie en Re dórico: La4–Sol4 | Fa4–La4 | Si4–Sol4 | Fa4–Re4. Arsis: La (5.ª), Fa (8.ª), Si (5.ª), Fa (3.ª). Única disonancia: Sol4, nota de paso entre La4 y Fa4.",
        narrate: "Escucha una segunda especie en Re dórico: dos blancas contra cada redonda. En el primer compás, La y Sol; el La es quinta sobre Re, consonante, y el Sol es una cuarta sobre Re, una disonancia que funciona como nota de paso descendente entre La y Fa. Después Fa y La, Si y Sol, Fa y Re. Todas las primeras blancas de cada compás son consonantes, y la línea termina en la finalis Re. No hay floreos.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Segunda especie en Re dórico</h2>
          <div style="margin-top:10px">${staffBox(0, "Dos blancas contra cada redonda sobre Re–Fa–Mi–Re")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Arsis: 5.ª, 8.ª, 5.ª, 3.ª", "gold")}${pill("Sol: nota de paso", "red")}${pill("Final: Re", "green")}</div>
        </div>`,
        staff: [{ staves: [
          { clef: "treble", events: [{ n: ["A4"], d: 2 }, { n: ["G4"], d: 2 }, { n: ["F4"], d: 2 }, { n: ["A4"], d: 2 }, { n: ["B4"], d: 2 }, { n: ["G4"], d: 2 }, { n: ["F4"], d: 2 }, { n: ["D4"], d: 2 }], stem: "up" },
          { clef: "bass", events: [{ n: ["D3"], d: 4 }, { n: ["F3"], d: 4 }, { n: ["E3"], d: 4 }, { n: ["D3"], d: 4 }], stem: "down" }
        ], barLabels: ["1", "2", "3", "4"] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, beat: 0.34, vel: 0.44 }]
      },
      {
        id: "m10l5-03",
        caption: "Nota de paso: disonancia que enlaza por grado conjunto dos consonancias a distancia de 3.ª; solo en parte débil. Errores: paso en arsis, floreo (no cabe aquí) y alcanzar o abandonar la disonancia por salto.",
        narrate: "La nota de paso es una disonancia que enlaza por grado conjunto dos consonancias a distancia de tercera. En la segunda especie solo puede situarse en la fracción débil. Existe también la nota de paso consonante: cumple la misma función melódica, pero no es disonante. Los errores típicos son la nota de paso en la parte fuerte, el floreo, que no está permitido en esta especie, y alcanzar o abandonar la disonancia por salto: el paso debe alcanzarse y abandonarse por grado conjunto.",
        html: `<div class="cap-kicker">La nota de paso</div>
          <h2 class="cap-h2">Unir dos consonancias por grado</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Definición</h3><p>Disonancia que enlaza por grado conjunto dos consonancias a distancia de 3.ª. <strong>Solo en parte débil.</strong></p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Nota de paso consonante</h3><p>Cumple la función de paso, pero resulta consonante con el CF.</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>Errores típicos</h3><p>Paso en el arsis; floreo (pertenece a la 3.ª especie); llegar o salir de la disonancia por salto.</p></div>
          </div>`
      },
      {
        id: "m10l5-04",
        caption: "Criterios positivos: cambiar de dirección tras el salto; puentes de segundas; cambio de registro mediante saltos compensados (especialmente la octava). Evita líneas discontinuas.",
        narrate: "El Manual propone tres criterios para que las blancas no se vuelvan monótonas ni discontinuas. Cambiar de dirección melódica después de un salto. Formar puentes de segundas: los saltos dan dirección y continuidad cuando se integran entre movimientos de segunda. Y usar el cambio de registro, sobre todo mediante el salto de octava, para pasar del registro grave al medio de forma instantánea y expresiva, siempre que esté bien compensado. Evita las líneas en las que los saltos se intercalan libremente entre segundas.",
        html: `<div class="cap-kicker">Fluidez de las blancas</div>
          <h2 class="cap-h2">Criterios positivos</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Cambiar de dirección", "Después de un salto, cambia el sentido de la línea.", "gold", 0)}
            ${card("Puentes de segundas", "Saltos integrados entre movimientos de segunda impulsan la línea.", "green", 1)}
            ${card("Cambio de registro", "La 8.ª permite saltar del registro grave al medio si está compensada.", "red", 2)}
          </div>`
      },
      {
        id: "m10l5-05",
        caption: "Nota de paso consonante: sobre Sol3–Fa3, la voz canta Re4–Mi4 | Fa4–La4. Re (5.ª), Mi (6.ª) y Fa (8.ª) son consonantes: Mi cumple función de paso sin ser disonancia.",
        narrate: "Escucha un ejemplo de nota de paso consonante. El cantus firmus hace Sol y Fa en redondas. La voz superior canta Re, Mi, Fa, La en blancas. En el primer compás, Re es quinta y Mi es sexta: las dos consonantes. La línea asciende por grados de Re a Fa, y Mi cumple la función melódica de nota de paso entre Re y Fa, aunque no es disonante con el Sol del cantus firmus. Es una nota de paso consonante.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Nota de paso consonante</h2>
          <div style="margin-top:10px">${staffBox(0, "Re4–Mi4 sobre Sol3 y Fa4–La4 sobre Fa3")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Re: 5.ª", "gold")}${pill("Mi: 6.ª, paso consonante", "green")}${pill("Fa: 8.ª", "red")}</div>
        </div>`,
        staff: [{ staves: [
          { clef: "treble", events: [{ n: ["D4"], d: 2 }, { n: ["E4"], d: 2 }, { n: ["F4"], d: 2 }, { n: ["A4"], d: 2 }], stem: "up" },
          { clef: "bass", events: [{ n: ["G3"], d: 4 }, { n: ["F3"], d: 4 }], stem: "down" }
        ], barLabels: ["1", "2"] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, beat: 0.42, vel: 0.44 }]
      },
      {
        id: "m10l5-06",
        caption: "Checklist de la 2.ª especie: arsis consonante; disonancia en thesis solo como paso entre consonancias y saliendo por grado; sin floreo; intermitentes no continuas; nunca salto hacia o desde la disonancia.",
        narrate: "Antes de dar por buena una segunda especie, comprueba cinco cosas: que todas las primeras blancas de cada compás son consonantes; que toda disonancia en la segunda blanca es un grado conjunto entre dos consonancias y se abandona por grado conjunto; que no has escrito ningún floreo; que las octavas y quintas intermitentes no son continuas; y que las disonancias nunca se alcanzan ni se abandonan por salto.",
        html: `<div class="cap-kicker">Revisión</div>
          <h2 class="cap-h2">Checklist de la segunda especie</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Arsis y thesis</h3><p>1. Arsis siempre consonante.<br>2. Disonancia en thesis: solo paso entre consonancias, alcanzado y abandonado por grado.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Errores y paralelas</h3><p>3. Sin floreos.<br>4. Intermitentes no continuas.<br>5. Nunca salto hacia o desde una disonancia.</p></div>
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M10L6 · Tercera especie: negras, floreo y cambiata                       */
  /* ---------------------------------------------------------------------- */
  C.m10l6 = {
    id: "m10l6", kicker: "Módulo 09",
    title: "Tercera especie: negras, floreo y cambiata",
    subtitle: "Cuatro notas contra cada redonda: consonancias en las negras 1 y 3, y en las débiles nota de paso, floreo o cambiata.",
    scenes: [
      {
        id: "m10l6-01",
        caption: "Tercera especie: cuatro negras contra cada redonda. Negras 1 y 3 (fuertes) consonantes; negras 2 y 4 (débiles) consonantes o disonantes (paso, floreo, cambiata).",
        narrate: "La tercera especie es la de las negras: cuatro notas contra cada redonda. Las negras primera y tercera del compás son fuertes y deben ser consonancias; las negras segunda y cuarta son débiles y pueden ser consonantes o disonantes. La disonancia adopta tres fórmulas: nota de paso, floreo y cambiata. Esta especie exige más control sobre los saltos porque la marcha de negras es muy vulnerable a la discontinuidad.",
        html: `<div class="cap-kicker">Taller de contrapunto · Cápsula 06</div>
          <h1 class="cap-h1">Tercera especie:<br><em>negras, floreo y cambiata</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">Cuatro negras contra cada redonda: fuertes consonantes, débiles con paso, floreo o cambiata.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Negras 1 y 3 · fuertes", "Siempre <strong>consonancias</strong> con el cantus firmus.", "gold", 2)}
            ${card("Negras 2 y 4 · débiles", "Consonantes o disonantes: <strong>paso, floreo o cambiata</strong>.", "green", 3)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Unísonos: en extremos; no en la 1.ª negra del resto", "red")}${pill("Puede iniciar en cualquier negra", "gold")}</div>`
      },
      {
        id: "m10l6-02",
        caption: "Tercera especie en Re dórico: La4–Sol4–Fa4–Mi4 | Re4–Mi4–Fa4–La4 | Sol4–La4–Si4–Do♯5 | Re5. Fuertes: La/Fa, Re/Fa, Sol/Si. Cláusula Do♯5→Re5.",
        narrate: "Escucha la tercera especie en Re dórico, dividida en dos pentagramas. En los dos primeros compases, el contrapunto hace La, Sol, Fa, Mi y Re, Mi, Fa, La. Las negras fuertes, La y Fa en el primer compás, Re y Fa en el segundo, son todas consonantes; las débiles son notas de paso. En los compases tercero y cuarto asciende por grados hasta Do sostenido y resuelve en Re. Fíjate también en el pequeño salto Fa a La, compensado por grados conjuntos.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Tercera especie sobre cantus firmus en Re dórico</h2>
          <div style="margin-top:10px">${staffBox(0, "Compases 1–2: La–Sol–Fa–Mi | Re–Mi–Fa–La")}${staffBox(1, "Compases 3–4: Sol–La–Si–Do♯ | Re")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Fuertes: La/Fa, Re/Fa, Sol/Si", "gold")}${pill("Débiles: paso", "green")}${pill("Do♯ ↑ Re: cláusula", "red")}</div>
        </div>`,
        staff: [
          { staves: [
            { clef: "treble", events: [{ n: ["A4"], d: 1 }, { n: ["G4"], d: 1 }, { n: ["F4"], d: 1 }, { n: ["E4"], d: 1 }, { n: ["D4"], d: 1 }, { n: ["E4"], d: 1 }, { n: ["F4"], d: 1 }, { n: ["A4"], d: 1 }], stem: "up" },
            { clef: "bass", events: [{ n: ["D3"], d: 4 }, { n: ["F3"], d: 4 }], stem: "down" }
          ], barLabels: ["1", "2"] },
          { staves: [
            { clef: "treble", events: [{ n: ["G4"], d: 1 }, { n: ["A4"], d: 1 }, { n: ["B4"], d: 1 }, { n: ["C#5"], d: 1 }, { n: ["D5"], d: 4 }], stem: "up" },
            { clef: "bass", events: [{ n: ["E3"], d: 4 }, { n: ["D3"], d: 4 }], stem: "down" }
          ], barLabels: ["3", "4"] }
        ],
        cues: [
          { at: 1.8, kind: "staff", slot: 0, beat: 0.36, vel: 0.44 },
          { at: 5.2, kind: "staff", slot: 1, beat: 0.36, vel: 0.44 }
        ]
      },
      {
        id: "m10l6-03",
        caption: "Disonancias en débiles: nota de paso; floreo inferior Fa–Mi–Fa (el más apreciado) o superior; cambiata del Manual: consonancia → grado descendente (disonancia) → salto de 3.ª descendente → grado ascendente.",
        narrate: "La nota de paso es la disonancia fundamental de la especie: enlaza por grado conjunto dos consonancias a distancia de tercera. El floreo es una disonancia que adorna por grado conjunto una consonancia inmóvil; el inferior es el más apreciado, y el superior es correcto pero menos valorado. La cambiata es una fórmula fija de cuatro notas: consonancia, grado conjunto descendente a la disonancia, salto de tercera descendente a otra consonancia y grado conjunto ascendente para cerrar. Astor la estudia ascendente; sigue la versión del tratado que uses.",
        html: `<div class="cap-kicker">Tres fórmulas</div>
          <h2 class="cap-h2">Paso, floreo y cambiata</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Nota de paso", "Disonancia que une por grado conjunto dos consonancias a distancia de 3.ª. En parte débil.", "gold", 0)}
            ${card("Floreo", "Adorna por grado conjunto una consonancia inmóvil: Fa–Mi–Fa o Fa–Sol–Fa. En parte débil.", "green", 1)}
            ${card("Cambiata", "Consonancia → grado ↓ a la disonancia → salto de 3.ª ↓ → grado ↑. Fórmula fija.", "red", 2)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Floreo inferior: el más apreciado", "gold")}${pill("Astor: cambiata ascendente", "green")}${pill("No estancar la línea con floreos", "red")}</div>`
      },
      {
        id: "m10l6-04",
        caption: "Errores típicos: nota de paso en negra fuerte (1 o 3), disonancia abandonada por salto —salvo la cambiata—, floreo que detiene la línea o no compensar un salto.",
        narrate: "Los errores típicos de la segunda especie siguen siendo errores aquí: la nota de paso en fracción fuerte, alcanzar o abandonar una disonancia por salto, salvo la cambiata, cuyo salto forma parte de la fórmula. Además, evita que los floreos detengan el contrapunto en lugar de embellecerlo o articularlo. Y recuerda que las negras primera y tercera de cada compás deben ser consonantes: es la primera comprobación que debes hacer.",
        html: `<div class="cap-kicker">Lo que delata el error</div>
          <h2 class="cap-h2">Revisar la marcha de negras</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card red cap-anim" style="--i:0"><h3>Disonancia mal situada</h3><p>Una disonancia en la negra 1 o 3 del compás. Las fuertes siempre son consonantes.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Salto desde la disonancia</h3><p>La disonancia se abandona por salto. Única excepción: el salto de la cambiata.</p></div>
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("No estancarse con floreos", "gold")}${pill("Compensar los saltos", "green")}${pill("Sin saltos compuestos", "red")}</div>`
      },
      {
        id: "m10l6-05",
        caption: "Saltos en negras: prohibidos los compuestos y los ascendentes desde negra fuerte; compensación estricta. Excepción: el salto de 3.ª de la cambiata. Son idiomáticos Mi–Do–Re–Mi o Sol–Mi–Fa–Sol.",
        narrate: "La marcha de negras es muy vulnerable a la discontinuidad, así que el control de los saltos es más riguroso. Están prohibidos los saltos compuestos y los saltos ascendentes desde negras fuertes. Los saltos deben compensarse estrictamente. La única excepción es la fórmula de cambiata: salto de tercera y grado conjunto en la misma dirección, con el salto situado por debajo del movimiento de segunda. Son idiomáticos saltos inferiores desde negra fuerte, como Mi, Do, Re, Mi. Resultan extraños los saltos compuestos, los que saltan desde negra fuerte y las fórmulas sin compensar.",
        html: `<div class="cap-kicker">Saltos en negras</div>
          <h2 class="cap-h2">Normas estrictas</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Prohibido", "Saltos compuestos; saltar ascendiendo desde negra fuerte (1.ª o 3.ª).", "red", 0)}
            ${card("Compensación estricta", "Salvo el salto de 3.ª de la cambiata, con el salto inferior al grado conjunto.", "gold", 1)}
            ${card("Idiomático", "Salto inferior desde negra fuerte: <strong>Mi–Do–Re–Mi</strong>, <strong>Sol–Mi–Fa–Sol</strong>.", "green", 2)}
            ${card("Extraño", "Saltos compuestos, saltar desde fuerte, compensar mal.", "red", 3)}
          </div>`
      },
      {
        id: "m10l6-06",
        caption: "Resumen: 4 negras contra redonda; negras 1 y 3 consonantes; 2 y 4 con paso, floreo o cambiata; cambiata = cons–paso↓–3.ª↓–grado↑; sin saltos compuestos ni ascendentes desde fuerte.",
        narrate: "En resumen: la tercera especie presenta cuatro negras o negras y una redonda final contra cada redonda. Las negras primera y tercera son consonantes; las débiles pueden ser nota de paso, floreo o cambiata. La cambiata del Manual es consonancia, paso descendente disonante, salto de tercera descendente consonante y grado ascendente. En las negras no se admiten saltos compuestos ni ascendentes desde negra fuerte, y la compensación es estricta.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Tercera especie en tres ideas</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Fuertes y débiles", "Negras 1 y 3 consonantes; 2 y 4 con paso, floreo o cambiata.", "gold", 0)}
            ${card("Cambiata", "Consonancia → paso ↓ → salto de 3.ª ↓ → grado ↑.", "green", 1)}
            ${card("Saltos", "Sin compuestos ni ascendentes desde fuerte; compensación estricta.", "red", 2)}
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M10L7 · Cuarta especie: síncopas, retardos y series                      */
  /* ---------------------------------------------------------------------- */
  C.m10l7 = {
    id: "m10l7", kicker: "Módulo 09",
    title: "Cuarta especie: síncopas, retardos y series",
    subtitle: "La síncopa de redonda: preparación consonante, choque en parte fuerte y resolución descendente por grado conjunto; retardos 7–6, 4–3 y 2–3.",
    scenes: [
      {
        id: "m10l7-01",
        caption: "Cuarta especie: síncopa de redonda. Inicia en parte débil tras silencio. La parte débil (preparación) es consonante; la fuerte es consonante o disonante (retardo). Solo resuelven en 3.ª o 6.ª: 7–6 y 4–3 superiores, 2–3 inferior.",
        narrate: "La cuarta especie introduce la disonancia armónica: la síncopa de redonda. El contrapunto comienza en la fracción débil del primer compás, con silencio en la parte fuerte. La primera fracción de cada síncopa, situada en parte débil, debe ser consonante. La segunda, situada en parte fuerte, puede ser consonante o disonante; si es disonante, debe resolver descendiendo por grado conjunto como retardo. Solo se admiten retardos que resuelvan en consonancias imperfectas: siete seis y cuatro tres en el contrapunto superior, y dos tres en el inferior.",
        html: `<div class="cap-kicker">Taller de contrapunto · Cápsula 07</div>
          <h1 class="cap-h1">Cuarta especie:<br><em>síncopas y retardos</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">La disonancia armónica: prepararse como consonancia, chocar en parte fuerte y resolver bajando.</p>
          <div class="cap-grid three" style="margin-top:14px">
            ${card("Parte débil", "Preparación: siempre <strong>consonante</strong>.", "gold", 2)}
            ${card("Parte fuerte", "Consonante o disonante: el <strong>retardo</strong>.", "red", 3)}
            ${card("Resolución", "Desciende por grado conjunto a una <strong>3.ª o 6.ª</strong>.", "green", 4)}
          </div>
          <div class="cap-row" style="margin-top:10px">${pill("Superior: 7–6 y 4–3", "gold")}${pill("Inferior: 2–3", "green")}${pill("Inicio: silencio de blanca", "red")}</div>`
      },
      {
        id: "m10l7-02",
        caption: "Mecánica del retardo: blanca en la parte débil (preparación) ligada a blanca en la parte fuerte siguiente (disonancia), que resuelve en la parte débil. Si la parte fuerte es consonante, es una síncopa consonante.",
        narrate: "En la escritura moderna, la síncopa se representa con dos figuras ligadas: una blanca en la segunda mitad del compás, ligada a otra blanca en la primera mitad del siguiente. La primera nota es la preparación y debe ser consonante. La segunda es el retardo, si el choque con el cantus firmus resulta disonante. A continuación, en la parte débil, la voz resuelve descendiendo por grado conjunto hasta una consonancia imperfecta. Si la segunda fracción resulta consonante, no hay obligación de resolver: es una síncopa consonante.",
        html: `<div class="cap-kicker">Mecánica del retardo</div>
          <h2 class="cap-h2">Preparación, suspensión, resolución</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Preparación", "La nota de la parte débil anterior es consonante.", "gold", 0)}
            ${card("Retardo", "La misma nota se prolonga ligada en parte fuerte y choca.", "red", 1)}
            ${card("Resolución", "Desciende por grado conjunto, en parte débil, a 3.ª o 6.ª.", "green", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Errores comunes: preparar el retardo disonando, no resolverlo, resolver saltando o ascendiendo, o intentar resolver en consonancia perfecta.</p>`
      },
      {
        id: "m10l7-03",
        caption: "Cadena de retardos 7–6 en Re dórico: E4 (preparado sobre Sol) → sobre Fa forma 7.ª y baja a D4 (6.ª) → sobre Mi forma 7.ª y baja a C4 (6.ª) → sobre Re forma 7.ª y baja a B3 (6.ª).",
        narrate: "Escucha una cadena de retardos siete seis en Re dórico. El cantus firmus hace Sol, Fa, Mi, Re. La voz superior comienza con silencio en la parte fuerte; entra Mi en la débil como sexta mayor sobre Sol, preparación consonante. Al cambiar el bajo a Fa, Mi queda ligado como séptima y resuelve bajando a Re, sexta mayor. Después Re sobre Mi forma séptima menor y resuelve en Do; Do sobre Re forma séptima menor y resuelve en Si, sexta mayor. Todas las síncopas están preparadas y resueltas.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Serie 7–6 sobre Sol–Fa–Mi–Re</h2>
          <div style="margin-top:10px">${staffBox(0, "Cuarta especie: cadena de retardos 7–6")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Mi: 7–6", "gold")}${pill("Re: 7–6", "green")}${pill("Do: 7–6", "red")}</div>
        </div>`,
        staff: [{ staves: [
          { clef: "treble", events: [{ rest: true, d: 2 }, { n: ["E4"], d: 2, tie: true }, { n: ["E4"], d: 2 }, { n: ["D4"], d: 2, tie: true }, { n: ["D4"], d: 2 }, { n: ["C4"], d: 2, tie: true }, { n: ["C4"], d: 2 }, { n: ["B3"], d: 2 }], stem: "up" },
          { clef: "bass", events: [{ n: ["G3"], d: 4 }, { n: ["F3"], d: 4 }, { n: ["E3"], d: 4 }, { n: ["D3"], d: 4 }], stem: "down" }
        ], barLabels: ["1", "2", "3", "4"] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, beat: 0.36, vel: 0.44 }]
      },
      {
        id: "m10l7-04", caption: "Retardo 4–3 y series: Síncopa de 4–3 cuando el cantus firmus desciende (Si♭4 sobre Sol3 → Fa3, 4.ª que baja a La4). Series populares de 7–6 y 2–3; también 4–3 y 5–6 ascendentes; prohibidas las series de 5–6 descendentes.",
        narrate: "El otro retardo propio del contrapunto superior es el cuatro tres: la voz suspendida forma una cuarta sobre el cantus firmus en la parte fuerte y resuelve descendiendo un grado hasta la tercera. Es muy expresivo cuando el cantus firmus desciende por grado conjunto. Por ejemplo, Si bemol preparado como tercera menor sobre Sol, y al bajar el bajo a Fa forma una cuarta que resuelve descendiendo a La. Las series de síncopas más populares fueron las de siete seis y dos tres; también se usan cuatro tres y cinco seis ascendentes, pero las series de cinco seis descendentes están prohibidas.",
        html: `<div class="cap-kicker">El retardo 4–3 y las series</div>
          <h2 class="cap-h2">Series de síncopas</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Retardo 4–3", "Cuarta sobre el CF en parte fuerte que resuelve bajando a la tercera. Muy expresivo si el bajo desciende.", "gold", 0)}
            ${card("Series populares", "7–6 y 2–3; también 4–3 y 5–6 ascendentes.", "green", 1)}
            ${card("Prohibidas", "Series de 5–6 descendentes: encubren quintas paralelas.", "red", 2)}
            ${card("Manual y Astor", "Manual: solo 7–6, 4–3 y 2–3. Astor admite más, pero prefiere las resoluciones en 3.ª o 6.ª.", "gold", 3)}
          </div>`
      },
      {
        id: "m10l7-05",
        caption: "Retardo 4–3 en dos compases: silencio; Si♭4 ligado (3.ª menor sobre Sol3); al bajar el bajo a Fa3, Si♭4 forma 4.ª y resuelve bajando a La4, 3.ª mayor.",
        narrate: "Escucha el cuatro tres en su forma más clara. El contrapunto empieza con silencio en la parte fuerte y entra con Si bemol en la débil: es una tercera menor sobre Sol, la preparación consonante. El Si bemol se liga al compás siguiente, mientras el cantus firmus baja a Fa: ahora forma una cuarta, el retardo. En la parte débil resuelve descendiendo por semitono a La, tercera mayor sobre Fa. La síncopa está preparada, choca y resuelve como manda el Manual.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Retardo 4–3: Si♭ sobre Sol → Fa → La</h2>
          <div style="margin-top:10px">${staffBox(0, "Cuarta especie: silencio, Si♭ ligado, 4–3 y resolución en La")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Si♭: 3.ª sobre Sol", "gold")}${pill("4.ª sobre Fa", "red")}${pill("La: 3.ª sobre Fa", "green")}</div>
        </div>`,
        staff: [{ staves: [
          { clef: "treble", events: [{ rest: true, d: 2 }, { n: ["Bb4"], d: 2, tie: true }, { n: ["Bb4"], d: 2 }, { n: ["A4"], d: 2 }], stem: "up" },
          { clef: "bass", events: [{ n: ["G3"], d: 4 }, { n: ["F3"], d: 4 }], stem: "down" }
        ], barLabels: ["1", "2"] }],
        cues: [{ at: 1.8, kind: "staff", slot: 0, beat: 0.42, vel: 0.44 }]
      },
      {
        id: "m10l7-06",
        caption: "Resumen: síncopas de redonda; inicio en parte débil tras silencio; arsis consonante; thesis consonante o retardo; retardo preparado, que resuelve bajando a 3.ª o 6.ª; 7–6, 4–3 y 2–3.",
        narrate: "En resumen: la cuarta especie escribe síncopas de redonda, empezando en la parte débil del primer compás tras un silencio. La parte débil de cada síncopa es siempre consonante; la parte fuerte puede ser consonante o un retardo. Si es retardo, se prepara como consonancia, choca en la parte fuerte y resuelve descendiendo por grado conjunto en tercera o sexta. Los retardos admitidos son siete seis y cuatro tres arriba, y dos tres abajo. Las series de siete seis y dos tres son las más populares.",
        html: `<div class="cap-kicker">Para recordar</div>
          <h2 class="cap-h2">Cuarta especie en tres ideas</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Síncopa", "Inicio en débil tras silencio; preparación consonante.", "gold", 0)}
            ${card("Retardo", "Choque en parte fuerte; resolución descendente por grado a 3.ª o 6.ª.", "red", 1)}
            ${card("Retardos admitidos", "7–6 y 4–3 (superior); 2–3 (inferior). Series 7–6 y 2–3.", "green", 2)}
          </div>`
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /*  M10L8 · Quinta especie: el contrapunto florido                           */
  /* ---------------------------------------------------------------------- */
  C.m10l8 = {
    id: "m10l8", kicker: "Módulo 09",
    title: "Quinta especie: el contrapunto florido",
    subtitle: "Combinación de especies, fórmulas rítmicas, fluidez, marchas de negras, tratamiento de la disonancia, contrapunto libre e imitativo y cadencias.",
    scenes: [
      {
        id: "m10l8-01",
        caption: "Quinta especie = contrapunto florido: reúne las cuatro especies anteriores en una melodía de estilo palestriniano. No es yuxtaponer especies: es integrarlas con fluidez.",
        narrate: "La quinta especie, o contrapunto florido, reúne las cuatro especies anteriores y las pone al servicio de melodías de auténtico estilo palestriniano. Ya no hay una sola figura por compás: blancas, negras, corcheas, puntillos, síncopas y ligaduras se combinan con fluidez. La dificultad no está en añadir reglas nuevas, sino en integrar las conocidas con criterio rítmico y expresivo.",
        html: `<div class="cap-kicker">Taller de contrapunto · Cápsula 08</div>
          <h1 class="cap-h1">Quinta especie:<br><em>el contrapunto florido</em></h1>
          <p class="cap-lead cap-anim" style="--i:1">La síntesis de las cuatro especies: melodías que respiran con valores mezclados.</p>
          <div class="cap-grid two" style="margin-top:14px">
            ${card("Síntesis", "Redondas, blancas, negras, corcheas, puntillos y síncopas con fluidez.", "gold", 2)}
            ${card("No es yuxtaposición", "Nada más lejano al estilo vocal que un compás de cada especie: integra y difumina las barras.", "green", 3)}
          </div>`
      },
      {
        id: "m10l8-02",
        caption: "Fórmulas rítmicas: dáctilo (larga + breve + breve) y anapesto (breve + breve + larga, con cautela). Se evitan ritmos lombardos, síncopas menores que la redonda y repetir una fórmula hasta crear motivo.",
        narrate: "La combinación de especies da lugar a nuevas fórmulas rítmicas, pero no todas son aprovechables. Por razones de notación, solo son posibles las que se obtienen con una figura mayor o con el puntillo; por razones de estilo, el canto vocal evita los efectos atropellados. Se marginan los ritmos lombardos y las síncopas de valores menores que la redonda. El Manual propone integrar fórmulas como el dáctilo, larga y dos breves, y el anapesto, dos breves y larga, que debe tratarse con precaución. Evita repetir cualquier fórmula si crea sensación de motivo. Y el ritmo del contrapunto florido debe difuminar las barras de compás, mediante transiciones suaves entre especies.",
        html: `<div class="cap-kicker">Fórmulas rítmicas y fluidez</div>
          <h2 class="cap-h2">Lo que se admite y lo que se evita</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Se admite</h3><p><strong>Dáctilo</strong>: larga + breve + breve. <strong>Anapesto</strong>: breve + breve + larga, con cautela. Combinaciones por puntillo.</p></div>
            <div class="cap-card red cap-anim" style="--i:1"><h3>Se evita</h3><p><strong>Ritmos lombardos</strong>, síncopas menores que la redonda y repetir una fórmula como motivo.</p></div>
            <div class="cap-card green cap-anim" style="--i:2"><h3>Fluidez</h3><p>No un compás de cada especie: transiciones suaves que <strong>difuminan la barra</strong>.</p></div>
            <div class="cap-card gold cap-anim" style="--i:3"><h3>Palestrina</h3><p>El Manual remite a sus Misas <em>Beata Virgine</em>, <em>Brevis</em> y <em>De Feria</em>.</p></div>
          </div>`
      },
      {
        id: "m10l8-03",
        caption: "Marchas de negras: las ascendentes preferentemente inician por grado o compensación de salto; las descendentes solo saltan desde la 3.ª negra. Terminan en síncopa o parte fuerte, nunca en ritmo lombardo.",
        narrate: "Las marchas de negras exigen un tratamiento especial. Las ascendentes van de menos a más y se inician preferentemente por movimiento conjunto o compensación de salto; conviene evitar comenzarlas con un salto ascendente. Las descendentes van de más a menos: su comienzo impetuoso desaconseja iniciarlas en la primera negra, y la prohibición de saltar ascendiendo desde negra acentuada limita las posibilidades. Las marchas de negras deben detenerse en partes fuertes del compás; de mejor a peor: concluir en una síncopa, en parte fuerte o en blanca en parte débil.",
        html: `<div class="cap-kicker">Marchas de negras</div>
          <h2 class="cap-h2">Arranque y término</h2>
          <div class="cap-grid three" style="margin-top:12px">
            ${card("Ascendentes", "Van de menos a más. Inician por grado o compensación de salto; evita el salto ascendente inicial.", "gold", 0)}
            ${card("Descendentes", "Van de más a menos. No inician en la 1.ª negra; solo salta la que arranca en la 3.ª negra.", "green", 1)}
            ${card("Término", "Detente en parte fuerte. Mejor: síncopa; después parte fuerte; peor: blanca en débil.", "red", 2)}
          </div>
          <p class="cap-text cap-anim" style="--i:3;margin-top:10px">Evita los ritmos lombardos: una nota breve en parte débil seguida de una de valor doble.</p>`
      },
      {
        id: "m10l8-04",
        caption: "Disonancia florida: paso en blanca, negra o blanca con puntillo + negra; cambiata con puntillo + negra; retardo con valores mínimos de blanca; parejas de corcheas en negra débil, por grado y sin floreo superior.",
        narrate: "En el contrapunto florido el tratamiento de la disonancia es más flexible. La nota de paso puede darse en blancas, negras o en la muy idiomática combinación de blanca con puntillo y negra. La cambiata se realiza con fórmulas como blanca con puntillo consonante y negra disonante. El retardo mantiene los valores mínimos de la cuarta especie: no se admiten síncopas menores que la redonda. Y las parejas de corcheas pueden ocupar cualquier negra débil si van conectadas por grado antes y después; pueden formar casi cualquier disonancia, salvo el floreo superior. Su uso más característico es interpolar un pequeño giro de corcheas en la resolución del retardo.",
        html: `<div class="cap-kicker">La disonancia en el florido</div>
          <h2 class="cap-h2">Fórmulas flexibles</h2>
          <div class="cap-grid two" style="margin-top:12px">
            ${card("Nota de paso", "En blancas, negras o <strong>blanca con puntillo + negra</strong>.", "gold", 0)}
            ${card("Cambiata florida", "Blanca con puntillo consonante + negra disonante que salta y se compensa.", "green", 1)}
            ${card("Retardo", "Valores mínimos de blanca (dos blancas ligadas); sin síncopas menores.", "red", 2)}
            ${card("Parejas de corcheas", "En negra débil, conectadas por grado; excluyen el floreo superior.", "gold", 3)}
          </div>`
      },
      {
        id: "m10l8-05",
        caption: "Contrapunto libre: valores iguales → consonancia; desiguales → manda el valor más largo. En cadencia se permiten licencias: retardo anticipado, anticipación o paso en parte fuerte.",
        narrate: "En el contrapunto libre todas las voces están en estilo florido. Cuando coinciden valores iguales, rige la regla de la primera especie: solo consonancias. Cuando coinciden valores desiguales, el valor más largo actúa como referencia consonante para los más cortos. Se admiten paralelas de tercera o sexta más extensas en negras, y la voz sobre la que resuelve el retardo puede moverse con tal de permitir su resolución en consonancia imperfecta. En las fórmulas cadenciales se permiten licencias excepcionales: interpretar las primeras notas como resolución anticipada del retardo, como anticipación, o admitir una nota de paso en parte fuerte. Esas licencias son propias de la cadencia.",
        html: `<div class="cap-kicker">Contrapunto libre y cadencias</div>
          <h2 class="cap-h2">Valores iguales y desiguales</h2>
          <div class="cap-grid two" style="margin-top:12px">
            <div class="cap-card gold cap-anim" style="--i:0"><h3>Valores iguales</h3><p>Dos blancas o dos negras simultáneas: <strong>solo consonancias</strong> en cada coincidencia.</p></div>
            <div class="cap-card green cap-anim" style="--i:1"><h3>Valores desiguales</h3><p>El valor más largo es la referencia consonante; la disonancia solo en negra débil.</p></div>
            <div class="cap-card red cap-anim" style="--i:2"><h3>Más libertad</h3><p>Paralelas de 3.ª/6.ª en negras; libertad de la voz que resuelve el retardo.</p></div>
            <div class="cap-card gold cap-anim" style="--i:3"><h3>Licencias de cadencia</h3><p>Resolución anticipada del retardo, anticipación o paso en parte fuerte: solo en la cadencia.</p></div>
          </div>`
      },
      {
        id: "m10l8-06",
        caption: "Fragmento florido en Re dórico (4 compases): La4 (blanca), Sol4–Fa4 (corcheas), La4–Sol4 | Fa4, La4, Sol4–La4 | Do5 (blanca con puntillo), Sol4 | Fa4, La4, Sol4–Fa4. Fuertes consonantes.",
        narrate: "Escucha un fragmento de contrapunto florido en Re dórico, en dos pentagramas. Primer compás: La como blanca, Sol y Fa como corcheas, La y Sol como corcheas. Segundo: Fa como blanca, La como negra, Sol y La como corcheas. Tercero: Do como blanca con puntillo y Sol como negra. Cuarto: Fa, La, y Sol y Fa como corcheas. Todas las notas fuertes son consonantes. Las corcheas crean notas de paso y pequeños floreos que difuminan las barras del compás, como pide el estilo palestriniano.",
        html: `<div class="cap-col">
          <div class="cap-kicker">Escucha y mira</div>
          <h2 class="cap-h2">Fragmento de contrapunto florido</h2>
          <div style="margin-top:10px">${staffBox(0, "Compases 1–2: La (blanca), Sol–Fa, La–Sol | Fa, La, Sol–La")}${staffBox(1, "Compases 3–4: Do (puntillo), Sol | Fa, La, Sol–Fa")}</div>
          <div class="cap-row center" style="margin-top:10px">${pill("Blancas y corcheas", "gold")}${pill("Blanca con puntillo + negra", "green")}${pill("Fuertes consonantes", "red")}</div>
        </div>`,
        staff: [
          { staves: [
            { clef: "treble", events: [{ n: ["A4"], d: 2 }, { n: ["G4"], d: 0.5 }, { n: ["F4"], d: 0.5 }, { n: ["A4"], d: 0.5 }, { n: ["G4"], d: 0.5 }, { n: ["F4"], d: 2 }, { n: ["A4"], d: 1 }, { n: ["G4"], d: 0.5 }, { n: ["A4"], d: 0.5 }], stem: "up" },
            { clef: "bass", events: [{ n: ["D3"], d: 4 }, { n: ["F3"], d: 4 }], stem: "down" }
          ], barLabels: ["1", "2"] },
          { staves: [
            { clef: "treble", events: [{ n: ["C5"], d: 2, dot: true }, { n: ["G4"], d: 1 }, { n: ["F4"], d: 2 }, { n: ["A4"], d: 1 }, { n: ["G4"], d: 0.5 }, { n: ["F4"], d: 0.5 }], stem: "up" },
            { clef: "bass", events: [{ n: ["E3"], d: 4 }, { n: ["D3"], d: 4 }], stem: "down" }
          ], barLabels: ["3", "4"] }
        ],
        cues: [
          { at: 1.8, kind: "staff", slot: 0, beat: 0.36, vel: 0.44 },
          { at: 5.0, kind: "staff", slot: 1, beat: 0.36, vel: 0.44 }
        ]
      }
    ]
  };

  /* M23L1 · El instrumento y su lectura */
  C.m23l1 = {
    "id": "m23l1",
    "kicker": "Módulo 23",
    "title": "El instrumento y su lectura",
    "subtitle": "Afinación, registro 8vb, cuerdas al aire, posiciones y cejilla.",
    "scenes": [
      {
        "id": "m23l1-01",
        "caption": "Aula: la afinación de la guitarra, su registro real y su escritura una octava más aguda.",
        "narrate": "Bienvenidos al aula de guitarra. Hoy empezamos por el mapa del instrumento: las seis cuerdas, su afinación real y la convención de escribir una octava más agudo. Sin este mapa, la armonía en el mástil se vuelve un terreno confuso.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 01</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 23 · Cápsula 01</div><div class=\"cb-title\">El instrumento y su lectura</div><p class=\"cb-text\">Afinación, registro 8vb, cuerdas al aire y posiciones.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Afinación real</div><ul class=\"cb-list\"><li>6.ª Mi2 · 5.ª La2 · 4.ª Re3</li><li>3.ª Sol3 · 2.ª Si3 · 1.ª Mi4</li><li>Se escribe una octava más agudo.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">La clave</div><div class=\"cb-chips\"><span class=\"cb-chip\">Escrita: Mi3–La3–Re4–Sol4–Si4–Mi5</span><span class=\"cb-chip\">Real: una 8.ª más grave</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">6 cuerdas</span><span class=\"cap-pill green\">8vb</span><span class=\"cap-pill red\">p–i–m–a</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.2,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m23l1-02",
        "caption": "Las seis cuerdas al aire: Mi3–La3–Re4–Sol4–Si4–Mi5 escritas; Mi2–La2–Re3–Sol3–Si3–Mi4 reales.",
        "narrate": "Escucha las seis cuerdas al aire. De grave a aguda son Mi, La, Re, Sol, Si y Mi. En la partitura aparecen como Mi3, La3, Re4, Sol4, Si4 y Mi5, pero suenan una octava más grave. Memoriza su timbre y su nombre: serán tu referencia para leer cualquier acorde.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Las seis cuerdas al aire</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Notación escrita; entre paréntesis, el sonido real.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Cuerdas 6.ª a 1.ª</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Sol–La–Re–Sol</span><span class=\"cap-pill green\">Si–Mi agudo</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "E3"
                ],
                "l": "6.ª",
                "s": "Mi2"
              },
              {
                "n": [
                  "A3"
                ],
                "l": "5.ª",
                "s": "La2"
              },
              {
                "n": [
                  "D4"
                ],
                "l": "4.ª",
                "s": "Re3"
              },
              {
                "n": [
                  "G4"
                ],
                "l": "3.ª",
                "s": "Sol3"
              },
              {
                "n": [
                  "B4"
                ],
                "l": "2.ª",
                "s": "Si3"
              },
              {
                "n": [
                  "E5"
                ],
                "l": "1.ª",
                "s": "Mi4"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 0.42,
            "dur": 0.46,
            "vel": 0.42
          }
        ]
      },
      {
        "id": "m23l1-03",
        "caption": "La guitarra suena una octava más grave que lo escrito: Do4 escrito suena Do3.",
        "narrate": "La guitarra se lee en clave de sol, pero suena una octava más grave. El Do central que ves en el pentagrama suena como Do3. Para el análisis armónico la función no cambia, pero para el registro y el timbre sí: un bajo escrito Mi3 suena Mi2 y pesa mucho más de lo que la partitura sugiere.",
        "html": "<div class=\"cap-kicker\">Lectura</div><h2 class=\"cap-h2\">Lo que ves y lo que suena</h2><p class=\"cap-lead cap-anim\" style=\"--i:1;margin-bottom:10px\">La guitarra es un instrumento transpositor: suena una octava más grave que la partitura.</p><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Lo que ves</h3><p>Clave de sol. El Do central escrito (Do4) está en la línea adicional inferior.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Lo que suena</h3><p>Ese Do4 suena como <strong>Do3</strong>, una octava más grave.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Consecuencia</h3><p>Los bajos escritos Mi3–La3 suenan Mi2–La2; no cambies el nombre de la nota al analizar.</p></div></div>"
      },
      {
        "id": "m23l1-04",
        "caption": "Do mayor en primera posición: Do4–Mi4–Sol4–Do5–Mi5, con cuerdas 5.ª a 1.ª.",
        "narrate": "Mira el Do mayor abierto en la guitarra. La quinta cuerda pisada en el traste tres da Do; la cuarta en el dos, Mi; la tercera al aire, Sol; la segunda en el uno, Do; y la primera al aire, Mi. Las notas se duplican en distintas octavas y el acorde llena las seis cuerdas.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Do mayor en primera posición</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Cuerdas 5.ª a 1.ª: Do4–Mi4–Sol4–Do5–Mi5.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Do mayor abierto</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">5.ª traste 3: Do4</span><span class=\"cap-pill green\">3.ª al aire: Sol4</span><span class=\"cap-pill red\">2.ª traste 1: Do5</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5",
                  "E5"
                ],
                "l": "Do mayor",
                "s": "5.ª–1.ª: 3·2·0·1·0"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.9,
            "dur": 1.6,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l1-05",
        "caption": "La cejilla transporta la afinación y la forma: cambia la tonalidad y el timbre.",
        "narrate": "La cejilla eleva todas las cuerdas. Si colocas la cejilla en el traste tres y tocas la forma de Mi mayor, suena Sol mayor: has transportado tres semitonos manteniendo la digitación. Es un recurso de transposición y de timbre; en la guitarra clásica se usa con moderación.",
        "html": "<div class=\"cap-kicker\">Cejilla y transporte</div><h2 class=\"cap-h2\">Tres ideas sobre la cejilla</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Transporta</h3><p>Colocada en el traste k, todo suena k semitonos más agudo.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Misma forma</h3><p>Se lee como si la guitarra estuviera al aire y se toca con las mismas formas.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Timbre</h3><p>Cuerdas más tensas y brillantes: cambia el color, no solo la altura.</p></div></div>"
      },
      {
        "id": "m23l1-06",
        "caption": "Aula: resumen del mástil, la octava escrita y los dedos de ambas manos.",
        "narrate": "En resumen: la guitarra suena una octava más grave de lo que se escribe; las cuerdas van de Mi grave a Mi agudo; la mano izquierda usa los dedos uno a cuatro y la derecha p, i, m, a. La cejilla transporta la afinación y la forma. Localiza esas notas en tu mástil antes de seguir.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 01</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">El mapa del mástil</div><ul class=\"cb-list\"><li>Escrita 8vb: Do4 suena Do3.</li><li>Cuerdas: Mi–La–Re–Sol–Si–Mi.</li><li>Dedos: 1–4 y p–i–m–a.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Localiza</div><div class=\"cb-chips\"><span class=\"cb-chip\">5.ª traste 3 = Do4</span><span class=\"cb-chip\">3.ª al aire = Sol4</span><span class=\"cb-chip\">2.ª traste 1 = Do5</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">8vb</span><span class=\"cap-pill green\">5.ª traste 3 = Do4</span><span class=\"cap-pill red\">Cejilla = transporte</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M23L2 · La textura guitarrística: melodía, bajo y voces internas */
  C.m23l2 = {
    "id": "m23l2",
    "kicker": "Módulo 23",
    "title": "La textura guitarrística: melodía, bajo y voces internas",
    "subtitle": "Leer polifonía en un pentagrama y repartir las voces entre las cuerdas.",
    "scenes": [
      {
        "id": "m23l2-01",
        "caption": "Aula: melodía, bajo y voces internas en un solo pentagrama.",
        "narrate": "En la guitarra la armonía casi nunca se oye solo en bloques: se reparte entre melodía, bajo y voces internas. Leer esa polifonía es el segundo paso. Antes de analizar funciones, identifica quién canta, quién sostiene el bajo y quién rellena.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 02</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 23 · Cápsula 02</div><div class=\"cb-title\">La textura guitarrística</div><p class=\"cb-text\">Un instrumento, varias voces: melodía, bajo y relleno.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tres capas</div><ul class=\"cb-list\"><li><strong>Melodía</strong>: voz superior, la que se recuerda.</li><li><strong>Bajo</strong>: fundamenta e inversión.</li><li><strong>Voces internas</strong>: completan el color.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Un solo pentagrama</div><div class=\"cb-chips\"><span class=\"cb-chip\">Plicas arriba: voces agudas</span><span class=\"cb-chip\">Plicas abajo: bajo</span><span class=\"cb-chip\">Ritmos distintos conviven</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Melodía</span><span class=\"cap-pill green\">Bajo</span><span class=\"cap-pill red\">Voces internas</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m23l2-02",
        "caption": "Dos voces sobre el papel: melodía Mi5–Re5–Do5 y bajo Do4–Si3–Do4.",
        "narrate": "Mira dos voces escritas en un mismo pentagrama. La superior canta Mi, Re, Do; el bajo hace Do, Si, Do. Son dos líneas con ritmo y contorno propios. La armonía surge de su encuentro: tónica, primera inversión de la dominante y tónica.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Dos voces: melodía y bajo</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La melodía desciende Mi5–Re5–Do5 sobre un bajo Do4–Si3–Do4.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Melodía + bajo</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Melodía: Mi–Re–Do</span><span class=\"cap-pill green\">Bajo: Do–Si–Do</span><span class=\"cap-pill red\">Dos líneas reales</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E5"
                ],
                "l": "T",
                "s": "bajo Do + mel. Mi"
              },
              {
                "n": [
                  "B3",
                  "D5"
                ],
                "l": "V6",
                "s": "bajo Si + mel. Re"
              },
              {
                "n": [
                  "C4",
                  "C5"
                ],
                "l": "T",
                "s": "bajo Do + mel. Do"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.5,
            "dur": 1.3,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l2-03",
        "caption": "Arpegio de La menor en corcheas: el acorde se presenta nota a nota.",
        "narrate": "El arpegio presenta un acorde nota a nota. El pulgar sostiene La en el bajo y los dedos índice, medio y anular dibujan las demás notas. La armonía es la misma que un La menor en bloque, pero el oyente la reconstruye en el tiempo y la música gana flujo.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Un acorde desplegado en arpegio</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La menor: La3–Mi4–La4–Do5–Mi5–Do5–La4–Mi4 en corcheas.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Arpegio de La menor</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Pulgar: La3</span><span class=\"cap-pill green\">i–m–a: resto</span><span class=\"cap-pill red\">Misma armonía</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              4,
              4
            ],
            "barLabels": [
              "1"
            ],
            "events": [
              {
                "n": [
                  "A3"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "E4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "A4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "E5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "A4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "E4"
                ],
                "d": 0.5
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.36,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l2-04",
        "caption": "Bloque, arpegio y campanella: tres maneras de presentar la misma armonía.",
        "narrate": "Un mismo acorde puede sonar en bloque, en arpegio o en campanella. El bloque es vertical y contundente; el arpegio es horizontal y fluido; la campanella deja resonar las notas y crea un halo polifónico. El análisis debe reconocer la función por debajo de la textura.",
        "html": "<div class=\"cap-kicker\">Texturas</div><h2 class=\"cap-h2\">Bloque, arpegio y campanella</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Bloque</h3><p>Las notas suenan a la vez. Claro y rotundo; exige atacar varias cuerdas juntas.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Arpegio</h3><p>Las notas suenan sucesivamente. Flujo y continuidad bajo la melodía.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Campanella</h3><p>La línea aprovecha cuerdas al aire y notas que quedan resonando como campanas.</p></div></div>"
      },
      {
        "id": "m23l2-05",
        "caption": "Repartir un acorde entre seis cuerdas implica decidir duplicaciones, omisiones, registro y espacio.",
        "narrate": "Al repartir un acorde entre seis cuerdas decides qué nota lleva cada una: el bajo suele ir en quinta o sexta; la melodía, en primera o segunda; las internas, en tercera y cuarta. Es frecuente duplicar fundamental o quinta y omitir la quinta antes que la tercera. El espacio entre voces cambia por completo el color.",
        "html": "<div class=\"cap-kicker\">Repartir el acorde</div><h2 class=\"cap-h2\">Seis cuerdas, cuatro decisiones</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Duplicaciones</h3><p>En la guitarra es frecuente duplicar fundamental o quinta en otra octava; la sensible se evita en voces internas.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Omisiones</h3><p>Si faltan cuerdas o dedos, se omite la quinta antes que la tercera o la séptima.</p></div><div class=\"cap-card gold cap-anim\" style=\"--i:2\"><h3>Registro</h3><p>La melodía suele ir en 1.ª o 2.ª; el bajo en 5.ª o 6.ª; las internas en 3.ª y 4.ª.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:3\"><h3>Espacio</h3><p>Los acordes cerrados suenan compactos; los abiertos, transparentes.</p></div></div>"
      },
      {
        "id": "m23l2-06",
        "caption": "Aula: resumen de la textura guitarrística y del método para escucharla.",
        "narrate": "En resumen: en la guitarra conviven melodía, bajo y voces internas; el arpegio, el bloque y la campanella son formas de presentarlas. Para estudiar un pasaje, toca primero el bajo, después la melodía y por último el conjunto. Así descubrirás qué voz sostiene la armonía y cuál la enriquece.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 02</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Una armonía, varias texturas</div><ul class=\"cb-list\"><li>Identifica melodía y bajo antes que el relleno.</li><li>El arpegio presenta la armonía en el tiempo.</li><li>La campanella vive de la resonancia.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Separa las voces</div><div class=\"cb-chips\"><span class=\"cb-chip\">Toca solo el bajo</span><span class=\"cb-chip\">Después la melodía</span><span class=\"cb-chip\">Por último, el conjunto</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Bajo → melodía → conjunto</span><span class=\"cap-pill green\">Arpegio = tiempo</span><span class=\"cap-pill red\">Campanella = resonancia</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M23L3 · Tríadas, inversiones y voicings en el mástil */
  C.m23l3 = {
    "id": "m23l3",
    "kicker": "Módulo 23",
    "title": "Tríadas, inversiones y voicings en el mástil",
    "subtitle": "Cerrado, abierto, drop 2 y drop 3; notas comunes y conducción.",
    "scenes": [
      {
        "id": "m23l3-01",
        "caption": "Aula: voicings cerrados, abiertos, drop 2 y drop 3 sobre grupos de cuerdas.",
        "narrate": "Un mismo Do mayor tiene decenas de formas en la guitarra. En esta clase ordenamos esas formas: voicings cerrados, abiertos y los drops, construidos sobre grupos de cuerdas contiguas. Dominar el mapa de voicings permite conducir las voces con movimientos pequeños y elegir el color adecuado.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 03</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 23 · Cápsula 03</div><div class=\"cb-title\">Tríadas y voicings en el mástil</div><p class=\"cb-text\">Un acorde, muchas formas: grupos de cuerdas y conducción.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Familias de voicings</div><ul class=\"cb-list\"><li><strong>Cerrado</strong>: notas próximas.</li><li><strong>Abierto</strong>: voces separadas.</li><li><strong>Drop 2 / Drop 3</strong>: una voz baja una octava.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Grupos de cuerdas</div><div class=\"cb-chips\"><span class=\"cb-chip\">6-5-4-3</span><span class=\"cb-chip\">5-4-3-2</span><span class=\"cb-chip\">4-3-2-1</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Grupos contiguos</span><span class=\"cap-pill green\">Notas comunes</span><span class=\"cap-pill red\">Mínimo movimiento</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m23l3-02",
        "caption": "Do mayor en estado fundamental, primera y segunda inversión: cambia el bajo, no las notas.",
        "narrate": "Escucha las tres posiciones de Do mayor. La fundamental lleva Do en el bajo; la primera inversión, Mi; la segunda, Sol. Las notas son las mismas; cambia la nota del bajo, el color y la estabilidad. En la guitarra se realizan sobre grupos de tres cuerdas contiguas, y la inversión se elige por la conducción.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Do mayor: fundamental y dos inversiones</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Mismas notas, distinto bajo.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Inversiones de Do mayor</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Do–Mi–Sol</span><span class=\"cap-pill green\">Mi–Sol–Do</span><span class=\"cap-pill red\">Sol–Do–Mi</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4"
                ],
                "l": "Fund.",
                "s": "Do–Mi–Sol"
              },
              {
                "n": [
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "1.ª inv.",
                "s": "Mi–Sol–Do"
              },
              {
                "n": [
                  "G4",
                  "C5",
                  "E5"
                ],
                "l": "2.ª inv.",
                "s": "Sol–Do–Mi"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.4,
            "dur": 1.2,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l3-03",
        "caption": "Cmaj7 cerrado Do4–Mi4–Sol4–Si4 y su drop 2: Sol3–Do4–Mi4–Si4.",
        "narrate": "Mira cómo se construye un drop 2. Partimos de un Do séptima mayor cerrado: Do, Mi, Sol, Si. La segunda voz desde arriba, Sol, baja una octava, y el acorde queda Sol, Do, Mi, Si. La armonía es la misma, pero el bajo es ahora la quinta y la textura gana apertura.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Do séptima mayor: cerrado y drop 2</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">El drop 2 baja una octava la segunda voz desde arriba.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Cmaj7 cerrado → drop 2</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Cerrado: 2.ª justo</span><span class=\"cap-pill green\">Drop 2: Sol baja 8.ª</span><span class=\"cap-pill red\">Misma armonía</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "B4"
                ],
                "l": "Cerrado",
                "s": "Do–Mi–Sol–Si"
              },
              {
                "n": [
                  "G3",
                  "C4",
                  "E4",
                  "B4"
                ],
                "l": "Drop 2",
                "s": "Sol–Do–Mi–Si"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.7,
            "dur": 1.45,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l3-04",
        "caption": "Vocabulario de voicings: cerrado, abierto, drop 2 y drop 3.",
        "narrate": "El vocabulario básico de voicings es sencillo. En posición cerrada las notas están próximas. En posición abierta se separan algunas voces. En el drop 2 se baja la segunda voz desde arriba; en el drop 3, la tercera. Cada reparto cambia el registro, la densidad y la facilidad de la digitación.",
        "html": "<div class=\"cap-kicker\">Vocabulario</div><h2 class=\"cap-h2\">Cerrado, abierto, drop 2, drop 3</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Cerrado</h3><p>Las cuatro notas están lo más próximas posible, dentro de una octava.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Abierto</h3><p>Se separan las voces bajando una o dos notas una octava.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Drop 2 / Drop 3</h3><p>Baja una octava la 2.ª o la 3.ª voz desde arriba. Deja huecos característicos.</p></div></div>"
      },
      {
        "id": "m23l3-05",
        "caption": "Notas comunes y movimientos por grado conjunto: la base de la conducción en guitarra.",
        "narrate": "Una buena conducción en la guitarra busca notas comunes entre acordes y mueve las demás por grado conjunto. Si una voz debe saltar, suele hacerlo el bajo o la melodía. Recuerda que una inversión no se elige solo por el cifrado: también por la forma que deja libres las cuerdas para el acorde siguiente.",
        "html": "<div class=\"cap-kicker\">Conducción</div><h2 class=\"cap-h2\">Notas comunes y mínimos movimientos</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Nota común</h3><p>Entre acordes emparentados suele haber una o dos notas comunes. Mantenerlas en la misma cuerda estabiliza la mano y la escucha.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Grado conjunto</h3><p>Mover una voz por grado conjunto y dejar las demás quietas es la base de una conducción idiomática.</p></div></div>"
      },
      {
        "id": "m23l3-06",
        "caption": "Aula: resumen de voicings y conducción en el mástil.",
        "narrate": "En resumen: los voicings se construyen sobre grupos de cuerdas contiguas; el drop 2 baja la segunda voz desde arriba y el drop 3 la tercera. La inversión cambia el bajo y el color, no las notas. Y la conducción busca notas comunes y movimientos pequeños para que la mano y el oído viajen juntos.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 03</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Voicings con criterio</div><ul class=\"cb-list\"><li>Grupos contiguos: 6-5-4-3, 5-4-3-2, 4-3-2-1.</li><li>Drop 2 baja la 2.ª voz; drop 3, la 3.ª.</li><li>Elige la inversión por el bajo y la conducción.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Construye</div><div class=\"cb-chips\"><span class=\"cb-chip\">Do mayor: 3 inversiones</span><span class=\"cb-chip\">Cmaj7: cerrado y drop 2</span><span class=\"cb-chip\">Enlaza Do → La menor</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Drop 2 = 2.ª voz</span><span class=\"cap-pill green\">Drop 3 = 3.ª voz</span><span class=\"cap-pill red\">Notas comunes</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M23L4 · Cadencias y fórmulas en la guitarra */
  C.m23l4 = {
    "id": "m23l4",
    "kicker": "Módulo 23",
    "title": "Cadencias y fórmulas en la guitarra",
    "subtitle": "I–IV–V–I, ii–V–I, cadencia andaluza y cadencias básicas.",
    "scenes": [
      {
        "id": "m23l4-01",
        "caption": "Aula: cadencias principales y cadencia andaluza en la guitarra.",
        "narrate": "Las cadencias son la puntuación del discurso y en la guitarra también un problema de digitación. En esta clase trabajamos las fórmulas más frecuentes: perfecta, plagal, rota, semicadencia y la cadencia andaluza. Recuerda: el bajo manda; si el bajo camina bien, la cadencia convence.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 04</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 23 · Cápsula 04</div><div class=\"cb-title\">Cadencias y fórmulas</div><p class=\"cb-text\">La armonía como puntuación y como problema de digitación.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Cuatro cadencias</div><ul class=\"cb-list\"><li><strong>Perfecta</strong>: V → I.</li><li><strong>Plagal</strong>: IV → I.</li><li><strong>Rota</strong>: V → VI.</li><li><strong>Semicadencia</strong>: se detiene en V.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Y una fórmula española</div><div class=\"cb-chips\"><span class=\"cb-chip\">i – VII – VI – V</span><span class=\"cb-chip\">Bajo: La–Sol–Fa–Mi</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">V–I</span><span class=\"cap-pill green\">IV–I</span><span class=\"cap-pill red\">i–VII–VI–V</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.3,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m23l4-02",
        "caption": "I–IV–V–I en Do mayor: Do común, enlace melódico y cadencia perfecta.",
        "narrate": "Escucha la fórmula I–IV–V–I en Do mayor. Entre tónica y subdominante, el Do permanece en la soprano. De Fa a Sol no hay notas comunes: las voces superiores se mueven en sentido contrario al bajo. Y de Sol a Do, con ambos acordes fundamentales, la cadencia perfecta auténtica cierra la frase.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">I–IV–V–I en Do mayor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Do común en la soprano entre I y IV; IV→V melódico; V→I cadencia perfecta.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">I–IV–V–I</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">T → S: Do común</span><span class=\"cap-pill green\">S → D: contrario al bajo</span><span class=\"cap-pill red\">D → T: perfecta</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "T",
                "s": "Do mayor"
              },
              {
                "n": [
                  "C4",
                  "F4",
                  "A4",
                  "C5"
                ],
                "l": "S",
                "s": "Fa mayor"
              },
              {
                "n": [
                  "B3",
                  "D4",
                  "G4",
                  "B4"
                ],
                "l": "D",
                "s": "Sol mayor"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "T",
                "s": "Do mayor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.35,
            "dur": 1.18,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l4-03",
        "caption": "Cadencia andaluza i–VII–VI–V en La menor: el bajo desciende por grados y el V es mayor.",
        "narrate": "Escucha la cadencia andaluza: La menor, Sol, Fa y Mi mayor. El bajo desciende La, Sol, Fa, Mi y el último acorde cambia a mayor con Sol sostenido, la sensible de La. Es una fórmula muy querida en la guitarra española; puede cerrar en La menor o dejar la frase suspendida.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Cadencia andaluza en La menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">i–VII–VI–V con bajo descendente La–Sol–Fa–Mi.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">i–VII–VI–V</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Bajo: La–Sol–Fa–Mi</span><span class=\"cap-pill green\">V mayor: Sol♯</span><span class=\"cap-pill red\">Color español</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "E4",
                  "A4",
                  "C5"
                ],
                "l": "i",
                "s": "La menor"
              },
              {
                "n": [
                  "G3",
                  "D4",
                  "G4",
                  "B4"
                ],
                "l": "VII",
                "s": "Sol mayor"
              },
              {
                "n": [
                  "F3",
                  "C4",
                  "F4",
                  "A4"
                ],
                "l": "VI",
                "s": "Fa mayor"
              },
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G#4"
                ],
                "l": "V",
                "s": "Mi mayor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.35,
            "dur": 1.18,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l4-04",
        "caption": "Cuatro cadencias: perfecta, plagal, rota y semicadencia.",
        "narrate": "La cadencia perfecta auténtica cierra con V a I; la plagal, con IV a I, tiene un reposo más suave; la rota lleva la dominante a VI y deja la frase suspendida; la semicadencia se detiene en la dominante y pide continuación. En la guitarra, cada una pide un bajo y una posición distintos.",
        "html": "<div class=\"cap-kicker\">Las cadencias</div><h2 class=\"cap-h2\">Puntuar la frase</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Perfecta auténtica</h3><p>V → I, ambos fundamentales y tónica en la voz superior.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Plagal</h3><p>IV → I: reposo más suave, muy frecuente en la guitarra.</p></div><div class=\"cap-card gold cap-anim\" style=\"--i:2\"><h3>Rota</h3><p>V → VI: la energía de la dominante se desvía.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:3\"><h3>Semicadencia</h3><p>Se suspende en V o IV y deja la frase abierta.</p></div></div>"
      },
      {
        "id": "m23l4-05",
        "caption": "Fórmulas de acompañamiento: I–vi–IV–V, ii–V–I y bajo caminante.",
        "narrate": "Otras fórmulas útiles son I–vi–IV–V, muy usada en el acompañamiento; ii–V–I, con el bajo caminando Re–Sol–Do; y las progresiones con bajo descendente por grados, que dan sensación de movimiento continuo. Prueba cada una con posiciones abiertas y escucha cómo cambia el carácter.",
        "html": "<div class=\"cap-kicker\">Más fórmulas</div><h2 class=\"cap-h2\">Para acompañar y variar</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>I–vi–IV–V</h3><p>Gira en torno a la tónica y su relativa; muy usada en acompañamiento y canción.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>ii–V–I</h3><p>El segundo grado conduce a la dominante y cierra; el bajo puede caminar Re–Sol–Do.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Bajo caminante</h3><p>I–V6–vi–iii–IV–I: el bajo desciende por grados y da continuidad.</p></div></div>"
      },
      {
        "id": "m23l4-06",
        "caption": "Aula: resumen de cadencias y fórmulas para guitarra.",
        "narrate": "En resumen: la cadencia perfecta cierra con V–I, la plagal con IV–I y la semicadencia se queda en el V. La cadencia andaluza desciende i–VII–VI–V y debe su color al Sol sostenido del V mayor. Antes de escribir voicings, toca el bajo solo y comprueba que la línea tiene sentido y que la mano puede sostenerla.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 04</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Cadencias en el mástil</div><ul class=\"cb-list\"><li>Primero el bajo; después las voces.</li><li>La cadencia andaluza vive del bajo descendente.</li><li>La posición cambia el peso de la cadencia.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Toca y analiza</div><div class=\"cb-chips\"><span class=\"cb-chip\">I–IV–V–I en Do</span><span class=\"cb-chip\">i–VII–VI–V en La menor</span><span class=\"cb-chip\">ii–V–I con bajo Si–Sol–Do</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Bajo primero</span><span class=\"cap-pill green\">i–VII–VI–V</span><span class=\"cap-pill red\">V–I = perfecta</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M23L5 · Séptimas y extensiones en la guitarra */
  C.m23l5 = {
    "id": "m23l5",
    "kicker": "Módulo 23",
    "title": "Séptimas y extensiones en la guitarra",
    "subtitle": "D7 e inversiones, drop 2, novenas, decimoterceras y omisiones.",
    "scenes": [
      {
        "id": "m23l5-01",
        "caption": "Aula: séptimas, extensiones y omisiones en la guitarra.",
        "narrate": "Las séptimas y extensiones son el pan cotidiano del guitarrista. Con seis cuerdas y cuatro dedos no se pueden tocar todas las notas de un acorde extendido, así que hay que saber qué se conserva y qué se omite sin perder la función. La sensible y la séptima son las notas esenciales de la dominante.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 05</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 23 · Cápsula 05</div><div class=\"cb-title\">Séptimas y extensiones</div><p class=\"cb-text\">Con seis cuerdas y cuatro dedos hay que elegir qué notas conservar.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">La D7</div><ul class=\"cb-list\"><li>Sol–Si–Re–Fa.</li><li>Sensible y séptima = tritono.</li><li>Inversiones: 7, 6/5, 4/3, 2.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Extensiones</div><div class=\"cb-chips\"><span class=\"cb-chip\">9.ª</span><span class=\"cb-chip\">11.ª</span><span class=\"cb-chip\">13.ª</span><span class=\"cb-chip\">Alteradas: ♭9, ♯9, ♭5, ♯11, ♭13</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Sensible + 7.ª</span><span class=\"cap-pill green\">5.ª prescindible</span><span class=\"cap-pill red\">13.ª = color</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m23l5-02",
        "caption": "Sol7 en sus cuatro inversiones: Sol, Si, Re y Fa en el bajo.",
        "narrate": "Escucha Sol siete en sus cuatro inversiones. La nota del bajo determina el estado: Sol fundamental, Si primera inversión, Re segunda y Fa tercera. En la guitarra cada posición exige un grupo de cuerdas y una mano distinta; la inversión se elige por la línea del bajo y por el color, no por capricho.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Sol7 y sus tres inversiones</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Cuatro posiciones de la dominante en notación de guitarra.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Sol7: 7, 6/5, 4/3, 2</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">7: Sol</span><span class=\"cap-pill green\">6/5: Si</span><span class=\"cap-pill red\">4/3: Re</span><span class=\"cap-pill gold\">2: Fa</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "G7",
                "s": "fundamental: Sol"
              },
              {
                "n": [
                  "B3",
                  "D4",
                  "F4",
                  "G4"
                ],
                "l": "G6/5",
                "s": "1.ª inversión: Si"
              },
              {
                "n": [
                  "D4",
                  "F4",
                  "G4",
                  "B4"
                ],
                "l": "G4/3",
                "s": "2.ª inversión: Re"
              },
              {
                "n": [
                  "F4",
                  "G4",
                  "B4",
                  "D5"
                ],
                "l": "G2",
                "s": "3.ª inversión: Fa"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.25,
            "dur": 1.1,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l5-03",
        "caption": "Sol13 sin quinta ni novena (Sol–Si–Fa–Mi) resuelto en Do mayor.",
        "narrate": "Escucha un Sol trece reducido a cuatro notas: Sol, Si, Fa y Mi. Se omiten quinta, novena y undécima. La sensible Si sube a Do, la séptima Fa baja a Mi y la decimotercera Mi baja a Do. El acorde sigue siendo plenamente dominante porque conserva el tritono y la nota de color.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Sol13 sin quinta ni novena → Do</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Sensible y séptima conservadas; la decimotercera da el color.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">G13 → C</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">G13: Sol–Si–Fa–Mi</span><span class=\"cap-pill green\">Si ↑ Do</span><span class=\"cap-pill red\">Fa ↓ Mi</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "G3",
                  "B3",
                  "F4",
                  "E5"
                ],
                "l": "G13",
                "s": "Sol–Si–Fa–Mi (sin Re, La, Do)"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "T",
                "s": "Do mayor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.85,
            "dur": 1.6,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l5-04",
        "caption": "Qué notas se conservan y cuáles se omiten en tríadas, séptimas, novenas y decimoterceras.",
        "narrate": "En una tríada conserva fundamental, tercera y quinta. En una séptima, fundamental, tercera y séptima; la quinta es prescindible. En una novena, añade la novena. En una decimotercera o en un acorde alterado, conserva la nota que da el color: la treceava, la novena bemol o la quinta alterada. La economía de notas es una virtud guitarrística.",
        "html": "<div class=\"cap-kicker\">Qué conservar</div><h2 class=\"cap-h2\">Economía de notas</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Tríada</h3><p>Fundamental, tercera y quinta. Si falta una cuerda, se omite la quinta antes que la tercera.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Séptima</h3><p>Fundamental, tercera y séptima son imprescindibles; la quinta es prescindible.</p></div><div class=\"cap-card gold cap-anim\" style=\"--i:2\"><h3>Novena</h3><p>Fundamental, tercera, séptima y novena; la quinta casi siempre se omite.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:3\"><h3>Decimotercera y alterados</h3><p>Fundamental, tercera, séptima y la extensión o alteración característica.</p></div></div>"
      },
      {
        "id": "m23l5-05",
        "caption": "El tritono sensible–séptima es el motor de la resolución de la dominante.",
        "narrate": "El tritono entre la sensible y la séptima es el motor de la tensión. Aunque la guitarra omita la quinta, la novena o la fundamental, mientras la sensible suba y la séptima baje el oyente seguirá percibiendo una resolución de dominante. Cuida siempre esas dos voces.",
        "html": "<div class=\"cap-kicker\">El tritono</div><h2 class=\"cap-h2\">El motor de la tensión</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Sensible</h3><p>La tercera de la dominante sube por semitono a la tónica.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Séptima</h3><p>La séptima baja por grado conjunto a la tercera de la tónica.</p></div></div>"
      },
      {
        "id": "m23l5-06",
        "caption": "Aula: resumen de séptimas y extensiones en la guitarra.",
        "narrate": "En resumen: la dominante séptima se presenta en cuatro inversiones; la sensible sube y la séptima baja. En acordes extendidos omite la quinta y las notas de color secundarias, pero conserva fundamental, tercera, séptima y la tensión característica. El drop 2 y el drop 3 te ayudan a colocar esas notas con comodidad.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 05</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Séptimas y extensiones</div><ul class=\"cb-list\"><li>D7: sensible y séptima son esenciales.</li><li>Omite la 5.ª antes que la 3.ª o la 7.ª.</li><li>Drop 2 y drop 3 facilitan los voicings.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Construye</div><div class=\"cb-chips\"><span class=\"cb-chip\">Re7 en 4 inversiones</span><span class=\"cb-chip\">Sol13 sin 5.ª ni 9.ª</span><span class=\"cb-chip\">Sol7(♭9): Sol–Si–Fa–La♭</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Si ↑ Do</span><span class=\"cap-pill green\">Fa ↓ Mi</span><span class=\"cap-pill red\">Omite la 5.ª</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M23L6 · Cromatismo, intercambio modal y modulación en el mástil */
  C.m23l6 = {
    "id": "m23l6",
    "kicker": "Módulo 23",
    "title": "Cromatismo, intercambio modal y modulación en el mástil",
    "subtitle": "Dominantes secundarias, IV menor, simetría y modulación.",
    "scenes": [
      {
        "id": "m23l6-01",
        "caption": "Aula: cromatismo, préstamos modales y modulación en el mástil.",
        "narrate": "La guitarra es un instrumento muy dotado para el cromatismo. Una misma voz puede moverse por semitonos en la misma cuerda, las formas de séptima disminuida se repiten cada tres trastes y la cejilla transporta una tonalidad entera. Hoy aplicamos los recursos cromáticos al mapa del mástil.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 06</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 23 · Cápsula 06</div><div class=\"cb-title\">Cromatismo y modulación</div><p class=\"cb-text\">El mástil como territorio cromático: alterar, prestar, modular.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tres recursos</div><ul class=\"cb-list\"><li><strong>Dominante secundaria</strong>: V7 de otro grado.</li><li><strong>Intercambio modal</strong>: acordes del modo homónimo.</li><li><strong>Enarmonía</strong>: misma sonoridad, otra función.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Simetría en el mástil</div><div class=\"cb-chips\"><span class=\"cb-chip\">7.ª disminuida: cada 3 trastes</span><span class=\"cb-chip\">Acorde aumentado: cada 4 trastes</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">V7/ii</span><span class=\"cap-pill green\">IV–iv–I</span><span class=\"cap-pill red\">Simetría</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m23l6-02",
        "caption": "IV–iv–I en Do mayor: un solo dedo baja La a La♭ y cambia el color.",
        "narrate": "Escucha un préstamo modal muy sencillo: Do mayor, Fa mayor, Fa menor y vuelta a Do. Solo cambia La por La bemol en una voz interna. El acorde se oscurece y la vuelta a la tónica suena más expresiva. En la guitarra basta mover un dedo un traste.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">IV–iv–I: préstamo modal</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">En Do mayor, el Fa mayor se vuelve Fa menor al bajar La a La♭.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">I–IV–iv–I</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">IV: Fa–La–Do</span><span class=\"cap-pill green\">iv: La → La♭</span><span class=\"cap-pill red\">Vuelve a I</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "Do mayor"
              },
              {
                "n": [
                  "C4",
                  "F4",
                  "A4",
                  "C5"
                ],
                "l": "IV",
                "s": "Fa mayor"
              },
              {
                "n": [
                  "C4",
                  "F4",
                  "Ab4",
                  "C5"
                ],
                "l": "iv",
                "s": "Fa menor"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "Do mayor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.35,
            "dur": 1.18,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l6-03",
        "caption": "La7 toniciza Re menor; Sol7 devuelve la música a Do mayor.",
        "narrate": "Mira una cadena de dominantes: La7, Re menor, Sol7, Do mayor. La7 es la dominante de Re menor: su Do sostenido es sensible de Re y sube; el Sol baja a Fa. Después Sol7 devuelve la música a Do. Son dos tonicizaciones pasajeras que amplían el espacio tonal sin abandonar el centro.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">La7 → Re menor → Sol7 → Do</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Cadena de dos tonicizaciones que vuelve a la tónica principal.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">V7/ii – ii – V7 – I</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Do♯ ↑ Re</span><span class=\"cap-pill green\">La7 toniciza ii</span><span class=\"cap-pill red\">Sol7 vuelve a Do</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "C#4",
                  "E4",
                  "G4"
                ],
                "l": "V7/ii",
                "s": "La7 → Re menor"
              },
              {
                "n": [
                  "D4",
                  "F4",
                  "A4",
                  "D5"
                ],
                "l": "ii",
                "s": "Re menor"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "Sol7"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "Do mayor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.35,
            "dur": 1.18,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l6-04",
        "caption": "Dominantes secundarias, intercambio modal y enarmonía.",
        "narrate": "Tres herramientas para el cromatismo: la dominante secundaria toniciza un grado; el intercambio modal toma acordes del modo homónimo, como el cuarto menor o el sexto rebajado; y la enarmonía aprovecha la simetría de las séptimas disminuidas y de los acordes aumentados para cambiar de función y de tonalidad.",
        "html": "<div class=\"cap-kicker\">Tres herramientas</div><h2 class=\"cap-h2\">Para modular y colorear</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Dominante secundaria</h3><p>Acorde mayor con 7.ª menor que toniciza un grado: V7/ii, V7/V, V7/IV…</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Intercambio modal</h3><p>Toma acordes del modo homónimo: iv, ♭VI, ♭III, sII♭ (napolitano).</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Enarmonía</h3><p>La 7.ª disminuida y el acorde aumentado admiten varias lecturas y resoluciones.</p></div></div>"
      },
      {
        "id": "m23l6-05",
        "caption": "Simetría de séptimas disminuidas y aumentados, cejilla y movimiento cromático en la misma voz.",
        "narrate": "En el mástil, la séptima disminuida y el acorde aumentado son simétricos: sus formas se repiten cada tres o cuatro trastes y permiten lecturas enarmónicas. La cejilla transporta una progresión completa. Y cuando escribas un cromatismo, mueve la nota alterada en la misma cuerda y en la misma voz para que el oído perciba continuidad.",
        "html": "<div class=\"cap-kicker\">En el mástil</div><h2 class=\"cap-h2\">Simetría y cejilla</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Séptima disminuida</h3><p>Su forma se repite cada tres trastes; puede leerse como dominante de cuatro tonalidades.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Acorde aumentado</h3><p>Sus tres notas dividen la octava en terceras mayores; la forma se repite cada cuatro trastes.</p></div><div class=\"cap-card gold cap-anim\" style=\"--i:2\"><h3>Cejilla</h3><p>Transporta una progresión completa sin cambiar la digitación: modulación instantánea de recursos limitados.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:3\"><h3>Misma voz</h3><p>Mueve la nota alterada por semitono en la misma cuerda para evitar falsas relaciones.</p></div></div>"
      },
      {
        "id": "m23l6-06",
        "caption": "Aula: resumen del cromatismo y la modulación en la guitarra.",
        "narrate": "En resumen: las dominantes secundarias tonicizan grados; el intercambio modal toma acordes del modo homónimo; y la enarmonía de las séptimas disminuidas y de los acordes aumentados abre modulaciones. Para modular por pivote, reinterpreta un acorde común y confirma la nueva tonalidad con su dominante. Mueve siempre el cromatismo en la misma voz.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 06</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Cromatismo con dirección</div><ul class=\"cb-list\"><li>Toda dominante secundaria tiene una sensible local.</li><li>El préstamo modal cambia el color sin salir del centro.</li><li>La enarmonía cambia la función, no los sonidos.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Modula</div><div class=\"cb-chips\"><span class=\"cb-chip\">Do → La7 → Re menor → Sol7 → Do</span><span class=\"cb-chip\">Do → La menor → Re7 → Sol</span><span class=\"cb-chip\">Do → Fa menor → Re♭</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">V7/ii</span><span class=\"cap-pill green\">iv = préstamo</span><span class=\"cap-pill red\">Simetría = enarmonía</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M23L7 · Recursos idiomáticos: arpegios, campanella, pedales, armónicos y tremolo */
  C.m23l7 = {
    "id": "m23l7",
    "kicker": "Módulo 23",
    "title": "Recursos idiomáticos: arpegios, campanella, pedales, armónicos y tremolo",
    "subtitle": "Texturas y efectos que transforman la percepción de la armonía.",
    "scenes": [
      {
        "id": "m23l7-01",
        "caption": "Aula: arpegios, campanella, pedales, armónicos y tremolo.",
        "narrate": "La guitarra no solo toca acordes: los despliega, los hace resonar, los tiñe de armónicos y los convierte en campanadas o en un bajo persistente. Estos recursos no son adornos externos a la armonía: son formas concretas de presentarla y prolongarla. Primero decide la función; después elige el efecto.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 07</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 23 · Cápsula 07</div><div class=\"cb-title\">Recursos idiomáticos</div><p class=\"cb-text\">La armonía también es timbre, resonancia y gesto.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Cinco recursos</div><ul class=\"cb-list\"><li>Arpegio y campanella.</li><li>Pedal o bordón.</li><li>Armónicos naturales y artificiales.</li><li>Tremolo y ornamentos.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Regla de oro</div><div class=\"cb-chips\"><span class=\"cb-chip\">Primero la función y el bajo</span><span class=\"cb-chip\">Después el efecto y la figuración</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Arpegio</span><span class=\"cap-pill green\">Campanella</span><span class=\"cap-pill red\">Tremolo</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m23l7-02",
        "caption": "Arpegio de Mi menor en corcheas: Mi3–Si3–Mi4–Sol4–Si4–Sol4–Mi4–Si3.",
        "narrate": "Escucha este arpegio de Mi menor. El pulgar toca las notas graves y los dedos índice, medio y anular completan el dibujo de corcheas. La armonía de Mi menor se percibe aunque nunca suene en bloque. Cambia el orden de las notas y el mismo acorde tendrá otra luz.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Arpegio de Mi menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Ocho corcheas que despliegan Mi–Sol–Si en un compás de 4/4.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Arpegio de Em</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Pulgar: Mi3</span><span class=\"cap-pill green\">i–m–a: dibujo</span><span class=\"cap-pill red\">Em completo</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              4,
              4
            ],
            "barLabels": [
              "1"
            ],
            "events": [
              {
                "n": [
                  "E3"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "B3"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "E4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "G4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "B4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "G4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "E4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "B3"
                ],
                "d": 0.5
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.36,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l7-03",
        "caption": "Escala ascendente en campanella: las notas se reparten entre cuerdas y quedan resonando.",
        "narrate": "La campanella consiste en tocar una línea melódica de modo que las notas queden superpuestas y resonando como campanas. Aquí la escala asciende de La a La repartida entre distintas cuerdas. Si dejas sonar cada nota, la melodía se convierte en una pequeña trama polifónica.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Escala en campanella</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La3–Si3–Do4–Re4–Mi4–Fa4–Sol4–La4 repartida entre cuerdas que resuenan.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Campanella</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Campanella</span><span class=\"cap-pill green\">Deja resonar</span><span class=\"cap-pill red\">Trama polifónica</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              4,
              4
            ],
            "barLabels": [
              "1"
            ],
            "events": [
              {
                "n": [
                  "A3"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "B3"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "D4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "E4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "F4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "G4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "A4"
                ],
                "d": 0.5
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.36,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l7-04",
        "caption": "Pedal, armónicos naturales y artificiales, y tremolo.",
        "narrate": "Otros recursos muy guitarrísticos son el pedal, una nota grave que se mantiene mientras cambia la armonía; los armónicos naturales, que se obtienen rozando los trastes doce, siete o cinco; los armónicos artificiales, que amplían el registro agudo; y el tremolo, que repite la melodía con los dedos índice, medio y anular mientras el pulgar sostiene el bajo.",
        "html": "<div class=\"cap-kicker\">Timbre y efecto</div><h2 class=\"cap-h2\">Más allá del arpegio</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Pedal o bordón</h3><p>Una nota grave —a menudo al aire— se mantiene mientras la armonía superior cambia.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Armónicos naturales</h3><p>Se rozan los trastes 12, 7 o 5: octava, quinta y tercera mayor. Sonido claro y suspendido.</p></div><div class=\"cap-card gold cap-anim\" style=\"--i:2\"><h3>Armónicos artificiales</h3><p>Se pisa una nota y se roza una octava o quinta más arriba; amplían el registro agudo.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:3\"><h3>Tremolo</h3><p>La melodía se repite con i–m–a mientras el pulgar mantiene el bajo y las voces internas.</p></div></div>"
      },
      {
        "id": "m23l7-05",
        "caption": "Elegir el recurso según el carácter y la claridad armónica.",
        "narrate": "No hay un recurso mejor que otro: el arpegio da fluidez, la campanella transparencia y resonancia, el tremolo brillo y continuidad. Elige según el carácter del pasaje y comprueba que la armonía sigue siendo clara. Un efecto nunca arregla una progresión mal conducida.",
        "html": "<div class=\"cap-kicker\">Elegir el recurso</div><h2 class=\"cap-h2\">El efecto al servicio de la música</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Arpegio</h3><p>Para un carácter fluido, continuo, que deja respirar la melodía.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Campanella</h3><p>Para un pasaje transparente y resonante, con cuerdas al aire.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Tremolo</h3><p>Para un clímax brillante y sostenido; exige pulso estable y armonía clara.</p></div></div>"
      },
      {
        "id": "m23l7-06",
        "caption": "Aula: resumen de los recursos idiomáticos de la guitarra.",
        "narrate": "En resumen: el arpegio, la campanella, el pedal, los armónicos y el tremolo son formas de presentar y prolongar la armonía. Elige el recurso según el carácter y cuida siempre la claridad de las funciones, el bajo y la melodía. La guitarra respira a través de la resonancia de sus cuerdas.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 07</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">La guitarra respira</div><ul class=\"cb-list\"><li>El arpegio presenta la armonía en el tiempo.</li><li>La campanella vive de la resonancia.</li><li>Pedales y armónicos dan color; el tremolo, brillo.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Prueba</div><div class=\"cb-chips\"><span class=\"cb-chip\">Arpegia Em en corcheas</span><span class=\"cb-chip\">Mantén Mi al aire como pedal</span><span class=\"cb-chip\">Toca un armónico en el traste 12</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Arpegio</span><span class=\"cap-pill green\">Campanella</span><span class=\"cap-pill red\">Tremolo</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M23L8 · Taller: leer, digitar y tocar una progresión */
  C.m23l8 = {
    "id": "m23l8",
    "kicker": "Módulo 23",
    "title": "Taller: leer, digitar y tocar una progresión",
    "subtitle": "Del cifrado al mástil: tonalidad, bajo, voicings, posición, figuración y revisión.",
    "scenes": [
      {
        "id": "m23l8-01",
        "caption": "Aula: método para llevar una progresión cifrada a la guitarra.",
        "narrate": "Llega el momento de integrar todo en un método de trabajo. Una progresión cifrada no se convierte en música hasta que decides el bajo, la posición, los voicings y la figuración. Este taller propone seis decisiones ordenadas y una revisión final en tres escuchas: bajo solo, melodía sola y conjunto.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 08</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 23 · Cápsula 08</div><div class=\"cb-title\">Del cifrado al mástil</div><p class=\"cb-text\">Un método en seis decisiones para convertir una progresión en música.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Seis decisiones</div><ul class=\"cb-list\"><li>Tonalidad y cejilla.</li><li>Bajo y línea.</li><li>Voicings y notas que conservas.</li><li>Posición, figuración y revisión.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Revisa</div><div class=\"cb-chips\"><span class=\"cb-chip\">Bajo solo</span><span class=\"cb-chip\">Melodía sola</span><span class=\"cb-chip\">Conjunto</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Bajo</span><span class=\"cap-pill green\">Voicings</span><span class=\"cap-pill red\">Revisión</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m23l8-02",
        "caption": "I–V–vi–IV en Do mayor: Do–Sol–La menor–Fa.",
        "narrate": "Escucha I–V–vi–IV en Do mayor: Do, Sol, La menor y Fa. El bajo hace Do–Sol–La–Fa y las voces superiores buscan notas comunes y grados conjuntos. Es una progresión muy usada en el acompañamiento. Prueba primero el bajo solo, después el arpegio y por último la melodía.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">I–V–vi–IV en Do mayor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Do–Sol–La menor–Fa, una progresión muy usada en acompañamiento.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">I–V–vi–IV</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Do</span><span class=\"cap-pill green\">Sol</span><span class=\"cap-pill red\">La menor</span><span class=\"cap-pill gold\">Fa</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "Do mayor"
              },
              {
                "n": [
                  "B3",
                  "D4",
                  "G4",
                  "B4"
                ],
                "l": "V",
                "s": "Sol mayor"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "vi",
                "s": "La menor"
              },
              {
                "n": [
                  "C4",
                  "F4",
                  "A4",
                  "C5"
                ],
                "l": "IV",
                "s": "Fa mayor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.4,
            "dur": 1.22,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m23l8-03",
        "caption": "Esquema de 8 compases: I–vi–ii–V7–I–V7, con semicadencia final.",
        "narrate": "Mira un esquema de ocho compases: tónica, relativa, segundo grado, dominante séptima, tónica y dominante séptima final. Sobre esta base puedes escribir una melodía sencilla y arpegiar cada acorde. El último V7 deja la frase abierta, como semicadencia, para continuar o repetir.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Esquema de un estudio de 8 compases</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">I–vi–ii–V7–I–V7: tónica, relativa, preparación, cierre y semicadencia.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">I–vi–ii–V7–I–V7</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">I–vi–ii–V7</span><span class=\"cap-pill green\">I: cierre</span><span class=\"cap-pill red\">V7: semicadencia</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "compases 1–2"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "vi",
                "s": "compases 3–4"
              },
              {
                "n": [
                  "D4",
                  "F4",
                  "A4",
                  "D5"
                ],
                "l": "ii",
                "s": "compás 5"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "compás 6"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "compás 7"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "compás 8: semicadencia"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.1,
            "dur": 0.98,
            "vel": 0.43
          }
        ]
      },
      {
        "id": "m23l8-04",
        "caption": "Bajo, voicings, posición y figuración: cuatro decisiones que suenan a la vez.",
        "narrate": "Al llevar una progresión al mástil tomas cuatro decisiones que suenan a la vez: el bajo y su línea; los voicings y las notas que conservas; la posición de la mano izquierda; y la figuración de la mano derecha. Si el bajo funciona y la mano no salta, el resto se acomoda con mucha más facilidad.",
        "html": "<div class=\"cap-kicker\">Decisiones</div><h2 class=\"cap-h2\">Cuatro planos que suenan a la vez</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Bajo</h3><p>Elige la nota y la cuerda del bajo de cada acorde; comprueba que la línea camina con sentido.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Voicings</h3><p>Decide qué notas conservas, en qué grupo de cuerdas y con qué duplicaciones.</p></div><div class=\"cap-card gold cap-anim\" style=\"--i:2\"><h3>Posición</h3><p>Busca una zona del mástil donde la mano izquierda atienda varios acordes sin saltos bruscos.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:3\"><h3>Figuración</h3><p>Bloque, arpegio o campanella según el carácter; cuida la mano derecha.</p></div></div>"
      },
      {
        "id": "m23l8-05",
        "caption": "Lista de comprobación: bajo y mano izquierda, melodía y equilibrio, cuerdas al aire, prueba lenta y grabación.",
        "narrate": "Para revisar, comprueba el bajo y la comodidad de la mano izquierda; la claridad de la melodía y el equilibrio con el acompañamiento; el uso de las cuerdas al aire; y la digitación de la mano derecha. Toca lento con metrónomo, canta el bajo y escucha una grabación. Si el bajo suena convincente, casi todo lo demás funciona.",
        "html": "<div class=\"cap-kicker\">Revisión</div><h2 class=\"cap-h2\">Lista de comprobación guitarrística</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Bajo y mano izquierda</h3><p>¿El bajo camina con sentido? ¿La mano puede sostener los dedos comunes sin levantar en cada acorde?</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Melodía y equilibrio</h3><p>¿La melodía se oye por encima del acompañamiento? ¿El bajo no tapa la melodía?</p></div><div class=\"cap-card gold cap-anim\" style=\"--i:2\"><h3>Cuerdas al aire</h3><p>¿Pertenecen al acorde o son notas de paso justificadas? Comprueba que no apaguen otras notas.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:3\"><h3>Prueba final</h3><p>Toca lento con metrónomo y canta el bajo; después graba y escucha.</p></div></div><div class=\"cap-row\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Bajo primero</span><span class=\"cap-pill green\">Después voces</span><span class=\"cap-pill red\">Después conjunto</span></div>"
      },
      {
        "id": "m23l8-06",
        "caption": "Aula: resumen del taller de lectura, digitación e interpretación.",
        "narrate": "En resumen: del cifrado al mástil hay seis decisiones: tonalidad y cejilla, bajo, voicings, posición, figuración y revisión. El bajo es la columna vertebral; las notas comunes y los dedos comunes permiten que la mano izquierda no salte. Y la revisión final se hace cantando el bajo, tocando cada voz por separado y escuchando el equilibrio del conjunto.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 23 · Cápsula 08</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Método de taller</div><ul class=\"cb-list\"><li>Tonalidad/cejilla, bajo, voicings, posición, figuración y revisión.</li><li>El bajo es la columna vertebral.</li><li>Canta el bajo y toca cada voz por separado.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Lleva una progresión al mástil</div><div class=\"cb-chips\"><span class=\"cb-chip\">I–V–vi–IV en Do</span><span class=\"cb-chip\">I–vi–ii–V7 en Do</span><span class=\"cb-chip\">i–VII–VI–V en La menor</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Bajo = columna</span><span class=\"cap-pill green\">Notas comunes</span><span class=\"cap-pill red\">Cantar el bajo</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M24L1 · Del Renacimiento al Barroco: vihuela, tablatura y bajo continuo */
  C.m24l1 = {
    "id": "m24l1",
    "kicker": "Módulo 24",
    "title": "Del Renacimiento al Barroco: vihuela, tablatura y bajo continuo",
    "subtitle": "Modalidad, cifra, intabulación y bajo continuo en la guitarra.",
    "scenes": [
      {
        "id": "m24l1-01",
        "caption": "Aula: vihuela, tablatura, modalidad y bajo continuo.",
        "narrate": "Antes de la guitarra clásica existieron la vihuela y la guitarra de cuatro y cinco órdenes. Su música se escribía en tablatura y se pensaba modalmente: la armonía nacía del encuentro de voces. En el Barroco, la guitarra también realizó el bajo continuo, esa línea cifrada que sostiene toda la armonía.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 01</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 24 · Cápsula 01</div><div class=\"cb-title\">Vihuela, tablatura y bajo continuo</div><p class=\"cb-text\">De la polifonía renacentista al continuo barroco.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Vihuela y cifra</div><ul class=\"cb-list\"><li>La <strong>tablatura</strong> indica cuerda y traste.</li><li>La <strong>intabulación</strong> adapta obras vocales.</li><li>La armonía es <strong>modal</strong>; la ficta forma sensibles.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Barroco</div><div class=\"cb-chips\"><span class=\"cb-chip\">Bajo continuo</span><span class=\"cb-chip\">Guitarra de 5 órdenes</span><span class=\"cb-chip\">Rasgueado y arpegio</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Tablatura</span><span class=\"cap-pill green\">Modal</span><span class=\"cap-pill red\">Continuo</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.3,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m24l1-02",
        "caption": "Cadencia modal en Re con bajo descendente Re–Do–Si♭–La.",
        "narrate": "Escucha un bajo de passacaglia en Re: Re, Do, Si bemol, La. El Si bemol es música ficta para evitar el tritono, y el Do sostenido del último acorde forma la sensible de Re. Sobre este bajo podrían sucederse variaciones durante toda una pieza; es el motor armónico del Renacimiento y del Barroco.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Bajo de passacaglia en Re</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Re menor–Do–Si♭–La, con descenso del bajo y ficta.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Cadencia modal y bajo descendente</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Bajo: Re–Do–Si♭–La</span><span class=\"cap-pill green\">Si♭: ficta</span><span class=\"cap-pill red\">Do♯: sensible</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "D4",
                  "F4",
                  "A4",
                  "D5"
                ],
                "l": "i",
                "s": "Re menor"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "VII",
                "s": "Do mayor"
              },
              {
                "n": [
                  "Bb3",
                  "D4",
                  "F4",
                  "Bb4"
                ],
                "l": "VI",
                "s": "Si♭ mayor (ficta)"
              },
              {
                "n": [
                  "A3",
                  "C#4",
                  "E4",
                  "A4"
                ],
                "l": "V",
                "s": "La mayor (Do♯)"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.35,
            "dur": 1.18,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l1-03",
        "caption": "El bajo de passacaglia en redondas: Re–Do–Si♭–La.",
        "narrate": "Aísla ahora el bajo: Re, Do, Si bemol, La, cuatro redondas que descienden por grados. Ese tetracordio descendente se repite y sostiene variaciones, danzas y chaconas. La guitarra lo toca en las cuerdas graves y deja que las voces superiores cambien encima.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">El bajo de passacaglia aislado</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Cuatro redondas: Re–Do–Si♭–La.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Bajo de passacaglia</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Re–Do–Si♭–La</span><span class=\"cap-pill green\">Tetracordio descendente</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              4,
              4
            ],
            "barLabels": [
              "1",
              "2",
              "3",
              "4"
            ],
            "events": [
              {
                "n": [
                  "D4"
                ],
                "d": 4
              },
              {
                "n": [
                  "C4"
                ],
                "d": 4
              },
              {
                "n": [
                  "Bb3"
                ],
                "d": 4
              },
              {
                "n": [
                  "A3"
                ],
                "d": 4
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.5,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l1-04",
        "caption": "Tablatura, intabulación y música ficta.",
        "narrate": "Tres ideas ordenan este repertorio. La tablatura indica cuerda y traste, no altura absoluta. La intabulación adapta una obra vocal a la cuerda conservando sus voces. Y la música ficta agrupa las alteraciones que el intérprete aplicaba sin verlas escritas: el Si bemol contra el tritono, el Do sostenido o el Fa sostenido para formar sensibles de cadencia.",
        "html": "<div class=\"cap-kicker\">Claves</div><h2 class=\"cap-h2\">Tres ideas del repertorio antiguo</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Tablatura</h3><p>Línea por cuerda, número o letra por traste. Indica posición, no altura absoluta.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Intabulación</h3><p>Adaptación de una obra vocal polifónica a la cuerda: se conservan las voces principales.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Música ficta</h3><p>Alteraciones no escritas: Si♭ contra el tritono, Do♯ o Fa♯ para las sensibles de cadencia.</p></div></div>"
      },
      {
        "id": "m24l1-05",
        "caption": "El bajo continuo: línea cifrada que la guitarra realiza con acordes.",
        "narrate": "El bajo continuo es una línea de bajo cifrada que el intérprete completa con acordes. La guitarra de cinco órdenes se usó como instrumento de continuo: rasgueaba o arpegiaba el cifrado. El cifrado indica intervalos sobre el bajo, y el guitarrista los realiza cuidando que la línea del bajo y las funciones sigan siendo claras.",
        "html": "<div class=\"cap-kicker\">Bajo continuo</div><h2 class=\"cap-h2\">La guitarra como acompañante</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Qué es</h3><p>Una línea de bajo cifrada (6, 6/4, 7, 6/5…) que el intérprete completa con acordes.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Cómo se toca</h3><p>El guitarrista sostiene el bajo y realiza las voces superiores según las cifras, ajustando la disposición a las cuerdas.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Qué importa</h3><p>La claridad del bajo y de las funciones; los ornamentos y rasgueos aportan color, pero no tapan la armonía.</p></div></div>"
      },
      {
        "id": "m24l1-06",
        "caption": "Aula: resumen del repertorio antiguo y del bajo continuo.",
        "narrate": "En resumen: la vihuela y la guitarra barroca se escribían en tablatura y se pensaban modalmente; la música ficta aportaba sensibles y evitaba tritonos. El bajo de passacaglia, Re, Do, Si bemol, La, es un motor de variaciones. Y el bajo continuo convierte a la guitarra en instrumento de acompañamiento armónico.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 01</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Del Renacimiento al Barroco</div><ul class=\"cb-list\"><li>Tablatura: cuerda y traste.</li><li>Modalidad con ficta: Si♭ y sensibles.</li><li>Bajo continuo: línea cifrada que se completa.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Toca y reconoce</div><div class=\"cb-chips\"><span class=\"cb-chip\">Bajo Re–Do–Si♭–La</span><span class=\"cb-chip\">Cifra 6 y 6/4 sobre un bajo</span><span class=\"cb-chip\">Cadencia con Do♯ → Re</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Tablatura</span><span class=\"cap-pill green\">Ficta</span><span class=\"cap-pill red\">Continuo</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M24L2 · El clasicismo de la guitarra: Sor, Aguado y Giuliani */
  C.m24l2 = {
    "id": "m24l2",
    "kicker": "Módulo 24",
    "title": "El clasicismo de la guitarra: Sor, Aguado y Giuliani",
    "subtitle": "Frase clásica, melodía acompañada y estudio como microforma.",
    "scenes": [
      {
        "id": "m24l2-01",
        "caption": "Aula: el clasicismo de la guitarra y la frase clásica.",
        "narrate": "A finales del siglo dieciocho la guitarra de seis cuerdas sustituyó a la de cinco órdenes. Sor, Aguado y Giuliani construyeron un repertorio y una pedagogía que aún son la base de la enseñanza. Su ideal es la claridad: melodía cantable, bajo funcional, arpegio transparente y frases simétricas que se responden.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 02</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 24 · Cápsula 02</div><div class=\"cb-title\">El clasicismo de la guitarra</div><p class=\"cb-text\">Sor, Aguado y Giuliani: claridad, simetría y buen gusto.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tres nombres</div><ul class=\"cb-list\"><li><strong>Sor</strong>: melodía, pulgar y buen gusto.</li><li><strong>Aguado</strong>: digitación e igualdad de sonido.</li><li><strong>Giuliani</strong>: arpegios y brillantez.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">La frase clásica</div><div class=\"cb-chips\"><span class=\"cb-chip\">Oración</span><span class=\"cb-chip\">Período</span><span class=\"cb-chip\">Semicadencia → cadencia perfecta</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Melodía</span><span class=\"cap-pill green\">Bajo</span><span class=\"cap-pill red\">Arpegio</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.3,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m24l2-02",
        "caption": "Oración clásica: Do–Sol–Do–Sol7, con semicadencia final.",
        "narrate": "Escucha una oración clásica en Do mayor. La idea básica presenta la tónica; la respuesta mueve a la dominante; la continuación repite la idea y la frase se detiene en Sol séptima. Esa semicadencia deja la música abierta para que una segunda frase responda con la cadencia perfecta.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Esquema de oración clásica en Do</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Idea básica, respuesta, continuación y semicadencia en V7.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Oración clásica</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">I–V–I</span><span class=\"cap-pill green\">V7: semicadencia</span><span class=\"cap-pill red\">Frase abierta</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "idea básica"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "V",
                "s": "respuesta"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "continuación"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "semicadencia"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.35,
            "dur": 1.18,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l2-03",
        "caption": "Estudio modelo en Mi menor: i–V7–i (Mi menor–Si7–Mi menor).",
        "narrate": "Mira el esqueleto de un estudio clásico en Mi menor. La armonía es tónica, dominante séptima y tónica. En el Si7, la sensible Re sostenido sube a Mi y la séptima La baja a Sol. Un estudio de arpegios puede desarrollar este esquema durante muchas páginas sin salir de su claridad armónica.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Estudio modelo en Mi menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">i–V7–i: Mi menor–Si7–Mi menor.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Estudio de arpegios</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Re♯ ↑ Mi</span><span class=\"cap-pill green\">La ↓ Sol</span><span class=\"cap-pill red\">Cadencia auténtica</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "i",
                "s": "Mi menor"
              },
              {
                "n": [
                  "B3",
                  "D#4",
                  "F#4",
                  "A4"
                ],
                "l": "V7",
                "s": "Si7"
              },
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "i",
                "s": "Mi menor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.6,
            "dur": 1.4,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l2-04",
        "caption": "Tres rasgos del estilo clásico de guitarra.",
        "narrate": "En el clasicismo guitarrístico la melodía debe ser cantable; el bajo conduce la armonía con claridad y a veces comparte protagonismo con la voz superior; y el estudio funciona como una microforma dedicada a un solo problema: un arpegio, una cejilla, una extensión o un cambio de posición.",
        "html": "<div class=\"cap-kicker\">Rasgos de estilo</div><h2 class=\"cap-h2\">El guitarrista clásico</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Melodía cantabile</h3><p>La voz superior debe poder cantarse: frases claras, contorno cuidado, sin saltos gratuitos.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Bajo funcional</h3><p>El pulgar conduce la armonía; a veces el bajo o una voz interna lleva la melodía.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Estudio como microforma</h3><p>Un solo problema técnico-armónico por estudio: arpegio, cejilla, extensión, cambio de posición.</p></div></div>"
      },
      {
        "id": "m24l2-05",
        "caption": "Reducir un estudio clásico a bajo y melodía antes de tocar toda la textura.",
        "narrate": "Antes de tocar un estudio clásico, redúcelo a sus voces esenciales: el bajo y la melodía superior. Si esas dos líneas forman una cadena con sentido, el acompañamiento es comprensible. Después añade las voces internas y los arpegios, comprobando que la melodía sigue oyéndose por encima.",
        "html": "<div class=\"cap-kicker\">Leer un estudio</div><h2 class=\"cap-h2\">Reducir antes de tocar</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Bajo y melodía</h3><p>Toca solo el bajo y la voz superior. Si forman una cadena con sentido, el acompañamiento es comprensible.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Voces internas</h3><p>Añade después el relleno y los arpegios, comprobando que no tapan la melodía.</p></div></div>"
      },
      {
        "id": "m24l2-06",
        "caption": "Aula: resumen del clasicismo guitarrístico.",
        "narrate": "En resumen: Sor, Aguado y Giuliani consolidan la guitarra clásica y su pedagogía. La frase clásica se organiza en miembros simétricos con semicadencia y cadencia perfecta. El estudio suele ser una melodía acompañada con bajo funcional y arpegios, y para entenderlo conviene reducirlo primero a bajo y melodía.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 02</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Clasicismo en la guitarra</div><ul class=\"cb-list\"><li>Sor, Aguado y Giuliani consolidan la guitarra de seis cuerdas.</li><li>Frases simétricas: semicadencia y cadencia perfecta.</li><li>El estudio es una microforma con un problema técnico-armónico.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Reduce y analiza</div><div class=\"cb-chips\"><span class=\"cb-chip\">Toca el bajo solo</span><span class=\"cb-chip\">Canta la melodía</span><span class=\"cb-chip\">Identifica las cadencias</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Sor</span><span class=\"cap-pill green\">Aguado</span><span class=\"cap-pill red\">Giuliani</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M24L3 · Carcassi, Tárrega y la guitarra romántica */
  C.m24l3 = {
    "id": "m24l3",
    "kicker": "Módulo 24",
    "title": "Carcassi, Tárrega y la guitarra romántica",
    "subtitle": "Estudios progresivos, cromatismo, disminuidos y expresión.",
    "scenes": [
      {
        "id": "m24l3-01",
        "caption": "Aula: Carcassi, Tárrega y la guitarra romántica.",
        "narrate": "El siglo diecinueve lleva la guitarra del salón clásico al Romanticismo expresivo. Carcassi sistematiza la técnica en estudios progresivos; Tárrega, ya en el cambio de siglo, convierte la guitarra en un instrumento de matices delicados, con un lenguaje que incorpora cromatismos, acordes alterados y giros modales.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 03</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 24 · Cápsula 03</div><div class=\"cb-title\">Carcassi y Tárrega</div><p class=\"cb-text\">De los estudios progresivos al Romanticismo expresivo.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Carcassi</div><ul class=\"cb-list\"><li>Estudios op. 60.</li><li>Arpegios y posiciones.</li><li>Armonía clara con color.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Tárrega</div><div class=\"cb-chips\"><span class=\"cb-chip\">Portamento</span><span class=\"cb-chip\">Armónicos</span><span class=\"cb-chip\">Rubato</span><span class=\"cb-chip\">Tremolo</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Carcassi</span><span class=\"cap-pill green\">Tárrega</span><span class=\"cap-pill red\">Color</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.3,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m24l3-02",
        "caption": "Estudio modelo en Do: I–vi–ii–V7–I, textura de arpegio y armonía clara.",
        "narrate": "Escucha un esquema de estudio al estilo de Carcassi: Do, La menor, Re menor, Sol séptima y Do. El bajo y el arpegio se mueven con regularidad, y el Sol séptima conserva la sensible Si y la séptima Fa. La digitación busca formas abiertas y cómodas para que la mano izquierda no interrumpa el flujo.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Estudio modelo de Carcassi en Do</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">I–vi–ii–V7–I con textura de arpegio.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">I–vi–ii–V7–I</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Do–La m–Re m–Sol7–Do</span><span class=\"cap-pill green\">Bajo claro</span><span class=\"cap-pill red\">Arpegio regular</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "Do"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "vi",
                "s": "La menor"
              },
              {
                "n": [
                  "D4",
                  "F4",
                  "A4",
                  "D5"
                ],
                "l": "ii",
                "s": "Re menor"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "Sol7"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "Do"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.2,
            "dur": 1.05,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l3-03",
        "caption": "Preludio romántico en Mi menor: i–iv–V7–i, con el Si7 aportando la sensible Re♯.",
        "narrate": "Mira un esquema de preludio romántico: Mi menor, La menor, Si séptima y vuelta a Mi menor. El Si séptima aporta la sensible Re sostenido y la séptima La; ambas resuelven en Mi y Sol. En la guitarra se realiza con arpegios y un pequeño ritardando antes de la tónica.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Preludio romántico en Mi menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">i–iv–V7–i: Mi menor–La menor–Si7–Mi menor.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Preludio romántico</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Mi menor</span><span class=\"cap-pill green\">La menor</span><span class=\"cap-pill red\">Si7 → Mi menor</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "i",
                "s": "Mi menor"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "iv",
                "s": "La menor"
              },
              {
                "n": [
                  "B3",
                  "D#4",
                  "F#4",
                  "A4"
                ],
                "l": "V7",
                "s": "Si7"
              },
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "i",
                "s": "Mi menor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.45,
            "dur": 1.25,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l3-04",
        "caption": "Dominantes secundarias, séptimas disminuidas y préstamos modales en la guitarra romántica.",
        "narrate": "El Romanticismo amplía el color con dominantes secundarias, como La7 que toniciza Re menor o Mi7 que toniciza La menor; con séptimas disminuidas, acordes simétricos de gran tensión; y con préstamos modales como el cuarto menor o el sexto rebajado. Son recursos expresivos, no adornos: deben resolver con dirección clara.",
        "html": "<div class=\"cap-kicker\">Lenguaje romántico</div><h2 class=\"cap-h2\">Tres recursos</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Dominantes secundarias</h3><p>Tonicizan grados intermedios: La7 → Re menor, Mi7 → La menor.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Séptimas disminuidas</h3><p>Acordes simétricos de gran tensión que resuelven a distintas tonalidades.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Préstamos modales</h3><p>IV menor, ♭VI, ♭III: cambian el color sin abandonar la tonalidad.</p></div></div>"
      },
      {
        "id": "m24l3-05",
        "caption": "Tárrega: portamento, rubato, armónicos y frases íntimas.",
        "narrate": "Tárrega renueva la técnica y el repertorio con el portamento, el rubato, los armónicos y un cuidado extremo por el timbre. Sus preludios y estudios breves son frases íntimas donde la armonía acompaña al gesto melódico. El fraseo y el timbre forman parte del análisis armónico, no son un añadido superficial.",
        "html": "<div class=\"cap-kicker\">Tárrega</div><h2 class=\"cap-h2\">Expresión y timbre</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Portamento y rubato</h3><p>El deslizamiento entre notas y la flexibilidad del tempo subrayan la expresión sin perder la línea.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Armónicos y timbre</h3><p>Los armónicos, los apagados y los cambios de posición cambian el color de un mismo acorde.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Frases íntimas</h3><p>Preludios y estudios breves: la armonía acompaña el gesto melódico y crea un mundo delicado.</p></div></div>"
      },
      {
        "id": "m24l3-06",
        "caption": "Aula: resumen de la guitarra romántica.",
        "narrate": "En resumen: Carcassi organiza la técnica en estudios progresivos con arpegios claros; Tárrega lleva a la guitarra el cromatismo, los préstamos modales, el rubato y el refinamiento de timbre. Las dominantes secundarias y las séptimas disminuidas amplían la tensión expresiva sin abandonar del todo la tonalidad.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 03</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Carcassi y Tárrega</div><ul class=\"cb-list\"><li>Carcassi: estudios progresivos y arpegios claros.</li><li>Tárrega: cromatismo, timbre y expresividad.</li><li>La séptima disminuida y las secundarias amplían la tensión.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Toca y escucha</div><div class=\"cb-chips\"><span class=\"cb-chip\">Identifica el V7 en un estudio</span><span class=\"cb-chip\">Busca un IV menor o un disminuido</span><span class=\"cb-chip\">Compara dos posiciones del mismo acorde</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Carcassi</span><span class=\"cap-pill green\">Tárrega</span><span class=\"cap-pill red\">Expresión</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M24L4 · España y la guitarra: nacionalismo, transcripciones y flamenco */
  C.m24l4 = {
    "id": "m24l4",
    "kicker": "Módulo 24",
    "title": "España y la guitarra: nacionalismo, transcripciones y flamenco",
    "subtitle": "Modo frigio, cadencia andaluza, transcripción y rasgueado.",
    "scenes": [
      {
        "id": "m24l4-01",
        "caption": "Aula: la guitarra española, el modo frigio y la transcripción.",
        "narrate": "La guitarra se convirtió en emblema de lo español y después de lo latinoamericano. En el siglo diecinueve y sobre todo en el veinte, Albéniz, Granados, Falla y Tárrega llevaron a la guitarra ritmos andaluces, modos frigios y giros flamencos. Es un repertorio que exige entender el modo frigio y la cadencia andaluza tanto como la digitación.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 04</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 24 · Cápsula 04</div><div class=\"cb-title\">España y la guitarra</div><p class=\"cb-text\">Modo frigio, cadencia andaluza y transcripción.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Color español</div><ul class=\"cb-list\"><li>Modo frigio y frigio dominante.</li><li>Cadencia andaluza i–VII–VI–V.</li><li>Cuerdas al aire y rasgueado.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Transcripción</div><div class=\"cb-chips\"><span class=\"cb-chip\">Albéniz</span><span class=\"cb-chip\">Granados</span><span class=\"cb-chip\">Falla</span><span class=\"cb-chip\">Tárrega</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Frigio</span><span class=\"cap-pill green\">i–VII–VI–V</span><span class=\"cap-pill red\">Rasgueado</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.3,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m24l4-02",
        "caption": "Cadencia andaluza i–VII–VI–V en La menor, con bajo descendente y Mi mayor final.",
        "narrate": "Escucha la cadencia andaluza en La menor: La menor, Sol, Fa y Mi mayor. El bajo desciende La, Sol, Fa, Mi y el Mi mayor aporta el Sol sostenido. Es el gesto armónico más reconocible de la música española y aparece constantemente en la guitarra, en el flamenco y en la música de concierto.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Cadencia andaluza en La menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">i–VII–VI–V con bajo descendente La–Sol–Fa–Mi.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">i–VII–VI–V</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">La–Sol–Fa–Mi</span><span class=\"cap-pill green\">Sol♯: sensible</span><span class=\"cap-pill red\">Color español</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "i",
                "s": "La menor"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "VII",
                "s": "Sol mayor"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "VI",
                "s": "Fa mayor"
              },
              {
                "n": [
                  "E3",
                  "G#3",
                  "B3",
                  "E4"
                ],
                "l": "V",
                "s": "Mi mayor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.3,
            "dur": 1.15,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l4-03",
        "caption": "Cadencia frigia: Fa mayor → Mi mayor, con el semitono Fa–Mi y el Sol♯.",
        "narrate": "Escucha la cadencia frigia sobre Mi: Fa mayor y Mi mayor. El bajo desciende un semitono, Fa a Mi, y el acorde de Mi lleva Sol sostenido. Esa cadencia es uno de los sellos del modo frigio español. En la guitarra se asocia al rasgueado y a la música de inspiración andaluza.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Cadencia frigia: Fa mayor → Mi mayor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">El semitono Fa–Mi y el Sol♯ del acorde de Mi definen el color frigio.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">♭II → I</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Fa → Mi</span><span class=\"cap-pill green\">Sol♯: tercera de Mi</span><span class=\"cap-pill red\">Cadencia frigia</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "♭II",
                "s": "Fa mayor"
              },
              {
                "n": [
                  "E3",
                  "G#3",
                  "B3",
                  "E4"
                ],
                "l": "I",
                "s": "Mi mayor (frigio dominante)"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.9,
            "dur": 1.6,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l4-04",
        "caption": "Modo frigio, transcripción y gestos de rasgueado y tremolo.",
        "narrate": "El modo frigio tiene un semitono entre el segundo grado y la tónica, como Fa–Mi en Mi frigio; el quinto grado mayor aporta la sensible. Al transcribir se conservan melodía, bajo y funciones, adaptando registro y textura. El rasgueado y el tremolo añaden el gesto rítmico y expresivo de este repertorio.",
        "html": "<div class=\"cap-kicker\">Claves</div><h2 class=\"cap-h2\">Frigio, transcripción y gesto</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Modo frigio</h3><p>Semitono entre el segundo grado y la tónica (Fa–Mi en Mi frigio). El V mayor aporta la sensible.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Transcripción</h3><p>Se conservan melodía, bajo y funciones; se adaptan registro, octavas y textura a las seis cuerdas.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Rasgueado y tremolo</h3><p>Aportan el gesto rítmico y expresivo; el rasgueado se asocia a lo español y el tremolo a la melodía sostenida.</p></div></div>"
      },
      {
        "id": "m24l4-05",
        "caption": "Albéniz, Granados y Falla: la guitarra como imaginario y como instrumento real.",
        "narrate": "Muchas obras de Albéniz y Granados nacieron para piano, pero suenan a guitarra y fueron transcritas para ella. Falla dialogó directamente con el instrumento en su Homenaje a Debussy. Al escuchar una transcripción, pregúntate qué voces se conservan y qué se simplifica: la armonía esencial debe seguir de pie.",
        "html": "<div class=\"cap-kicker\">Escucha</div><h2 class=\"cap-h2\">Del piano a la guitarra</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Albéniz y Granados</h3><p>Obras pianísticas llenas de resonancias guitarrísticas, transcritas por Tárrega y otros.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Manuel de Falla</h3><p>El Homenaje a Debussy dialoga con la guitarra y con el flamenco.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Tu oído</h3><p>Pregunta siempre qué voz se conserva y qué se simplifica al pasar de un instrumento a otro.</p></div></div>"
      },
      {
        "id": "m24l4-06",
        "caption": "Aula: resumen de la guitarra española.",
        "narrate": "En resumen: la música española de guitarra se apoya en el modo frigio y en la cadencia andaluza i–VII–VI–V; la cadencia frigia Fa–Mi y el Sol sostenido del quinto grado mayor son rasgos de color. La transcripción conserva melodía, bajo y función armónica, y adapta textura y registro. Rasgueado, arpegio y tremolo forman parte de su retórica expresiva.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 04</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Color español</div><ul class=\"cb-list\"><li>Modo frigio y frigio dominante.</li><li>Cadencia andaluza: i–VII–VI–V.</li><li>Transcribir es conservar melodía, bajo y funciones.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Toca y transpórtala</div><div class=\"cb-chips\"><span class=\"cb-chip\">La m–Sol–Fa–Mi</span><span class=\"cb-chip\">Mi m–Re–Do–Si</span><span class=\"cb-chip\">Fa → Mi en Mi frigio</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Frigio</span><span class=\"cap-pill green\">Andaluza</span><span class=\"cap-pill red\">Transcribir</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M24L5 · La guitarra del siglo XX I: Ponce, Villa-Lobos y la expansión de la armonía */
  C.m24l5 = {
    "id": "m24l5",
    "kicker": "Módulo 24",
    "title": "La guitarra del siglo XX I: Ponce, Villa-Lobos y la expansión de la armonía",
    "subtitle": "Acordes añadidos, pedal, arpegio amplio y color modal.",
    "scenes": [
      {
        "id": "m24l5-01",
        "caption": "Aula: Ponce, Villa-Lobos y la expansión armónica de la guitarra.",
        "narrate": "En el siglo veinte la guitarra pasa del salón romántico a la sala de concierto con Ponce, Villa-Lobos y Segovia. La armonía se amplía: acordes añadidos, novenas, relaciones modales, pedales y resonancias que aprovechan las cuerdas al aire. La guitarra deja de imitar al piano para convertirse en un laboratorio de timbre.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 05</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 24 · Cápsula 05</div><div class=\"cb-title\">Ponce y Villa-Lobos</div><p class=\"cb-text\">La guitarra entra en la sala de concierto y amplía su armonía.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Dos nombres</div><ul class=\"cb-list\"><li><strong>Ponce</strong>: México, nacionalismo e impresionismo.</li><li><strong>Villa-Lobos</strong>: Brasil, Bach y color brasileño.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Recursos</div><div class=\"cb-chips\"><span class=\"cb-chip\">Acordes añadidos</span><span class=\"cb-chip\">Séptimas y novenas</span><span class=\"cb-chip\">Pedal</span><span class=\"cb-chip\">Cuartas</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Ponce</span><span class=\"cap-pill green\">Villa-Lobos</span><span class=\"cap-pill red\">Color</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.3,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m24l5-02",
        "caption": "Em(add9)–Cmaj7–B7–Em: el Fa♯ añadido y el Do séptima mayor dan un color modal.",
        "narrate": "Escucha Mi menor con novena añadida: Mi, Si, Fa sostenido, Sol. El Fa sostenido es una nota añadida que da color modal. Sigue Do séptima mayor, que actúa como sexto grado, y Si séptima, dominante que resuelve en Mi menor. La armonía sigue siendo tonal, pero el color es más rico.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Em(add9) → Cmaj7 → B7 → Em</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Un acorde añadido y un sexto grado con séptima mayor dan color modal.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Em(add9) – Cmaj7 – B7 – Em</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Em(add9): color</span><span class=\"cap-pill green\">Cmaj7 = VI7</span><span class=\"cap-pill red\">B7 → Em</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "E3",
                  "B3",
                  "F#4",
                  "G4"
                ],
                "l": "Em(add9)",
                "s": "Mi–Si–Fa♯–Sol"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "B4"
                ],
                "l": "Cmaj7",
                "s": "Do–Mi–Sol–Si"
              },
              {
                "n": [
                  "B3",
                  "D#4",
                  "F#4",
                  "A4"
                ],
                "l": "B7",
                "s": "Si–Re♯–Fa♯–La"
              },
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "Em",
                "s": "Mi menor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.45,
            "dur": 1.25,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l5-03",
        "caption": "Cadena modal i–iv–VI–V7–i en Mi menor: el Do mayor ilumina el relativo antes de la dominante.",
        "narrate": "Escucha otra progresión de sabor modal y romántico: Mi menor, La menor, Do mayor, Si séptima y Mi menor. El Do mayor, sexto grado, ilumina el relativo mayor antes de volver a la dominante. Es un esquema frecuente en preludios y estudios del siglo veinte y muestra cómo la guitarra puede cantar con armonías amplias.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Cadena modal: Em–Am–C–B7–Em</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">IV y VI iluminan el relativo mayor antes de la dominante.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">i–iv–VI–V7–i</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">La menor</span><span class=\"cap-pill green\">Do mayor = VI</span><span class=\"cap-pill red\">Si7 → Mi menor</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "i",
                "s": "Mi menor"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "iv",
                "s": "La menor"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "VI",
                "s": "Do mayor"
              },
              {
                "n": [
                  "B3",
                  "D#4",
                  "F#4",
                  "A4"
                ],
                "l": "V7",
                "s": "Si7"
              },
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "i",
                "s": "Mi menor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.25,
            "dur": 1.08,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l5-04",
        "caption": "Acordes añadidos, séptimas y novenas, pedal y cuerdas al aire.",
        "narrate": "El vocabulario del siglo veinte incluye acordes añadidos como add9 o add11, séptimas y novenas que aportan densidad, y el pedal, una nota mantenida que hace resonar la armonía y cohesiona la progresión. En la guitarra, las cuerdas al aire son pedales naturales que dan un color inconfundible.",
        "html": "<div class=\"cap-kicker\">Vocabulario</div><h2 class=\"cap-h2\">Ampliación de la armonía</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Acordes añadidos</h3><p>add9, add11: notas de color sobre tríadas y séptimas, sin perder la función.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Séptimas y novenas</h3><p>Cmaj7, Am7, D9… aportan densidad y nuevas tensiones.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Pedal y cuerdas al aire</h3><p>Una nota mantenida hace resonar la armonía y cohesiona la progresión.</p></div></div>"
      },
      {
        "id": "m24l5-05",
        "caption": "Ponce y Villa-Lobos: dos maestros que amplían el lenguaje de la guitarra.",
        "narrate": "Manuel Ponce, mexicano, y Heitor Villa-Lobos, brasileño, son dos pilares de la guitarra del siglo veinte. Ponce escribe sonatas, preludios y variaciones con un lenguaje que mezcla nacionalismo e impresionismo. Villa-Lobos deja doce Estudios y cinco Preludios, donde el contrapunto de Bach se encuentra con ritmos y colores de Brasil.",
        "html": "<div class=\"cap-kicker\">Dos maestros</div><h2 class=\"cap-h2\">Ponce y Villa-Lobos</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Manuel M. Ponce</h3><p>Mexicano. Sonatas, preludios, variaciones y obras breves: nacionalismo, impresionismo y escritura idiomática.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Heitor Villa-Lobos</h3><p>Brasileño. Doce Estudios, cinco Preludios, Bachianas: contrapunto de Bach, ritmos y colores de Brasil.</p></div></div>"
      },
      {
        "id": "m24l5-06",
        "caption": "Aula: resumen de Ponce, Villa-Lobos y la expansión armónica.",
        "narrate": "En resumen: Ponce y Villa-Lobos amplían el lenguaje de la guitarra con acordes añadidos, séptimas, novenas, pedal y color modal. La escritura guitarrística del siglo veinte piensa en la resonancia y el timbre como parte de la armonía. Para analizar un arpegio, redúcelo a sus notas reales y descubre su función.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 05</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Siglo XX I</div><ul class=\"cb-list\"><li>Acordes añadidos, séptimas y novenas.</li><li>Pedal y cuerdas al aire como resonancia.</li><li>El arpegio amplio es textura y armonía.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Reduce y analiza</div><div class=\"cb-chips\"><span class=\"cb-chip\">Toca un arpegio y reduce sus notas</span><span class=\"cb-chip\">Busca el pedal de una pieza</span><span class=\"cb-chip\">Identifica un acorde añadido</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">add9</span><span class=\"cap-pill green\">Pedal</span><span class=\"cap-pill red\">Color modal</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M24L6 · Leo Brouwer: pensamiento armónico y composición para guitarra */
  C.m24l6 = {
    "id": "m24l6",
    "kicker": "Módulo 24",
    "title": "Leo Brouwer: pensamiento armónico y composición para guitarra",
    "subtitle": "Anacrusa, silencio, ostinato, cuartas, ritmos cubanos y timbre.",
    "scenes": [
      {
        "id": "m24l6-01",
        "caption": "Aula: Leo Brouwer, la anacrusa y el silencio como material compositivo.",
        "narrate": "Leo Brouwer, nacido en La Habana en mil novecientos treinta y nueve, es una de las figuras mayores de la guitarra y de la composición latinoamericana. Su música recorre el nacionalismo cubano, la experimentación y una síntesis personalísima. Para Brouwer, la anacrusa, el silencio y la célula inicial generan toda la forma.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 06</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 24 · Cápsula 06</div><div class=\"cb-title\">Leo Brouwer</div><p class=\"cb-text\">Anacrusa, silencio, capas: otra manera de pensar la guitarra.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Ideas clave</div><ul class=\"cb-list\"><li>La <strong>anacrusa</strong> genera el material.</li><li>El <strong>silencio</strong> es forma y ritmo.</li><li>El <strong>ostinato</strong> crea capas y continuidad.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Sonoridades</div><div class=\"cb-chips\"><span class=\"cb-chip\">Cuartas</span><span class=\"cb-chip\">Cuerdas al aire</span><span class=\"cb-chip\">Ritmos cubanos</span><span class=\"cb-chip\">Técnica extendida</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Anacrusa</span><span class=\"cap-pill green\">Silencio</span><span class=\"cap-pill red\">Capas</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.3,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m24l6-02",
        "caption": "Célula de anacrusa y silencio: La–Do–Si–La y respuesta Mi–Re–Do–Si–La.",
        "narrate": "Escucha una célula brouweriana: después de un silencio suena La, Do, Si, La. Esa anacrusa genera el material. La respuesta amplía el ámbito: Mi, Re, Do, Si, La, y vuelve a cerrar. El silencio no es un hueco: articula la frase y da espacio a la resonancia.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Célula de anacrusa con silencios</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La–Do–Si–La tras un silencio; respuesta Mi–Re–Do–Si–La.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Anacrusa y silencio</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Silencio</span><span class=\"cap-pill green\">La–Do–Si–La</span><span class=\"cap-pill red\">Respuesta</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              4,
              4
            ],
            "barLabels": [
              "1",
              "2"
            ],
            "events": [
              {
                "rest": true,
                "d": 1.5
              },
              {
                "n": [
                  "A4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "B4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "A4"
                ],
                "d": 1
              },
              {
                "rest": true,
                "d": 1
              },
              {
                "n": [
                  "E5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "D5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "B4"
                ],
                "d": 0.5
              },
              {
                "rest": true,
                "d": 1
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.36,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l6-03",
        "caption": "Dos sonoridades por cuartas: La–Re–Sol–Do y las cuerdas al aire Mi–La–Re–Sol, con retorno.",
        "narrate": "Mira dos sonoridades por cuartas que se alternan. La primera, La, Re, Sol, Do, con notas pisadas; la segunda, Mi, La, Re, Sol, con cuerdas al aire. No hay función tonal ni cadencia: la forma nace de la alternancia, de la resonancia y del timbre. Es una textura por capas más que una progresión de acordes.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Cuartas y cuerdas al aire</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La–Re–Sol–Do / Mi–La–Re–Sol / La–Re–Sol–Do.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Cuartas y cuerdas al aire</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Cuartas</span><span class=\"cap-pill green\">Cuerdas al aire</span><span class=\"cap-pill red\">Sin cadencia</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "D4",
                  "G4",
                  "C5"
                ],
                "l": "Cuartas",
                "s": "La–Re–Sol–Do"
              },
              {
                "n": [
                  "E3",
                  "A3",
                  "D4",
                  "G4"
                ],
                "l": "Cuerdas al aire",
                "s": "Mi–La–Re–Sol"
              },
              {
                "n": [
                  "A3",
                  "D4",
                  "G4",
                  "C5"
                ],
                "l": "Cuartas",
                "s": "retorno"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.7,
            "dur": 1.45,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l6-04",
        "caption": "Anacrusa, silencio y ostinato como herramientas de composición.",
        "narrate": "La anacrusa es el impulso previo al tiempo fuerte que genera el material. El silencio recorta, articula y crea expectativa: es material compositivo. Y el ostinato es una célula que se repite y se transforma, ya sea rítmica, melódica o armónica. Con estas tres herramientas Brouwer construye capas y microformas.",
        "html": "<div class=\"cap-kicker\">Herramientas</div><h2 class=\"cap-h2\">Anacrusa, silencio y ostinato</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Anacrusa</h3><p>Impulso previo al tiempo fuerte que genera el material: una o dos notas, un intervalo, un ritmo.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Silencio</h3><p>Recorta, articula y da expectativa. Es material compositivo, no ausencia de música.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Ostinato</h3><p>Célula que se repite y se transforma; puede ser rítmica, melódica o armónica.</p></div></div>"
      },
      {
        "id": "m24l6-05",
        "caption": "Cuartas, timbre, técnica extendida y ritmos cubanos.",
        "narrate": "Brouwer trabaja con acordes por cuartas y cuerdas al aire que producen sonoridades abiertas. El timbre se vuelve material: armónicos, apagados, percusión sobre la tapa, tapping. Y los ritmos cubanos —son, guajira, rumba, danzón— aportan síncopas y contratiempos que se superponen en capas.",
        "html": "<div class=\"cap-kicker\">Color y ritmo</div><h2 class=\"cap-h2\">Cuartas, timbre y Cuba</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Cuartas y cuerdas al aire</h3><p>Sonoridades abiertas, sin tercera funcional, que se acercan a la armonía modal.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Timbre y técnica extendida</h3><p>Armónicos, apagados, percusión sobre la tapa y tapping: el sonido es material.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Ritmos cubanos</h3><p>Son, guajira, rumba, danzón: síncopas, contratiempos y celdas rítmicas que se superponen.</p></div></div>"
      },
      {
        "id": "m24l6-06",
        "caption": "Aula: resumen del pensamiento compositivo de Leo Brouwer.",
        "narrate": "En resumen: Brouwer integra anacrusa, silencio, ostinato, cuartas, ritmos cubanos y técnicas extendidas. La forma puede nacer de capas y transformaciones, no solo de frases simétricas. La alternancia de cuartas y cuerdas al aire crea sonoridades abiertas. Y la libertad contemporánea exige una notación y una digitación muy precisas.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 06</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Pensar con Brouwer</div><ul class=\"cb-list\"><li>Anacrusa, silencio y ostinato generan forma.</li><li>Cuartas y cuerdas al aire crean sonoridades abiertas.</li><li>La libertad exige notación y digitación precisas.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Componer con capas</div><div class=\"cb-chips\"><span class=\"cb-chip\">Ostinato de 4 notas</span><span class=\"cb-chip\">Melodía en anacrusa</span><span class=\"cb-chip\">Un silencio que separe</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Anacrusa</span><span class=\"cap-pill green\">Silencio</span><span class=\"cap-pill red\">Capas</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M24L7 · La guitarra venezolana y latinoamericana: Alirio Díaz, Lauro y el vals */
  C.m24l7 = {
    "id": "m24l7",
    "kicker": "Módulo 24",
    "title": "La guitarra venezolana y latinoamericana: Alirio Díaz, Lauro y el vals",
    "subtitle": "Vals criollo, joropo, pasaje y la escuela guitarrística venezolana.",
    "scenes": [
      {
        "id": "m24l7-01",
        "caption": "Aula: la guitarra venezolana, Alirio Díaz y Antonio Lauro.",
        "narrate": "La guitarra llegó a América con la colonia y se convirtió en el instrumento central de la música popular venezolana. En el siglo veinte, Alirio Díaz la llevó a los grandes escenarios del mundo e impulsó la obra de Antonio Lauro, cuyos valses y joropos son hoy repertorio obligado. Su armonía combina claridad tonal, giros modales y ritmos sincopados.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 07</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 24 · Cápsula 07</div><div class=\"cb-title\">Guitarra venezolana</div><p class=\"cb-text\">Alirio Díaz, Antonio Lauro, vals y joropo.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Dos nombres</div><ul class=\"cb-list\"><li><strong>Alirio Díaz</strong>: intérprete y difusor universal.</li><li><strong>Antonio Lauro</strong>: valses, suite y joropos.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Géneros</div><div class=\"cb-chips\"><span class=\"cb-chip\">Vals criollo 3/4</span><span class=\"cb-chip\">Joropo</span><span class=\"cb-chip\">Pasaje</span><span class=\"cb-chip\">Hemiolas</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Alirio Díaz</span><span class=\"cap-pill green\">Lauro</span><span class=\"cap-pill red\">Vals y joropo</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.3,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m24l7-02",
        "caption": "Vals criollo en La menor: i–iv–V7–i, con bajo en el tiempo 1 y acordes o arpegios en 2 y 3.",
        "narrate": "Escucha el esqueleto de un vals criollo en La menor: La menor, Re menor, Mi séptima y La menor. El bajo marca el tiempo uno y los acordes o arpegios responden en dos y tres. La melodía se mueve por grados y diseña el fraseo; el Mi séptima aporta la sensible Sol sostenido.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Vals criollo en La menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">i–iv–V7–i: La menor–Re menor–Mi7–La menor.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Vals criollo</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">3/4: bajo en 1</span><span class=\"cap-pill green\">Acordes en 2 y 3</span><span class=\"cap-pill red\">Sol♯: sensible</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "i",
                "s": "La menor"
              },
              {
                "n": [
                  "D4",
                  "F4",
                  "A4",
                  "D5"
                ],
                "l": "iv",
                "s": "Re menor"
              },
              {
                "n": [
                  "E3",
                  "G#3",
                  "B3",
                  "D4"
                ],
                "l": "V7",
                "s": "Mi7"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "i",
                "s": "La menor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.45,
            "dur": 1.25,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l7-03",
        "caption": "Melodía de vals en 3/4: Mi–Re–Mi–Re–Do | Si–Do–La.",
        "narrate": "Escucha un pequeño giro melódico en tres cuartos: Mi, Re, Mi, Re, Do, y después Si, Do, La. La melodía dibuja un arco y cae en la tónica La. En el vals criollo, esta línea se acompaña con bajo en el uno y acordes o arpegios en dos y tres; en el joropo, el acento desplazado y las hemiolas le dan un carácter más danzante.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Giro melódico de vals en 3/4</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Mi–Re–Mi–Re–Do | Si–Do–La.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Melodía en 3/4</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Tres tiempos</span><span class=\"cap-pill green\">Arco melódico</span><span class=\"cap-pill red\">Cae en La</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              3,
              4
            ],
            "barLabels": [
              "1",
              "2"
            ],
            "events": [
              {
                "n": [
                  "E5"
                ],
                "d": 1
              },
              {
                "n": [
                  "D5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "E5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "D5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "B4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "A4"
                ],
                "d": 2
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.42,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l7-04",
        "caption": "Alirio Díaz, Antonio Lauro y el vals criollo.",
        "narrate": "Alirio Díaz nació en Carora y fue uno de los grandes guitarristas del siglo veinte; difundió la obra de Antonio Lauro y la música latinoamericana. Lauro dejó valses, una suite venezolana y piezas inspiradas en el joropo. El vals criollo se escribe en tres cuartos, con bajo en el tiempo uno y acordes o arpegios en dos y tres.",
        "html": "<div class=\"cap-kicker\">La escuela venezolana</div><h2 class=\"cap-h2\">Alirio Díaz y Antonio Lauro</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Alirio Díaz</h3><p>Nacido en Carora, fue uno de los grandes guitarristas del siglo XX. Difundió a Lauro y la música latinoamericana y escribió ensayos sobre la guitarra venezolana.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Antonio Lauro</h3><p>Compositor y guitarrista. Valses venezolanos, Suite venezolana, El marabino, Carora, Angostura, Natalia y piezas de inspiración popular.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Vals criollo</h3><p>3/4; bajo en el tiempo 1 y acordes o arpegios en 2 y 3; melodía cantable y adornada.</p></div></div>"
      },
      {
        "id": "m24l7-05",
        "caption": "Joropo, pasaje y acompañamiento: ritmo y carácter de la guitarra venezolana.",
        "narrate": "El joropo combina tres cuartos y seis octavos en hemiolas, acentúa los contratiempos y usa rasgueos y arpegios vivos. El pasaje es una forma instrumental lírica y virtuosa del joropo. En ambos, el pulgar mantiene el bajo y la mano derecha responde con acordes o arpegios: la independencia rítmica es esencial.",
        "html": "<div class=\"cap-kicker\">Ritmo y carácter</div><h2 class=\"cap-h2\">Vals y joropo</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Joropo</h3><p>Combina 3/4 y 6/8 (hemiola), acentos desplazados, rasgueos y arpegios vivos.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Pasaje</h3><p>Forma instrumental lírica y virtuosa del joropo; la melodía y el acompañamiento se cruzan.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Acompañamiento</h3><p>El pulgar mantiene el bajo; la mano derecha responde con acordes o arpegios. La independencia rítmica es esencial.</p></div></div>"
      },
      {
        "id": "m24l7-06",
        "caption": "Aula: resumen de la guitarra venezolana y latinoamericana.",
        "narrate": "En resumen: Alirio Díaz y Antonio Lauro llevan la guitarra venezolana al concierto internacional. El vals criollo combina bajo en uno, acordes o arpegios en dos y tres, y una melodía cantable; el joropo y el pasaje aportan hemiolas, síncopas y rasgueos. La armonía es tonal, con dominantes secundarias y giros modales frecuentes.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 07</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Guitarra venezolana</div><ul class=\"cb-list\"><li>Alirio Díaz y Antonio Lauro: escuela y repertorio.</li><li>Vals criollo en 3/4: bajo en 1, acordes en 2 y 3.</li><li>Joropo y pasaje: hemiolas, síncopas y rasgueos.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Toca un vals</div><div class=\"cb-chips\"><span class=\"cb-chip\">Bajo en 1</span><span class=\"cb-chip\">Acordes en 2 y 3</span><span class=\"cb-chip\">Canta la melodía</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Vals 3/4</span><span class=\"cap-pill green\">Joropo</span><span class=\"cap-pill red\">Alirio Díaz</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M24L8 · Taller de análisis armónico y transcripción */
  C.m24l8 = {
    "id": "m24l8",
    "kicker": "Módulo 24",
    "title": "Taller de análisis armónico y transcripción",
    "subtitle": "Reducir, cifrar, interpretar y comentar una obra de guitarra.",
    "scenes": [
      {
        "id": "m24l8-01",
        "caption": "Aula: método de análisis armónico y transcripción para guitarra.",
        "narrate": "Analizar una obra de guitarra no es hacer una lista de acordes: es reconstruir la arquitectura que hay detrás de un arpegio, un pedal o una melodía acompañada. Este taller propone cinco pasos: escuchar con partitura, reducir la textura, cifrar las funciones, interpretar cadencias y regiones, y comentar la relación entre armonía, textura y digitación.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 08</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 24 · Cápsula 08</div><div class=\"cb-title\">Taller de análisis</div><p class=\"cb-text\">Escuchar, reducir, cifrar, interpretar y comentar.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Cinco pasos</div><ul class=\"cb-list\"><li>Escuchar con partitura.</li><li>Reducir a bajo, melodía y armonía.</li><li>Cifrar funciones.</li><li>Interpretar cadencias y regiones.</li><li>Comentar textura, digitación y efecto.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Objetivo</div><div class=\"cb-chips\"><span class=\"cb-chip\">Explicar lo que se oye</span><span class=\"cb-chip\">No solo etiquetar acordes</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Reducir</span><span class=\"cap-pill green\">Cifrar</span><span class=\"cap-pill red\">Comentar</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.3,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m24l8-02",
        "caption": "Reducción de un estudio en Sol mayor: I–vi–ii–V7–I–V7, con semicadencia final.",
        "narrate": "Mira la reducción de un estudio de ocho compases en Sol mayor: tónica, relativa, segundo grado, dominante séptima, tónica y dominante séptima final. La textura original podría ser un arpegio, pero la reducción deja ver la simetría y el equilibrio de funciones. La frase principal cierra en la tónica en el compás siete y el último V7 abre una semicadencia.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Modelo para reducir en Sol mayor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">I–vi–ii–V7–I–V7: ocho compases con semicadencia final.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">I–vi–ii–V7–I–V7</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">I–vi–ii–V7–I–V7</span><span class=\"cap-pill green\">Cierre en I</span><span class=\"cap-pill red\">Semicadencia final</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "I",
                "s": "compases 1–2"
              },
              {
                "n": [
                  "E3",
                  "G3",
                  "B3",
                  "E4"
                ],
                "l": "vi",
                "s": "compases 3–4"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "ii",
                "s": "compás 5"
              },
              {
                "n": [
                  "D4",
                  "F#4",
                  "A4",
                  "C5"
                ],
                "l": "V7",
                "s": "compás 6"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "I",
                "s": "compás 7"
              },
              {
                "n": [
                  "D4",
                  "F#4",
                  "A4",
                  "C5"
                ],
                "l": "V7",
                "s": "compás 8: semicadencia"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.1,
            "dur": 0.98,
            "vel": 0.43
          }
        ]
      },
      {
        "id": "m24l8-03",
        "caption": "Do–Sol/Si–La menor–Fa–Sol7: un bajo caminante Do–Si–La–Fa–Sol.",
        "narrate": "Escucha un modelo con bajo caminante: Do, Sol con Si en el bajo, La menor, Fa y Sol séptima. El bajo desciende Do, Si, La, Fa, Sol y las voces superiores se conducen con suavidad. La armonía se enriquece por la línea del bajo y no por acordes más complejos. Es un recurso muy idiomático en la guitarra.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Modelo con bajo caminante</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Do–Sol/Si–La menor–Fa–Sol7: el bajo desciende Do–Si–La–Fa–Sol.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Do–Sol/Si–La m–Fa–Sol7</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">I–V6–vi–IV–V7</span><span class=\"cap-pill green\">Bajo: Do–Si–La–Fa–Sol</span><span class=\"cap-pill red\">Bajo caminante</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "Do"
              },
              {
                "n": [
                  "B3",
                  "D4",
                  "G4",
                  "B4"
                ],
                "l": "V6",
                "s": "Sol/Si"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "vi",
                "s": "La menor"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "IV",
                "s": "Fa"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "Sol7"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.25,
            "dur": 1.1,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m24l8-04",
        "caption": "Reducir, cifrar y comentar: las tres operaciones del análisis.",
        "narrate": "El análisis se apoya en tres operaciones. Reducir es quedarse con el bajo estructural y la melodía principal en valores largos, eliminando arpegios y adornos. Cifrar es asignar grado y función a cada acorde reducido, señalando inversiones. Y comentar es relacionar la armonía con la textura, la digitación, el registro y el carácter expresivo.",
        "html": "<div class=\"cap-kicker\">Operaciones</div><h2 class=\"cap-h2\">Reducir, cifrar, comentar</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Reducir</h3><p>Escribir el bajo estructural y la melodía principal en valores largos; eliminar arpegios y adornos.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Cifrar</h3><p>Asignar grado y función a los acordes reducidos; señalar inversiones y notas del bajo.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Comentar</h3><p>Relacionar armonía con textura, digitación, registro y carácter expresivo.</p></div></div>"
      },
      {
        "id": "m24l8-05",
        "caption": "Preguntas para analizar una obra de guitarra: bajo y cadencias, textura, cromatismos y digitación, y comparación.",
        "narrate": "Al analizar una obra pregúntate por el bajo estructural y las cadencias; por la textura y cómo afecta a la percepción; por los cromatismos, préstamos y el condicionamiento de las cuerdas al aire; y compara tu reducción con la partitura, otras grabaciones y otras ediciones. La reducción no es única, pero debe explicar lo que oyes.",
        "html": "<div class=\"cap-kicker\">Qué mirar</div><h2 class=\"cap-h2\">Preguntas para una obra de guitarra</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Bajo y cadencias</h3><p>¿Cuál es el bajo estructural? ¿Dónde están las cadencias y de qué tipo son?</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Textura</h3><p>¿Bloque, arpegio, campanella, melodía con bajo o tremolo? ¿Cómo afecta a la percepción?</p></div><div class=\"cap-card gold cap-anim\" style=\"--i:2\"><h3>Cromatismos y digitación</h3><p>¿Hay préstamos modales o alteraciones? ¿Las cuerdas al aire condicionan la armonía?</p></div><div class=\"cap-card red cap-anim\" style=\"--i:3\"><h3>Comparar</h3><p>Compara tu reducción con la partitura y con otras grabaciones o ediciones.</p></div></div><div class=\"cap-row\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Escuchar</span><span class=\"cap-pill green\">Reducir</span><span class=\"cap-pill red\">Explicar</span></div>"
      },
      {
        "id": "m24l8-06",
        "caption": "Aula: resumen del taller de análisis y transcripción.",
        "narrate": "En resumen: el análisis de una obra de guitarra requiere escuchar, reducir, cifrar, interpretar y comentar. La reducción separa bajo estructural, melodía y armonía de arpegios y adornos. El bajo caminante enriquece la armonía con movimientos por grados. Y el comentario debe relacionar armonía, textura, digitación y efecto expresivo.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de guitarra</span><span class=\"cap-class-topic\">Módulo 24 · Cápsula 08</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Escuchar con mapa</div><ul class=\"cb-list\"><li>Escuchar, reducir, cifrar, interpretar y comentar.</li><li>El bajo caminante enriquece la armonía.</li><li>La reducción debe explicar lo que se oye.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Analiza una obra</div><div class=\"cb-chips\"><span class=\"cb-chip\">Marca las cadencias</span><span class=\"cb-chip\">Escribe el bajo estructural</span><span class=\"cb-chip\">Comenta la textura</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Reducir</span><span class=\"cap-pill green\">Cifrar</span><span class=\"cap-pill red\">Comentar</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M25L1 · La idea compositiva y el taller de guitarra */
  C.m25l1 = {
    "id": "m25l1",
    "kicker": "Módulo 25",
    "title": "La idea compositiva y el taller de guitarra",
    "subtitle": "Célula, motivo, tema, textura y el oficio de componer para guitarra.",
    "scenes": [
      {
        "id": "m25l1-01",
        "caption": "Aula de composición: célula, motivo y tema; componer en la guitarra y planificar en papel.",
        "narrate": "Bienvenidos al aula de composición. Componer para guitarra empieza con una idea que pertenece al instrumento: un intervalo que la mano encuentra con facilidad, un ritmo que el pulgar y los dedos pueden sostener, una resonancia de cuerda al aire. Hoy pensamos la obra como un proyecto que va de la célula al plan formal, sin separar invención y digitación.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 01</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 25 · Cápsula 01</div><div class=\"cb-title\">La idea compositiva</div><p class=\"cb-text\">De la célula al tema: pensar con el oído y con el mástil.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tres niveles</div><ul class=\"cb-list\"><li><strong>Célula</strong>: dos o tres notas, un intervalo, un ritmo.</li><li><strong>Motivo</strong>: figura breve con identidad.</li><li><strong>Tema</strong>: frase que integra motivo, armonía y carácter.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Dos maneras</div><div class=\"cb-chips\"><span class=\"cb-chip\">Componer en la guitarra</span><span class=\"cb-chip\">Planificar en papel</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Célula</span><span class=\"cap-pill green\">Motivo</span><span class=\"cap-pill red\">Tema</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m25l1-02",
        "caption": "Célula y respuesta en La menor: Mi–Re–Do–Si–La | Do–Si–La (silencio).",
        "narrate": "Escucha una célula y su respuesta. Primero desciende por grados: Mi, Re, Do, Si, La. Después responde Do, Si, La y deja un silencio. La célula ya contiene el ADN melódico de la pieza: el descenso por grados y el ritmo. El silencio final abre espacio a la repetición o a la transformación.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Célula y respuesta en La menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Mi–Re–Do–Si–La | Do–Si–La y silencio.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Célula y respuesta</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Mi–Re–Do–Si–La</span><span class=\"cap-pill green\">Respuesta más breve</span><span class=\"cap-pill red\">Silencio final</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              4,
              4
            ],
            "barLabels": [
              "1",
              "2"
            ],
            "events": [
              {
                "n": [
                  "E5"
                ],
                "d": 1
              },
              {
                "n": [
                  "D5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "B4"
                ],
                "d": 1
              },
              {
                "n": [
                  "A4"
                ],
                "d": 1
              },
              {
                "n": [
                  "C5"
                ],
                "d": 1
              },
              {
                "n": [
                  "B4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "A4"
                ],
                "d": 0.5
              },
              {
                "rest": true,
                "d": 2
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.36,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l1-03",
        "caption": "Esquema armónico en La menor: i–VI–III–V (La menor–Fa–Do–Mi).",
        "narrate": "Mira un esquema armónico sencillo para un estudio: La menor, Fa, Do y Mi mayor. La mano izquierda encuentra formas abiertas y la melodía puede desarrollarse sobre él con la célula anterior. Observa el descenso del bajo La–Fa–Do–Mi y el Sol sostenido del último acorde, sensible de La.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Esquema armónico de taller en La menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">i–VI–III–V: La menor–Fa–Do–Mi.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">i–VI–III–V</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">La menor</span><span class=\"cap-pill green\">Fa–Do</span><span class=\"cap-pill red\">Mi: sensible Sol♯</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "E4",
                  "A4",
                  "C5"
                ],
                "l": "i",
                "s": "La menor"
              },
              {
                "n": [
                  "F3",
                  "C4",
                  "F4",
                  "A4"
                ],
                "l": "VI",
                "s": "Fa mayor"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "III",
                "s": "Do mayor"
              },
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G#4"
                ],
                "l": "V",
                "s": "Mi mayor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.35,
            "dur": 1.18,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l1-04",
        "caption": "Repetición, variación, secuencia, inversión y fragmentación.",
        "narrate": "Para desarrollar la célula puedes repetirla, variarla, trasladarla a otro grado en secuencia, invertir la dirección de sus intervalos o fragmentarla. Cada transformación conserva algo reconocible y cambia otra cosa. Schoenberg llama a esto trabajo temático: la obra entera nace de una idea breve que se despliega.",
        "html": "<div class=\"cap-kicker\">Desarrollo</div><h2 class=\"cap-h2\">Transformar la célula</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Repetición y variación</h3><p>Repite la célula igual o cambia su ritmo, su intervalo, su armonía o su timbre.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Secuencia</h3><p>Traslada la célula a otro grado o altura, manteniendo su perfil.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Inversión y fragmentación</h3><p>Cambia la dirección de los intervalos o usa solo una parte del motivo.</p></div></div>"
      },
      {
        "id": "m25l1-05",
        "caption": "Taller: componer en la guitarra o para la guitarra, y planificar antes de escribir.",
        "narrate": "Componer en la guitarra aprovecha la resonancia, las cuerdas al aire y los gestos de la mano, pero corre el riesgo de repetir fórmulas cómodas. Componer para la guitarra, lejos del instrumento, favorece la imaginación formal pero exige comprobar la digitación. El mejor método combina ambos: boceto en el instrumento y plan en papel.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 01</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Taller</div><div class=\"cb-title\">¿En la guitarra o para la guitarra?</div><ul class=\"cb-list\"><li><strong>En</strong> la guitarra: aprovecha resonancia y gestos; riesgo de fórmulas cómodas.</li><li><strong>Para</strong> la guitarra: libertad formal; exige comprobar digitación y registro.</li><li><strong>Método</strong>: boceto en el instrumento, plan en papel.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Antes de escribir</div><div class=\"cb-chips\"><span class=\"cb-chip\">Célula</span><span class=\"cb-chip\">Esquema armónico</span><span class=\"cb-chip\">Textura</span><span class=\"cb-chip\">Plan de 8 compases</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Boceto</span><span class=\"cap-pill green\">Plan</span><span class=\"cap-pill red\">Revisión</span></div>\n</div>",
        "steps": [
          {
            "at": 4.6,
            "add": "step-b2"
          }
        ]
      },
      {
        "id": "m25l1-06",
        "caption": "Aula: resumen de la idea compositiva y del taller inicial.",
        "narrate": "En resumen: célula, motivo y tema son niveles de una misma idea; la célula es la unidad mínima. La repetición, la variación, la secuencia, la inversión y la fragmentación la desarrollan. Componer en la guitarra y planificar en papel se complementan. Y recuerda: la idea manda, pero la guitarra responde.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 01</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">La idea manda</div><ul class=\"cb-list\"><li>Célula → motivo → tema.</li><li>Repetición, variación, secuencia, inversión, fragmentación.</li><li>La guitarra responde: si una célula pide cuerda al aire, déjala crecer.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Cinco minutos</div><div class=\"cb-chips\"><span class=\"cb-chip\">Escribe una célula de 4 notas</span><span class=\"cb-chip\">Inventa una respuesta</span><span class=\"cb-chip\">Arpegia un acorde con ella</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Célula</span><span class=\"cap-pill green\">Plan</span><span class=\"cap-pill red\">Guitarra</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M25L2 · Taller de estilo barroco: invención, danza y bajo continuo */
  C.m25l2 = {
    "id": "m25l2",
    "kicker": "Módulo 25",
    "title": "Taller de estilo barroco: invención, danza y bajo continuo",
    "subtitle": "Bajo cifrado, secuencias, forma binaria y ornamentos en la guitarra.",
    "scenes": [
      {
        "id": "m25l2-01",
        "caption": "Aula: gramática del Barroco para componer en la guitarra.",
        "narrate": "El Barroco es el gran laboratorio del bajo continuo y de la forma binaria. Componer para guitarra en este estilo no consiste en imitar a Bach, sino en comprender sus reglas: una línea de bajo que camina, secuencias que impulsan el discurso, cadencias que modulan y una textura que puede ser contrapuntística o de arpegio.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 02</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 25 · Cápsula 02</div><div class=\"cb-title\">Taller de estilo barroco</div><p class=\"cb-text\">Bajo continuo, secuencia, forma binaria y ornamentos.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">La gramática</div><ul class=\"cb-list\"><li>El <strong>bajo</strong> define la armonía.</li><li>Las <strong>secuencias</strong> impulsan el desarrollo.</li><li>La <strong>forma binaria</strong> A–B organiza las danzas.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">La guitarra</div><div class=\"cb-chips\"><span class=\"cb-chip\">Bajo primero</span><span class=\"cb-chip\">Cifra y voces</span><span class=\"cb-chip\">Campanella y ornamentos</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Bajo</span><span class=\"cap-pill green\">Secuencia</span><span class=\"cap-pill red\">Binaria</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m25l2-02",
        "caption": "Secuencia barroca por quintas: Do–La menor–Re menor–Sol7–Do.",
        "narrate": "Escucha una secuencia barroca por quintas: Do, La menor, Re menor, Sol séptima y Do. El bajo desciende por quintas, Do, La, Re, Sol, Do, y cada acorde prepara el siguiente. Es un modelo que puede ornamentarse con notas de paso en las voces superiores y repetirse en otra posición para ganar desarrollo.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Secuencia por quintas con bajo caminante</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Do–La menor–Re menor–Sol7–Do: I–vi–ii–V7–I.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Secuencia por quintas</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Do–La–Re–Sol–Do</span><span class=\"cap-pill green\">Bajo por quintas</span><span class=\"cap-pill red\">Secuencia</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "Do mayor"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "vi",
                "s": "La menor"
              },
              {
                "n": [
                  "D4",
                  "F4",
                  "A4",
                  "D5"
                ],
                "l": "ii",
                "s": "Re menor"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "Sol7"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "Do mayor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.25,
            "dur": 1.1,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l2-03",
        "caption": "Plan armónico binario en Sol: A va de la tónica a la dominante; B explora la relativa y vuelve a la dominante.",
        "narrate": "Mira un plan armónico binario en Sol mayor. La sección A parte de la tónica y se detiene en la dominante. La sección B explora la relativa menor, Mi menor, y vuelve a la dominante para cerrar. En una forma binaria completa se añade la vuelta a la tónica tras el V7. Diseña primero este viaje tonal y después escribe las notas.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Plan armónico de una forma binaria</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">A: I–vi–IV–V7 | B: vi–V7 (y vuelta a I).</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Forma binaria en Sol</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">A: Sol → Re7</span><span class=\"cap-pill green\">B: Mi menor → Re7</span><span class=\"cap-pill red\">Forma binaria</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "A",
                "s": "I"
              },
              {
                "n": [
                  "E3",
                  "G3",
                  "B3",
                  "E4"
                ],
                "l": "A",
                "s": "vi"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "A",
                "s": "IV"
              },
              {
                "n": [
                  "D4",
                  "F#4",
                  "A4",
                  "C5"
                ],
                "l": "A",
                "s": "V7"
              },
              {
                "n": [
                  "E3",
                  "G3",
                  "B3",
                  "E4"
                ],
                "l": "B",
                "s": "vi (nueva región)"
              },
              {
                "n": [
                  "D4",
                  "F#4",
                  "A4",
                  "C5"
                ],
                "l": "B",
                "s": "V7 → I"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.15,
            "dur": 1.02,
            "vel": 0.43
          }
        ]
      },
      {
        "id": "m25l2-04",
        "caption": "Bajo, secuencia e imitación, ornamentos: tres decisiones del taller barroco.",
        "narrate": "En el taller barroco hay tres decisiones fundamentales. Primero, el bajo y su cifra: escribe el bajo en valores largos, cántalo y realiza las voces con cuerdas al aire. Segundo, la secuencia y la imitación: repite un modelo en distintos grados o haz que una voz responda a otra. Tercero, los ornamentos: trinos, mordentes y apoyaturas que resuelven por grado conjunto.",
        "html": "<div class=\"cap-kicker\">Oficio barroco</div><h2 class=\"cap-h2\">Tres decisiones</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Bajo y cifra</h3><p>Escribe el bajo en valores largos y cántalo. Después realiza el cifrado con voces cercanas y cuerdas al aire.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Secuencia e imitación</h3><p>Repite un modelo en distintos grados o imita una voz en otra; genera desarrollo sin perder unidad.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Ornamentos</h3><p>Trinos, mordentes y apoyaturas en la melodía o el bajo; siempre resuelven por grado conjunto.</p></div></div>"
      },
      {
        "id": "m25l2-05",
        "caption": "Taller barroco: pasos para una invención o danza y errores que evitar.",
        "narrate": "Para componer una invención o una danza barroca, empieza por el bajo y la secuencia; realiza el cifrado con dos o tres voces; planifica la sección A hacia la dominante y la B de vuelta a la tónica; y añade ornamentos y campanella con criterio. Evita quedarte en acordes en bloque sin movimiento, los ornamentos sin dirección y las secuencias interminables.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 02</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Taller barroco</div><div class=\"cb-title\">Pasos de una invención o danza</div><ul class=\"cb-list\"><li>Elige el bajo y la secuencia.</li><li>Realiza el cifrado con dos o tres voces.</li><li>Planifica A hacia la dominante y B de vuelta.</li><li>Añade ornamentos y campanella.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Evita</div><div class=\"cb-chips\"><span class=\"cb-chip\">Acordes en bloque sin movimiento</span><span class=\"cb-chip\">Ornamentos sin dirección</span><span class=\"cb-chip\">Secuencias interminables</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Bajo</span><span class=\"cap-pill green\">Cifra</span><span class=\"cap-pill red\">Ornamento</span></div>\n</div>",
        "steps": [
          {
            "at": 4.6,
            "add": "step-b2"
          }
        ]
      },
      {
        "id": "m25l2-06",
        "caption": "Aula: resumen del taller de estilo barroco.",
        "narrate": "En resumen: el barroco se organiza sobre el bajo continuo, la secuencia, la imitación y la forma binaria. La secuencia por quintas es un motor de desarrollo y modulación. En la guitarra, escribe y canta primero el bajo; después realiza las voces con cuerdas al aire, campanella y ornamentos. El movimiento de las voces es lo que hace barroco al estilo.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 02</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Barroco en la guitarra</div><ul class=\"cb-list\"><li>Bajo continuo, secuencia e imitación.</li><li>Forma binaria con viaje tonal.</li><li>Campanella, cuerdas al aire y ornamentos.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Ocho compases</div><div class=\"cb-chips\"><span class=\"cb-chip\">Bajo por quintas</span><span class=\"cb-chip\">Sección A → V</span><span class=\"cb-chip\">Sección B → I</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Bajo</span><span class=\"cap-pill green\">Secuencia</span><span class=\"cap-pill red\">Binaria</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M25L3 · Taller de estilo clásico: frase, simetría y variación */
  C.m25l3 = {
    "id": "m25l3",
    "kicker": "Módulo 25",
    "title": "Taller de estilo clásico: frase, simetría y variación",
    "subtitle": "Oración, período, ritmo armónico, tema con variaciones y minueto.",
    "scenes": [
      {
        "id": "m25l3-01",
        "caption": "Aula: la frase clásica, la oración, el período y el tema con variaciones.",
        "narrate": "El clasicismo no busca la sorpresa constante sino el equilibrio: frases que se responden, cadencias que puntúan, un tema que se reconoce y se transforma. En la guitarra, Sor y Aguado demostraron que ese ideal podía realizarse con melodía cantable, bajo funcional y un acompañamiento transparente.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 03</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 25 · Cápsula 03</div><div class=\"cb-title\">Taller de estilo clásico</div><p class=\"cb-text\">Claridad, simetría y equilibrio: la frase que respira.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Formas de frase</div><ul class=\"cb-list\"><li><strong>Oración</strong>: idea básica + continuación + cadencia.</li><li><strong>Período</strong>: antecedente + consecuente.</li><li>Cadencias simétricas y claras.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Recursos</div><div class=\"cb-chips\"><span class=\"cb-chip\">Tema con variaciones</span><span class=\"cb-chip\">Minueto</span><span class=\"cb-chip\">Arpegio y melodía acompañada</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Simetría</span><span class=\"cap-pill green\">Cadencia</span><span class=\"cap-pill red\">Variación</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m25l3-02",
        "caption": "Tema clásico en Do mayor: I–vi–ii–V7–I, con cadencia final.",
        "narrate": "Escucha un tema clásico en Do mayor: tónica, relativa, segundo grado, dominante séptima y tónica. La idea básica ocupa los primeros compases, el contraste sigue y la cadencia cierra. El Sol séptima conserva la sensible y la séptima. La mano izquierda puede acompañar con arpegios y una melodía sencilla.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Tema clásico en Do mayor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">I–vi–ii–V7–I: idea, contraste, preparación y cadencia.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Tema clásico</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">I–vi–ii–V7–I</span><span class=\"cap-pill green\">Simetría</span><span class=\"cap-pill red\">Cadencia final</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "idea básica"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "vi",
                "s": "contraste"
              },
              {
                "n": [
                  "D4",
                  "F4",
                  "A4",
                  "D5"
                ],
                "l": "ii",
                "s": "preparación"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "dominante"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "I",
                "s": "cadencia"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.25,
            "dur": 1.1,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l3-03",
        "caption": "Gesto de minueto en 3/4: Sol (blanca)–La (negra) | Si (blanca)–Do (negra).",
        "narrate": "Escucha un gesto de minueto en tres cuartos. La melodía sube Sol, La, Si, Do con ritmo de blanca y negra. El tres por tres se apoya en ese balance. Una segunda semifrase podría responder descendiendo y cerrar en la tónica. Fíjate en la claridad del contorno y en la simetría de los dos compases.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Gesto de minueto en 3/4</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Sol–La | Si–Do: blanca–negra en dos compases.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Minueto en 3/4</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">3/4: blanca–negra</span><span class=\"cap-pill green\">Ascenso por grados</span><span class=\"cap-pill red\">Respuesta descendente</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              3,
              4
            ],
            "barLabels": [
              "1",
              "2"
            ],
            "events": [
              {
                "n": [
                  "G4"
                ],
                "d": 2
              },
              {
                "n": [
                  "A4"
                ],
                "d": 1
              },
              {
                "n": [
                  "B4"
                ],
                "d": 2
              },
              {
                "n": [
                  "C5"
                ],
                "d": 1
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.42,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l3-04",
        "caption": "Oración, período y tema con variaciones: las formas clásicas básicas.",
        "narrate": "La oración presenta una idea básica, la continúa y cierra con una cadencia, activando el ritmo armónico hacia el final. El período tiene un antecedente que suspende y un consecuente que concluye. Y el tema con variaciones mantiene la estructura armónica mientras transforma textura, ritmo, color o registro. Son las formas clásicas básicas.",
        "html": "<div class=\"cap-kicker\">Estructura</div><h2 class=\"cap-h2\">Oración, período y variaciones</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Oración</h3><p>Idea básica (2 compases) + continuación + cadencia. El ritmo armónico se activa hacia el final.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Período</h3><p>Antecedente que suspende en semicadencia + consecuente que concluye con cadencia perfecta.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Tema con variaciones</h3><p>Se mantiene la estructura armónica y se transforman textura, ritmo, color o registro.</p></div></div>"
      },
      {
        "id": "m25l3-05",
        "caption": "Taller clásico: plan de variaciones y regla de reconocibilidad armónica.",
        "narrate": "Para escribir un tema con variaciones, planifica al menos cuatro variaciones. La primera puede arpegiar el acompañamiento y mantener la melodía arriba. La segunda lleva la melodía al bajo o a una voz interna. La tercera añade figuraciones rítmicas o un cambio de modo. La cuarta usa campanella, armónicos o una coda. La armonía debe seguir reconociéndose.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 03</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Taller clásico</div><div class=\"cb-title\">Plan de variaciones</div><ul class=\"cb-list\"><li><strong>Tema</strong>: melodía clara, 8 o 16 compases.</li><li><strong>Var. 1</strong>: arpegio y melodía arriba.</li><li><strong>Var. 2</strong>: melodía en el bajo o voz interna.</li><li><strong>Var. 3</strong>: figuraciones rítmicas o cambio de modo.</li><li><strong>Var. 4</strong>: campanella, armónicos o coda.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Regla</div><div class=\"cb-chips\"><span class=\"cb-chip\">La armonía se reconoce</span><span class=\"cb-chip\">La melodía se canta primero</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Tema</span><span class=\"cap-pill green\">Variación</span><span class=\"cap-pill red\">Coda</span></div>\n</div>",
        "steps": [
          {
            "at": 4.6,
            "add": "step-b2"
          }
        ]
      },
      {
        "id": "m25l3-06",
        "caption": "Aula: resumen del taller de estilo clásico.",
        "narrate": "En resumen: la frase clásica se organiza en semifrases simétricas con cadencias claras. La oración y el período son los esquemas básicos. El tema con variaciones mantiene la armonía y transforma textura, ritmo, color o registro. Y recuerda: escribe y canta primero la melodía; después armonízala con el bajo y el relleno.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 03</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Clasicismo</div><ul class=\"cb-list\"><li>Simetría de frases y cadencias claras.</li><li>Melodía primero; después el bajo y el relleno.</li><li>Variar sin perder la estructura armónica.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Oración en 4 compases</div><div class=\"cb-chips\"><span class=\"cb-chip\">Idea básica</span><span class=\"cb-chip\">Continuación</span><span class=\"cb-chip\">Semicadencia en V</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Frase</span><span class=\"cap-pill green\">Simetría</span><span class=\"cap-pill red\">Variación</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M25L4 · Primer romanticismo: canción, arpegio y color */
  C.m25l4 = {
    "id": "m25l4",
    "kicker": "Módulo 25",
    "title": "Primer romanticismo: canción, arpegio y color",
    "subtitle": "Melodía lírica, arpegio, dominantes secundarias, disminuidos y relaciones de tercera.",
    "scenes": [
      {
        "id": "m25l4-01",
        "caption": "Aula: el primer romanticismo y sus formas para guitarra.",
        "narrate": "El primer romanticismo convierte la armonía en vehículo de emoción. La melodía se vuelve canción, el acompañamiento se arpegia y los acordes se enriquecen con séptimas, dominantes secundarias y relaciones de tercera que sorprenden sin romper el centro tonal. En la guitarra, este estilo encontró un cauce natural en el preludio, la romanza y el nocturno.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 04</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 25 · Cápsula 04</div><div class=\"cb-title\">Primer romanticismo</div><p class=\"cb-text\">La armonía como emoción: canción, arpegio y color.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Rasgos</div><ul class=\"cb-list\"><li>Melodía <strong>lírica</strong> y cantable.</li><li>Acompañamiento <strong>arpegiado</strong>.</li><li>Color: secundarias, disminuidos, préstamos.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Formas</div><div class=\"cb-chips\"><span class=\"cb-chip\">Preludio</span><span class=\"cb-chip\">Romanza</span><span class=\"cb-chip\">Nocturno</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Melodía</span><span class=\"cap-pill green\">Arpegio</span><span class=\"cap-pill red\">Color</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m25l4-02",
        "caption": "Preludio romántico en La menor: i–VI–III–V–i.",
        "narrate": "Escucha un preludio romántico en La menor: La menor, Fa, Do, Mi mayor y vuelta a La menor. La progresión recorre la relativa mayor y regresa a la tónica. Con un acompañamiento en arpegio y una melodía que asciende hacia el Mi agudo antes de descender se obtiene el carácter de preludio romántico.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Preludio romántico en La menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">i–VI–III–V7–i: La menor–Fa–Do–Mi–La menor.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Preludio en La menor</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">La m–Fa–Do–Mi</span><span class=\"cap-pill green\">Sol♯: sensible</span><span class=\"cap-pill red\">Vuelta a La menor</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "E4",
                  "A4",
                  "C5"
                ],
                "l": "i",
                "s": "La menor"
              },
              {
                "n": [
                  "F3",
                  "C4",
                  "F4",
                  "A4"
                ],
                "l": "VI",
                "s": "Fa mayor"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "III",
                "s": "Do mayor"
              },
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G#4"
                ],
                "l": "V",
                "s": "Mi mayor"
              },
              {
                "n": [
                  "A3",
                  "E4",
                  "A4",
                  "C5"
                ],
                "l": "i",
                "s": "La menor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.25,
            "dur": 1.1,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l4-03",
        "caption": "Color romántico: Mi menor–Do mayor–Re♯ disminuido–Mi menor.",
        "narrate": "Escucha un recurso de color romántico: Mi menor, Do mayor, un acorde disminuido sobre Re sostenido y vuelta a Mi menor. El Re sostenido es la sensible de Mi y el acorde actúa como dominante sin fundamental. Llega desde Do por cromatismo y resuelve en la tónica. Es una pequeña puerta de color expresivo.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Color romántico: disminuido de paso</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">Mi menor–Do mayor–Re♯ disminuido–Mi menor.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Mi m–Do–vii°7–Mi m</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Re♯: sensible de Mi</span><span class=\"cap-pill green\">Do: séptima</span><span class=\"cap-pill red\">Color cromático</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "i",
                "s": "Mi menor"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "VI",
                "s": "Do mayor"
              },
              {
                "n": [
                  "D#4",
                  "F#4",
                  "A4",
                  "C5"
                ],
                "l": "vii°7",
                "s": "Re♯ disminuido (paso)"
              },
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "i",
                "s": "Mi menor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.4,
            "dur": 1.22,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l4-04",
        "caption": "Dominantes secundarias, séptimas disminuidas y relaciones de tercera.",
        "narrate": "El romanticismo temprano amplía el color con dominantes secundarias, séptimas disminuidas y relaciones de tercera. La7 toniciza Re menor; Mi7 toniciza La menor; un disminuido puede resolver a varias tonalidades; y los acordes relacionados por terceras, como Do, La bemol y Mi, cambian el color sin seguir el círculo de quintas.",
        "html": "<div class=\"cap-kicker\">Recursos</div><h2 class=\"cap-h2\">Tres colores románticos</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Dominantes secundarias</h3><p>La7 → Re menor, Mi7 → La menor: tensiones pasajeras que iluminan un grado.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Séptimas disminuidas</h3><p>Acordes simétricos que resuelven a distintas tonalidades y crean gran tensión.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Relaciones de tercera</h3><p>Do–La♭–Mi o Do–La menor: acordes que cambian de color sin seguir el círculo de quintas.</p></div></div>"
      },
      {
        "id": "m25l4-05",
        "caption": "Taller romántico: receta expresiva para un preludio o romanza.",
        "narrate": "Para componer un preludio o una romanza romántica, empieza por una melodía cantable de cuatro u ocho compases. Elige una célula de arpegio que la sostenga. Añade un color: un cuarto menor, una dominante secundaria o un disminuido de paso. Busca un contraste de modo, registro o dinámica. Y resuelve cada cromatismo con dirección clara.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 04</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Taller romántico</div><div class=\"cb-title\">Receta expresiva</div><ul class=\"cb-list\"><li>1. Melodía cantable de 4 u 8 compases.</li><li>2. Célula de arpegio que la sostenga.</li><li>3. Un color: IV menor, secundaria o disminuido.</li><li>4. Contraste de modo, registro o dinámica.</li><li>5. Resolver cada cromatismo con dirección clara.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Recuerda</div><div class=\"cb-chips\"><span class=\"cb-chip\">La melodía respira</span><span class=\"cb-chip\">El arpegio acompaña</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Melodía</span><span class=\"cap-pill green\">Arpegio</span><span class=\"cap-pill red\">Color</span></div>\n</div>",
        "steps": [
          {
            "at": 4.6,
            "add": "step-b2"
          }
        ]
      },
      {
        "id": "m25l4-06",
        "caption": "Aula: resumen del taller de primer romanticismo.",
        "narrate": "En resumen: el primer romanticismo enriquece la armonía con dominantes secundarias, disminuidos, préstamos modales y relaciones de tercera. La melodía lírica y el acompañamiento arpegiado son su textura característica. El color se consigue por cromatismo y cambio de modo, siempre con resolución cuidada. La guitarra encuentra en el preludio y la romanza sus formas naturales.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 04</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Romanticismo temprano</div><ul class=\"cb-list\"><li>Melodía lírica y arpegio.</li><li>Cromatismo con dirección: sensible ↑, séptima ↓.</li><li>El color expresa; no sustituye la conducción.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Cuatro compases</div><div class=\"cb-chips\"><span class=\"cb-chip\">Tema en La menor</span><span class=\"cb-chip\">Arpegio en corcheas</span><span class=\"cb-chip\">Un IV menor o un disminuido</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Melodía</span><span class=\"cap-pill green\">Arpegio</span><span class=\"cap-pill red\">Color</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M25L5 · Romanticismo tardío y nacionalismo: Tárrega, la guitarra española e impresionismo */
  C.m25l5 = {
    "id": "m25l5",
    "kicker": "Módulo 25",
    "title": "Romanticismo tardío y nacionalismo: Tárrega, la guitarra española e impresionismo",
    "subtitle": "Sextas aumentadas, enarmonía, color español y recursos de guitarra.",
    "scenes": [
      {
        "id": "m25l5-01",
        "caption": "Aula: el romanticismo tardío, las sextas aumentadas y el color español.",
        "narrate": "En las últimas décadas del siglo diecinueve la tonalidad se expande hasta sus límites: sextas aumentadas, acordes alterados, modulaciones enarmónicas y un cromatismo expresivo que anuncia a Wagner y a los impresionistas. Al mismo tiempo, la guitarra se convierte en emblema de lo español. Tárrega recoge ese color y lo lleva al concierto.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 05</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 25 · Cápsula 05</div><div class=\"cb-title\">Romanticismo tardío</div><p class=\"cb-text\">Sextas aumentadas, enarmonía y color nacional.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tensiones</div><ul class=\"cb-list\"><li><strong>6.ª aumentada</strong>: se expande hacia la octava del V.</li><li><strong>Modulación enarmónica</strong>: misma sonoridad, otra función.</li><li><strong>Color español</strong>: frigio y cadencia andaluza.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Tárrega</div><div class=\"cb-chips\"><span class=\"cb-chip\">Portamento</span><span class=\"cb-chip\">Armónicos</span><span class=\"cb-chip\">Tremolo</span><span class=\"cb-chip\">Rasgueado</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">6.ª aumentada</span><span class=\"cap-pill green\">Enarmonía</span><span class=\"cap-pill red\">España</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m25l5-02",
        "caption": "Sexta aumentada alemana en La menor: Fa–La–Do–Re♯, que se expande hacia Mi.",
        "narrate": "Escucha una sexta aumentada alemana en La menor: Fa, La, Do, Re sostenido. El Fa baja a Mi y el Re sostenido sube a Mi, expandiéndose hacia la octava de la dominante. Ese acorde es también enarmónico de una séptima de dominante: la misma sonoridad puede llevar a otra tonalidad. Es una de las grandes puertas del cromatismo tardorromántico.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Sexta aumentada alemana en La menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La menor–Fa–La–Do–Re♯ → Mi → La menor.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">i – 6.ª alemana – V – i</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Fa–La–Do–Re♯</span><span class=\"cap-pill green\">Fa ↓ Mi · Re♯ ↑ Mi</span><span class=\"cap-pill red\">Resuelve en Mi</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "i",
                "s": "La menor"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "D#4"
                ],
                "l": "6.ª alemana",
                "s": "Fa–La–Do–Re♯"
              },
              {
                "n": [
                  "E3",
                  "G#3",
                  "B3",
                  "E4"
                ],
                "l": "V",
                "s": "Mi mayor"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "i",
                "s": "La menor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.55,
            "dur": 1.35,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l5-03",
        "caption": "Cadencia andaluza i–VII–VI–V en La menor.",
        "narrate": "Junto al cromatismo tardorromántico, la guitarra española desarrolla un color propio con el modo frigio y la cadencia andaluza: La menor, Sol, Fa y Mi mayor. El bajo desciende La, Sol, Fa, Mi. Puede enmarcarse entre secciones cromáticas o combinarse con una melodía ornamentada y un acompañamiento de arpegios o rasgueos.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Color español: i–VII–VI–V</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La menor–Sol–Fa–Mi: el bajo desciende por grados.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Cadencia andaluza</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">La–Sol–Fa–Mi</span><span class=\"cap-pill green\">Sol♯</span><span class=\"cap-pill red\">Color español</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "i",
                "s": "La menor"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "VII",
                "s": "Sol mayor"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "VI",
                "s": "Fa mayor"
              },
              {
                "n": [
                  "E3",
                  "G#3",
                  "B3",
                  "E4"
                ],
                "l": "V",
                "s": "Mi mayor"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.35,
            "dur": 1.18,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l5-04",
        "caption": "Sexta aumentada, enarmonía y nacionalismo.",
        "narrate": "Tres claves del tardorromanticismo: la sexta aumentada, que se expande hacia la octava de la dominante y cuya versión alemana es enarmónica de una séptima de dominante; la modulación enarmónica, que reescribe un sonido para cambiar su función; y el nacionalismo, que lleva modos, ritmos y danzas locales a la sala de concierto.",
        "html": "<div class=\"cap-kicker\">Tres claves</div><h2 class=\"cap-h2\">Tardorromanticismo</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Sexta aumentada</h3><p>Italiana, francesa o alemana: se expande hacia la octava del V. La alemana es enarmónica de una 7.ª de dominante.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Enarmonía</h3><p>Reescribir un sonido para cambiar su función y su tonalidad de destino. La séptima disminuida y el acorde aumentado son simétricos.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Nacionalismo</h3><p>El color local —modos, ritmos, danzas— entra en la sala de concierto y se convierte en lenguaje.</p></div></div>"
      },
      {
        "id": "m25l5-05",
        "caption": "Taller tardorromántico: color con dirección y recursos de guitarra.",
        "narrate": "Para componer en estilo tardorromántico, elige un centro tonal y un color, modal o español. Diseña un contraste en la relativa o en la mediante, o con otra textura. Usa una sexta aumentada o un séptimo disminuido como puerta hacia la dominante. Reserva el tremolo, los armónicos o el rasgueado para el clímax. Y recuerda: cada alteración debe resolver en la misma voz.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 05</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Taller tardorromántico</div><div class=\"cb-title\">Color con dirección</div><ul class=\"cb-list\"><li>Elige un centro tonal y un color (modal o español).</li><li>Diseña un contraste: relativa, mediante u otra textura.</li><li>Usa una 6.ª aumentada o un disminuido como puerta al V.</li><li>Reserva tremolo, armónicos o rasgueado para el clímax.</li><li>Cada alteración debe resolver en la misma voz.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Ojo</div><div class=\"cb-chips\"><span class=\"cb-chip\">Sin dirección, el cromatismo se vuelve niebla</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Color</span><span class=\"cap-pill green\">Dirección</span><span class=\"cap-pill red\">Clímax</span></div>\n</div>",
        "steps": [
          {
            "at": 4.6,
            "add": "step-b2"
          }
        ]
      },
      {
        "id": "m25l5-06",
        "caption": "Aula: resumen del taller de romanticismo tardío y nacionalismo.",
        "narrate": "En resumen: el romanticismo tardío usa sextas aumentadas, alteraciones y modulaciones enarmónicas. La sexta alemana se expande hacia la octava del V; su reescritura enarmónica abre otras tonalidades. El nacionalismo español aporta modo frigio, cadencia andaluza y recursos como rasgueado, tremolo y armónicos. Cada cromatismo debe resolverse con dirección clara.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 05</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Tardorromanticismo</div><ul class=\"cb-list\"><li>6.ª aumentada: se expande hacia el V.</li><li>La enarmonía cambia la función, no los sonidos.</li><li>El color español vive del frigio y del bajo descendente.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Modula</div><div class=\"cb-chips\"><span class=\"cb-chip\">Do: La♭–Do–Mi♭–Fa♯ → Sol</span><span class=\"cb-chip\">La menor: Fa–La–Do–Re♯ → Mi</span><span class=\"cb-chip\">La m–Sol–Fa–Mi</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">6.ª aumentada</span><span class=\"cap-pill green\">Enarmonía</span><span class=\"cap-pill red\">Frigio</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M25L6 · El siglo XX y Leo Brouwer: anacrusa, ostinato y nuevas texturas */
  C.m25l6 = {
    "id": "m25l6",
    "kicker": "Módulo 25",
    "title": "El siglo XX y Leo Brouwer: anacrusa, ostinato y nuevas texturas",
    "subtitle": "Ritmo, silencio, capas, cuartas, técnicas extendidas y notación precisa.",
    "scenes": [
      {
        "id": "m25l6-01",
        "caption": "Aula: composición contemporánea para guitarra inspirada en Brouwer.",
        "narrate": "El siglo veinte abre la guitarra a territorios nuevos: el ruido, el silencio, el timbre, el ritmo y la forma abierta. Leo Brouwer sintetiza la herencia clásica con la experimentación y los ritmos afrocubanos. Componer hoy exige conocer esos recursos e integrarlos con oficio, sin convertirlos en un catálogo de efectos.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 06</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 25 · Cápsula 06</div><div class=\"cb-title\">Siglo XX y Brouwer</div><p class=\"cb-text\">Anacrusa, silencio, ostinato y capas sonoras.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Ideas</div><ul class=\"cb-list\"><li>La <strong>anacrusa</strong> genera la célula.</li><li>El <strong>silencio</strong> articula la forma.</li><li>El <strong>ostinato</strong> crea capas y continuidad.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Materiales</div><div class=\"cb-chips\"><span class=\"cb-chip\">Cuartas</span><span class=\"cb-chip\">Cuerdas al aire</span><span class=\"cb-chip\">Ritmos cubanos</span><span class=\"cb-chip\">Técnica extendida</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Anacrusa</span><span class=\"cap-pill green\">Ostinato</span><span class=\"cap-pill red\">Capas</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m25l6-02",
        "caption": "Ostinato y respuesta: La–Do–Si–La (silencio) | Mi–Re–Do–Si–La.",
        "narrate": "Escucha un ostinato y su respuesta. La primera célula hace La, Do, Si, La y deja dos tiempos de silencio. La segunda responde Mi, Re, Do, Si, La y aterriza en La. El silencio separa las capas y da espacio a la resonancia. La armonía ya no se organiza por funciones, sino por repetición, color y textura.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Ostinato y respuesta en 4/4</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La–Do–Si–La (silencio) | Mi–Re–Do–Si–La.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Ostinato y respuesta</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Ostinato: La–Do–Si–La</span><span class=\"cap-pill green\">Silencio de 2 tiempos</span><span class=\"cap-pill red\">Respuesta ampliada</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              4,
              4
            ],
            "barLabels": [
              "1",
              "2"
            ],
            "events": [
              {
                "n": [
                  "A4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "B4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "A4"
                ],
                "d": 0.5
              },
              {
                "rest": true,
                "d": 2
              },
              {
                "n": [
                  "E5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "D5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "B4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "A4"
                ],
                "d": 2
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.36,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l6-03",
        "caption": "Dos sonoridades por cuartas: La–Re–Sol–Do y las cuerdas al aire Mi–La–Re–Sol.",
        "narrate": "Mira dos sonoridades por cuartas que se alternan: La, Re, Sol, Do, con notas pisadas, y Mi, La, Re, Sol, con cuerdas al aire. No hay función tonal ni cadencia: la forma nace de la alternancia y de la resonancia. Es una textura por capas, más cercana a la sonoridad que a la progresión de acordes.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Cuartas y cuerdas al aire</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La–Re–Sol–Do / Mi–La–Re–Sol / retorno.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Cuartas y cuerdas al aire</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Cuartas pisadas</span><span class=\"cap-pill green\">Cuerdas al aire</span><span class=\"cap-pill red\">Alternancia</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "D4",
                  "G4",
                  "C5"
                ],
                "l": "Cuartas",
                "s": "La–Re–Sol–Do"
              },
              {
                "n": [
                  "E3",
                  "A3",
                  "D4",
                  "G4"
                ],
                "l": "Cuerdas al aire",
                "s": "Mi–La–Re–Sol"
              },
              {
                "n": [
                  "A3",
                  "D4",
                  "G4",
                  "C5"
                ],
                "l": "Cuartas",
                "s": "retorno"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.7,
            "dur": 1.45,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l6-04",
        "caption": "Anacrusa, ostinato y silencio: herramientas para componer por capas.",
        "narrate": "Para componer con capas, usa la anacrusa como impulso inicial, el ostinato como célula que se repite y se transforma, y el silencio como material que recorta y articula. Cambia una capa cada vez: desplaza el ostinato, invierte la melodía, alarga el silencio. Observa cómo cambia la forma sin necesidad de acordes funcionales.",
        "html": "<div class=\"cap-kicker\">Herramientas</div><h2 class=\"cap-h2\">Componer con capas</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Anacrusa</h3><p>Empieza antes del tiempo fuerte: un impulso breve que genera la célula y la forma.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Ostinato</h3><p>Repite una célula de dos o cuatro notas y transfórmala por registro, ritmo o silencio.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Silencio</h3><p>Recorta y articula. Un silencio bien colocado vale tanto como una nota.</p></div></div>"
      },
      {
        "id": "m25l6-05",
        "caption": "Taller contemporáneo: cinco decisiones para componer con capas y notación precisa.",
        "narrate": "En el taller contemporáneo hay cinco decisiones: elige un ostinato de dos o cuatro notas con cuerdas al aire; superpón una melodía en anacrusa o contratiempo; prueba compases de tres más tres más dos o cambios de acento; usa el silencio como parte de la frase; y anota con precisión las cuerdas, los dedos, las técnicas extendidas y su duración. La libertad necesita notación precisa.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 06</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Taller contemporáneo</div><div class=\"cb-title\">Cinco decisiones</div><ul class=\"cb-list\"><li>Elige un ostinato de 2 o 4 notas con cuerdas al aire.</li><li>Superpón una melodía en anacrusa o contratiempo.</li><li>Prueba 3+3+2 o cambios de acento.</li><li>Usa el silencio como parte de la frase.</li><li>Anota con precisión cuerdas, dedos, técnicas y duración.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Ojo</div><div class=\"cb-chips\"><span class=\"cb-chip\">Libertad = notación precisa</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Ostinato</span><span class=\"cap-pill green\">Silencio</span><span class=\"cap-pill red\">Notación</span></div>\n</div>",
        "steps": [
          {
            "at": 4.6,
            "add": "step-b2"
          }
        ]
      },
      {
        "id": "m25l6-06",
        "caption": "Aula: resumen del taller de siglo XX y Brouwer.",
        "narrate": "En resumen: Brouwer integra anacrusa, silencio, ostinato, cuartas, ritmos cubanos y técnicas extendidas. La forma puede nacer de capas y transformaciones, no solo de frases simétricas. La alternancia de cuartas y cuerdas al aire crea sonoridades abiertas. Y la libertad contemporánea exige una notación y una digitación muy precisas.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 06</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Siglo XX</div><ul class=\"cb-list\"><li>Anacrusa, silencio, ostinato y capas.</li><li>Cuartas y cuerdas al aire: sonoridad abierta.</li><li>La técnica extendida exige notación precisa.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Microforma</div><div class=\"cb-chips\"><span class=\"cb-chip\">Ostinato de 4 notas</span><span class=\"cb-chip\">Respuesta que amplía el ámbito</span><span class=\"cb-chip\">Un silencio que separe</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Anacrusa</span><span class=\"cap-pill green\">Ostinato</span><span class=\"cap-pill red\">Silencio</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M25L7 · Planificar una obra: forma, tonalidad, textura y digitación */
  C.m25l7 = {
    "id": "m25l7",
    "kicker": "Módulo 25",
    "title": "Planificar una obra: forma, tonalidad, textura y digitación",
    "subtitle": "Arquitectura formal, plan tonal, transformación de motivos, clímax y escritura idiomática.",
    "scenes": [
      {
        "id": "m25l7-01",
        "caption": "Aula: planificación formal y tonal antes de escribir la obra.",
        "narrate": "Una obra no se sostiene solo con ideas aisladas: necesita arquitectura. Este taller enseña a planificar antes de escribir notas: elegir forma y estilo, distribuir las secciones, decidir el viaje tonal, desarrollar los motivos, graduar la tensión y preparar la digitación. Es el puente entre los talleres de estilo y el proyecto final.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 07</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 25 · Cápsula 07</div><div class=\"cb-title\">Planificar la obra</div><p class=\"cb-text\">Antes de escribir notas: mapa formal, tonal y textural.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Formas</div><ul class=\"cb-list\"><li><strong>Binaria</strong>: A–B.</li><li><strong>Ternaria</strong>: A–B–A'.</li><li><strong>Tema con variaciones</strong>.</li><li><strong>Microformas</strong> enlazadas.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Plan tonal</div><div class=\"cb-chips\"><span class=\"cb-chip\">Tónica</span><span class=\"cb-chip\">Dominante / relativa</span><span class=\"cb-chip\">Mediante</span><span class=\"cb-chip\">Cadencia final</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Forma</span><span class=\"cap-pill green\">Tonalidad</span><span class=\"cap-pill red\">Textura</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m25l7-02",
        "caption": "Plan ternario en La menor: A (i–iv–V7), B (III–VII–V7) y reexposición A'.",
        "narrate": "Mira un plan ternario en La menor. La sección A presenta la tónica y cierra con el Mi séptima. La sección B explora la relativa mayor, Do, y pasa por Sol antes de preparar el regreso con el V7. En la reexposición A prima se puede variar la textura o el registro. Diseña el mapa antes de escribir los compases.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Plan de una forma ternaria en La menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">A: i–iv–V7 | B: III–VII–V7; reexposición A'.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">A–B–A' en La menor</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">A: La m–Re m–Mi7</span><span class=\"cap-pill green\">B: Do–Sol–Mi7</span><span class=\"cap-pill red\">A': reexposición</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "A · i",
                "s": "compases 1–8"
              },
              {
                "n": [
                  "D4",
                  "F4",
                  "A4",
                  "D5"
                ],
                "l": "A · iv",
                "s": "compases 5–6"
              },
              {
                "n": [
                  "E3",
                  "G#3",
                  "B3",
                  "D4"
                ],
                "l": "A · V7",
                "s": "compases 7–8"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "B · III",
                "s": "compases 9–16"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "B · VII",
                "s": "compases 13–14"
              },
              {
                "n": [
                  "E3",
                  "G#3",
                  "B3",
                  "D4"
                ],
                "l": "B · V7",
                "s": "compases 15–16"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.1,
            "dur": 0.98,
            "vel": 0.43
          }
        ]
      },
      {
        "id": "m25l7-03",
        "caption": "Motivo La–Do–Si–La e inversión La–Fa–Sol–La.",
        "narrate": "Escucha un motivo y su inversión. El primer compás hace La, Do, Si, La: sube una tercera menor y baja por grados. El segundo invierte los intervalos: La, Fa, Sol, La, bajando una tercera mayor y subiendo por grados. La inversión conserva el ritmo y crea una respuesta reconocible. Es una herramienta sencilla para desarrollar sin repetir.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Motivo e inversión en 4/4</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La–Do–Si–La | La–Fa–Sol–La: la inversión conserva el ritmo.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Motivo e inversión</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Motivo</span><span class=\"cap-pill green\">Inversión</span><span class=\"cap-pill red\">Mismo ritmo</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              4,
              4
            ],
            "barLabels": [
              "1",
              "2"
            ],
            "events": [
              {
                "n": [
                  "A4"
                ],
                "d": 1
              },
              {
                "n": [
                  "C5"
                ],
                "d": 1
              },
              {
                "n": [
                  "B4"
                ],
                "d": 1
              },
              {
                "n": [
                  "A4"
                ],
                "d": 1
              },
              {
                "n": [
                  "A4"
                ],
                "d": 1
              },
              {
                "n": [
                  "F4"
                ],
                "d": 1
              },
              {
                "n": [
                  "G4"
                ],
                "d": 1
              },
              {
                "n": [
                  "A4"
                ],
                "d": 1
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.42,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l7-04",
        "caption": "Forma, plan tonal y clímax: tres decisiones globales antes de escribir.",
        "narrate": "Antes de escribir notas toma tres decisiones globales. La forma: binaria, ternaria, tema con variaciones o microformas. El plan tonal: tonalidad de partida, regiones que visitarás y cadencia final. Y el clímax: llega una sola vez, hacia los dos tercios, preparado con ascenso de registro, densidad o armonía. Alterna texturas y ritmos armónicos para que la obra respire.",
        "html": "<div class=\"cap-kicker\">Arquitectura</div><h2 class=\"cap-h2\">Tres decisiones globales</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Forma</h3><p>Binaria, ternaria, tema con variaciones o microformas. Elige la que mejor sirva a tu idea.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Plan tonal</h3><p>Decide la tonalidad de partida, las regiones que visitarás y la cadencia final.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Clímax y textura</h3><p>Clímax único hacia los dos tercios; alterna arpegio, bloque, campanella y silencios.</p></div></div>"
      },
      {
        "id": "m25l7-05",
        "caption": "Taller de planificación: desarrollo motívico, clímax y digitación.",
        "narrate": "Para desarrollar la obra, presenta el motivo con claridad y transfórmalo por repetición, secuencia, inversión, aumento, fragmentación o cambio de modo. Coloca el clímax una sola vez, hacia los dos tercios. Planifica la digitación con posiciones, cuerdas y dedos. Y si un acorde o un salto resulta imposible en la guitarra, cambia la inversión o el registro antes de encariñarte con la idea.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 07</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Taller de planificación</div><div class=\"cb-title\">Desarrollar y graduar</div><ul class=\"cb-list\"><li>Presenta el motivo con claridad.</li><li>Transfórmalo: repetición, secuencia, inversión, aumento, fragmentación, cambio de modo.</li><li>Coloca el clímax una sola vez, hacia los dos tercios.</li><li>Planifica la digitación: posiciones, cuerdas y dedos.</li><li>Cierra con una cadencia o una resonancia conclusiva.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Ojo</div><div class=\"cb-chips\"><span class=\"cb-chip\">Una idea imposible se cambia antes de encariñarse</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Motivo</span><span class=\"cap-pill green\">Clímax</span><span class=\"cap-pill red\">Digitación</span></div>\n</div>",
        "steps": [
          {
            "at": 4.6,
            "add": "step-b2"
          }
        ]
      },
      {
        "id": "m25l7-06",
        "caption": "Aula: resumen del taller de planificación compositiva.",
        "narrate": "En resumen: antes de escribir notas, diseña un mapa formal y tonal de la obra. Binaria, ternaria, tema con variaciones y microformas son formas manejables para veinticuatro a treinta y dos compases. Los motivos se desarrollan por repetición, secuencia, inversión, aumento o fragmentación. Y la digitación, las posiciones y el clímax se planifican junto con la armonía y la textura.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 07</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Para recordar</div><div class=\"cb-title\">Mapa antes de notas</div><ul class=\"cb-list\"><li>Forma, plan tonal, textura y digitación.</li><li>Clímax único hacia los dos tercios.</li><li>La partitura debe ser legible y tocable.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu turno</div><div class=\"cb-title\">Dibuja tu mapa</div><div class=\"cb-chips\"><span class=\"cb-chip\">24–32 compases</span><span class=\"cb-chip\">Secciones y cadencias</span><span class=\"cb-chip\">Clímax y coda</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Forma</span><span class=\"cap-pill green\">Tonalidad</span><span class=\"cap-pill red\">Clímax</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  /* M25L8 · Taller final: escribe, toca y revisa tu estudio */
  C.m25l8 = {
    "id": "m25l8",
    "kicker": "Módulo 25",
    "title": "Taller final: escribe, toca y revisa tu estudio",
    "subtitle": "Del boceto a la partitura definitiva: composición, digitación, interpretación y autoevaluación.",
    "scenes": [
      {
        "id": "m25l8-01",
        "caption": "Aula: taller final de composición para guitarra.",
        "narrate": "Último taller del itinerario de guitarra. Aquí se reúne todo: el instrumento, la armonía, los estilos y la composición. El objetivo es que termines una obra propia, aunque sea breve, con partitura legible, digitación cuidada, grabación y una autoevaluación honesta. Componer es también escuchar, corregir y volver a tocar.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 08</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Módulo 25 · Cápsula 08</div><div class=\"cb-title\">Taller final</div><p class=\"cb-text\">Del boceto a la partitura definitiva y a la grabación.</p></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Fases</div><ul class=\"cb-list\"><li>Boceto, plan y borrador.</li><li>Revisión armónica y guitarrística.</li><li>Grabación y autoevaluación.</li></ul></div><div class=\"cap-pane cap-pane-3\"><div class=\"cb-kicker\">Rúbrica</div><div class=\"cb-chips\"><span class=\"cb-chip\">Idea</span><span class=\"cb-chip\">Armonía</span><span class=\"cb-chip\">Idiomatismo</span><span class=\"cb-chip\">Forma</span><span class=\"cb-chip\">Expresión</span><span class=\"cb-chip\">Partitura</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Boceto</span><span class=\"cap-pill green\">Revisión</span><span class=\"cap-pill red\">Grabación</span></div>\n</div>",
        "steps": [
          {
            "at": 1.2,
            "add": "step-b2"
          },
          {
            "at": 6.4,
            "add": "step-b3"
          }
        ]
      },
      {
        "id": "m25l8-02",
        "caption": "Esquema de 24 compases en La menor: i–iv–V7–i y VI–V7.",
        "narrate": "Mira un esquema orientativo para tu estudio de veinticuatro compases. La sección A afirma la tónica con La menor, Re menor, Mi séptima y La menor. La sección B aporta contraste con Fa mayor antes de preparar el regreso con Mi séptima. Sobre este plan puedes escribir melodía, arpegios, variaciones de textura y una coda.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Esquema de partida para un estudio en La menor</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">i–iv–V7–i | VI–V7: A afirma la tónica; B contrasta y prepara el regreso.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">i–iv–V7–i | VI–V7</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">A: La m–Re m–Mi7–La m</span><span class=\"cap-pill green\">B: Fa–Mi7</span><span class=\"cap-pill red\">V7: regreso</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "i",
                "s": "sección A"
              },
              {
                "n": [
                  "D4",
                  "F4",
                  "A4",
                  "D5"
                ],
                "l": "iv",
                "s": "sección A"
              },
              {
                "n": [
                  "E3",
                  "G#3",
                  "B3",
                  "D4"
                ],
                "l": "V7",
                "s": "sección A"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "i",
                "s": "cierre de A"
              },
              {
                "n": [
                  "F3",
                  "C4",
                  "F4",
                  "A4"
                ],
                "l": "VI",
                "s": "sección B (color)"
              },
              {
                "n": [
                  "E3",
                  "G#3",
                  "B3",
                  "D4"
                ],
                "l": "V7",
                "s": "preparación del regreso"
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "each": 1.1,
            "dur": 0.98,
            "vel": 0.43
          }
        ]
      },
      {
        "id": "m25l8-03",
        "caption": "Modelo de estudio: La–Do–Si–La y su variante en arpegio La–Do–Mi–Do–La–Mi–Do–La.",
        "narrate": "Escucha un modelo de estudio: el primer compás presenta la melodía La, Do, Si, La; el segundo la convierte en arpegio La, Do, Mi, Do, La, Mi, Do, La. La misma armonía de La menor admite texturas distintas: esa es la idea de la variación aplicada al taller final. Escribe una versión completa, aunque tenga imperfecciones, y después mejórala.",
        "html": "<div class=\"cap-col\"><div class=\"cap-kicker\">Escucha y mira</div><h2 class=\"cap-h2\">Modelo de estudio: melodía y arpegio</h2><p class=\"cap-text\" style=\"margin-bottom:8px\">La–Do–Si–La | arpegio La–Do–Mi–Do–La–Mi–Do–La.</p><div style=\"margin-top:8px\"><div class=\"cap-staff-paper cap-anim\" style=\"--i:0\"><div class=\"cap-staff-label\">Melodía y variante de textura</div><div class=\"cap-staff\" data-cap-staff=\"0\"></div></div></div><div class=\"cap-row center\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Melodía</span><span class=\"cap-pill green\">Arpegio</span><span class=\"cap-pill red\">Misma armonía</span></div></div>",
        "staff": [
          {
            "clef": "treble",
            "key": 0,
            "time": [
              4,
              4
            ],
            "barLabels": [
              "1",
              "2"
            ],
            "events": [
              {
                "n": [
                  "A4"
                ],
                "d": 1
              },
              {
                "n": [
                  "C5"
                ],
                "d": 1
              },
              {
                "n": [
                  "B4"
                ],
                "d": 1
              },
              {
                "n": [
                  "A4"
                ],
                "d": 1
              },
              {
                "n": [
                  "A4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "E5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C5"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "A4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "E4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "C4"
                ],
                "d": 0.5
              },
              {
                "n": [
                  "A3"
                ],
                "d": 0.5
              }
            ]
          }
        ],
        "cues": [
          {
            "at": 1.8,
            "kind": "staff",
            "slot": 0,
            "beat": 0.38,
            "vel": 0.44
          }
        ]
      },
      {
        "id": "m25l8-04",
        "caption": "Revisión armónica, revisión guitarrística y grabación.",
        "narrate": "Antes de dar por terminada la obra, revisa la armonía: funciones, cadencias, resolución de sensibles y séptimas, y posibles paralelas. Después revisa la guitarra: toca despacio y ajusta posiciones, cuerdas y extensiones; si algo duele, cambia la inversión o la textura. Finalmente graba una versión completa y escúchala con oído crítico.",
        "html": "<div class=\"cap-kicker\">Revisión</div><h2 class=\"cap-h2\">Antes de grabar</h2><div class=\"cap-grid three\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Revisión armónica</h3><p>Comprueba funciones, cadencias y resoluciones de sensibles y séptimas; evita paralelas evitables.</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Revisión guitarrística</h3><p>Toca despacio; ajusta posiciones, cuerdas y extensiones; si algo duele, cambia la inversión o la textura.</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Grabación</h3><p>Graba una versión completa y escúchala con oído crítico; anota tres cosas que mejorarías.</p></div></div>"
      },
      {
        "id": "m25l8-05",
        "caption": "Rúbrica de autoevaluación: idea y armonía, idiomatismo y forma, expresión y partitura, y plan de mejora.",
        "narrate": "Aplica una rúbrica sencilla. Idea y armonía: reconocimiento del motivo y claridad de funciones. Idiomatismo y forma: comodidad de la escritura, posiciones, contraste, clímax y cierre. Expresión y partitura: dinámica, tempo, carácter y notación legible. Y un plan de mejora: elige un solo punto débil y corrige la segunda versión.",
        "html": "<div class=\"cap-kicker\">Rúbrica</div><h2 class=\"cap-h2\">Autoevaluación de tu obra</h2><div class=\"cap-grid two\" style=\"margin-top:12px\"><div class=\"cap-card gold cap-anim\" style=\"--i:0\"><h3>Idea y armonía · 40 %</h3><p>¿Se reconoce un motivo? ¿Las funciones son claras? ¿Sensibles y séptimas resuelven?</p></div><div class=\"cap-card green cap-anim\" style=\"--i:1\"><h3>Idiomatismo y forma · 40 %</h3><p>¿La escritura es guitarrística? ¿Posiciones cómodas? ¿Hay contraste, clímax y cierre?</p></div><div class=\"cap-card red cap-anim\" style=\"--i:2\"><h3>Expresión y partitura · 20 %</h3><p>¿Dinámica, tempo y carácter claros? ¿Notación legible con digitación y compases?</p></div><div class=\"cap-card gold cap-anim\" style=\"--i:3\"><h3>Plan de mejora</h3><p>Elige un solo punto débil y corrige la segunda versión.</p></div></div><div class=\"cap-row\" style=\"margin-top:10px\"><span class=\"cap-pill gold\">Termina</span><span class=\"cap-pill green\">Escucha</span><span class=\"cap-pill red\">Mejora</span></div>"
      },
      {
        "id": "m25l8-06",
        "caption": "Aula: cierre del taller de composición para guitarra.",
        "narrate": "En resumen: el proyecto final integra idea, armonía, estilo, digitación e interpretación. El proceso incluye boceto, plan, borrador, revisión armónica y guitarrística, grabación y autoevaluación. La rúbrica permite valorar la obra con criterios claros y elegir una prioridad de mejora. Termina una versión completa, escúchala críticamente y vuelve a tocar. Buen trabajo.",
        "html": "<div class=\"cap-class cap-anim\" style=\"--i:0\">\n  <div class=\"cap-class-top\"><span class=\"cap-class-tag\">Aula de composición</span><span class=\"cap-class-topic\">Módulo 25 · Cápsula 08</span></div>\n  <div class=\"cap-class-stage\">\n    <div class=\"cap-board\">\n      <div class=\"cap-board-inner\"><div class=\"cap-pane cap-pane-1\"><div class=\"cb-kicker\">Fin del taller</div><div class=\"cb-title\">Termina, escucha, mejora</div><ul class=\"cb-list\"><li>Boceto → plan → borrador.</li><li>Revisión armónica y guitarrística.</li><li>Grabación y autoevaluación honesta.</li></ul></div><div class=\"cap-pane cap-pane-2\"><div class=\"cb-kicker\">Tu obra</div><div class=\"cb-chips\"><span class=\"cb-chip\">24–32 compases</span><span class=\"cb-chip\">Partitura con digitación</span><span class=\"cb-chip\">Grabación completa</span></div></div></div>\n      <div class=\"cap-board-tray\"><i></i><i></i><i></i></div>\n    </div>\n    <div class=\"cap-teacher\" aria-hidden=\"true\"><svg class=\"cap-teacher-svg\" viewBox=\"0 0 140 236\" aria-hidden=\"true\">\n  <ellipse cx=\"78\" cy=\"226\" rx=\"46\" ry=\"9\" fill=\"rgba(0,0,0,.35)\"/>\n  <path d=\"M60 166 L54 218 H70 L75 176 H82 L90 218 H106 L100 166 Z\" fill=\"#2c2433\"/>\n  <path d=\"M44 218 h28 v11 h-32 z\" fill=\"#19141d\"/><path d=\"M86 218 h26 l4 11 h-32 z\" fill=\"#19141d\"/>\n  <path d=\"M50 96 Q72 86 98 96 L108 172 Q74 182 42 172 Z\" fill=\"#7a3f5a\"/>\n  <path d=\"M62 94 L74 113 L86 94 Z\" fill=\"#f4e8da\"/>\n  <rect x=\"68\" y=\"76\" width=\"14\" height=\"18\" rx=\"6\" fill=\"#e7b08e\"/>\n  <circle cx=\"75\" cy=\"58\" r=\"24\" fill=\"#f1bf9d\"/>\n  <path d=\"M50 58 Q48 28 75 26 Q103 26 100 60 Q94 42 75 42 Q58 42 50 58 Z\" fill=\"#3a2620\"/>\n  <circle cx=\"98\" cy=\"32\" r=\"11\" fill=\"#3a2620\"/>\n  <circle cx=\"66\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"84\" cy=\"58\" r=\"7\" fill=\"rgba(255,255,255,.18)\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <path d=\"M73 58 h4\" stroke=\"#3a2620\" stroke-width=\"2\"/>\n  <circle cx=\"66\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/><circle cx=\"84\" cy=\"59\" r=\"1.8\" fill=\"#2a1c16\"/>\n  <path d=\"M69 69 Q75 73 81 69\" stroke=\"#9a4a3a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M98 104 Q112 126 104 150\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"94\" y=\"146\" width=\"30\" height=\"21\" rx=\"3\" fill=\"#3f6f8a\"/><path d=\"M109 148 v17\" stroke=\"#e9dcc9\" stroke-width=\"1.5\"/>\n  <g class=\"cap-teacher-arm\">\n    <path d=\"M52 106 Q34 112 20 95\" stroke=\"#7a3f5a\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"20\" cy=\"94\" r=\"6\" fill=\"#f1bf9d\"/>\n    <line x1=\"20\" y1=\"94\" x2=\"2\" y2=\"64\" stroke=\"#f3e4c8\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  </g>\n</svg></div>\n    <div class=\"cap-class-floor\"></div>\n  </div><div class=\"cap-class-foot\"><span class=\"cap-pill gold\">Termina</span><span class=\"cap-pill green\">Escucha</span><span class=\"cap-pill red\">Mejora</span></div>\n</div>",
        "steps": [
          {
            "at": 4.8,
            "add": "step-b2"
          }
        ]
      }
    ]
  };

  window.COURSE_CAPSULES = C;
})();
