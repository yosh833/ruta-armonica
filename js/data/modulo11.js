/* Módulo 6 · Armonía práctica: el método de Rimsky-Korsakov */
(function () {
  "use strict";

  window.COURSE_MODULES = window.COURSE_MODULES || [];
  window.COURSE_MODULES.push(
{
  "id": "m11",
  "number": 6,
  "title": "Armonía práctica: el método de Rimsky-Korsakov",
  "color": "#8e3f54",
  "tagline": "El Tratado práctico de armonía: disposición de voces, enlace de acordes, séptimas, modulación, figuración melódica, acordes alterados y enarmonía.",
  "description": "Módulo de práctica armónica basado en el Tratado práctico de armonía de Nikolái Rimsky-Korsakov (nueva edición corregida por Maximilian Steinberg, traducción de Jacobo y Miguel Ficher, Ricordi). Recorre sus cinco capítulos: nociones preliminares (movimiento de las voces, duplicación, disposición cerrada y abierta, posición melódica, enlace armónico y melódico, relaciones prohibidas); armonización con los acordes de una misma tonalidad (tríadas principales, cadencias, semicadencia y frase, cuarta y sexta, grados II, VI, III y VII, sucesiones y cadencias frigias, séptimas, novenas y corales); modulación (tonalidades vecinas, diatónica, desarrollada, inmediata, cromática, fórmulas y pedal); figuración melódica (notas de paso, auxiliares, retardos y su empleo en corales); y acordes alterados (falsas séptimas, quinta rebajada, quinta aumentada, sextas aumentadas, enarmonía, modulaciones improvisas y sucesiones de engaño). Complementa los módulos 1 a 5 con la escuela práctica rusa y cierra con problemas, variaciones y preludios modulantes. Se añade un taller práctico de armonización (lección 7) que integra todos los contenidos en la realización de un coral.",
  "sourceIds": [
    "rimsky"
  ],
  "sources": [
    "Rimsky-Korsakov, Tratado práctico de armonía (caps. I–V)"
  ],
  "project": "Toma un coral o una melodía de ocho compases y elabora un cuaderno de trabajo en cuatro versiones: (1) armonización a cuatro voces con tríadas principales y cifrado; (2) versión con séptimas de dominante y de sensible; (3) una frase que module al tono vecino mediante acorde común y otra por enarmonía; (4) la misma frase con figuración melódica (notas de paso, auxiliares y un retardo). Acompaña cada versión con una nota sobre las reglas del Tratado que aplicaste.",
  "lessons": [
    {
      "id": "m11l1",
      "title": "Disposición y movimiento de las voces",
      "subtitle": "Las cuatro voces, la duplicación, las disposiciones cerrada y abierta, la posición melódica y las relaciones prohibidas.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Rimsky-Korsakov, Tratado práctico de armonía, cap. I, §§ 9–12"
      ],
      "objectives": [
        "Nombrar las cuatro voces (soprano, contralto, tenor y bajo) y distinguir los movimientos directo, contrario y oblicuo.",
        "Disponer una tríada a cuatro voces en disposición cerrada o abierta y en sus tres posiciones melódicas.",
        "Diferenciar el enlace armónico del enlace melódico de dos acordes y aplicar sus reglas.",
        "Reconocer y evitar las relaciones prohibidas: quintas, octavas y unísonos paralelos e intervalos aumentados."
      ],
      "intro": "Rimsky-Korsakov abre su Tratado práctico con las «nociones preliminares»: antes de hablar de cadencias o modulaciones hay que saber colocar cuatro voces sobre el papel y moverlas sin errores. La escritura a cuatro voces es la norma que sirve de base a todos los géneros de composición; dominarla es el primer oficio del armonista.",
      "sections": [
        {
          "type": "text",
          "h": "Las cuatro voces y las clases de movimiento",
          "html": "<p>Para ejercitarse en la concatenación de acordes se usa la <strong>escritura a cuatro voces</strong>, llamadas de la más aguda a la más grave <strong>soprano, contralto, tenor y bajo</strong>. La voz superior (soprano) es la melodía; las demás forman el relleno armónico. Rimsky-Korsakov distingue tres clases de movimiento:</p><ul><li><strong>Movimiento directo</strong>: todas las voces se mueven en la misma dirección, ascendiendo o descendiendo. Cuando además conservan los mismos intervalos, el movimiento se llama <strong>paralelo</strong>.</li><li><strong>Movimiento contrario</strong>: una voz sube y otra baja.</li><li><strong>Movimiento oblicuo</strong>: una voz se mueve y otra permanece quieta.</li></ul><p>Comprender estas tres relaciones es imprescindible porque de ellas dependen tanto la calidad de los enlaces como las prohibiciones que estudiaremos al final de la lección.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Do mayor en disposición cerrada y en disposición abierta",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "C3",
                  "G3",
                  "C4",
                  "E4"
                ],
                "l": "Cerrada",
                "s": "Sol3–Do4–Mi4"
              },
              {
                "n": [
                  "C3",
                  "C4",
                  "G4",
                  "E5"
                ],
                "l": "Abierta",
                "s": "Do4–Sol4–Mi5"
              }
            ]
          },
          "caption": "<b>Cerrada:</b> las tres voces superiores (tenor, contralto y soprano) están a distancia de cuarta y tercera. <b>Abierta:</b> esas mismas voces están a distancia de quinta y sexta. Ambos acordes duplican la fundamental (Do) y suenan como Do mayor; lo que cambia es el reparto del espacio entre las voces."
        },
        {
          "type": "text",
          "h": "Duplicación, disposición y posición melódica",
          "html": "<p>Para disponer una tríada perfecta a cuatro voces es necesario duplicar uno de sus sonidos. Al comenzar, el Tratado recomienda duplicar únicamente la <strong>fundamental</strong>; más adelante la duplicación se flexibiliza según el grado y la función del acorde.</p><ul><li><strong>Disposición cerrada</strong>: las tres voces superiores distan entre sí intervalos de tercera o cuarta.</li><li><strong>Disposición abierta</strong>: las tres voces superiores distan entre sí intervalos de quinta o sexta.</li><li><strong>Posición melódica</strong>: depende del sonido del acorde que lleva la soprano. Si lleva la fundamental (en su octava), el acorde está en <strong>posición de octava</strong>; si lleva la tercera, en <strong>posición de tercera</strong>; si lleva la quinta, en <strong>posición de quinta</strong>.</li></ul><p>Un acorde completo pasa con facilidad de la disposición cerrada a la abierta y viceversa, y también puede cambiar de posición melódica sin salir del mismo acorde.</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Las tres posiciones melódicas de Do mayor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "C3",
                  "G3",
                  "C4",
                  "E4"
                ],
                "l": "Pos. 3ª",
                "s": "Mi en soprano"
              },
              {
                "n": [
                  "C3",
                  "C4",
                  "E4",
                  "G4"
                ],
                "l": "Pos. 5ª",
                "s": "Sol en soprano"
              },
              {
                "n": [
                  "C3",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "Pos. 8ª",
                "s": "Do en soprano"
              }
            ]
          },
          "caption": "La <b>posición melódica</b> la define la soprano: tercera (Mi), quinta (Sol) u octava (Do). Observa que en los tres casos el acorde es el mismo Do mayor y la disposición es cerrada."
        },
        {
          "type": "text",
          "h": "Enlace armónico y enlace melódico",
          "html": "<p>Enlazar dos acordes es conducir sus voces hasta el acorde siguiente. El Tratado distingue dos maneras:</p><ul><li><strong>Enlace armónico</strong>: un sonido común a los dos acordes permanece quieto en la misma voz.</li><li><strong>Enlace melódico</strong>: ningún sonido permanece fijo; todas las voces se mueven.</li></ul><p>Para las tríadas perfectas, Rimsky-Korsakov fija estas reglas:</p><ul><li>En ambos enlaces, las voces superiores <strong>no deben saltar más de una tercera</strong>.</li><li>Entre acordes cuyas fundamentales distan una <strong>cuarta o una quinta</strong> (I–IV, I–V) el enlace puede ser armónico o melódico. Las voces superiores que en el enlace armónico ascienden, en el melódico de la misma sucesión descienden, y viceversa.</li><li>Entre acordes cuyas fundamentales distan una <strong>segunda</strong> (IV–V, que no tienen sonidos comunes) el enlace es siempre melódico: las tres voces superiores marchan en dirección contraria al bajo y no cambian de disposición.</li><li>Entre acordes cuyas fundamentales distan una <strong>tercera</strong> (I–VI, por ejemplo) son posibles los dos enlaces: en el armónico la disposición no varía; en el melódico se pasa de la abierta a la cerrada o al revés.</li></ul>"
        },
        {
          "type": "text",
          "h": "Relaciones y sucesiones prohibidas",
          "html": "<p>Cuando dos acordes perfectos se suceden en la misma posición melódica aparecen las <strong>quintas y octavas paralelas</strong>. El Tratado las considera sucesiones absolutamente prohibidas para el alumno, junto con otras relaciones defectuosas:</p><ul><li><strong>Quintas paralelas</strong>: dos voces forman una quinta perfecta y vuelven a formar otra quinta perfecta en la misma dirección.</li><li><strong>Octavas paralelas</strong> y <strong>unísonos paralelos</strong>.</li><li>El movimiento de las voces por <strong>intervalos aumentados</strong>, prohibición que incluye expresamente el <strong>paso por segunda aumentada</strong> en los modos mayor y menor armónicos.</li></ul><p>El origen de las quintas y octavas paralelas está en el enlace descuidado de dos tríadas: si se repite la misma posición melódica y las voces marchan en la misma dirección, el defecto aparece casi inevitablemente.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "La regla antes que el adorno",
          "html": "<p>El Tratado es severo en las relaciones prohibidas porque su objetivo es formar el oído y la mano: primero se escribe con corrección y después se busca la variedad. En el Módulo 1 (Lárez) y en el Tratado de Rimsky-Korsakov las reglas coinciden en lo esencial; cambian el orden y el vocabulario con que se enseñan. La distinción entre <strong>enlace armónico</strong> y <strong>enlace melódico</strong> será útil en todas las lecciones siguientes.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Rimsky-Korsakov, Tratado práctico de armonía, cap. I, §§ 9–12:</strong> movimiento de las voces, duplicación, disposición cerrada y abierta, posición melódica de los acordes perfectos, enlace armónico y melódico, relaciones y sucesiones prohibidas. El capítulo II (§§ 13 y siguientes) aplica estas reglas a los enlaces concretos entre grados.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Clasificar los movimientos",
          "prompt": "Entre dos acordes, el bajo sube de Do3 a Sol3, el tenor permanece en Do4, el contralto baja de Mi4 a Re4 y la soprano sube de Sol4 a Si4. ¿Qué movimiento hace cada voz respecto al bajo? ¿Qué voz produce movimiento oblicuo?",
          "hint": "Compara cada voz con el bajo: misma dirección (directo), dirección opuesta (contrario) o voz quieta (oblicuo).",
          "solution": "<p>El bajo sube; la soprano (Sol4→Si4) también sube: movimiento <strong>directo</strong>. El contralto (Mi4→Re4) baja mientras el bajo sube: movimiento <strong>contrario</strong>. El tenor permanece en Do4: movimiento <strong>oblicuo</strong>. No hay paralelismos porque el tenor está quieto y las demás voces cambian de intervalo.</p>"
        },
        {
          "title": "Construir disposición cerrada y abierta",
          "prompt": "Escribe un Do mayor a cuatro voces con el bajo en Do3: una versión en disposición cerrada y otra en disposición abierta. Indica las distancias entre las tres voces superiores en cada caso.",
          "hint": "Cerrada: voces superiores a terceras o cuartas. Abierta: voces superiores a quintas o sextas.",
          "solution": "<p><strong>Cerrada:</strong> Do3–Sol3–Do4–Mi4. Las voces superiores (Sol3–Do4–Mi4) distan una cuarta y una tercera. <strong>Abierta:</strong> Do3–Do4–Sol4–Mi5. Las voces superiores (Do4–Sol4–Mi5) distan una quinta y una sexta. Ambas duplican la fundamental y contienen las mismas notas del acorde.</p>"
        },
        {
          "title": "Detectar relaciones prohibidas",
          "prompt": "En Do mayor se encadenan dos acordes así: bajo Do3→Re3; tenor Sol3→La3; contralto Mi4→Fa4; soprano Do5→Re5. Explica por qué el enlace es incorrecto y propón una corrección.",
          "hint": "Compara los intervalos entre las voces en los dos acordes. Do mayor y Re menor no tienen notas comunes: su enlace debe ser melódico y por movimiento contrario al bajo.",
          "solution": "<p>El enlace es incorrecto porque todas las voces suben un tono: entre bajo y tenor hay <strong>quintas paralelas</strong> (Do–Sol → Re–La) y entre bajo y soprano, <strong>octavas paralelas</strong> (Do–Do → Re–Re). Al no haber notas comunes, el enlace debe ser <strong>melódico</strong>, con las voces superiores en sentido contrario al bajo. Corrección posible: Do3–Sol3–Mi4–Do5 → Re3–Fa3–Re4–La4 (bajo sube; tenor y contralto bajan; la soprano desciende de Do5 a La4).</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Cuándo dos acordes se enlazan armónicamente?",
          "options": [
            "Cuando todas las voces se mueven por grados conjuntos",
            "Cuando un sonido común permanece quieto en la misma voz",
            "Cuando el bajo salta una octava",
            "Cuando cambia la posición melódica"
          ],
          "answer": 1,
          "explain": "El enlace armónico mantiene quieto en la misma voz un sonido común a los dos acordes; el enlace melódico es el que mueve todas las voces."
        },
        {
          "q": "En disposición abierta, las tres voces superiores…",
          "options": [
            "distan entre sí terceras o cuartas",
            "están siempre al unísono",
            "distan entre sí quintas o sextas",
            "forman siempre octavas"
          ],
          "answer": 2,
          "explain": "La disposición abierta separa las tres voces superiores por quintas o sextas; la cerrada las mantiene a terceras o cuartas."
        },
        {
          "q": "¿Cómo debe realizarse el enlace entre dos acordes cuyas fundamentales distan una segunda?",
          "options": [
            "Armónico, con el sonido común en la soprano",
            "Melódico, con las voces superiores en dirección contraria al bajo",
            "Con las tres voces superiores subiendo y el bajo bajando",
            "No se pueden enlazar nunca"
          ],
          "answer": 1,
          "explain": "Dos acordes a distancia de segunda no tienen sonidos comunes; su enlace es melódico y las voces superiores marchan en sentido contrario al bajo sin cambiar de disposición."
        }
      ],
      "takeaways": [
        "Cuatro voces: soprano (melodía), contralto, tenor y bajo.",
        "Disposición cerrada: voces superiores a terceras o cuartas; abierta: a quintas o sextas.",
        "Enlace armónico: el sonido común permanece en la misma voz. Enlace melódico: ninguna voz queda fija.",
        "Entre fundamentales a distancia de segunda el enlace es melódico y contrario al bajo.",
        "Prohibidos: quintas, octavas y unísonos paralelos e intervalos aumentados.",
        "Rimsky-Korsakov aconseja duplicar primero la fundamental."
      ]
    },
    {
      "id": "m11l2",
      "title": "Enlazar acordes principales y armonizar corales",
      "subtitle": "Enlaces por cuartas, quintas, segundas y terceras; cadencias, semicadencia y frase; el 6/4 de paso, las sextas de IV y V y las sucesiones frigias.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Rimsky-Korsakov, Tratado práctico de armonía, cap. II, §§ 13–46"
      ],
      "objectives": [
        "Aplicar las reglas del enlace armónico y melódico a los acordes principales I, IV y V.",
        "Distinguir la cadencia perfecta auténtica, la plagal, la semicadencia y los dos aspectos de la cadencia compuesta.",
        "Reconocer los usos del acorde de cuarta y sexta (cadencial y de paso).",
        "Identificar los acordes del II, III, VI y VII grado y las sucesiones y cadencias frigias en la terminología del Tratado."
      ],
      "intro": "Con las reglas del capítulo I ya se pueden enlazar acordes. Rimsky-Korsakov dedica el capítulo II a la armonización con acordes de una misma tonalidad: primero las tres tríadas principales y sus inversiones, después las cadencias, los grados secundarios y las séptimas, y por último el coral, que funciona como taller de todo lo aprendido.",
      "sections": [
        {
          "type": "text",
          "h": "Las tríadas principales y su enlace",
          "html": "<p>En la escala mayor natural, las tres tríadas perfectas principales son las construidas sobre el <strong>I grado (tónica)</strong>, el <strong>IV grado (subdominante)</strong> y el <strong>V grado (dominante)</strong>; las tres restantes (II, III y VI) son secundarias. El Tratado comienza enlazando I, IV y V en estado fundamental y después con sus primeras inversiones (acordes de sexta).</p><p>Reglas prácticas que añade el capítulo II:</p><ul><li>En las <strong>sextas de IV y de V</strong> se duplica la fundamental o la quinta, <strong>nunca la sensible</strong> (tercera del V).</li><li>Los acordes de sexta enlazan con más libertad de disposición que los fundamentales: las distancias cerradas y abiertas pueden convivir mientras no se superen límites de octava entre las voces superiores.</li><li>En el enlace de dos acordes a distancia de segunda (por ejemplo <span class=\"fn\">S → D</span>), el bajo no debe saltar: se mueve por segunda y las voces superiores hacen el resto en sentido contrario.</li></ul>"
        },
        {
          "type": "table",
          "head": [
            "Relación entre fundamentales",
            "¿Sonidos comunes?",
            "Enlace posible",
            "Observación del Tratado"
          ],
          "rows": [
            [
              "<strong>Cuarta o quinta</strong> (I–IV, I–V, IV–I)",
              "Sí (uno o dos)",
              "Armónico o melódico",
              "En el melódico, las voces superiores van en dirección contraria a las del armónico."
            ],
            [
              "<strong>Segunda</strong> (IV–V, V–IV)",
              "No",
              "Solo melódico",
              "Las tres voces superiores se mueven en sentido contrario al bajo y conservan su disposición."
            ],
            [
              "<strong>Tercera</strong> (I–VI, I–III)",
              "Sí (dos)",
              "Armónico o melódico",
              "El armónico conserva la disposición; el melódico alterna cerrada y abierta."
            ]
          ]
        },
        {
          "type": "text",
          "h": "Cadencias, semicadencia y frase",
          "html": "<p>Rimsky-Korsakov distingue las cadencias por la función que cumplen al cerrar o suspender el discurso:</p><ul><li><strong>Cadencia perfecta auténtica</strong>: la sucesión <span class=\"fn\">V → I</span> (o <span class=\"fn\">D7 → T</span>) con ambos acordes en estado fundamental y la tónica en la voz superior. Es el cierre conclusivo por excelencia.</li><li><strong>Cadencia plagal</strong>: la sucesión <span class=\"fn\">IV → I</span> (subdominante a tónica), de reposo más suave.</li><li><strong>Cadencia compuesta</strong>: la fórmula completa <span class=\"fn\">S → D → T</span>. El Tratado estudia dos aspectos: el de la sucesión directa subdominante–dominante–tónica y el que intercala la <strong>cuarta y sexta del I grado</strong> antes de la dominante.</li><li><strong>Semicadencia</strong>: la suspensión sobre el acorde perfecto fundamental del V grado (o, menos veces, del IV). No cierra: deja la frase «abierta» y pide continuación.</li></ul><p>La <strong>frase</strong> se organiza normalmente en dos miembros: el primero se detiene en semicadencia y el segundo concluye con una cadencia perfecta. El Tratado pide variedad: no conviene repetir la misma cadencia dos veces seguidas.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Enlaces armónicos en Do mayor: I–IV–V–I",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "T",
                "s": "I"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "F4",
                  "C5"
                ],
                "l": "S",
                "s": "IV"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "D",
                "s": "V"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "T",
                "s": "I"
              }
            ]
          },
          "caption": "<b>I–IV–V–I</b> en Do mayor. El paso de I a IV mantiene Do en la soprano (sonido común): es un enlace armónico. El paso de IV a V, sin notas comunes, obliga al enlace melódico con las voces superiores en sentido contrario al bajo. La llegada de V a I, con ambos acordes fundamentales, forma una cadencia perfecta auténtica."
        },
        {
          "type": "text",
          "h": "El acorde de cuarta y sexta: cadencial y de paso",
          "html": "<p>El Tratado presta atención especial al <strong>acorde de cuarta y sexta</strong> (segunda inversión de una tríada), que puede aparecer de dos maneras:</p><ul><li><strong>Cuarta y sexta cadencial</strong>: el <strong>I grado con la quinta en el bajo</strong> (I6/4) colocado entre la subdominante y el V. No es un acorde con función propia: sus notas son las de la tónica, pero el bajo (la quinta) las convierte en una doble apoyatura que se resuelve en el V. La serie <span class=\"fn\">S – I6/4 – D – T</span> es el segundo aspecto de la cadencia compuesta.</li><li><strong>Cuarta y sexta de paso</strong>: aparece en un tiempo débil cuando el bajo pasa por grado conjunto entre un acorde y su primera inversión. Por ejemplo, entre I (bajo Do) y I6 (bajo Mi) puede intercalarse el V6/4 (bajo Re): Do → Re → Mi en el bajo.</li></ul>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Cadencia frigia de primera especie en La menor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "i",
                "s": "La menor"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "III",
                "s": "Do mayor (natural)"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "F4",
                  "D5"
                ],
                "l": "iv",
                "s": "Re menor"
              }
            ]
          },
          "caption": "<b>i – III – iv</b> en La menor natural. El III grado natural (Do mayor) se usa como semicadencia y lo continúa el IV (Re menor). Según el Tratado, estas series que armonizan el tetracordio superior descendente del modo menor son las <b>sucesiones frigias</b>, y cuando el III natural sirve de semicadencia en menor originan la <b>cadencia frigia de primera especie</b>."
        },
        {
          "type": "text",
          "h": "Los grados II, III, VI y VII; las cadencias frigias",
          "html": "<p>El capítulo II completa el vocabulario diatónico:</p><ul><li><strong>II grado</strong>: tríada menor (en mayor) o disminuida (en menor); su primera inversión y su séptima son muy usadas antes de la dominante.</li><li><strong>VI grado</strong>: su tríada fundamental sirve para la <strong>cadencia evitada</strong> (la dominante no resuelve en la tónica sino en el VI) y para enlazar con el IV.</li><li><strong>III grado</strong>: en mayor armoniza el tetracordio superior descendente; en menor natural, es protagonista de las sucesiones frigias.</li><li><strong>VII grado natural</strong> del modo menor (por ejemplo Sol mayor en La menor): se usa en las sucesiones frigias y en la cadencia frigia de segunda especie.</li></ul><p><strong>Cadencia frigia de segunda especie</strong>: en el modo menor se parte del I, se pasa por el VII natural y se continúa con la sexta del IV grado (Re menor/Fa). El Tratado permite sustituir el VII natural por la sexta del V natural con la quinta duplicada.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "El coral como taller",
          "html": "<p>Rimsky-Korsakov cierra el capítulo con la armonización de corales: cantos religiosos formados por un movimiento regular de blancas, con calderones que dividen las frases. Sus indicaciones son concretas: evitar la cadencia perfecta auténtica en el interior del coral; usar la cuarta y sexta solo al final; buscar variedad de cadencias; si el coral empieza al alzar, hacerlo generalmente con la dominante o su sexta, y rara vez con la subdominante.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Rimsky-Korsakov, Tratado práctico de armonía, cap. II (§§ 13–46):</strong> enlace de los acordes principales, cadencias perfectas auténtica y plagal, semicadencia, frase, cuarta y sexta de paso, acordes de II, VI, III y VII, sucesiones y cadencias frigias y armonización de corales sin modulación. Dialoga con los módulos 1 y 2 del curso.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Elegir el enlace entre IV y V",
          "prompt": "¿Qué tipo de enlace conviene entre IV y V en Do mayor y por qué? Describe cómo se mueven las voces superiores respecto al bajo y qué ocurriría si cambiaras la posición melódica.",
          "hint": "IV (Fa–La–Do) y V (Sol–Si–Re) no tienen notas comunes. Recuerda la regla de los acordes a distancia de segunda.",
          "solution": "<p>El enlace tiene que ser <strong>melódico</strong>: IV y V no comparten ninguna nota. Las tres voces superiores marchan en dirección contraria al bajo y conservan su disposición (cerrada o abierta). Si se repitiera la misma posición melódica y las voces superiores marcharan en el mismo sentido que el bajo, aparecerían quintas u octavas paralelas.</p>"
        },
        {
          "title": "Analizar la cadencia compuesta",
          "prompt": "En Do mayor se suceden: Do mayor con bajo Do – Do mayor con bajo Sol (Sol–Do–Mi) – Sol mayor con bajo Sol – Do mayor con bajo Do. ¿Qué es el segundo acorde y qué función cumple? ¿Qué cadencia forma la serie?",
          "hint": "El segundo acorde tiene las mismas notas que el I grado, pero la quinta está en el bajo.",
          "solution": "<p>El segundo acorde es la <strong>cuarta y sexta del I grado</strong> (Do/Sol): Sol–Do–Mi. No es un acorde nuevo, sino el I grado en segunda inversión que actúa como doble apoyatura sobre la dominante. Después sigue el <strong>V grado</strong> con el mismo bajo Sol y finalmente el I. La serie <strong>S – I6/4 – V – I</strong> es el segundo aspecto de la <strong>cadencia compuesta</strong>, que concluye como cadencia perfecta.</p>"
        },
        {
          "title": "La semicadencia frigia",
          "prompt": "En La menor natural, ¿qué acordes forman una cadencia frigia de primera especie y qué acorde sustituye al VII natural en la de segunda especie?",
          "hint": "Primera especie: III natural (Do mayor) como semicadencia después del I o del VI, seguido del IV. Segunda especie: VII natural seguido de la sexta del IV.",
          "solution": "<p><strong>Primera especie:</strong> se toma el III grado natural, Do mayor (Do–Mi–Sol), como semicadencia después del I (La menor) o de su sexta, y se continúa con el IV, Re menor. Esquema: i – III – iv. <strong>Segunda especie:</strong> después del I se usa el VII natural, Sol mayor (Sol–Si–Re), y se sigue con la sexta del IV, Re menor/Fa; el Tratado permite sustituir el VII natural por la sexta del V natural (Mi menor/Sol) con la quinta duplicada.</p>"
        }
      ],
      "quiz": [
        {
          "q": "En la terminología del Tratado, la cadencia en la que la dominante resuelve en el VI grado se llama…",
          "options": [
            "cadencia plagal",
            "cadencia evitada",
            "semicadencia",
            "cadencia frigia de segunda especie"
          ],
          "answer": 1,
          "explain": "Rimsky-Korsakov llama cadencia evitada a la resolución de la dominante en el VI grado, que evita el cierre en la tónica."
        },
        {
          "q": "El enlace entre I y VI (fundamentales a distancia de tercera)…",
          "options": [
            "solo admite enlace armónico",
            "solo admite enlace melódico",
            "admite enlace armónico y melódico",
            "está prohibido"
          ],
          "answer": 2,
          "explain": "Los acordes cuyas fundamentales distan una tercera pueden enlazarse armónica y melódicamente; en el armónico la disposición no cambia y en el melódico se alterna cerrada y abierta."
        },
        {
          "q": "La cuarta y sexta del I grado (I6/4) en una cadencia compuesta se resuelve normalmente en…",
          "options": [
            "el VI grado",
            "el V grado, con el mismo bajo",
            "el II grado",
            "el I grado en estado fundamental"
          ],
          "answer": 1,
          "explain": "El I6/4 mantiene la quinta de la tónica en el bajo (Sol en Do mayor) y resuelve en el V grado con ese mismo bajo antes de llegar a la tónica."
        }
      ],
      "takeaways": [
        "I, IV y V son las tríadas principales de la tonalidad; II, III y VI son secundarias.",
        "En las sextas de IV y V se duplica la fundamental o la quinta, nunca la sensible.",
        "Cadencia perfecta auténtica: V–I. Plagal: IV–I. Compuesta: S–D–T, con o sin I6/4 cadencial.",
        "La semicadencia se detiene en el V (o en el IV) y deja la frase abierta.",
        "I6/4 cadencial: misma función de apoyatura sobre el V. I6/4 de paso: en tiempo débil, entre un acorde y su primera inversión.",
        "En La menor: i–III–iv es la cadencia frigia de primera especie según Rimsky-Korsakov; i–VII–iv6, la de segunda."
      ]
    },
    {
      "id": "m11l3",
      "title": "Séptimas y novenas: construcción y resolución",
      "subtitle": "La séptima de dominante y sus inversiones, la séptima de sensible, la séptima del II grado, la novena y la cadena de séptimas.",
      "minutes": 28,
      "level": 3,
      "sources": [
        "Rimsky-Korsakov, Tratado práctico de armonía, cap. II (acordes de séptima, novena y relaciones entre grados)"
      ],
      "objectives": [
        "Construir la séptima de dominante y reconocer sus cuatro estados (fundamental, 6/5, 4/3 y 2).",
        "Diferenciar la séptima de sensible y la séptima del II grado, y saber cómo resuelven.",
        "Explicar la formación y el tratamiento de la novena de dominante.",
        "Comprender la relación entre los acordes de séptima de una escala y la cadena de séptimas por quintas."
      ],
      "intro": "Después de las tríadas, el Tratado aborda los acordes de cuatro sonidos. La séptima de dominante y sus inversiones son el motor de la armonía tonal; la séptima de sensible y la del II grado amplían el color; la novena añade tensión; y la relación entre todas las séptimas de una escala conduce a las cadenas de séptimas, un recurso que Rimsky-Korsakov estudia con detalle.",
      "sections": [
        {
          "type": "text",
          "h": "El acorde de séptima de dominante",
          "html": "<p>La <strong>séptima de dominante</strong> (<span class=\"fn\">D7</span>) se forma añadiendo a la tríada perfecta mayor del V grado su séptima, que en la escala mayor natural y en la menor armónica es una <strong>séptima menor</strong>. En Do mayor: <strong>Sol–Si–Re–Fa</strong>. Contiene un tritono entre la tercera (Si) y la séptima (Fa), que es el responsable de su tensión y de su necesidad de resolver.</p><p>Sus cuatro disposiciones, según la nota que quede en el bajo, son:</p><ul><li><strong>Estado fundamental (7)</strong>: la fundamental en el bajo (Sol).</li><li><strong>Primera inversión (6/5)</strong>: la tercera en el bajo (Si).</li><li><strong>Segunda inversión (4/3)</strong>: la quinta en el bajo (Re).</li><li><strong>Tercera inversión (2)</strong>: la séptima en el bajo (Fa).</li></ul><p>La característica de cada inversión reside en el intervalo de segunda que proviene de la inversión de la séptima: en la <strong>6/5</strong> queda en la parte superior del acorde; en la <strong>4/3</strong>, en el centro; y en la <strong>2</strong>, abajo, entre el bajo y la voz inmediata. Las demás disposiciones de las voces superiores no alteran el carácter de la inversión.</p><p><strong>Resolución:</strong> la sensible (tercera) asciende a la tónica y la séptima desciende un grado a la tercera de la tónica; la quinta desciende a la fundamental (o, en su defecto, se omite en el acorde de llegada si se duplica la fundamental). La séptima no se duplica nunca y no debe resolverse hacia arriba.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "La séptima de dominante de Do mayor y sus tres inversiones",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "D7",
                "s": "fundamental (bajo Sol)"
              },
              {
                "n": [
                  "B2",
                  "D4",
                  "F4",
                  "G4"
                ],
                "l": "D6/5",
                "s": "1.ª inversión (bajo Si)"
              },
              {
                "n": [
                  "D3",
                  "F4",
                  "G4",
                  "B4"
                ],
                "l": "D4/3",
                "s": "2.ª inversión (bajo Re)"
              },
              {
                "n": [
                  "F3",
                  "G4",
                  "B4",
                  "D5"
                ],
                "l": "D2",
                "s": "3.ª inversión (bajo Fa)"
              }
            ]
          },
          "caption": "La séptima de dominante en Do mayor: Sol–Si–Re–Fa. La <b>nota del bajo</b> determina el estado: fundamental, tercera, quinta o séptima. La segunda (Re–Fa? no: Fa–Sol) aparece arriba en la 6/5, en el centro en la 4/3 y abajo en la 2, del mismo modo que la disonancia del tritono Si–Fa recorre las voces según la inversión."
        },
        {
          "type": "text",
          "h": "Séptima de sensible y séptima del II grado",
          "html": "<p><strong>Séptima de sensible</strong> (sobre el VII grado). Rimsky-Korsakov estudia dos formas:</p><ul><li><strong>En el modo mayor natural</strong>: la tétrada sobre la sensible es <strong>semitdisminuida</strong> (tríada disminuida con séptima menor). En Do mayor: <strong>Si–Re–Fa–La</strong>.</li><li><strong>En el modo menor armónico</strong> (y en el mayor armónico): la séptima se rebaja y resulta una <strong>séptima disminuida</strong>. En La menor: <strong>Sol♯–Si–Re–Fa</strong>.</li></ul><p>Resuelve en la tónica, con la sensible subiendo a la fundamental, la séptima bajando a la quinta y las demás voces al sonido más cercano; la tónica suele quedar con la tercera duplicada para evitar quintas paralelas. Sus inversiones se usan con frecuencia como acordes de paso o de enlace.</p><p><strong>Séptima del II grado</strong>. En Do mayor: <strong>Re–Fa–La–Do</strong> (tríada menor con séptima menor); en La menor: <strong>Si–Re–Fa–La</strong> (semitdisminuida). Se coloca normalmente después del IV o del VI y antes del V (o del V7), y también aparece en inversiones. El Tratado advierte que la séptima de la II debe prepararse y resolverse con cuidado en las voces intermedias.</p>"
        },
        {
          "type": "text",
          "h": "La novena",
          "html": "<p>Añadiendo una tercera más a la séptima de dominante se obtiene el <strong>acorde de novena</strong>: <strong>Sol–Si–Re–Fa–La</strong> en Do mayor (novena mayor) y <strong>Sol–Si–Re–Fa–La♭</strong> en Do menor armónico (novena menor). Rimsky-Korsakov señala que el acorde de novena mayor se halla en el V grado de la escala mayor natural, mientras la novena menor aparece en el V grado de las escalas mayor y menor armónicas.</p><p>En la práctica a cuatro voces el acorde se reduce: se omite la quinta y quedan fundamental, tercera, séptima y novena. La <strong>novena resuelve descendiendo por grado conjunto</strong> (La → Sol en Do mayor; La♭ → Sol en Do menor), la séptima hace otro tanto y la sensible asciende. La novena no se duplica.</p>"
        },
        {
          "type": "text",
          "h": "La relación entre los acordes de séptima: la cadena de séptimas",
          "html": "<p>Uno de los puntos más característicos del capítulo II es el estudio de las relaciones entre <strong>todos los acordes de séptima de una escala</strong>. Rimsky-Korsakov observa que cada séptima resuelve en otro acorde situado una cuarta más arriba o una quinta más abajo, y que en esa cadena <strong>la tercera de cada acorde prepara la séptima del siguiente</strong> (el mismo sonido permanece en la misma voz).</p><p>El resultado es la <strong>cadena de séptimas</strong> por quintas descendentes: en Do mayor, <span class=\"fn\">VI7 → II7 → V7 → I7</span>, es decir, <strong>La–Do–Mi–Sol</strong> → <strong>Re–Fa–La–Do</strong> → <strong>Sol–Si–Re–Fa</strong> → <strong>Do–Mi–Sol–Si</strong>. Observa los sonidos comunes: Do pasa de tercera de La menor séptima a séptima de Re menor séptima; Fa, de tercera de Re menor séptima a séptima de Sol séptima; Si, de tercera de Sol séptima a séptima de Do séptima.</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Cadena de séptimas diatónicas en Do mayor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "A2",
                  "C4",
                  "E4",
                  "G4"
                ],
                "l": "VI7",
                "s": "La–Do–Mi–Sol"
              },
              {
                "n": [
                  "D3",
                  "C4",
                  "F4",
                  "A4"
                ],
                "l": "II7",
                "s": "Re–Fa–La–Do"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "Sol–Si–Re–Fa"
              },
              {
                "n": [
                  "C3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "I7",
                "s": "Do–Mi–Sol–Si"
              }
            ]
          },
          "caption": "<b>VI7 → II7 → V7 → I7</b>: cada fundamental baja una quinta (La–Re–Sol–Do) y el sonido que era tercera de un acorde se convierte en séptima del siguiente (Do, Fa, Si). Es el modelo de las secuencias de séptimas que el Tratado estudia al final del capítulo II."
        },
        {
          "type": "note",
          "tone": "ojo",
          "title": "Errores que el Tratado señala",
          "html": "<ul><li>Duplicar la séptima o la sensible de un acorde de séptima.</li><li>Resolver la séptima ascendiendo en lugar de descender por grado conjunto.</li><li>Usar la tercera inversión (2) sin cuidar la resolución del bajo, que lleva la séptima y debe bajar.</li><li>Encadenar séptimas sin preparar el oído: conviene que las voces comunes permanezcan y que la séptima de cada acorde esté presente en la voz que corresponda.</li></ul>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Rimsky-Korsakov, Tratado práctico de armonía, cap. II:</strong> acorde de séptima de dominante, sus inversiones y resoluciones; séptima de sensible (séptima menor y séptima disminuida); séptima del II grado y sus inversiones; acorde de novena; relación entre todos los acordes de una escala y entre los acordes de séptima. Se complementa con los módulos 3 y 5 del curso.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Reconocer las inversiones de la D7",
          "prompt": "El pentagrama muestra cuatro disposiciones de la séptima de dominante de Do mayor. Indica para cada una su nombre cifrado, la nota del bajo y el estado del acorde.",
          "hint": "Fíjate en la nota más grave: Sol = fundamental; Si = tercera; Re = quinta; Fa = séptima.",
          "givenStaff": {
            "clef": "grand",
            "labels": false,
            "events": [
              {
                "n": [
                  "G2",
                  "B2",
                  "D3",
                  "F3"
                ]
              },
              {
                "n": [
                  "B2",
                  "D3",
                  "F3",
                  "G3"
                ]
              },
              {
                "n": [
                  "D3",
                  "F3",
                  "G3",
                  "B3"
                ]
              },
              {
                "n": [
                  "F3",
                  "G3",
                  "B3",
                  "D4"
                ]
              }
            ]
          },
          "givenLabel": "Cuatro disposiciones de la séptima de dominante",
          "solution": "<p>1) <strong>Sol–Si–Re–Fa</strong>: D7 en estado fundamental (bajo Sol, fundamental). 2) <strong>Si–Re–Fa–Sol</strong>: D6/5, primera inversión (bajo Si, sensible). 3) <strong>Re–Fa–Sol–Si</strong>: D4/3, segunda inversión (bajo Re, quinta). 4) <strong>Fa–Sol–Si–Re</strong>: D2, tercera inversión (bajo Fa, séptima).</p>"
        },
        {
          "title": "Resolver la séptima de dominante",
          "prompt": "En Do mayor, la D7 está dispuesta como Sol2–Si3–Re4–Fa4. Explica hacia dónde va cada voz al resolver en la tónica.",
          "hint": "La sensible sube; la séptima baja; el bajo salta a la fundamental de la tónica.",
          "solution": "<p>El bajo <strong>Sol2</strong> salta a <strong>Do3</strong> (o Do2). La sensible <strong>Si3</strong> asciende a <strong>Do4</strong>. La séptima <strong>Fa4</strong> desciende a <strong>Mi4</strong>. La quinta <strong>Re4</strong> desciende a <strong>Do4</strong> (o, si se prefiere, se suprime y se duplica la fundamental). La tónica queda sin quinta y con la fundamental triplicada: Do3–Do4–Do4–Mi4. Es la resolución más habitual de una D7 completa; si se prefiere evitar el unísono, se omite la quinta en el acorde de partida.</p>"
        },
        {
          "title": "Construir la cadena de séptimas",
          "prompt": "Escribe en Do mayor la cadena VI7–II7–V7–I7 y señala el sonido que permanece como tercera de un acorde y séptima del siguiente en cada enlace.",
          "hint": "Las fundamentales bajan por quintas: La → Re → Sol → Do.",
          "solution": "<p><strong>La–Do–Mi–Sol</strong> (VI7) → <strong>Re–Fa–La–Do</strong> (II7): permanece <strong>Do</strong> (tercera de La menor séptima, séptima de Re menor séptima). → <strong>Sol–Si–Re–Fa</strong> (V7): permanece <strong>Fa</strong> (tercera de Re menor séptima, séptima de Sol séptima). → <strong>Do–Mi–Sol–Si</strong> (I7): permanece <strong>Si</strong> (tercera de Sol séptima, séptima de Do séptima).</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿En qué inversión de la séptima de dominante queda la séptima en el bajo?",
          "options": [
            "En la 6/5 (primera inversión)",
            "En la 4/3 (segunda inversión)",
            "En la 2 (tercera inversión)",
            "En el estado fundamental"
          ],
          "answer": 2,
          "explain": "La tercera inversión, cifrada 2, coloca la séptima en el bajo; el intervalo de segunda entre el bajo y la voz inmediata es su rasgo característico."
        },
        {
          "q": "En el modo mayor natural, la séptima construida sobre el VII grado (sensible) es…",
          "options": [
            "mayor con séptima mayor",
            "semitdisminuida: tríada disminuida con séptima menor",
            "disminuida con séptima disminuida",
            "menor con séptima menor"
          ],
          "answer": 1,
          "explain": "En Do mayor, Si–Re–Fa–La: tríada disminuida (Si–Re–Fa) más séptima menor (Si–La). En el menor armónico se convierte en séptima disminuida (Sol♯–Si–Re–Fa en La menor)."
        },
        {
          "q": "¿Por qué funciona la cadena de séptimas por quintas descendentes?",
          "options": [
            "Porque cada quinta se convierte en séptima del siguiente acorde",
            "Porque la tercera de cada acorde es la séptima del siguiente y permanece en la misma voz",
            "Porque todas las séptimas se resuelven hacia arriba",
            "Porque los acordes están siempre en segunda inversión"
          ],
          "answer": 1,
          "explain": "La tercera del acorde que resuelve (por ejemplo Do en La–Do–Mi–Sol) es la séptima del siguiente (Re–Fa–La–Do): el sonido permanece y ata la cadena."
        }
      ],
      "takeaways": [
        "La D7 se forma con fundamental, tercera mayor, quinta justa y séptima menor.",
        "Inversiones de la D7: 7 (fundamental), 6/5 (tercera en el bajo), 4/3 (quinta), 2 (séptima).",
        "La séptima desciende por grado conjunto; la sensible asciende a la tónica.",
        "VII7: semitdisminuida en mayor natural (Si–Re–Fa–La); disminuida en menor armónico (Sol♯–Si–Re–Fa).",
        "II7 en Do mayor: Re–Fa–La–Do; suele ir después de IV o VI y antes de V.",
        "La novena añade tensión; a cuatro voces se omite la quinta y la novena resuelve bajando.",
        "Cadena de séptimas: VI7–II7–V7–I7; la tercera de un acorde se vuelve séptima del siguiente."
      ]
    },
    {
      "id": "m11l4",
      "title": "Modulación: vecindades, fórmulas y pedal",
      "subtitle": "Tonalidades vecinas, modulación diatónica, desarrollada, inmediata y cromática; falsas relaciones, fórmulas, tonos lejanos y bajos pedal.",
      "minutes": 30,
      "level": 3,
      "sources": [
        "Rimsky-Korsakov, Tratado práctico de armonía, cap. III, §§ 47–65"
      ],
      "objectives": [
        "Definir la modulación y distinguir sus clases: gradual e inmediata.",
        "Identificar las tonalidades vecinas (primer grado de vecindad) y los acordes comunes.",
        "Aplicar los procedimientos de modulación diatónica, desarrollada, inmediata y cromática.",
        "Reconocer las falsas relaciones, las fórmulas para tonos lejanos y el empleo del pedal."
      ],
      "intro": "Pasar de una tonalidad a otra es modificar el centro de gravedad del discurso. Rimsky-Korsakov llama modulación a esa acción y la divide en gradual e inmediata. Para la gradual se apoya en el parentesco entre tonalidades y en los acordes comunes; para la inmediata, en procedimientos falsos y enarmónicos, que se estudiarán a fondo en la última lección.",
      "sections": [
        {
          "type": "text",
          "h": "Qué es modular. Las tonalidades vecinas",
          "html": "<p>La <strong>modulación</strong> es la acción por la cual se pasa de una tonalidad a otra. El Tratado distingue dos clases:</p><ul><li><strong>Gradual</strong>: se llega a la nueva tonalidad por medio del parentesco entre tonalidades (acordes comunes).</li><li><strong>Inmediata</strong>: se pasa a la nueva tonalidad mediante procedimientos falsos (acordes alterados, cromatismo) o enarmónicos.</li></ul><p>Las <strong>tonalidades cercanas</strong> o de <strong>primer grado de vecindad</strong> son seis; su vecindad surge del hecho de que sus acordes perfectos de tónica están incluidos en la tonalidad dada. En <strong>Do mayor</strong> las tonalidades vecinas son:</p><table class=\"tbl\" style=\"margin:10px 0\"><thead><tr><th>Tonalidad</th><th>Tónica</th><th>Relación con Do mayor</th></tr></thead><tbody><tr><td><strong>La menor</strong></td><td>La–Do–Mi</td><td>Relativa menor</td></tr><tr><td><strong>Sol mayor</strong></td><td>Sol–Si–Re</td><td>Dominante</td></tr><tr><td><strong>Fa mayor</strong></td><td>Fa–La–Do</td><td>Subdominante</td></tr><tr><td><strong>Fa menor</strong></td><td>Fa–La♭–Do</td><td>Subdominante menor (IV grado armónico)</td></tr><tr><td><strong>Mi menor</strong></td><td>Mi–Sol–Si</td><td>Superdominante menor (III grado)</td></tr><tr><td><strong>Re menor</strong></td><td>Re–Fa–La</td><td>Superdominante menor (II grado)</td></tr></tbody></table><p>El tono del que se parte se llama <strong>antecedente</strong> y aquel al que se modula, <strong>consecuente</strong>. Todas las demás tonalidades son lejanas o de segundo, tercer grado de vecindad, etc.</p>"
        },
        {
          "type": "text",
          "h": "Modulación diatónica",
          "html": "<p>En la <strong>modulación diatónica</strong> se toma el acorde perfecto de tónica de la tonalidad de partida y se interpreta, a la vez, como un grado de la tonalidad a la que se desea modular. Ese acorde es el <strong>acorde común</strong> o puente. Después hay que confirmar la nueva tonalidad con una cadencia o con una serie de acordes que constituyan su cadencia.</p><p>Ejemplos desde Do mayor:</p><ul><li>Hacia <strong>Sol mayor</strong>: Do mayor es el IV grado de Sol; luego se añade la dominante de Sol (Re7) y su tónica.</li><li>Hacia <strong>La menor</strong>: Do mayor es el III grado de La menor; se confirma con la dominante Mi7 (que exige Sol♯) y La menor.</li><li>Hacia <strong>Fa mayor</strong>: Do mayor es el V grado de Fa; se confirma con Do7 y Fa.</li></ul><p>El Tratado advierte que para pasar del modo mayor al menor del subdominante (Do → Fa menor) se emplea a menudo la <strong>cadencia evitada</strong>, que deja abierta la posibilidad de continuar con la armonía subdominante de la nueva tonalidad.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Modulación diatónica de Do mayor a Sol mayor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Do: I",
                "s": "tónica de partida"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "Do: VI = Sol: II",
                "s": "acorde común"
              },
              {
                "n": [
                  "D3",
                  "F#4",
                  "A4",
                  "C5"
                ],
                "l": "Sol: D7",
                "s": "dominante de Sol"
              },
              {
                "n": [
                  "G2",
                  "D3",
                  "B3",
                  "G4"
                ],
                "l": "Sol: I",
                "s": "nueva tónica"
              }
            ]
          },
          "caption": "El La menor (VI de Do) funciona como <b>II grado de Sol mayor</b>: es el acorde común. La llegada del Re7 (dominante de Sol) y después del Sol mayor confirman la nueva tonalidad. La modulación es diatónica porque el puente pertenece a las dos tonalidades."
        },
        {
          "type": "text",
          "h": "Modulación desarrollada, inmediata y cromática",
          "html": "<p><strong>Modulación desarrollada</strong>: cuando entre la tonalidad de partida y la de llegada no basta un acorde común, se pasa por una o varias tonalidades intermedias. El Tratado propone, por ejemplo, para ir de La menor a Re menor (subdominante), pasar primero por el relativo mayor del nuevo tono: La menor → Fa mayor → Re menor.</p><p><strong>Modulación inmediata</strong>: se abandona la tonalidad de partida sin preparación gradual, presentando directamente un acorde de la nueva tonalidad (su dominante o su tónica). Se usan procedimientos «falsos» (cromatismos, acordes alterados) o enarmónicos.</p><p><strong>Cromatismo y falsas relaciones</strong>: el paso cromático de las voces (por semitono) permite introducir acordes alterados. El Tratado advierte contra las <strong>falsas relaciones</strong>: aparición de una nota alterada en una voz cuando otra voz u otra octava ha presentado poco antes o al mismo tiempo su forma natural (Fa natural y Fa♯ simultáneos o en voces distintas). Deben evitarse, sobre todo entre las voces extremas, o suavizarse haciendo que la alteración aparezca en la misma voz.</p>"
        },
        {
          "type": "text",
          "h": "Fórmulas, tonos lejanos y tipos de modulación",
          "html": "<p>Cuanto más difieren las armaduras, más intermediarios hacen falta:</p><ul><li><strong>Tonalidades que difieren en dos alteraciones</strong> (Do → Re): se pasa por un tono intermedio (Sol o Mi menor). El Tratado prefiere Mi menor porque alterna el modo y evita tres tonalidades mayores seguidas por quintas.</li><li><strong>Tonalidades que difieren en tres o más alteraciones</strong>: se utiliza el <strong>acorde perfecto de la subdominante menor</strong> (IV grado armónico, por ejemplo Fa menor en Do mayor) o el <strong>acorde perfecto de la dominante mayor</strong> del modo menor armónico. Fórmulas de Do mayor hacia bemoles: Do → Fa menor → Re♭ mayor; hacia sostenidos: Do → Mi menor → Si mayor.</li><li><strong>Del modo mayor al menor y viceversa</strong> con la misma tónica u otras relaciones especiales, el Tratado exige rodeos por tonalidades relativas o vecinas.</li><li><strong>Modulación perfecta</strong>: la nueva tonalidad queda plenamente establecida con su cadencia. <strong>Imperfecta</strong>: solo se insinúa o se toma como paso hacia otra.</li></ul>"
        },
        {
          "type": "text",
          "h": "El pedal (bajo pedal y pedales interiores)",
          "html": "<p>El <strong>pedal</strong> u órgano es una nota sostenida —generalmente en el bajo— mientras la armonía superior cambia. Rimsky-Korsakov estudia:</p><ul><li><strong>Pedal de tónica</strong>: la tónica se mantiene en el bajo mientras se suceden los acordes de la tonalidad (tónica, subdominante, a veces la dominante). Se prepara con un acorde en el que esa nota sea fundamental.</li><li><strong>Pedal de dominante</strong>: la dominante se sostiene en el bajo; sobre ella se suceden acordes que preparan el regreso de la tonalidad anterior o la llegada de una nueva. Se prepara con un acorde en el que la nota sea fundamental o quinta.</li><li><strong>Pedales en las voces intermedias</strong>: la nota sostenida pasa a una voz interior (pedal interior o invertido), con efectos de color y de enlace.</li></ul><p>Durante el pedal las voces superiores pueden modular o moverse con libertad, pero la nota del bajo no debe entrar en conflicto con la armonía: el Tratado insiste en prepararlo y resolverlo con cuidado.</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Bajo pedal de tónica en Do mayor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "T",
                "s": "Do mayor"
              },
              {
                "n": [
                  "C3",
                  "A3",
                  "F4",
                  "C5"
                ],
                "l": "S",
                "s": "Fa mayor sobre pedal de Do"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "B3",
                  "D4"
                ],
                "l": "D",
                "s": "Sol mayor sobre pedal de Do"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "T",
                "s": "resolución del pedal"
              }
            ]
          },
          "caption": "El <b>Do3</b> permanece en el bajo mientras arriba se suceden T, S y D. La armonía cambia, pero el pedal afirma la tónica y da cohesión a la frase. Observa la tensión del último acorde (Sol–Si–Re sobre Do) antes de resolver en la tónica."
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Rimsky-Korsakov, Tratado práctico de armonía, cap. III (§§ 47–65):</strong> nociones preliminares, tonalidades cercanas o primer grado de vecindad, modulación diatónica, desarrollada, inmediata, cromatismo y falsas relaciones, modulación perfecta e imperfecta, tonalidades lejanas, pedal y pedales en las voces intermedias. Se complementa con el módulo 3 (desviación modulativa y modulación) y con la lección siguiente sobre enarmonía.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Modular a Mi menor desde Do mayor",
          "prompt": "Quieres modular de Do mayor a Mi menor por procedimiento diatónico. ¿Qué acordes pueden servir de puente y con qué fórmula confirmarías la nueva tonalidad?",
          "hint": "Busca acordes que pertenezcan a las dos tonalidades. Para confirmar Mi menor necesitarás su dominante con la sensible elevada (Re♯).",
          "solution": "<p>Acordes comunes a Do mayor y Mi menor: <strong>Mi menor</strong> (iii de Do = i de Mi), <strong>La menor</strong> (vi de Do = iv de Mi), <strong>Do mayor</strong> (I de Do = VI de Mi), <strong>Sol mayor</strong> (V de Do = III de Mi). Una fórmula sencilla: Do → La menor (IV de Mi) → Si7 (V7 de Mi, con Re♯) → Mi menor. La modulación es diatónica porque el puente pertenece a ambas tonalidades.</p>"
        },
        {
          "title": "Reconocer una falsa relación",
          "prompt": "En un coral en Do mayor, la soprano canta Fa natural y en el mismo momento el tenor canta Fa♯. Explica cómo se llama este defecto, por qué conviene evitarlo y propón una solución.",
          "hint": "La alteración aparece en una voz distinta de la que presenta la forma natural de la misma nota.",
          "solution": "<p>Es una <strong>falsa relación</strong> (relación falsa cromática): la misma nota aparece con dos alteraciones distintas en voces diferentes y al mismo tiempo (o en sucesión inmediata). Rimsky-Korsakov recomienda evitarla sobre todo entre las voces extremas. Solución: mantener la nota alterada en la <strong>misma voz</strong> que la prepara o la resuelve, o cambiar el acorde de modo que la alteración no choque con su forma natural en otra voz.</p>"
        },
        {
          "title": "Preparar y resolver un pedal",
          "prompt": "Explica qué es un pedal de dominante, cómo se prepara y en qué se diferencia de un pedal de tónica.",
          "hint": "Piensa en la función de la nota sostenida y en el acorde que debe precederlo.",
          "solution": "<p>El <strong>pedal de dominante</strong> es una nota dominante sostenida, normalmente en el bajo, sobre la cual cambia la armonía de las voces superiores; suele anunciar el regreso de la tónica o preparar una modulación y se prepara con un acorde en el que esa nota sea fundamental o quinta (por ejemplo V o I6/4). El <strong>pedal de tónica</strong> sostiene la tónica y se prepara con un acorde en el que sea fundamental; normalmente sirve para afirmar la tonalidad y en él pueden sucederse T, S y D. Ambos pueden aparecer también en voces intermedias.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Cuántas tonalidades constituyen el primer grado de vecindad de una tonalidad dada?",
          "options": [
            "Cuatro",
            "Cinco",
            "Seis",
            "Siete"
          ],
          "answer": 2,
          "explain": "El Tratado habla de seis tonalidades cercanas. En Do mayor: La menor, Sol mayor, Fa mayor, Fa menor, Mi menor y Re menor."
        },
        {
          "q": "La modulación que toma el acorde de tónica de la tonalidad de partida como grado de la nueva tonalidad se llama…",
          "options": [
            "inmediata",
            "diatónica",
            "enarmónica",
            "desarrollada"
          ],
          "answer": 1,
          "explain": "En la modulación diatónica el acorde común (por ejemplo el Do mayor de Do → Sol, que es IV de Sol) sirve de puente y después se confirma la nueva tonalidad con una cadencia."
        },
        {
          "q": "Para modular a tonalidades que difieren en tres o más alteraciones, el Tratado propone…",
          "options": [
            "sostener un pedal de tónica",
            "emplear la subdominante menor (IV grado armónico) o la dominante mayor del modo menor",
            "repetir la semicadencia dos veces",
            "cambiar el modo sin modular"
          ],
          "answer": 1,
          "explain": "Rimsky-Korsakov utiliza como puente el acorde perfecto de la subdominante menor (IV grado armónico del modo mayor) o el de la dominante mayor del modo menor armónico (por ejemplo Do → Fa menor → Re♭)."
        }
      ],
      "takeaways": [
        "Modulación: paso de una tonalidad a otra; puede ser gradual o inmediata.",
        "Tonalidades vecinas (primer grado): seis. En Do mayor: La menor, Sol mayor, Fa mayor, Fa menor, Mi menor y Re menor.",
        "Acorde común o puente: pertenece a las dos tonalidades y luego se confirma la nueva con su cadencia.",
        "La modulación desarrollada pasa por tonos intermedios; la inmediata usa procedimientos falsos (cromatismo) o enarmónicos.",
        "Evitar falsas relaciones: la misma nota alterada y natural en voces u octavas distintas.",
        "El pedal sostiene una nota (tónica, dominante o interior) mientras la armonía cambia."
      ]
    },
    {
      "id": "m11l5",
      "title": "Figuración melódica: paso, auxiliares y retardos",
      "subtitle": "Notas de paso diatónicas y cromáticas, sonidos auxiliares o de adorno, retardos descendentes, ascendentes y compuestos, y su empleo en corales y melodías.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Rimsky-Korsakov, Tratado práctico de armonía, cap. IV, §§ 66–77"
      ],
      "objectives": [
        "Clasificar las notas extrañas en las tres familias de la figuración melódica: paso, auxiliares y retardos.",
        "Construir notas de paso diatónicas y cromáticas y explicar su escritura.",
        "Distinguir los sonidos auxiliares simples y dobles y sus reglas de uso.",
        "Preparar, suspender y resolver retardos, incluidas sus formas ascendentes y compuestas."
      ],
      "intro": "La armonía a cuatro voces en valores largos es solo el esqueleto. Rimsky-Korsakov dedica el capítulo IV a la figuración melódica: el conjunto de sonidos extraños al acorde que dan movimiento, expresividad y carácter a las voces. El Tratado los agrupa en tres familias —notas de paso, notas auxiliares y retardos— y muestra cómo emplearlos al armonizar corales y melodías.",
      "sections": [
        {
          "type": "text",
          "h": "Las tres familias de la figuración melódica",
          "html": "<p>La figuración melódica abarca todos los sonidos que no pertenecen al acorde y que se introducen en la línea para enriquecerla:</p><ul><li><strong>Notas de paso</strong>: pasan por grado conjunto entre dos sonidos del acorde.</li><li><strong>Notas auxiliares o de adorno</strong>: salen de un sonido del acorde y vuelven a él.</li><li><strong>Retardos</strong>: un sonido del acorde anterior se prolonga en el siguiente, donde choca como disonancia, y después se resuelve.</li></ul><p>Su uso no es un simple adorno: permite mantener la actividad melódica sobre armonías lentas, crear contrapunto entre las voces y suavizar o intensificar los enlaces. El Tratado insiste en que la figuración se somete a las mismas leyes de preparación y resolución que cualquier disonancia.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Notas de paso diatónicas y cromática en una línea descendente",
          "staff": {
            "clef": "treble",
            "barLabels": [
              "1",
              "2",
              "3"
            ],
            "events": [
              {
                "n": [
                  "E5"
                ],
                "d": 2
              },
              {
                "n": [
                  "D5"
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
                  "C5"
                ],
                "d": 2
              },
              {
                "n": [
                  "B4"
                ],
                "d": 1
              },
              {
                "n": [
                  "Bb4"
                ],
                "d": 1
              },
              {
                "n": [
                  "A4"
                ],
                "d": 4
              }
            ]
          },
          "caption": "Compás 1: <b>Re5</b> es una nota de paso diatónica entre Mi5 y Do5. Compás 2: <b>Si4</b> es también diatónica, y <b>Si♭4</b> es una <b>nota de paso cromática</b> que conduce de Si a La. La línea completa desciende Mi–Re–Do–Si–Si♭–La."
        },
        {
          "type": "text",
          "h": "Notas de paso",
          "html": "<p>La <strong>nota de paso</strong> une por grado conjunto dos sonidos pertenecientes al acorde (o dos consonancias) y cae normalmente en tiempo o parte débil del compás. Puede ser:</p><ul><li><strong>Diatónica</strong>: usa las notas de la escala (Re entre Do y Mi, por ejemplo).</li><li><strong>Cromática</strong>: introduce una alteración. Rimsky-Korsakov recuerda que en la <strong>escala cromática ascendente</strong> las notas nuevas se escriben con sostenidos y en la <strong>descendente</strong> con bemoles. Por eso entre Fa y Sol ascendiendo se escribe <strong>Fa♯</strong>, y descendiendo de Sol a Fa se escribe <strong>Sol♭</strong>.</li></ul><p>Puede haber notas de paso <strong>dobles</strong> (dos notas de paso cromáticas o diatónicas en el mismo tramo) o simultáneas en dos voces (por ejemplo, terceras o sextas paralelas que pasan juntas). Reglas prácticas: no saltar hacia una nota de paso ni desde ella, no usarla en parte fuerte como disonancia sin resolver, y evitar que dos voces se muevan en sentido contrario por segundas aumentadas.</p>"
        },
        {
          "type": "text",
          "h": "Sonidos auxiliares o de adorno",
          "html": "<p>Los <strong>sonidos auxiliares</strong> (o notas de adorno) son sonidos extraños al acorde que se encuentran <strong>entre dos repeticiones de un mismo sonido</strong> del acorde. Se colocan en parte débil y distan una segunda —inferior o superior— del sonido principal:</p><ul><li><strong>Auxiliar superior</strong>: Do–Re–Do (en Do mayor, sobre un acorde de Do).</li><li><strong>Auxiliar inferior</strong>: Do–Si–Do (sobre Do menor o como adorno cromático en Do mayor, con Si natural).</li><li><strong>Auxiliares dobles o combinados</strong>: Do–Re–Do–Si–Do; el segundo adorno se enlaza con el primero sin volver al sonido principal.</li></ul><p>Pueden ser diatónicos o cromáticos. Cuando dos o tres voces usan auxiliares simultáneamente, el Tratado recomienda que lo hagan por terceras o sextas paralelas, o bien en movimiento contrario. La nota auxiliar no debe confundirse con una apoyatura: la auxiliar va después del sonido principal y es débil; la apoyatura iría antes, en parte fuerte.</p>"
        },
        {
          "type": "text",
          "h": "Retardos: preparación, suspensión y resolución",
          "html": "<p>El <strong>retardo</strong> es una disonancia que nace de la prolongación de un sonido consonante del acorde anterior. El Tratado distingue tres momentos:</p><ul><li><strong>Preparación</strong>: el sonido aparece en el acorde anterior formando consonancia.</li><li><strong>Suspensión</strong>: ese mismo sonido se mantiene en el acorde siguiente, donde ahora choca como disonancia (habitualmente en tiempo fuerte).</li><li><strong>Resolución</strong>: el sonido desciende (o asciende, en los retardos ascendentes) por grado conjunto hasta una nota del acorde.</li></ul><p>Clases:</p><ul><li><strong>Retardos descendentes</strong>: los más frecuentes (4–3, 7–6, 9–8, 2–3 sobre el bajo). La nota suspendida baja un grado.</li><li><strong>Retardos ascendentes</strong>: la nota suspendida sube un grado para resolver (por ejemplo, el retardo 7–8 o el 2–3 en ciertas disposiciones).</li><li><strong>Retardos compuestos o simultáneos</strong>: dos o más voces retardan a la vez, formando cadenas de disonancias que se resuelven sucesivamente.</li></ul><p>Reglas: la nota del retardo debe estar preparada en la misma voz; no se salta desde la suspensión ni se cambia de voz para resolver; la resolución se hace por grado conjunto y en la dirección convenida. El Tratado menciona también el <strong>retardo de octava</strong> (disminuida o de unísono) y las dobles alteraciones en el estilo severo.</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Retardo 4–3 sobre la tónica de Do mayor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Preparación",
                "s": "Fa consonante en IV"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "C4",
                  "F4"
                ],
                "l": "Suspensión 4–3",
                "s": "Fa suspendido sobre Do"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "C4",
                  "E4"
                ],
                "l": "Resolución",
                "s": "Fa desciende a Mi"
              }
            ]
          },
          "caption": "El <b>Fa4</b> se prepara como consonancia en el acorde de Fa mayor (IV). Al cambiar la armonía a Do mayor queda suspendido como cuarta sobre el bajo Do: es la disonancia del retardo. Finalmente resuelve descendiendo a <b>Mi4</b>, tercera de la tónica. Este 4–3 es el modelo de todos los retardos descendentes."
        },
        {
          "type": "text",
          "h": "La figuración en corales y melodías",
          "html": "<p>Rimsky-Korsakov muestra cómo emplear la figuración para armonizar corales y melodías:</p><ul><li>En la <strong>armonización de corales</strong>, los sonidos extraños de la melodía se tratan como notas de paso, auxiliares o retardos según su posición y su movimiento; la armonía debe cambiar en los puntos adecuados para que las disonancias queden preparadas y resueltas.</li><li>Los <strong>retardos</strong> permiten mantener la tensión entre dos acordes: se preparan en el acorde anterior y pueden formar cadenas (por ejemplo, 4–3 seguido de 7–6).</li><li>La <strong>figuración libre</strong> admite saltos desde o hacia notas extrañas y disonancias sin resolución regular; pertenece ya al terreno de la composición y no al ejercicio escolar estricto.</li></ul><p>El criterio del Tratado es constante: la riqueza melódica no debe destruir la claridad armónica. La figuración se usa de modo que el oyente siga percibiendo los acordes fundamentales.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Preparar, suspender, resolver",
          "html": "<p>Un retardo correcto se reconoce por tres marcas: (1) la nota estaba antes, <strong>consonante y en la misma voz</strong>; (2) se prolonga en el acorde siguiente, donde queda <strong>disonante</strong>; (3) sale por <strong>grado conjunto</strong> hacia una nota del acorde. Si falta cualquiera de las tres, no es un retardo regular: será una apoyatura, una nota de paso o una disonancia mal tratada.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Rimsky-Korsakov, Tratado práctico de armonía, cap. IV (§§ 66–77):</strong> notas de paso diatónicas y cromáticas, estructura de las escalas cromáticas, sonidos auxiliares o de adorno, retardos (normas generales, descendentes, ascendentes y compuestos), retardo de octava, empleo de la figuración para armonizar corales y melodías, figuración melódica libre. Se relaciona con las notas extrañas del módulo 1 y los retardos del módulo 9.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Clasificar las figuras",
          "prompt": "Sobre un acorde de Do mayor, clasifica los sonidos extraños de estos tres fragmentos melódicos: (a) Do5–Re5–Do5; (b) Do5–Si4–Do5; (c) Mi5–Re5–Do5.",
          "hint": "Mira si el sonido extraño va entre dos repeticiones del mismo sonido principal o si pasa entre dos sonidos distintos del acorde.",
          "solution": "<p>(a) <strong>Re5</strong> es un sonido <strong>auxiliar superior</strong>: sale de Do, sube un grado y vuelve a Do. (b) <strong>Si4</strong> (natural, cromático respecto de Do mayor) es un <strong>auxiliar inferior</strong>: sale de Do, baja y vuelve. (c) <strong>Re5</strong> es una <strong>nota de paso</strong>: une por grado conjunto Mi5 con Do5.</p>"
        },
        {
          "title": "Dos notas de paso cromáticas",
          "prompt": "Escribe una nota de paso cromática ascendente entre Fa4 y Sol4, y otra descendente entre Sol4 y Fa4. ¿Son la misma altura? ¿Por qué se escriben de forma distinta?",
          "hint": "Asciende con sostenido y desciende con bemol, según la regla de Rimsky-Korsakov.",
          "solution": "<p>Ascendente: <strong>Fa♯4</strong> (Fa4–Fa♯4–Sol4). Descendente: <strong>Sol♭4</strong> (Sol4–Sol♭4–Fa4). Son la misma altura en temperamento igual (enarmónicas), pero se escriben con alteraciones distintas porque el Tratado manda sostener las notas nuevas de la escala cromática ascendente y bemolizar las de la descendente, de modo que cada nota de paso quede a semitono de las dos que une.</p>"
        },
        {
          "title": "Analizar un retardo 4–3",
          "prompt": "En Do mayor se oye: Fa mayor (Fa2–La3–Do4–Fa4) → Do mayor con Fa en la voz superior (Do3–Sol3–Do4–Fa4) → Do mayor (Do3–Sol3–Do4–Mi4). ¿Dónde está el retardo? Señala preparación, suspensión y resolución.",
          "hint": "Busca la nota que permanece igual en la misma voz a través de los tres acordes.",
          "solution": "<p>La nota es <strong>Fa4</strong>. <strong>Preparación:</strong> en el acorde de Fa mayor el Fa4 es consonante. <strong>Suspensión:</strong> al pasar a Do mayor el Fa4 se mantiene en la voz superior y forma una cuarta sobre el bajo Do: es la disonancia del retardo 4–3. <strong>Resolución:</strong> Fa4 desciende por grado conjunto a Mi4, tercera de la tónica, en el acorde final. Es un retardo 4–3 perfectamente regular.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué figura melódica se coloca entre dos repeticiones del mismo sonido del acorde, en parte débil?",
          "options": [
            "La nota de paso",
            "El sonido auxiliar o nota de adorno",
            "El retardo",
            "La apoyatura"
          ],
          "answer": 1,
          "explain": "El sonido auxiliar sale de un sonido del acorde, dista una segunda (superior o inferior) y vuelve al mismo sonido principal."
        },
        {
          "q": "Un retardo se convierte en disonancia cuando…",
          "options": [
            "se mueve por salto",
            "la nota prolongada, consonante en el acorde anterior, choca con el nuevo acorde",
            "aparece en parte débil del compás",
            "cambia de voz"
          ],
          "answer": 1,
          "explain": "El retardo se prepara como consonancia, se prolonga en el acorde siguiente (suspensión disonante) y se resuelve por grado conjunto."
        },
        {
          "q": "Según Rimsky-Korsakov, las notas de paso cromáticas de la escala cromática se escriben preferentemente…",
          "options": [
            "siempre con bemoles",
            "con sostenidos al ascender y bemoles al descender",
            "con bemoles al ascender y sostenidos al descender",
            "sin alteraciones"
          ],
          "answer": 1,
          "explain": "En la escala cromática ascendente se alteran los grados con sostenidos; en la descendente, con bemoles. Por eso entre Fa y Sol ascendiendo se escribe Fa♯, y descendiendo de Sol a Fa, Sol♭."
        }
      ],
      "takeaways": [
        "Figuración melódica: notas de paso, auxiliares y retardos.",
        "Nota de paso: une por grado conjunto dos sonidos del acorde, en parte débil; puede ser diatónica o cromática.",
        "Auxiliares: salen de un sonido y vuelven a él; superiores, inferiores, dobles o combinados.",
        "Retardo: preparación consonante → suspensión disonante → resolución por grado conjunto.",
        "Retardos descendentes (4–3, 7–6, 9–8), ascendentes (7–8, 2–3) y compuestos o simultáneos.",
        "Al armonizar corales, los sonidos extraños de la melodía se tratan como paso, auxiliares o retardos."
      ]
    },
    {
      "id": "m11l6",
      "title": "Acordes alterados, enarmonía y sucesiones de engaño",
      "subtitle": "Falsas séptimas, séptima disminuida sobre el II grado, napolitano y quinta rebajada, quinta aumentada, sextas aumentadas, modulaciones improvisas y cadencias de engaño.",
      "minutes": 30,
      "level": 3,
      "sources": [
        "Rimsky-Korsakov, Tratado práctico de armonía, cap. V, §§ 78–93"
      ],
      "objectives": [
        "Clasificar los acordes alterados en las dos categorías que propone el Tratado.",
        "Construir y resolver las sextas aumentadas, la quinta aumentada y la séptima de dominante con quinta rebajada.",
        "Explicar la modulación enarmónica a través de las sextas aumentadas, la séptima disminuida y el acorde aumentado.",
        "Reconocer las sucesiones y cadencias de engaño y sus condiciones de realización."
      ],
      "intro": "El cromatismo no es solo un adorno de la melodía: genera acordes nuevos que amplían la tonalidad y abren la puerta a modulaciones instantáneas. El último capítulo del Tratado estudia los acordes alterados, la enarmonía y las sucesiones de engaño, es decir, los recursos que permiten pasar de una tonalidad a otra sin transición gradual y que enlazan la armonía clásica con el cromatismo del siglo XIX.",
      "sections": [
        {
          "type": "text",
          "h": "Origen y clasificación de los acordes alterados",
          "html": "<p>Las notas de paso cromáticas pueden formar acordes completos que adquieren importancia propia: son los <strong>acordes alterados</strong>. Rimsky-Korsakov los agrupa en dos categorías:</p><ul><li><strong>Primera categoría</strong>: acordes que no forman combinaciones nuevas y que se reconocen únicamente por la aparición de notas de paso cromáticas. Son el falso acorde de séptima de dominante sobre el II grado de los modos mayor y menor melódico, el acorde de séptima disminuida sobre el II grado elevado del modo mayor y el acorde perfecto mayor sobre el II grado rebajado (napolitano).</li><li><strong>Segunda categoría</strong>: acordes que, por los elementos que los componen, dan lugar a combinaciones absolutamente nuevas respecto de las ya estudiadas: los acordes de <strong>quinta aumentada</strong> y de <strong>sexta aumentada</strong>.</li></ul><p>El Tratado recomienda usarlos como acordes de paso o preparándolos con el mismo acorde en el que resuelven, y no abusar de ellos.</p>"
        },
        {
          "type": "text",
          "h": "Falsas séptimas, séptima disminuida sobre el II y napolitano",
          "html": "<p><strong>Falso acorde de séptima de dominante</strong>: se forma alterando ascendentemente la tercera del acorde de séptima sobre el II grado. En Do mayor, el II7 es Re–Fa–La–Do; al elevar Fa a Fa♯ resulta <strong>Re–Fa♯–La–Do</strong>, que suena como una séptima de dominante y resuelve en el acorde de cuarta y sexta del I grado o en el V grado.</p><p><strong>Falso acorde de séptima disminuida</strong>: a la alteración anterior se añade la alteración cromática de la fundamental (Re→Re♯? o Re♭ según la dirección). En Do mayor, <strong>Re–Fa♯–La♭–Do</strong> (séptima disminuida sobre el II grado) resuelve especialmente en el <strong>I6/4 cadencial</strong>.</p><p><strong>Napolitano</strong>: el acorde perfecto mayor sobre el II grado rebajado. En Do mayor: <strong>Re♭–Fa–La♭</strong>. Rimsky-Korsakov lo usa preferentemente como acorde de sexta con la tercera duplicada (Fa en el bajo) y lo hace resolver en el I6/4 cadencial o en la tónica.</p><p><strong>Séptima de dominante con quinta rebajada</strong>: de la alteración descendente del II grado surge el acorde <strong>Sol–Si–Re♭–Fa</strong> en Do mayor. Se prepara y resuelve con cuidado, pues uno de sus movimientos contiene una tercera disminuida.</p>"
        },
        {
          "type": "text",
          "h": "Quinta aumentada y acordes de sexta aumentada",
          "html": "<p>El <strong>acorde perfecto aumentado</strong> (por ejemplo Do–Mi–Sol♯) deriva de la alteración cromática ascendente de la quinta de un acorde mayor o de la alteración descendente de la fundamental de un acorde menor. Puede usarse como acorde de paso cromático o como acorde independiente preparado por el mismo acorde en el que resuelve; es simétrico (divide la octava en tres terceras mayores), lo que explica su riqueza modulante.</p><p>Los <strong>acordes de sexta aumentada</strong>, llamados hoy italiana, francesa y alemana, se construyen sobre el VI grado rebajado (el bajo) con una sexta aumentada que se expande hacia la octava del V grado. En Do mayor:</p><table class=\"tbl\" style=\"margin:10px 0\"><thead><tr><th>Nombre usual</th><th>Notas en Do mayor</th><th>Estructura</th><th>Equivalencia enarmónica</th></tr></thead><tbody><tr><td><strong>Italiana</strong></td><td>La♭ – Do – Fa♯</td><td>3 sonidos (sin quinta)</td><td>Séptima de dominante incompleta (La♭7 sin quinta)</td></tr><tr><td><strong>Francesa</strong></td><td>La♭ – Do – Re – Fa♯</td><td>4 sonidos: 3ª mayor, 4ª aumentada, 6ª aumentada</td><td>Re7 con quinta rebajada (Re–Fa♯–La♭–Do)</td></tr><tr><td><strong>Alemana</strong></td><td>La♭ – Do – Mi♭ – Fa♯</td><td>4 sonidos: tríada mayor + 6ª aumentada</td><td>Séptima de dominante (La♭7: La♭–Do–Mi♭–Sol♭)</td></tr></tbody></table><p>Todas resuelven normalmente en el <strong>V grado</strong> (a veces a través del I6/4): el <strong>La♭</strong> desciende a Sol y el <strong>Fa♯</strong> asciende a Sol; los demás sonidos acompañan el movimiento.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Sexta aumentada alemana que se convierte en séptima de dominante",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "Ab2",
                  "C4",
                  "Eb4",
                  "F#4"
                ],
                "l": "6ª aumentada",
                "s": "en Do: La♭–Do–Mi♭–Fa♯ → Sol"
              },
              {
                "n": [
                  "Ab2",
                  "C4",
                  "Eb4",
                  "Gb4"
                ],
                "l": "= La♭7",
                "s": "reescritura enarmónica: Fa♯ = Sol♭"
              }
            ]
          },
          "caption": "En Do mayor, <b>La♭–Do–Mi♭–Fa♯</b> es una sexta aumentada alemana que resuelve en Sol (V): La♭ baja a Sol y Fa♯ sube a Sol. Si se reescribe el Fa♯ como <b>Sol♭</b>, la misma sonoridad se convierte en <b>La♭7</b>, séptima de dominante de <b>Re♭ mayor</b>. Esa doble lectura enarmónica es el fundamento de la modulación improvisa."
        },
        {
          "type": "text",
          "h": "Enarmonía y modulación improvisa",
          "html": "<p>La <strong>modulación enarmónica</strong> (que el Tratado llama también improvisa) aprovecha la ambigüedad de los acordes simétricos o alterados. Sus medios principales son:</p><ul><li><strong>La enarmonía de los acordes de sexta aumentada</strong>: una sexta aumentada puede reescribirse como séptima de dominante (o al revés) y resolver en una tonalidad completamente distinta.</li><li><strong>La enarmonía de la séptima disminuida</strong>: sus cuatro sonidos equidistantes permiten reescribir el acorde de cuatro maneras enarmónicas; cada forma puede resolver como dominante en varias tonalidades (Rimsky-Korsakov cuenta hasta <strong>24 resoluciones posibles</strong>).</li><li><strong>La enarmonía del acorde perfecto aumentado</strong>: tres reescrituras posibles y múltiples resoluciones.</li><li><strong>Las numerosas sucesiones de engaño</strong>, que se estudian a continuación.</li></ul><p>En la práctica, el compositor busca un acorde de la tonalidad de partida (por ejemplo la D7), lo reescribe enarmónicamente como una sexta aumentada o como otra séptima y lo resuelve según su nueva función en la tonalidad de destino.</p>"
        },
        {
          "type": "text",
          "h": "Sucesiones y cadencias de engaño",
          "html": "<p>Rimsky-Korsakov llama <strong>sucesión de engaño</strong> a toda combinación de acordes pertenecientes a tonalidades o modos diversos. Para que suene bien exige dos condiciones:</p><ul><li><strong>Movimiento de las voces por grado conjunto</strong> (en la medida de lo posible).</li><li><strong>Conservación de los sonidos comunes en la misma voz</strong>; cuantos más sonidos comunes permanezcan, más suave y bella resulta la sucesión.</li></ul><p>Las sucesiones de engaño más usadas son la <strong>cadencia de engaño</strong> y las cadenas de acordes de séptima de dominante que se resuelven en acordes inesperados. En el modo mayor, el Tratado describe la cadencia de engaño como la resolución de la dominante (tríada o séptima) en el <strong>acorde perfecto mayor del VI grado rebajado</strong>, con la tercera duplicada, por influencia del modo menor: en Do mayor, Sol7 → <strong>La♭ mayor</strong>. También se usa la cadencia evitada V → VI (Sol → La menor), que ya vimos en el capítulo II.</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Cadencia de engaño: V7 → VI♭ en Do mayor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "Sol–Si–Re–Fa"
              },
              {
                "n": [
                  "Ab2",
                  "C4",
                  "Eb4",
                  "C5"
                ],
                "l": "VI♭",
                "s": "La♭–Do–Mi♭ con tercera duplicada"
              }
            ]
          },
          "caption": "La dominante de Do mayor no resuelve en Do, sino en el acorde mayor de <b>La♭</b> (VI grado rebajado), con la tercera (Do) duplicada. El Si sube a Do y el Fa desciende a Mi♭; el Sol del bajo sube a La♭. Es la cadencia de engaño en la versión que describe el Tratado, de sabor tomado del modo menor."
        },
        {
          "type": "note",
          "tone": "tip",
          "title": "Del Tratado al jazz: el intercambio de tritonos",
          "html": "<p>La doble lectura enarmónica de la sexta alemana y de la séptima de dominante no es un simple juego teórico. En el jazz y la música popular, dos acordes de séptima de dominante cuyas fundamentales distan un tritono (por ejemplo <strong>Re7</strong> y <strong>La♭7</strong>) comparten exactamente el mismo tritono (Do–Fa♯ = Do–Sol♭) y pueden sustituirse entre sí. Es el llamado <em>intercambio de tritonos</em> (tritone substitution), que hunde sus raíces en la misma ambigüedad enarmónica que estudia Rimsky-Korsakov.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Rimsky-Korsakov, Tratado práctico de armonía, cap. V (§§ 78–93):</strong> acordes alterados cromáticamente, falsos acordes de séptima de dominante y séptima disminuida sobre el II grado, acorde perfecto mayor sobre el II rebajado, séptima de dominante con quinta rebajada, acorde de quinta aumentada, acordes de sexta aumentada, medios y enarmonía para la modulación improvisa, sucesiones de engaño y cadencias de engaño. Enlaza con los módulos 4 y 5 del curso y con la armonía del siglo XX del módulo 13.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Identificar una sexta aumentada",
          "prompt": "En Do mayor aparece el acorde La♭2–Do4–Mi♭4–Fa♯4. ¿Qué tipo de sexta aumentada es, hacia dónde resuelve y cómo se mueven el La♭ y el Fa♯?",
          "hint": "Contiene la tríada mayor La♭–Do–Mi♭ y una sexta aumentada entre La♭ y Fa♯. Es la forma alemana.",
          "solution": "<p>Es una <strong>sexta aumentada alemana</strong> (La♭–Do–Mi♭–Fa♯). Resuelve en el <strong>V grado</strong> de Do mayor, Sol mayor (a menudo a través del I6/4): el <strong>La♭</strong> desciende a Sol y el <strong>Fa♯</strong> asciende a Sol. Así, la sexta aumentada La♭–Fa♯ se expande en la octava Sol–Sol.</p>"
        },
        {
          "title": "Reescribir la sonoridad enarmónicamente",
          "prompt": "La misma sonoridad La♭–Do–Mi♭–Fa♯ iba a resolver en Sol mayor. Reescríbela enarmónicamente para que funcione como séptima de dominante de otra tonalidad e indica cuál es esa nueva tonalidad y su acorde de tónica.",
          "hint": "Cambia el Fa♯ por su enarmónico Sol♭ y observa las notas resultantes: La♭–Do–Mi♭–Sol♭.",
          "solution": "<p>Al escribir <strong>Fa♯ como Sol♭</strong> obtenemos <strong>La♭–Do–Mi♭–Sol♭</strong>, que es <strong>La♭7</strong>, la séptima de dominante de <strong>Re♭ mayor</strong>. Resuelve en Re♭ mayor (Re♭–Fa–La♭), una tonalidad muy lejana a Do mayor: así se realiza una modulación enarmónica o improvisa.</p>"
        },
        {
          "title": "Las condiciones de la sucesión de engaño",
          "prompt": "Rimsky-Korsakov exige dos condiciones indispensables para una buena sucesión de engaño. Enuméralas y aplícalas a la cadencia V7 → VI♭ de Do mayor (Sol7 → La♭).",
          "hint": "Piensa en el movimiento de las voces y en los sonidos comunes que se conservan.",
          "solution": "<p>Condiciones: (1) <strong>procedimiento por grado conjunto</strong> de las voces; (2) <strong>conservación de los sonidos comunes en la misma voz</strong>. En Sol7 → La♭: el Sol sube a La♭, el Si sube a Do, el Re sube a Mi♭ y el Fa baja a Mi♭; la voz superior puede mantener Do (tercera de La♭), sonido común duplicado. Los movimientos son de semitono o tono y no hay saltos.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Cuál de estos acordes pertenece a la segunda categoría de acordes alterados del Tratado (combinaciones absolutamente nuevas)?",
          "options": [
            "El falso acorde de séptima de dominante sobre el II grado",
            "El acorde perfecto mayor sobre el II rebajado",
            "El acorde de quinta aumentada",
            "La séptima de sensible del modo mayor"
          ],
          "answer": 2,
          "explain": "El acorde de quinta aumentada y los de sexta aumentada forman la segunda categoría, la de combinaciones absolutamente nuevas; los falsos acordes de séptima y el napolitano pertenecen a la primera."
        },
        {
          "q": "La sexta aumentada alemana de Do mayor (La♭–Do–Mi♭–Fa♯) es enarmónicamente…",
          "options": [
            "una séptima de dominante: La♭7",
            "una tríada de Do menor",
            "un acorde de Re7",
            "una séptima disminuida Sol♯–Si–Re–Fa"
          ],
          "answer": 0,
          "explain": "Reescrito Fa♯ como Sol♭, el acorde es La♭–Do–Mi♭–Sol♭, es decir La♭7. Por eso puede resolver en Re♭ mayor."
        },
        {
          "q": "En la cadencia de engaño que describe Rimsky-Korsakov en el modo mayor, la dominante resuelve en…",
          "options": [
            "el VI grado natural (La menor)",
            "el VI grado rebajado mayor (La♭ mayor), con la tercera duplicada",
            "el IV grado",
            "la tónica en segunda inversión"
          ],
          "answer": 1,
          "explain": "Según el Tratado, V o V7 resuelven en el acorde perfecto mayor del VI grado rebajado con la tercera duplicada (Sol7 → La♭ en Do mayor); la resolución V → vi es la cadencia evitada."
        }
      ],
      "takeaways": [
        "Acordes alterados: primera categoría (falsas séptimas, VII7 rebajada sobre II, napolitano) y segunda (quinta aumentada y sextas aumentadas).",
        "Sextas aumentadas en Do: italiana (La♭–Do–Fa♯), francesa (La♭–Do–Re–Fa♯), alemana (La♭–Do–Mi♭–Fa♯); resuelven en el V.",
        "Enarmonía: sexta alemana = séptima de dominante; séptima disminuida con múltiples resoluciones; acorde aumentado simétrico.",
        "Sucesión de engaño: voces por grado conjunto y sonidos comunes conservados en la misma voz.",
        "Cadencia de engaño de Rimsky: V(7) → VI♭ mayor con la tercera duplicada (Sol7 → La♭ en Do).",
        "La ambigüedad enarmónica de la sexta alemana anticipa el intercambio de tritonos del jazz."
      ]
    },
    {
      "id": "m11l7",
      "title": "Taller de armonización: del bajo cifrado al coral terminado",
      "subtitle": "Método práctico para realizar un coral a cuatro voces: leer el bajo cifrado, elegir la soprano, completar las voces, revisar la conducción y cantar.",
      "minutes": 30,
      "level": 3,
      "sources": [
        "Rimsky-Korsakov, Tratado práctico de armonía (caps. I–V: enlaces, corales, figuración)",
        "Piston, Armonía (conducción de voces y coral)",
        "Bach, corales (modelo de estilo)"
      ],
      "objectives": [
        "Aplicar un método ordenado para realizar un bajo cifrado o armonizar una melodía.",
        "Conducir las cuatro voces evitando errores comunes.",
        "Revisar un coral con una lista de comprobación.",
        "Cantar o tocar las voces separadas para comprobar la escritura."
      ],
      "intro": "Llegó el momento de aplicar todo lo aprendido en el módulo. Armonizar un coral no es un ejercicio mecánico: exige planificar la forma, elegir bien las duplicaciones y conducir cuatro voces con fluidez. Esta lección propone un método en ocho pasos y una lista de comprobación basada en Rimsky-Korsakov y Piston.",
      "sections": [
        {
          "type": "text",
          "h": "Del cifrado al coral en ocho pasos",
          "html": "<ol><li><strong>Leer el bajo y la tonalidad</strong>: armadura, notas del bajo, cifrado (6, 6/4, 7, 6/5…).</li><li><strong>Identificar la función</strong> de cada acorde (T, S, D, secundarios) y el plan tonal.</li><li><strong>Elegir la posición</strong> (fundamental o inversión) según el cifrado y el bajo.</li><li><strong>Diseñar la soprano</strong>: una línea cantable, con notas del acorde en los tiempos fuertes y notas de paso/bordaduras en los débiles.</li><li><strong>Completar contralto y tenor</strong>: rellenar las notas restantes respetando el espaciado (entre voces superiores, hasta una octava; entre tenor y bajo, más amplio).</li><li><strong>Conducir las voces</strong>: notas comunes, movimiento contrario entre extremos, resolver sensibles y séptimas.</li><li><strong>Revisar</strong>: quintas/octavas paralelas y directas, duplicaciones, cruzamientos, intervalos aumentados, tesituras.</li><li><strong>Escuchar y cantar</strong>: toca cada voz por separado y el conjunto; comprueba que la soprano se recuerda y que el bajo tiene sentido.</li></ol>"
        },
        {
          "type": "text",
          "h": "Reglas prácticas de conducción",
          "html": "<ul><li><strong>Duplicación</strong>: en tríadas en estado fundamental, duplica la fundamental y la quinta; evita duplicar la sensible y la séptima. En acordes de séptima, lo esencial es que estén las cuatro notas (o se omita la quinta).</li><li><strong>Sensibles</strong>: la sensible (3ª de V7, 3ª de dominantes secundarias) resuelve ascendiendo a la tónica; si está en voz interna puede bajar excepcionalmente a la 5ª, pero evítalo salvo necesidad.</li><li><strong>Séptimas</strong>: la séptima de un acorde desciende un grado conjunto al resolver.</li><li><strong>Movimiento entre extremos</strong>: prefiere el movimiento contrario entre soprano y bajo; evita que ambos se muevan en la misma dirección hacia una octava o quinta (quintas/octavas directas).</li><li><strong>Quintas y octavas paralelas</strong>: prohibidas entre cualquier par de voces; también las contrarias por inversión (quintas/octavas antiparalelas) cuando producen efecto de paralelismo.</li><li><strong>Tesituras</strong>: soprano y contralto cómodas; tenor y bajo sin forzar.</li></ul>"
        },
        {
          "type": "text",
          "h": "Errores frecuentes y cómo corregirlos",
          "html": "<ul><li><strong>Duplicar la sensible</strong>: suele producir quintas y octavas paralelas al resolver; cámbiala por la fundamental o la quinta.</li><li><strong>No resolver la séptima</strong>: deja una disonancia flotante; desciende la voz un grado.</li><li><strong>Espaciar demasiado las voces superiores</strong>: entre soprano y contralto, contralto y tenor no conviene pasar de una octava.</li><li><strong>Cruzar voces</strong>: mantén el orden soprano–contralto–tenor–bajo.</li><li><strong>Soprano errática</strong>: si salta constantemente, el coral pierde línea; cántala y suaviza los saltos.</li><li><strong>Olvidar el ritmo armónico</strong>: un acorde por negra o por compás debe sostenerse coherentemente.</li></ul>"
        },
        {
          "type": "table",
          "head": [
            "Elemento",
            "Regla práctica",
            "Error típico",
            "Corrección"
          ],
          "rows": [
            [
              "<strong>Duplicación</strong>",
              "Fundamental y quinta; no sensible ni séptima",
              "Duplicar la 3ª sensible",
              "Usar fundamental o 5ª"
            ],
            [
              "<strong>Sensible</strong>",
              "Resuelve subiendo a tónica",
              "Saltar a la 5ª",
              "Bajar/ajustar la voz al resolver"
            ],
            [
              "<strong>Séptima</strong>",
              "Resuelve descendiendo por grado",
              "Mantenerla o subirla",
              "Bajar un grado al cambiar de acorde"
            ],
            [
              "<strong>Paralelas</strong>",
              "Prohibidas 5ª/8ª paralelas",
              "Cadenas entre voces",
              "Cambiar duplicación o inversión"
            ],
            [
              "<strong>Movimiento extremo</strong>",
              "Contrario entre bajo y soprano",
              "Directas a 5ª/8ª",
              "Invertir dirección o cambiar nota"
            ],
            [
              "<strong>Espaciado</strong>",
              "≤ octava entre voces superiores",
              "Hueco de décima",
              "Redistribuir las notas del acorde"
            ],
            [
              "<strong>Línea</strong>",
              "Soprano cantable",
              "Saltos sin compensar",
              "Simplificar y usar grados conjuntos"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Coral a cuatro voces en Do mayor: I – IV – V7 – I",
          "staff": {
            "clef": "grand",
            "key": 0,
            "events": [
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "I",
                "s": "Bajo Do3 · Tenor Sol3 · Alto Mi4 · Soprano Do5"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "F4",
                  "C5"
                ],
                "l": "IV",
                "s": "Bajo Fa3 · Tenor La3 · Alto Fa4 · Soprano Do5"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "F4",
                  "D5"
                ],
                "l": "V7",
                "s": "Bajo Sol2 · Tenor Si3 · Alto Fa4 · Soprano Re5"
              },
              {
                "n": [
                  "C3",
                  "C4",
                  "E4",
                  "C5"
                ],
                "l": "I",
                "s": "Bajo Do3 · Tenor Do4 · Alto Mi4 · Soprano Do5"
              }
            ]
          },
          "caption": "Realización a cuatro voces: I (Do–Sol–Mi–Do), IV (Fa–La–Fa–Do), V7 (Sol–Si–Fa–Re) y I (Do–Do–Mi–Do). Observa las resoluciones: la sensible Si3 del tenor sube a Do4; la séptima Fa4 del alto baja a Mi4; el soporte Re5 desciende a Do5; el bajo Sol2 salta a Do3. La voz superior forma una línea sencilla y cantable."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Canta cada voz",
          "html": "<p>Antes de dar por bueno un coral, canta o toca la soprano sola, luego el bajo, luego las voces internas. Si una voz tiene saltos raros, intervalos aumentados o tritones sin resolver, revísala. La armonía se escribe para que las voces suenen bien <strong>por separado y en conjunto</strong>.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Rimsky-Korsakov, Tratado práctico de armonía, caps. I–V:</strong> disposición y movimiento de las voces, enlaces, cadencias, séptimas y novenas, modulación, figuración melódica y acordes alterados. <strong>Piston:</strong> conducción de voces y coral. <strong>Bach:</strong> los corales son el modelo de estilo de referencia.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Planifica el bajo",
          "prompt": "Un bajo cifrado tiene: Do3 (I), Fa3 (IV), Sol2 (V7), Do3 (I). ¿Qué notas forman cada acorde y qué duplicación elegirías?",
          "hint": "Do mayor: Do–Mi–Sol; Fa mayor: Fa–La–Do; Sol7: Sol–Si–Re–Fa; Do mayor: Do–Mi–Sol. Duplica fundamental y quinta; evita sensible (Si) y séptima (Fa).",
          "solution": "<p>Acordes: <strong>Do–Mi–Sol</strong> (I), <strong>Fa–La–Do</strong> (IV), <strong>Sol–Si–Re–Fa</strong> (V7), <strong>Do–Mi–Sol</strong> (I). En las tríadas duplica la fundamental y, si hace falta, la quinta; no dupliques la sensible (Si) ni la séptima (Fa) del V7. La séptima Fa debe descender a Mi al resolver en I.</p>"
        },
        {
          "title": "Detecta los errores",
          "prompt": "Un coral tiene: (a) dos voces en quintas paralelas; (b) la sensible saltando a la 5ª; (c) la séptima del V7 subiendo; (d) el tenor por encima del contralto. ¿Cómo lo corriges?",
          "hint": "Corrige cada caso con la regla correspondiente: paralelas, sensible, séptima, cruzamiento.",
          "solution": "<p>(a) <strong>Quintas paralelas</strong>: cambia la duplicación o la posición de una de las voces para romper el paralelismo. (b) <strong>Sensible</strong>: debe resolver subiendo a la tónica (o, en voz interna, bajar a la 5ª solo como excepción). (c) <strong>Séptima</strong>: debe descender un grado al resolver. (d) <strong>Cruzamiento</strong>: reordena las voces manteniendo el orden Soprano–Contralto–Tenor–Bajo.</p>"
        },
        {
          "title": "Ejercicio de pentagrama: completa el coral",
          "prompt": "El pentagrama muestra solo el bajo cifrado con cuatro notas. Realiza en tu cuaderno un coral a cuatro voces (soprano, contralto, tenor y bajo) para I–IV–V7–I.",
          "hint": "Elige una soprano cantable, completa alto y tenor con notas del acorde, revisa sensibles y séptimas.",
          "solution": "<p>Una realización posible (Soprano, Alto, Tenor, Bajo): <strong>Do5–Mi4–Sol3–Do3</strong> (I); <strong>Do5–Fa4–La3–Fa3</strong> (IV); <strong>Re5–Fa4–Si3–Sol2</strong> (V7); <strong>Do5–Mi4–Do4–Do3</strong> (I). Hay otras soluciones válidas: lo esencial es respetar las duplicaciones, resolver la sensible (Si→Do) y la séptima (Fa→Mi) y evitar paralelas.</p>",
          "givenStaff": {
            "clef": "bass",
            "key": 0,
            "events": [
              {
                "n": [
                  "C3"
                ],
                "l": "I"
              },
              {
                "n": [
                  "F3"
                ],
                "l": "IV"
              },
              {
                "n": [
                  "G2"
                ],
                "l": "V7"
              },
              {
                "n": [
                  "C3"
                ],
                "l": "I"
              }
            ]
          },
          "givenLabel": "Bajo cifrado: I – IV – V7 – I",
          "solutionStaff": {
            "clef": "grand",
            "key": 0,
            "events": [
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "I"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "F4",
                  "C5"
                ],
                "l": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "F4",
                  "D5"
                ],
                "l": "V7"
              },
              {
                "n": [
                  "C3",
                  "C4",
                  "E4",
                  "C5"
                ],
                "l": "I"
              }
            ]
          },
          "solutionLabel": "Coral resuelto a cuatro voces"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué nota NO debe duplicarse normalmente en un acorde de séptima de dominante?",
          "options": [
            "La fundamental",
            "La quinta",
            "La sensible (tercera)",
            "La fundamental duplicada abajo"
          ],
          "answer": 2,
          "explain": "No se duplica la sensible porque su resolución produce octavas paralelas; tampoco conviene duplicar la séptima."
        },
        {
          "q": "La séptima de un acorde de séptima de dominante debe…",
          "options": [
            "subir a la tónica",
            "descender un grado al resolver",
            "mantenerse siempre",
            "salta una cuarta"
          ],
          "answer": 1,
          "explain": "La séptima es una disonancia que resuelve descendiendo por grado conjunto."
        },
        {
          "q": "En la conducción a cuatro voces se consideran prohibidas…",
          "options": [
            "las terceras paralelas",
            "las quintas y octavas paralelas",
            "las notas comunes",
            "las inversiones"
          ],
          "answer": 1,
          "explain": "Las quintas y octavas paralelas (y directas hacia ellos entre extremos) están prohibidas en la escritura coral clásica."
        }
      ],
      "takeaways": [
        "Armonizar un coral requiere un método: leer el bajo, planificar funciones, diseñar la soprano y completar voces.",
        "Duplica fundamental y quinta; evita duplicar la sensible y la séptima.",
        "Sensibles resuelven subiendo; séptimas descienden por grado.",
        "Evita quintas/octavas paralelas, cruzamientos y espaciados excesivos.",
        "Revisa siempre cantando o tocando cada voz y el conjunto."
      ]
    }
  ]
}
  );
})();
