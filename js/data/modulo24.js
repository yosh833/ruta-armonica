window.COURSE_MODULES.push({
  "id": "m24",
  "number": 24,
  "title": "Repertorio, texturas y análisis armónico de la guitarra clásica",
  "color": "#3f6f8a",
  "tagline": "De la vihuela y la tablatura a Sor, Tárrega, Villa-Lobos, Brouwer, Lauro y el análisis de la textura guitarrística.",
  "description": "Segundo módulo del itinerario de guitarra clásica. Recorre la historia del repertorio y de sus texturas armónicas: vihuela y tablatura, bajo continuo barroco, el clasicismo de Sor, Aguado y Giuliani, Carcassi y Tárrega, la escuela española y la transcripción, Ponce y Villa-Lobos, el pensamiento de Leo Brouwer, la guitarra venezolana de Alirio Díaz y Antonio Lauro, y un taller de análisis y reducción de la textura. Cada ejemplo es una elaboración didáctica original inspirada en los procedimientos de estilo, no una cita literal.",
  "sourceIds": [
    "sor",
    "aguado",
    "carcassi",
    "tarrega",
    "brouwer",
    "ensayos",
    "piston",
    "armonia2",
    "motte"
  ],
  "sources": [
    "Sor, Méthode complète (1830)",
    "Aguado, Método completo (1843)",
    "Carcassi, Méthode complète (1836)",
    "Tárrega, obras y estudios",
    "Brouwer, obras y escritos sobre la guitarra",
    "Alirio Díaz, Ensayos sobre música venezolana",
    "Piston, Armonía",
    "Lárez, Armonía II"
  ],
  "project": "Elige una obra breve de guitarra clásica (o un estudio de Sor, Carcassi, Tárrega o Lauro), escúchala con la partitura y entrega: reducción a bajo y melodía, esquema de frases y cadencias, cifrado funcional de al menos doce acordes, tres rasgos de textura y una comparación breve entre dos grabaciones o ediciones.",
  "lessons": [
    {
      "id": "m24l1",
      "title": "Del Renacimiento al Barroco: vihuela, tablatura y bajo continuo",
      "subtitle": "La vihuela y la guitarra de cuatro y cinco órdenes; cifra, intabulación, modalidad y bajo continuo.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Sor, Méthode complète (contexto histórico)",
        "Alirio Díaz, Ensayos",
        "Piston, Armonía (contrapunto y bajo)"
      ],
      "objectives": [
        "Comprender qué es la tablatura o cifra y cómo se relaciona con la polifonía renacentista.",
        "Reconocer procedimientos armónicos modales: finalis, cadencias con ficta y bajo de passacaglia.",
        "Explicar el papel de la guitarra como instrumento de bajo continuo en el Barroco.",
        "Leer una textura de intabulación y distinguir voces reales de notas de adorno."
      ],
      "intro": "Antes de la guitarra clásica moderna existieron la vihuela española y la guitarra de cuatro y cinco órdenes. Su música se escribía en tablatura y se pensaba modalmente: la armonía nacía del encuentro de voces y de cadencias que se buscaban con la música ficta. Este primer recorrido histórico muestra de dónde vienen los gestos armónicos que después heredarán Sor, Tárrega y los guitarristas del siglo XX.",
      "sections": [
        {
          "type": "text",
          "h": "Vihuela, guitarra y tablatura",
          "html": "<p>En la España del siglo XVI la <strong>vihuela</strong> —instrumento de seis órdenes y forma de laúd— compartió repertorio con la guitarra de cuatro órdenes. libros como <em>El Maestro</em> de Luis de Milán, los <em>Seis libros del Delphín</em> de Luis de Narváez o las <em>Tres libros</em> de Alonso Mudarra muestran una polifonía escrita en <strong>cifra o tablatura</strong>: cada línea representa una cuerda y cada número o letra, un traste.</p><ul><li>La tablatura indica <strong>posición</strong>, no altura: el mismo número en cuerdas distintas da notas distintas.</li><li>La <strong>intabulación</strong> consiste en adaptar una obra vocal polifónica a la tablatura, conservando sus voces principales.</li><li>La armonía es <strong>modal</strong>: cada modo tiene su finalis y sus cadencias; la música ficta introduce alteraciones para formar sensibles.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Cadencia modal y bajo descendente en Re",
          "staff": {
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
                "s": "Re menor (dórico)"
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
                "s": "La mayor (Do♯ y Mi)"
              }
            ]
          },
          "caption": "<b>Re menor–Do–Si♭–La.</b> El bajo desciende por grados Re–Do–Si♭–La. El Si♭ es música ficta para evitar el tritono Fa–Si y el Do♯ del último acorde forma la sensible de Re. Es el esquema de un <strong>bajo de passacaglia</strong> y de la cadencia andaluza."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Bajo de passacaglia en Re",
          "staff": {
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
          },
          "caption": "<b>Re–Do–Si♭–La</b> en redondas. Un bajo repetido y descendente sostiene las variaciones de una passacaglia o chacona: la armonía superior cambia mientras el oído reconoce el mismo tetracordio."
        },
        {
          "type": "list",
          "h": "El bajo continuo en la guitarra",
          "ordered": false,
          "items": [
            "En el Barroco, el <strong>bajo continuo</strong> es una línea de bajo cifrada que el intérprete realiza con acordes.",
            "La guitarra de cinco órdenes se usó como instrumento de continuo: rasgueaba acordes o arpegiaba el cifrado.",
            "El cifrado indica <strong>intervalos sobre el bajo</strong> (6, 6/4, 7, 6/5…): es una guía para completar voces, no una melodía cerrada.",
            "Los <strong>ornamentos</strong> y las diferencias de rasgueo aportan color, pero la claridad del bajo y de las funciones sigue siendo prioritaria."
          ]
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Modalidad y ficta",
          "html": "<p>En la música renacentista y barroca temprana, la <strong>finalis</strong> hace de centro de reposo y las cadencias pueden llevarse a distintos grados sin que eso sea «modulación» en sentido tonal. La <strong>música ficta</strong> —alteraciones no escritas— afina esas cadencias y evita tritonos.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Milán, Narváez y Mudarra</strong> son la referencia del repertorio para vihuela; <strong>Gaspar Sanz</strong> y la guitarra barroca ilustran el rasgueado y la escritura en cifra. <strong>Alirio Díaz (Ensayos)</strong> y las historias de la guitarra sitúan el instrumento en España y América. <strong>Piston</strong> ayuda a leer la conducción de voces del repertorio antiguo.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Leer tablatura",
          "prompt": "En una tablatura de seis líneas, ¿qué significa un número 3 en la segunda línea desde arriba y un 0 en la quinta?",
          "hint": "La segunda línea es la cuerda 2.ª; el 3 es el traste 3. El 0 indica cuerda al aire.",
          "solution": "<p>El <strong>3</strong> indica pulsar la <strong>2.ª cuerda en el traste 3</strong>. El <strong>0</strong> en la quinta línea significa pulsar la <strong>5.ª cuerda al aire</strong>. La tablatura no escribe alturas: hay que conocer la afinación y la cuerda para saber qué nota suena.</p>"
        },
        {
          "title": "Reconocer la cadencia modal",
          "prompt": "En Re dórico, ¿por qué aparece Si♭ en un pasaje y por qué Do♯ en la cadencia final?",
          "hint": "Si♭ evita el tritono Fa–Si; Do♯ es la sensible artificial de Re.",
          "solution": "<p>El <strong>Si♭</strong> es música ficta para evitar el tritono Fa–Si y oscurecer el modo. El <strong>Do♯</strong> es la sensible artificial que forma la cláusula cadencial sobre Re (Do♯–Re).</p>"
        },
        {
          "title": "Bajo continuo",
          "prompt": "Explica con tus palabras qué es el bajo continuo y cómo lo realizaría un guitarrista.",
          "hint": "Es una línea de bajo cifrada; el guitarrista completa los acordes según los números.",
          "solution": "<p>El <strong>bajo continuo</strong> es una línea de bajo con cifras que indican los intervalos de los acordes que deben sonar por encima. El guitarrista toca el bajo y añade los acordes correspondientes (por ejemplo, un 6 indica una sexta sobre el bajo), ajustando la disposición a la guitarra y sin perder la conducción de las voces.</p>"
        }
      ],
      "quiz": [
        {
          "q": "Una tablatura indica principalmente…",
          "options": [
            "Alturas absolutas",
            "Posiciones de cuerda y traste",
            "La función tonal",
            "El compás"
          ],
          "answer": 1,
          "explain": "La tablatura o cifra indica en qué cuerda y traste se pulsa cada nota."
        },
        {
          "q": "En la cadencia Re menor–Do–Si♭–La, el Do♯ del acorde de La es…",
          "options": [
            "Una nota de paso",
            "La sensible de Re",
            "La séptima de Do",
            "Un error de escritura"
          ],
          "answer": 1,
          "explain": "Do♯ es la sensible artificial de Re, introducida por música ficta."
        },
        {
          "q": "El bajo continuo es…",
          "options": [
            "Una melodía principal",
            "Una línea de bajo cifrada que se completa con acordes",
            "Un tipo de tablatura para vihuela",
            "Una forma musical"
          ],
          "answer": 1,
          "explain": "Es una línea de bajo con cifras para realizar la armonía."
        }
      ],
      "takeaways": [
        "La vihuela y la guitarra barroca se escribían en tablatura; la intabulación adapta la polifonía vocal.",
        "La armonía modal se organiza por finalis y cadencias; la música ficta aporta sensibles y evita tritonos.",
        "El bajo de passacaglia (Re–Do–Si♭–La) es un motor de variaciones.",
        "La guitarra también fue instrumento de bajo continuo: el cifrado guía la realización de acordes."
      ]
    },
    {
      "id": "m24l2",
      "title": "El clasicismo de la guitarra: Sor, Aguado y Giuliani",
      "subtitle": "La guitarra de seis cuerdas, la frase clásica, el acompañamiento y el estudio como forma.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Sor, Méthode complète (1830)",
        "Aguado, Método completo (1843)",
        "Piston, Armonía, cap. 9",
        "Lárez, Armonía I, cap. 7"
      ],
      "objectives": [
        "Situar a Sor, Aguado y Giuliani en el clasicismo y reconocer sus aportaciones.",
        "Analizar una frase clásica de período o de oración con sus cadencias.",
        "Distinguir melodía, bajo y acompañamiento en un estudio clásico.",
        "Escribir una pequeña frase para guitarra con simetría y cadencia."
      ],
      "intro": "A finales del siglo XVIII la guitarra de seis cuerdas sustituyó a la de cinco órdenes y se convirtió en un instrumento de concierto y de salón. Fernando Sor, Dionisio Aguado y Mauro Giuliani construyeron un repertorio y una pedagogía que aún hoy son la base de la enseñanza: música clara, simétrica, con melodía cantabile, bajo funcional y acompañamiento arpegiado.",
      "sections": [
        {
          "type": "text",
          "h": "Tres nombres, una escuela",
          "html": "<p><strong>Fernando Sor (1778–1839)</strong> escribió una <em>Méthode complète pour la guitare</em> en la que insiste en el buen gusto, la claridad de la melodía y el uso del pulgar para el bajo. <strong>Dionisio Aguado (1784–1849)</strong> publicó un <em>Método completo de guitarra</em> y estudios con una atención especial a la digitación y a la igualdad de sonido. <strong>Mauro Giuliani (1781–1829)</strong> dejó estudios de arpegios y obras de gran brillantez.</p><ul><li>La guitarra clásica usa <strong>formas breves</strong> y claras: tema con variaciones, minueto, sonata, estudio.</li><li>La armonía se rige por la <strong>frase clásica</strong>: período u oración con cadencias simétricas.</li><li>La textura más habitual es <strong>melodía acompañada</strong>: bajo y arpegio con la melodía en la cuerda superior.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Esquema de oración clásica en Do mayor",
          "staff": {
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
          },
          "caption": "<b>Do–Sol–Do–Sol7.</b> La primera mitad presenta la idea y la segunda la continúa; la frase queda abierta en el V7 (semicadencia) para que la segunda frase responda con una cadencia auténtica. La simetría de compases y la claridad de las funciones son típicas del clasicismo."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Estudio modelo en Mi menor (i–V7–i)",
          "staff": {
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
          },
          "caption": "<b>Mi menor–Si7–Mi menor.</b> Un estudio clásico de arpegios puede reducirse a este esqueleto; la melodía suele estar en las cuerdas agudas y el bajo en la 6.ª. La sensible Re♯ resuelve en Mi y la séptima La baja a Sol: la armonía funciona incluso cuando se arpegia nota a nota."
        },
        {
          "type": "list",
          "h": "Rasgos de estilo que se estudian",
          "ordered": false,
          "items": [
            "Melodía <strong>cantabile</strong> con acompañamiento de arpegios o acordes ligeros.",
            "Uso del <strong>pulgar para el bajo</strong>, a veces también para una melodía interior (en Sor).",
            "Frases <strong>simétricas</strong> de cuatro u ocho compases, con cadencias claras y contrastes de modo o de color.",
            "Digitación <strong>económica</strong>: posiciones abiertas y cuerdas al aire siempre que no debiliten la conducción.",
            "Estudios como <strong>microformas</strong>: un solo problema técnico-armónico (arpegio, cejilla, extensión, cambio de posición) presentado con claridad."
          ]
        },
        {
          "type": "note",
          "tone": "tip",
          "title": "Leer un estudio como armonía",
          "html": "<p>Antes de tocar un estudio clásico, reduce su textura: toca solo el <strong>bajo</strong> y la <strong>melodía superior</strong>. Si la melodía y el bajo forman una cadena con sentido, el acompañamiento es comprensible; después añade las voces internas y los arpegios.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Sor, Méthode complète (1830)</strong> y <strong>Aguado, Método completo (1843)</strong> son las fuentes directas de la escuela clásica de guitarra; <strong>Giuliani</strong> aporta los estudios de arpegios. <strong>Piston (cap. 9)</strong> y <strong>Lárez (Armonía I, cap. 7)</strong> ofrecen el marco de cadencias y frase.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Reconocer la frase",
          "prompt": "Una frase de ocho compases tiene una semicadencia en el compás 4 y una cadencia perfecta en el 8. ¿Qué tipo de frase es?",
          "hint": "Es un período clásico: primera frase suspensiva, segunda conclusiva.",
          "solution": "<p>Es un <strong>período</strong> (o frase de período) en dos miembros: el primero termina en <strong>semicadencia</strong> (compás 4) y el segundo en <strong>cadencia perfecta</strong> (compás 8). La simetría y el equilibrio de cadencias son característicos del clasicismo.</p>"
        },
        {
          "title": "Analizar un estudio",
          "prompt": "En un estudio de arpegios en Mi menor, el bajo hace Mi–Si–Mi y la melodía se mueve sobre esos acordes. ¿Qué función cumple el Si7 y cómo resuelven sus notas?",
          "hint": "El acorde de Si7 es la dominante (V7) de Mi menor.",
          "solution": "<p>El <strong>Si7</strong> es la <strong>dominante</strong> (V7) de Mi menor: su sensible Re♯ sube a Mi y su séptima La baja a Sol. La progresión i–V7–i es una cadencia auténtica en modo menor.</p>"
        },
        {
          "title": "Escribir una semicadencia",
          "prompt": "Escribe una progresión de cuatro acordes en Sol mayor que termine en semicadencia.",
          "hint": "Sol–Mi menor–La menor–Re (I–vi–ii–V).",
          "solution": "<p>Una respuesta posible: <strong>Sol–Mi menor–La menor–Re mayor</strong> (I–vi–ii–V). El último acorde es la dominante (Re mayor, con Fa♯ como sensible de Sol) y deja la frase suspendida.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué guitarrista clásico escribió una Méthode complète con especial atención al pulgar y al buen gusto?",
          "options": [
            "Fernando Sor",
            "Francisco Tárrega",
            "Leo Brouwer",
            "Antonio Lauro"
          ],
          "answer": 0,
          "explain": "Fernando Sor es autor de la Méthode complète pour la guitare (1830)."
        },
        {
          "q": "Una frase que termina en semicadencia se llama…",
          "options": [
            "Conclusiva",
            "Suspensiva",
            "Modulante",
            "Impresionista"
          ],
          "answer": 1,
          "explain": "La primera frase de un período suele ser suspensiva y concluir en semicadencia."
        },
        {
          "q": "En i–V7–i de Mi menor, la séptima del V7 es…",
          "options": [
            "Mi",
            "Si",
            "Re♯",
            "La"
          ],
          "answer": 3,
          "explain": "Si7 = Si–Re♯–Fa♯–La; la séptima es La, que desciende a Sol."
        }
      ],
      "takeaways": [
        "Sor, Aguado y Giuliani consolidan la guitarra clásica de seis cuerdas y su pedagogía.",
        "La frase clásica se organiza en miembros simétricos con semicadencia y cadencia perfecta.",
        "El estudio clásico suele ser una melodía acompañada con bajo funcional y arpegios.",
        "Reducir el estudio a bajo y melodía permite entender su armonía antes de tocar todos los detalles."
      ]
    },
    {
      "id": "m24l3",
      "title": "Carcassi, Tárrega y la guitarra romántica",
      "subtitle": "Estudios progresivos, cromatismo, diminished, modales y la expresividad de Tárrega.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Carcassi, Méthode complète (1836)",
        "Tárrega, obras y estudios",
        "Piston, Armonía, caps. 16–17 y 25–28"
      ],
      "objectives": [
        "Reconocer los rasgos armónicos del Romanticismo en la guitarra: cromatismo, dominantes secundarias, séptimas disminuidas y préstamos modales.",
        "Comprender la función de los estudios de Carcassi como progresión técnica y armónica.",
        "Identificar recursos expresivos de Tárrega: portamento, rubato, armónicos y arpegios.",
        "Analizar una pequeña pieza romántica para guitarra."
      ],
      "intro": "El siglo XIX lleva a la guitarra del salón clásico al Romanticismo expresivo. Matteo Carcassi sistematiza la técnica en estudios progresivos; Francisco Tárrega, ya en el cambio de siglo, convierte la guitarra en un instrumento de matices delicados, con un lenguaje armónico que incorpora cromatismos, acordes alterados y giros modales. Su música es el puente entre la guitarra romántica y la del siglo XX.",
      "sections": [
        {
          "type": "text",
          "h": "Carcassi: el estudio como escalera",
          "html": "<p>Los <em>25 estudios op. 60</em> de <strong>Matteo Carcassi (1792–1853)</strong> y su <em>Méthode complète</em> organizan la dificultad en etapas: posiciones abiertas, arpegios, cejillas, cambios de posición y obras de concierto breve. Armónicamente son piezas claras, en su mayoría tonales, con armonías de tónica–subdominante–dominante ampliadas por alguna dominante secundaria o préstamo modal.</p><ul><li>El estudio número 1 de op. 60 trabaja arpegios sobre una armonía que cambia por compases.</li><li>La textura es regular: bajo en pulgar, arpegio en i–m–a, melodía integrada en la parte aguda.</li><li>El fraseo y la dinámica son parte del estudio tanto como la digitación.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Estudio modelo en Do mayor: I–vi–ii–V7–I",
          "staff": {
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
          },
          "caption": "<b>Do–La menor–Re menor–Sol7–Do.</b> Un estudio de arpegios puede recorrer esta secuencia; el bajo desciende o salta por grados y la mano izquierda encuentra formas abiertas. El V7 conserva la sensible Si y la séptima Fa."
        },
        {
          "type": "text",
          "h": "Tárrega y el Romanticismo",
          "html": "<p><strong>Francisco Tárrega (1852–1909)</strong> renovó la técnica y el repertorio: popularizó el apoyo del pulgar, el uso expresivo del <strong>portamento</strong>, los <strong>armónicos</strong> y los <strong>tremolos</strong>, y escribió preludios, estudios y obras breves de gran refinamiento. Su armonía es todavía tonal, pero incorpora:</p><ul><li><strong>Dominantes secundarias</strong> y séptimas disminuidas que amplían la tensión.</li><li><strong>Préstamos modales</strong> y acordes de séptima y novena con función expresiva.</li><li><strong>Bajos cromáticos</strong> que conducen suavemente de un acorde a otro.</li><li>Frases íntimas, con <strong>rubato</strong> y cambios de timbre, en las que la armonía acompaña el gesto melódico.</li></ul>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Preludio modelo en Mi menor: i–iv–V7–i",
          "staff": {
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
          },
          "caption": "<b>Mi menor–La menor–Si7–Mi menor.</b> Esquema de un preludio romántico: el Si7 aporta la sensible Re♯ y la séptima La, que resuelven en Mi y Sol. En la guitarra se realiza con arpegios y un pequeño <em>ritardando</em> antes de la tónica."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Expresividad y armonía",
          "html": "<p>En Tárrega, el <strong>timbre</strong> y el <strong>fraseo</strong> son parte de la armonía: un mismo acorde suena más luminoso en cuerdas al aire o con armónicos, y más íntimo en una posición alta y apagada. El rubato no debe romper la conducción de las voces: acentúa la llegada a la tónica y la resolución de las disonancias.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Carcassi, Méthode complète y Estudios op. 60:</strong> técnica progresiva y texturas de arpegios. <strong>Tárrega:</strong> preludios, estudios y transcripciones que renuevan la escritura guitarrística. <strong>Piston (caps. 16–17 y 25–28):</strong> dominantes secundarias, acordes alterados y modulación.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Identificar el cromatismo",
          "prompt": "En un pasaje en La menor, elige un acorde alterado que tonicice Re menor y otro que tonicice La menor. Escribe sus notas y su resolución.",
          "hint": "V7/iv = La7 → Re menor. V7 de La menor = Mi7 → La menor.",
          "solution": "<p>Para tonicizar <strong>Re menor</strong> (iv de La menor) se usa <strong>La7</strong> (La–Do♯–Mi–Sol), con Do♯ sensible de Re. Para tonicizar <strong>La menor</strong> se usa <strong>Mi7</strong> (Mi–Sol♯–Si–Re), con Sol♯ sensible de La. Ambos son dominantes secundarias.</p>"
        },
        {
          "title": "Carcassi y el arpegio",
          "prompt": "¿Qué tres aspectos trabaja un estudio de arpegios de Carcassi además de la velocidad?",
          "hint": "La independencia de las voces, la igualdad de sonido y el fraseo/armonía.",
          "solution": "<p>Además de la velocidad, trabaja la <strong>independencia de las voces</strong> (bajo y melodía), la <strong>igualdad de sonido</strong> entre los dedos y la <strong>claridad de la armonía y del fraseo</strong>. Un arpegio rápido sin conducción de voces pierde su sentido musical.</p>"
        },
        {
          "title": "Preludio romántico",
          "prompt": "Escribe una progresión de cuatro o cinco acordes en La menor que use una dominante secundaria y termine en la tónica.",
          "hint": "Por ejemplo: La menor–La7–Re menor–Mi7–La menor.",
          "solution": "<p>Una propuesta: <strong>La menor (i) – La7 (V7/iv) – Re menor (iv) – Mi7 (V7) – La menor (i)</strong>. El La7 toniciza Re menor (su Do♯ es sensible de Re) y el Mi7 cierra en La menor con Sol♯. La cadencia final es auténtica en modo menor.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué guitarrista y compositor del siglo XIX destaca por sus preludios, estudios y refinamiento tímbrico?",
          "options": [
            "Matteo Carcassi",
            "Francisco Tárrega",
            "Fernando Sor",
            "Mauro Giuliani"
          ],
          "answer": 1,
          "explain": "Francisco Tárrega (1852–1909) renovó la técnica y el repertorio romántico de la guitarra."
        },
        {
          "q": "La7 → Re menor dentro de La menor es…",
          "options": [
            "Una cadencia plagal",
            "Una dominante secundaria (V7/iv)",
            "Un préstamo modal",
            "Una semicadencia"
          ],
          "answer": 1,
          "explain": "La7 es la dominante de Re menor, cuarto grado de La menor."
        },
        {
          "q": "El portamento es…",
          "options": [
            "Un tipo de acorde de novena",
            "Un efecto expresivo de deslizamiento entre notas",
            "Una cejilla móvil",
            "Un bajo continuo"
          ],
          "answer": 1,
          "explain": "El portamento desliza el dedo de una nota a otra para unir expresivamente dos sonidos."
        }
      ],
      "takeaways": [
        "Carcassi organiza la técnica en estudios progresivos con texturas de arpegio claras.",
        "Tárrega lleva a la guitarra el cromatismo, los préstamos modales, el rubato y el refinamiento de timbre.",
        "Las dominantes secundarias y las séptimas disminuidas amplían la tensión expresiva sin abandonar la tonalidad.",
        "El fraseo y el timbre forman parte del análisis armónico de la guitarra romántica."
      ]
    },
    {
      "id": "m24l4",
      "title": "España y la guitarra: nacionalismo, transcripciones y flamenco",
      "subtitle": "Andalucía, modo frigio, cadencia andaluza, rasgueado y la guitarra como símbolo sonoro español.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Tárrega, obras y transcripciones",
        "Alirio Díaz, Ensayos",
        "Brouwer, escritos",
        "Piston, Armonía (modal y cromático)"
      ],
      "objectives": [
        "Reconocer los rasgos armónicos de la música española: modo frigio, cadencia andaluza, intercambio modal.",
        "Explicar el papel de la transcripción en la difusión de la guitarra española.",
        "Distinguir texturas de rasgueado, arpegio y tremolo en el repertorio español.",
        "Analizar un pasaje inspirado en la música española."
      ],
      "intro": "La guitarra se convirtió en símbolo de lo español y, después, de lo latinoamericano. En el siglo XIX y sobre todo en el XX, compositores como Albéniz, Granados, Falla y Tárrega llevaron a la guitarra —o a su imaginario— ritmos andaluces, modos frigios y giros flamencos. Es un repertorio que exige entender el modo frigio y la cadencia andaluza tanto como la digitación.",
      "sections": [
        {
          "type": "text",
          "h": "El modo frigio español",
          "html": "<p>La música española de sabor andaluz usa con frecuencia el <strong>modo frigio</strong> y su versión <strong>frigia dominante</strong>: sobre Mi, la escala Mi–Fa–Sol–La–Si–Do–Re–Mi, con la posibilidad de hacer el acorde de Mi mayor (Sol♯) como tónica o de cadencia. La fórmula más conocida es la <strong>cadencia andaluza</strong>: La menor–Sol mayor–Fa mayor–Mi mayor (i–VII–VI–V), o transportada a Mi frigio: La menor–Sol mayor–Fa mayor–Mi mayor. El bajo desciende por grados.</p><ul><li>El <strong>Fa–Mi</strong> del modo frigio produce el semitono característico.</li><li>La <strong>cadencia frigia</strong> (Fa–Mi o Si–La? según el modo) es un cierre modal.</li><li>Los <strong>acordes abiertos</strong> y las cuerdas al aire mezclan modos y añaden color.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Cadencia andaluza: i–VII–VI–V",
          "staff": {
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
          },
          "caption": "<b>La–Sol–Fa–Mi.</b> El bajo desciende por grados y el Mi mayor final aporta la sensible Sol♯. Si se repite, puede convertirse en ostinato; si se encadena a La menor, funciona como cadencia conclusiva."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Cadencia frigia: Fa → Mi",
          "staff": {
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
          },
          "caption": "<b>Fa mayor → Mi mayor.</b> El semitono del bajo Fa–Mi y la sensible Sol♯ del acorde de Mi definen la cadencia frigia española. En la guitarra, este giro se asocia al rasgueado y a la música de concierto de inspiración andaluza."
        },
        {
          "type": "text",
          "h": "Transcripción y nacionalismo",
          "html": "<p>Obras para piano de <strong>Isaac Albéniz</strong> y <strong>Enrique Granados</strong> fueron transcritas para guitarra (por Tárrega y otros) y se convirtieron en repertorio guitarrístico. <strong>Manuel de Falla</strong> dialogó con el flamenco y con la guitarra en obras como el <em>Homenaje a Debussy</em>. La transcripción plantea problemas armónicos: qué voces conservar, cómo adaptar el registro, cómo traducir el pedal y el ritmo a las cuerdas.</p><ul><li>Se conserva la <strong>estructura armónica</strong> y la melodía; se simplifica o reorganiza la textura.</li><li>Se aprovechan las <strong>cuerdas al aire</strong> para reproducir resonancias y notas pedal.</li><li>El rasgueado, el golpe y el tremolo aportan el gesto rítmico y expresivo.</li></ul>"
        },
        {
          "type": "note",
          "tone": "ojo",
          "title": "Modo frigio y tonalidad",
          "html": "<p>El modo frigio no es una tonalidad menor con el quinto grado rebajado sin más: tiene su propia jerarquía y su propio color. En la cadencia andaluza, el <strong>V mayor</strong> (Mi mayor con Sol♯) funciona como dominante de La menor o como tónica frigia según el contexto. Escucha siempre hacia dónde resuelve y qué nota sientes como reposo.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Tárrega</strong> transcribió y arregló obras de otros compositores para guitarra; <strong>Alirio Díaz</strong> estudió la guitarra venezolana y su proyección iberoamericana; <strong>Brouwer</strong> reflexiona sobre identidad y técnica. <strong>Piston</strong> aporta el marco modal y cromático.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Transportar la cadencia andaluza",
          "prompt": "Escribe la cadencia i–VII–VI–V en Mi menor (con la cadencia andaluza transportada: Mi–Re–Do–Si, usando Sol♯ en el V).",
          "hint": "Mi menor–Re mayor–Do mayor–Si mayor (con La♯).",
          "solution": "<p><strong>Mi menor</strong> (Mi–Sol–Si), <strong>Re mayor</strong> (Re–Fa♯–La), <strong>Do mayor</strong> (Do–Mi–Sol), <strong>Si mayor</strong> (Si–Re♯–Fa♯). El bajo desciende Mi–Re–Do–Si y el V es Si mayor, con Re♯ como sensible de Mi.</p>"
        },
        {
          "title": "Reconocer el modo frigio",
          "prompt": "La melodía Mi–Fa–Sol–La–Si–Do–Re–Mi, ¿qué modo es? ¿Qué acorde usarías para una cadencia frigia sobre Mi?",
          "hint": "Es Mi frigio; cadencia Fa mayor → Mi mayor.",
          "solution": "<p>Es el <strong>modo frigio</strong> sobre Mi. Una cadencia frigia característica es <strong>Fa mayor (♭II) → Mi mayor (I)</strong>, con Sol♯ como sensible. La cadencia Fa–Mi es la más clara y usada en el repertorio español.</p>"
        },
        {
          "title": "Transcribir una textura",
          "prompt": "Imagina un pasaje de piano con melodía aguda, un bajo en octavas y acordes internos. ¿Qué conservarías al pasarlo a guitarra?",
          "hint": "Melodía, bajo y función armónica; adaptar octavas y suprimir notas.",
          "solution": "<p>Conservaría la <strong>melodía</strong>, la <strong>línea del bajo</strong> y la <strong>función armónica</strong> de cada acorde. Suprimiría duplicaciones y octavas imposibles en seis cuerdas, adaptaría el registro y buscaría cuerdas al aire para las resonancias. Si el pasaje es orquestal, elegiría las voces más significativas.</p>"
        }
      ],
      "quiz": [
        {
          "q": "La cadencia andaluza es…",
          "options": [
            "I–IV–V–I",
            "i–VII–VI–V",
            "ii–V–I",
            "IV–I"
          ],
          "answer": 1,
          "explain": "Desciende por grados: i–VII–VI–V, con el V mayor."
        },
        {
          "q": "El modo frigio sobre Mi tiene como nota característica…",
          "options": [
            "El Sol sostenido",
            "El Fa natural",
            "El Do sostenido",
            "El Si♭"
          ],
          "answer": 1,
          "explain": "El semitono Fa–Mi entre el segundo grado y la tónica es característico del frigio."
        },
        {
          "q": "En una transcripción para guitarra, lo primero que se conserva es…",
          "options": [
            "Todas las notas del original",
            "La melodía, el bajo y la función armónica",
            "El timbre del piano",
            "El número de compases exacto"
          ],
          "answer": 1,
          "explain": "La transcripción adapta la textura pero conserva melodía, bajo y funciones armónicas."
        }
      ],
      "takeaways": [
        "La música española de guitarra se apoya en el modo frigio y en la cadencia andaluza i–VII–VI–V.",
        "La cadencia frigia Fa–Mi y el Sol♯ del V mayor son rasgos de color español.",
        "La transcripción conserva melodía, bajo y función armónica, y adapta textura y registro.",
        "Rasgueado, arpegio y tremolo forman parte de la retórica expresiva de este repertorio."
      ]
    },
    {
      "id": "m24l5",
      "title": "La guitarra del siglo XX I: Ponce, Villa-Lobos y la expansión de la armonía",
      "subtitle": "Nacionalismo, impresionismo, arpegio guitarrístico y ampliación del lenguaje tonal.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Brouwer, escritos sobre la guitarra",
        "Tárrega, obras y estudios",
        "Piston, Armonía, caps. 29–32",
        "De la Motte, Armonía (Debussy)"
      ],
      "objectives": [
        "Situar a Manuel M. Ponce y Heitor Villa-Lobos en la guitarra del siglo XX.",
        "Reconocer acordes añadidos, séptimas y novenas, pedal y color modal en su lenguaje.",
        "Explicar cómo el arpegio y la resonancia de la guitarra influyen en la armonía.",
        "Analizar un pasaje de color impresionista o nacionalista."
      ],
      "intro": "En el siglo XX la guitarra sale del salón romántico y entra en la sala de concierto con Ponce, Villa-Lobos y Segovia. La armonía se amplía: acordes añadidos, novenas, relaciones modales, pedales y resonancias que aprovechan las cuerdas al aire. La guitarra deja de ser un instrumento que imita el piano para convertirse en un laboratorio de timbre y resonancia.",
      "sections": [
        {
          "type": "text",
          "h": "Manuel M. Ponce y Heitor Villa-Lobos",
          "html": "<p><strong>Manuel M. Ponce (1882–1948)</strong>, mexicano, compuso sonatas, preludios, variaciones y obras breves para guitarra; su lenguaje parte del nacionalismo y del impresionismo, con armonías extendidas y un cuidado extremo por la escritura idiomática. <strong>Heitor Villa-Lobos (1887–1959)</strong>, brasileño, escribió doce <em>Estudios</em>, cinco <em>Preludios</em>, la <em>Bachianas brasileiras</em> y conciertos; su música combina el contrapunto de Bach con ritmos y colores brasileños, arpegios amplios y un uso muy personal de la guitarra.</p><ul><li><strong>Acordes añadidos</strong> (add9, add11) y <strong>séptimas/novenas</strong> que aportan color sin perder la función tonal.</li><li><strong>Acordes por cuartas</strong> y superposiciones modales en pasajes descriptivos.</li><li><strong>Pedales y cuerdas al aire</strong> que hacen resonar notas comunes mientras cambia la armonía.</li><li>Texturas de <strong>arpegio amplio</strong> y <strong>contraste de registros</strong> que explotan toda la extensión del instrumento.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Color modal y acordes añadidos: Em(add9)–Cmaj7–B7–Em",
          "staff": {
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
          },
          "caption": "<b>Mi menor con novena añadida → Do séptima mayor → Si7 → Mi menor.</b> El Fa♯ del Em(add9) es una nota añadida que da color modal; el Do séptimo mayor funciona como <strong>VI7</strong> y el Si7 como dominante. La resolución en Mi menor devuelve la claridad."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Cadena modal: Em–Am–C–B7–Em",
          "staff": {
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
          },
          "caption": "<b>Mi menor–La menor–Do mayor–Si7–Mi menor.</b> Progresión de sabor modal y romántico: el VI (Do mayor) ilumina el relativo mayor antes de volver a la dominante. Es un esquema frecuente en preludios y estudios del siglo XX."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "La guitarra como laboratorio",
          "html": "<p>En Ponce y Villa-Lobos, la armonía no solo se escribe: se <strong>piensa para la guitarra</strong>. Las cuerdas al aire, los armónicos y las notas que se dejan resonar crean un halo que forma parte del lenguaje. Al analizar, separa la función tonal de los efectos de <strong>resonancia y color</strong>.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Brouwer</strong> y la bibliografía guitarrística estudian la obra de Ponce y Villa-Lobos; <strong>Piston (caps. 29–32)</strong> y <strong>De la Motte (Debussy)</strong> ofrecen herramientas para leer la ampliación de la tonalidad y el color modal.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Identificar un acorde añadido",
          "prompt": "En un pasaje en Mi menor aparece Mi–Si–Fa♯–Sol. ¿Qué acorde es y qué función cumple?",
          "hint": "Es Mi menor con novena añadida (Em add9); añade color sobre la tónica.",
          "solution": "<p>Es <strong>Mi menor con novena añadida (Em add9)</strong>: las notas del acorde son Mi–Sol–Si, con Fa♯ como novena añadida. Funciona como <strong>tónica con color</strong>; la novena no cambia la función, pero añade una tensión suave que puede resolver o permanecer.</p>"
        },
        {
          "title": "Reducir un arpegio",
          "prompt": "Un compás en Mi menor arpegia Mi3–Si3–Mi4–Sol4–Si4–Mi5–Si4–Sol4. ¿Qué acorde y qué función resumen?",
          "hint": "Mi menor (i).",
          "solution": "<p>El arpegio contiene solo Mi, Sol y Si: es un <strong>Mi menor</strong> (i en Mi menor o vi en Sol mayor). El orden y la repetición de notas no cambian la armonía; el Si es quinta y el Mi se duplica en varias octavas.</p>"
        },
        {
          "title": "Escribir con pedal",
          "prompt": "¿Qué efecto produce mantener Mi3 como pedal mientras arriba se suceden Do mayor, La menor y Si7?",
          "hint": "El Mi actúa como pedal de tónica o quinta y cohesiona la progresión.",
          "solution": "<p>El Mi grave actúa como <strong>pedal</strong> (tónica de Mi menor) y, en La menor, como quinta. Cohesiona la progresión y crea una resonancia común; en el Si7 choca con la armonía como novena o cuarta y necesita resolver en Mi menor.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué compositor brasileño escribió doce Estudios y cinco Preludios para guitarra?",
          "options": [
            "Manuel M. Ponce",
            "Heitor Villa-Lobos",
            "Leo Brouwer",
            "Antonio Lauro"
          ],
          "answer": 1,
          "explain": "Heitor Villa-Lobos es autor de los doce Estudios y cinco Preludios para guitarra."
        },
        {
          "q": "Em(add9) significa…",
          "options": [
            "Mi mayor con séptima",
            "Mi menor con novena añadida",
            "Mi disminuido",
            "Mi suspendido"
          ],
          "answer": 1,
          "explain": "add9 añade la novena al acorde de Mi menor (Mi–Sol–Si–Fa♯)."
        },
        {
          "q": "Un pedal en la guitarra es…",
          "options": [
            "Una nota que se mantiene mientras cambia la armonía",
            "Un tipo de cejilla",
            "Un adorno melódico",
            "Un acorde de séptima"
          ],
          "answer": 0,
          "explain": "El pedal es una nota sostenida —a menudo en el bajo— sobre la que cambia la armonía."
        }
      ],
      "takeaways": [
        "Ponce y Villa-Lobos amplían el lenguaje de la guitarra con acordes añadidos, séptimas, novenas, pedal y color modal.",
        "La escritura guitarrística del siglo XX piensa en la resonancia y en el timbre como parte de la armonía.",
        "Em(add9), Cmaj7 o los acordes por cuartas aportan color sin abandonar necesariamente la tonalidad.",
        "Reducir un arpegio a sus notas reales y funciones permite analizar la armonía bajo la figuración."
      ]
    },
    {
      "id": "m24l6",
      "title": "Leo Brouwer: pensamiento armónico y composición para guitarra",
      "subtitle": "Anacrusa, silencio, ostinato, ritmos cubanos, cuartas y nuevas texturas en la guitarra contemporánea.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Brouwer, escritos y obras para guitarra",
        "Piston, Armonía, caps. 29–32",
        "De la Motte, Armonía (siglo XX)"
      ],
      "objectives": [
        "Reconocer los rasgos del pensamiento musical de Leo Brouwer: anacrusa, silencio, microforma y ostinato.",
        "Identificar el uso de cuartas, clústeres, cuerdas al aire y ritmos cubanos en su lenguaje.",
        "Comprender cómo se integran armonía no funcional y timbre en la composición para guitarra.",
        "Aplicar una idea constructiva de Brouwer en un pequeño ejercicio original."
      ],
      "intro": "Leo Brouwer (La Habana, 1939) es una de las figuras mayores de la guitarra y de la composición latinoamericana. Su obra recorre el nacionalismo cubano, la experimentación de los años sesenta y setenta, el minimalismo y una síntesis personalísima. Para Brouwer, la guitarra es una orquesta de posibilidades tímbricas; su pensamiento —anacrusa, silencio, ostinato, microformas, cuartas y sonoridades— abre un camino diferente al de la armonía funcional clásica.",
      "sections": [
        {
          "type": "text",
          "h": "La anacrusa y el silencio",
          "html": "<p>Brouwer llama la atención sobre la <strong>anacrusa</strong>: la obra no empieza en el primer tiempo fuerte, sino en un impulso previo que genera el material. Ese gesto inicial —una o dos notas, un silencio, un intervalo— contiene ya la célula que se desarrollará. El <strong>silencio</strong> no es ausencia de música: es material compositivo que recorta, articula y da sentido a lo que suena.</p><ul><li>La <strong>microforma</strong> trabaja con células breves y contrastes de textura, no con grandes períodos simétricos.</li><li>El <strong>ostinato</strong> rítmico o melódico crea un fondo que se transforma por capas.</li><li>El <strong>silencio</strong> y los ataques en contratiempo producen tensión rítmica y formal.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Célula de anacrusa con silencios",
          "staff": {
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
          },
          "caption": "<b>Silencio–La–Do–Si–La | silencio–Mi–Re–Do–Si–silencio.</b> La música nace de una anacrusa y respira con silencios. La célula La–Do–Si–La se amplía y se responde con un pequeño descenso; el silencio organiza la frase tanto como las notas."
        },
        {
          "type": "text",
          "h": "Ostinato, cuartas y timbre",
          "html": "<p>La armonía de Brouwer abandona a menudo la función tonal para trabajar con <strong>capas</strong>: un bajo obstinado, un arpegio en cuartas, una melodía que se repite o se transforma. Los <strong>acordes por cuartas</strong> y las superposiciones de cuerdas al aire producen sonoridades abiertas, sin una jerarquía clara de fundamental y tercera. El <strong>timbre</strong> —cuerdas al aire, apagados, armónicos, percusión sobre la tapa— pasa a ser un parámetro compositivo.</p><ul><li>Los <strong>ritmos cubanos</strong> (son, guajira, rumba, danzón) aportan células rítmicas y acentos desplazados.</li><li>El <strong>ostinato</strong> puede ser armónico (un acorde que se repite), melódico (una célula que gira) o rítmico.</li><li>El <strong>silencio</strong> y los cambios de densidad crean la forma.</li><li>La <strong>técnica extendida</strong> (tapping, armónicos, percusión, cuerdas apagadas) amplía el vocabulario sin salir de la guitarra.</li></ul>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Cuartas y cuerdas al aire: D–G–C–F / E–A–D–G",
          "staff": {
            "clef": "treble",
            "key": 0,
            "events": [
              {
                "n": [
                  "D3",
                  "G3",
                  "C4",
                  "F4"
                ],
                "l": "Cuartas",
                "s": "Re–Sol–Do–Fa"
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
                  "D3",
                  "G3",
                  "C4",
                  "F4"
                ],
                "l": "Cuartas",
                "s": "retorno"
              }
            ]
          },
          "caption": "<b>Re–Sol–Do–Fa → Mi–La–Re–Sol → Re–Sol–Do–Fa.</b> La superposición de cuartas y las cuerdas al aire crean una sonoridad abierta, sin tercera funcional. El retorno afirma el color como material; no hay cadencia V–I, sino una <strong>resonancia</strong> que se repite y se transforma."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Componer con capas",
          "html": "<p>Una idea brouweriana sencilla: elige un <strong>ostinato</strong> de cuatro notas, una <strong>célula melódica</strong> de tres o cuatro notas y un <strong>silencio</strong> que los separe. Cambia cada capa por separado (el ostinato se desplaza, la melodía se invierte, el silencio se acorta) y observa cómo cambia la forma sin necesidad de acordes funcionales.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Leo Brouwer</strong> es fuente directa por su obra para guitarra y sus escritos sobre el instrumento (entre ellos el conocido <em>Decálogo del guitarrista</em> y sus reflexiones sobre la música cubana y contemporánea); sus obras no se reproducen aquí, solo se estudian conceptos y se proponen ejemplos originales. <strong>Piston (caps. 29–32)</strong> y <strong>De la Motte</strong> aportan el marco de la armonía del siglo XX.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Anacrusa y silencio",
          "prompt": "Escribe una célula de cuatro notas que funcione como anacrusa y explica qué silencio la separa de la respuesta.",
          "hint": "Ejemplo: La–Do–Si–La; silencio de negra antes de la respuesta.",
          "solution": "<p>Una posible célula: <strong>La–Do–Si–La</strong> (corcheas y negra). La anacrusa comienza después de un silencio y la respuesta se separa con otro silencio. Lo esencial es que la célula tenga un perfil reconocible y que el silencio marque la articulación.</p>"
        },
        {
          "title": "Construir un acorde por cuartas",
          "prompt": "Construye un acorde de cuatro notas por cuartas a partir de Re3 y escribe sus notas.",
          "hint": "Re3–Sol3–Do4–Fa4.",
          "solution": "<p><strong>Re3–Sol3–Do4–Fa4</strong>: cada nota está a una cuarta justa de la anterior. No es una tríada ni una séptima tradicional; su sonoridad es abierta y modal.</p>"
        },
        {
          "title": "Ostinato y melodía",
          "prompt": "Imagina un ostinato de dos compases en La menor y una melodía que entra cada dos compases. ¿Cómo lograrías variedad sin cambiar la armonía?",
          "hint": "Cambiando el registro, la dinámica, el timbre o añadiendo silencios y notas de paso.",
          "solution": "<p>La variedad puede venir del <strong>registro</strong> (subir la melodía una octava), del <strong>timbre</strong> (armónicos, cuerdas apagadas), de la <strong>densidad</strong> (más o menos notas del ostinato), de los <strong>silencios</strong> y de la <strong>dirección melódica</strong>. La armonía se mantiene, pero la percepción cambia.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué compositor cubano escribió el Decálogo del guitarrista y obras como Anacrusa?",
          "options": [
            "Leo Brouwer",
            "Heitor Villa-Lobos",
            "Antonio Lauro",
            "Manuel Ponce"
          ],
          "answer": 0,
          "explain": "Leo Brouwer (La Habana, 1939) es compositor, director y guitarrista, autor de Anacrusa y de escritos sobre la guitarra."
        },
        {
          "q": "La anacrusa es…",
          "options": [
            "Un silencio final",
            "El impulso previo al primer tiempo fuerte",
            "Un acorde de cuartas",
            "Un tipo de armónico"
          ],
          "answer": 1,
          "explain": "La anacrusa es el comienzo en parte débil o previo al tiempo fuerte; para Brouwer puede generar todo el material."
        },
        {
          "q": "Un acorde por cuartas se construye…",
          "options": [
            "Superponiendo terceras",
            "Superponiendo cuartas",
            "Solo con semitonos",
            "Con quintas justas"
          ],
          "answer": 1,
          "explain": "El acorde por cuartas apila intervalos de cuarta (Re–Sol–Do–Fa)."
        }
      ],
      "takeaways": [
        "Brouwer trabaja con anacrusa, silencio, microformas, ostinatos y capas sonoras.",
        "Los acordes por cuartas, las cuerdas al aire y el timbre amplían la armonía más allá de la función tonal.",
        "Los ritmos cubanos y la técnica extendida forman parte de su lenguaje guitarrístico.",
        "Componer por capas permite generar forma y variedad sin depender de cadencias clásicas."
      ]
    },
    {
      "id": "m24l7",
      "title": "La guitarra venezolana y latinoamericana: Alirio Díaz, Lauro y el vals",
      "subtitle": "Vals criollo, joropo, pasaje y la escuela guitarrística venezolana en el siglo XX.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Alirio Díaz, Ensayos sobre música venezolana",
        "Brouwer, escritos",
        "Gómez y Rodríguez, Música latinoamericana y caribeña"
      ],
      "objectives": [
        "Reconocer el aporte de Alirio Díaz y Antonio Lauro a la guitarra venezolana.",
        "Identificar el acompañamiento del vals criollo y sus rasgos rítmico-armónicos.",
        "Distinguir el joropo y el pasaje como géneros de la guitarra venezolana.",
        "Tocar un esquema armónico de vals en La menor y analizar sus funciones."
      ],
      "intro": "La guitarra llegó a América con la colonia y se convirtió en el instrumento central de la música popular venezolana. En el siglo XX, Alirio Díaz la llevó a los grandes escenarios del mundo e impulsó la obra de Antonio Lauro, cuyos valses y joropos son hoy repertorio obligado. Su armonía combina la claridad tonal clásica con giros modales, cromatismos y ritmos sincopados.",
      "sections": [
        {
          "type": "text",
          "h": "Alirio Díaz y Antonio Lauro",
          "html": "<p><strong>Alirio Díaz (1923–2016)</strong>, nacido en Carora, fue uno de los grandes guitarristas del siglo XX. Estudió en Caracas y en Europa, grabó y difundió la música de Lauro y de compositores latinoamericanos, y escribió ensayos sobre la guitarra y la música venezolana. <strong>Antonio Lauro (1917–1986)</strong>, compositor y guitarrista venezolano, dejó una obra para guitarra en la que destacan sus <em>Valses venezolanos</em>, la <em>Suite venezolana</em>, <em>El marabino</em>, <em>Carora</em>, <em>Angostura</em>, <em>Natalia</em> y piezas inspiradas en el joropo.</p><ul><li>El <strong>vals criollo</strong> se escribe en 3/4 y combina un bajo en el primer tiempo con acordes o arpegios en los tiempos 2 y 3.</li><li>La melodía suele ser cantabile y se adorna con notas de paso y apoyaturas.</li><li>La <strong>armonía</strong> es tonal, con frecuentes dominantes secundarias, préstamos modales y giros cromáticos.</li><li>El <strong>joropo</strong> y el <strong>pasaje</strong> aportan ritmos sincopados y hemiolas (3/4 frente a 6/8) y un carácter más vivo.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Vals criollo en La menor: i–iv–V7–i",
          "staff": {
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
          },
          "caption": "<b>La menor–Re menor–Mi7–La menor.</b> Esqueleto de un vals: el bajo marca el tiempo 1 y los acordes acompañan en 2 y 3; la melodía se mueve por grados y diseña el fraseo. El Mi7 aporta la sensible Sol♯."
        },
        {
          "type": "widget",
          "widget": "guitarra",
          "props": {},
          "title": "Laboratorio de mástil: escucha notas y visualiza acordes y escalas"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Ritmo de vals/pasaje en 3/4",
          "staff": {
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
          },
          "caption": "<b>3/4:</b> Mi–Re–Mi–Re–Do | Si–Do–La. La melodía dibuja un pequeño arco y cae en la tónica La. En el vals criollo, esta línea se acompaña con bajo en 1 y acordes/arpegios en 2 y 3; en el joropo, el acento desplazado y las hemiolas dan un carácter más danzante."
        },
        {
          "type": "list",
          "h": "Rasgos armónicos y rítmicos",
          "ordered": false,
          "items": [
            "Predominio de tonalidades menores (La menor, Mi menor, Re menor) con juegos entre el modo natural, armónico y melódico.",
            "Uso de <strong>dominantes secundarias</strong> y séptimas para iluminar la melodía.",
            "Acompañamiento de <strong>bajo en 1</strong> y acordes/arpegios en 2 y 3; a veces el bajo se desplaza para crear síncopa.",
            "En el joropo y el pasaje: <strong>hemiolas</strong>, acentos en contratiempo, rasgueos y arpegios rápidos.",
            "Melodía <strong>cantable</strong>, a menudo con notas de paso y pequeñas apoyaturas que enriquecen la armonía."
          ]
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Tocar el vals conduce la armonía",
          "html": "<p>En el vals criollo, el pulgar toca el bajo en el primer tiempo y los dedos i–m–a (o un pequeño acorde) responden en los tiempos 2 y 3. La <strong>independencia del pulgar</strong> es esencial: el bajo no debe perderse bajo la melodía y la mano izquierda debe anticipar los cambios de acorde para que el tres por cuatro respire.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Alirio Díaz, Ensayos sobre música venezolana</strong> (fuente ya integrada en el curso) aporta el contexto de la guitarra y de sus cultores. <strong>Antonio Lauro</strong> es referencia obligada del repertorio; <strong>Brouwer</strong> y los estudios sobre música latinoamericana amplían la mirada. Las progresiones de esta lección son esquemas didácticos originales.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Acompañar un vals",
          "prompt": "¿Qué patrón rítmico usarías para acompañar un vals criollo en 3/4 con bajo y acordes?",
          "hint": "Bajo en el tiempo 1; acordes o arpegio en 2 y 3.",
          "solution": "<p>El patrón típico es <strong>bajo en el tiempo 1</strong> (pulgar) y <strong>acorde o arpegio en los tiempos 2 y 3</strong> (dedos i–m–a), con la melodía integrada en la parte superior. Puede variarse con arpegios o notas de paso, manteniendo la claridad del 3/4.</p>"
        },
        {
          "title": "Analizar el vals",
          "prompt": "En La menor, la progresión La menor–Re menor–Mi7–La menor, ¿qué funciones cumplen los acordes?",
          "hint": "i–iv–V7–i.",
          "solution": "<p><strong>La menor = i</strong>; <strong>Re menor = iv</strong>; <strong>Mi7 = V7</strong>; <strong>La menor = i</strong>. Es una cadencia auténtica en modo menor con la sensible Sol♯ en el V7.</p>"
        },
        {
          "title": "Joropo y vals",
          "prompt": "Menciona dos diferencias rítmicas entre el vals criollo y el joropo.",
          "hint": "El vals es 3/4 con bajo en 1 y acordes en 2 y 3; el joropo usa hemiolas, acentos desplazados y rasgueos.",
          "solution": "<p>El <strong>vals criollo</strong> fluye en 3/4 con bajo en el tiempo 1 y acordes en 2 y 3. El <strong>joropo</strong> combina 3/4 y 6/8 (hemiola), acentúa contratiempos y usa rasgueos y arpegios más vivos; el <strong>pasaje</strong> es una forma instrumental lírica y virtuosa del joropo.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué guitarrista venezolano difundió internacionalmente la obra de Antonio Lauro?",
          "options": [
            "Alirio Díaz",
            "Leo Brouwer",
            "Andrés Segovia",
            "Manuel Ponce"
          ],
          "answer": 0,
          "explain": "Alirio Díaz fue un gran intérprete y difusor de Lauro y de la música venezolana."
        },
        {
          "q": "El vals criollo se escribe habitualmente en…",
          "options": [
            "2/4",
            "3/4",
            "4/4",
            "6/8"
          ],
          "answer": 1,
          "explain": "El vals criollo está en 3/4, con bajo en el tiempo 1 y acordes/arpegios en 2 y 3."
        },
        {
          "q": "En La menor, la progresión i–iv–V7–i es…",
          "options": [
            "La menor–Re menor–Mi7–La menor",
            "La mayor–Re mayor–Mi7–La mayor",
            "La menor–Do mayor–Sol7–La menor",
            "La menor–Fa mayor–Mi7–La menor"
          ],
          "answer": 0,
          "explain": "i = La menor; iv = Re menor; V7 = Mi7; i = La menor."
        }
      ],
      "takeaways": [
        "Alirio Díaz y Antonio Lauro llevan la guitarra venezolana al concierto internacional.",
        "El vals criollo (3/4) combina bajo en 1 con acordes/arpegios en 2 y 3 y melodía cantable.",
        "El joropo y el pasaje aportan hemiolas, síncopas y rasgueos.",
        "La armonía del vals es tonal, con dominantes secundarias y giros modales frecuentes."
      ]
    },
    {
      "id": "m24l8",
      "title": "Taller de análisis armónico y transcripción",
      "subtitle": "Método para reducir una obra de guitarra a sus voces esenciales, cifrar sus funciones y comparar versiones.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Piston, Armonía",
        "Lárez, Armonía I y II",
        "Sor, Méthode complète",
        "Tárrega, obras y estudios"
      ],
      "objectives": [
        "Aplicar un método de análisis en cinco pasos a una obra de guitarra.",
        "Reducir una textura de arpegio o polifonía a bajo estructural, melodía y armonía.",
        "Cifrar funciones y detectar cadencias, dominantes secundarias y préstamos modales.",
        "Elaborar un comentario breve que relacione armonía, textura y digitación."
      ],
      "intro": "Analizar una obra de guitarra no es hacer una lista de acordes: es reconstruir la arquitectura armónica que hay detrás de un arpegio, de un pedal o de una melodía acompañada. Este taller propone un método en cinco pasos —escuchar, reducir, cifrar, interpretar y comentar— y lo aplica a dos modelos didácticos antes de que lo lleves al repertorio real.",
      "sections": [
        {
          "type": "text",
          "h": "Método de análisis en cinco pasos",
          "html": "<ol><li><strong>Escuchar con partitura:</strong> varias audiciones atentas, marcando frases y cadencias.</li><li><strong>Reducir la textura:</strong> escribir el bajo estructural y la melodía principal en valores largos; eliminar arpegios, notas de paso y adornos.</li><li><strong>Cifrar:</strong> asignar grado y función a los acordes reducidos; señalar inversiones y notas del bajo.</li><li><strong>Interpretar:</strong> identificar cadencias, regiones tonales, dominantes secundarias, préstamos modales y posibles modulaciones.</li><li><strong>Comentar:</strong> relacionar la armonía con la textura, la digitación, el registro y el carácter expresivo.</li></ol>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Modelo para reducir: Sol–Mi menor–La menor–Re7–Sol–Re7",
          "staff": {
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
          },
          "caption": "<b>Sol–Mi menor–La menor–Re7–Sol–Re7.</b> Reducción de un estudio de ocho compases en Sol mayor: I–vi–ii–V7–I–V7. La frase principal cierra en la tónica (compás 7) y el V7 final abre una semicadencia. La textura podría ser un arpegio; la reducción deja ver la simetría y el equilibrio de funciones."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Modelo con cromatismo: Do–Sol/Si–La menor–Fa–Sol7",
          "staff": {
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
          },
          "caption": "<b>Do–Sol/Si–La menor–Fa–Sol7.</b> El bajo desciende por grados Do–Si–La–Fa–Sol y las voces se conducen con suavidad. Es un ejemplo de <strong>bajo caminante</strong>: la armonía se enriquece por la línea del bajo y no por acordes más complejos."
        },
        {
          "type": "list",
          "h": "Qué mirar en una obra de guitarra",
          "ordered": false,
          "items": [
            "¿Cuál es el <strong>bajo estructural</strong>? ¿Coincide con las fundamentales o hay inversiones y notas de paso?",
            "¿Dónde están las <strong>cadencias</strong>? ¿Son perfectas, plagales, rotas, semicadencias o modales?",
            "¿Qué textura predomina: bloque, arpegio, campanella, melodía con bajo, tremolo?",
            "¿Hay <strong>cromatismos</strong> o préstamos modales? ¿Cumplen función expresiva o modulante?",
            "¿Cómo afecta la <strong>digitación</strong> a la conducción? ¿Hay cuerdas al aire que condicionan la armonía?",
            "¿Qué recursos de <strong>timbre</strong> (armónicos, apagados, posición) cambian el color?"
          ]
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Reducir es interpretar",
          "html": "<p>La reducción no es única: depende de lo que consideres <strong>estructural</strong>. Dos analistas pueden oír una misma obra con pilares distintos; lo importante es que la reducción explique lo que se oye y que tenga en cuenta la textura y el estilo. Compara siempre tu reducción con la partitura y con la escucha.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Piston</strong> y <strong>Lárez</strong> ofrecen el método de cifrado funcional y de reducción; <strong>Sor</strong> y <strong>Tárrega</strong> muestran cómo la escritura guitarrística puede reducirse a melodía, bajo y armonía. <strong>Alirio Díaz</strong> y <strong>Brouwer</strong> aportan la perspectiva del intérprete y del compositor.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Cifrar una reducción",
          "prompt": "Cifra la progresión Do–Sol/Si–La menor–Fa–Sol7 en Do mayor e indica el movimiento del bajo.",
          "hint": "I–V6–vi–IV–V7; bajo Do–Si–La–Fa–Sol.",
          "solution": "<p><strong>I – V6 – vi – IV – V7</strong>; el bajo desciende por grados <strong>Do–Si–La–Fa–Sol</strong> y prepara la cadencia. El Sol/Si es la primera inversión de Sol mayor (V6).</p>"
        },
        {
          "title": "Identificar un adorno",
          "prompt": "En un compás de guitarra el bajo mantiene Do mientras arriba suenan Mi–Fa–Mi. ¿Qué es el Fa?",
          "hint": "Una bordadura (nota auxiliar) entre dos Mi.",
          "solution": "<p>El Fa entre dos Mi es una <strong>bordadura</strong> (nota auxiliar) sobre la armonía de Do mayor: es una disonancia momentánea que se resuelve volviendo a Mi. Si uniera Sol y Mi por grado conjunto sería una nota de paso. En ambos casos no cambia la función armónica del compás.</p>"
        },
        {
          "title": "Comentario breve",
          "prompt": "Escribe tres líneas comentando el modelo Do–Sol/Si–La menor–Fa–Sol7: qué textura imaginas, qué función cumple y qué efecto produce.",
          "hint": "Bajo caminante, I–V6–vi–IV–V7, efecto de descenso suave y preparación de cadencia.",
          "solution": "<p><strong>Textura:</strong> arpegio con bajo en pulgar y melodía en las cuerdas agudas. <strong>Armonía:</strong> I–V6–vi–IV–V7 con bajo descendente Do–Si–La–Fa–Sol. <strong>Efecto:</strong> el descenso del bajo suaviza la progresión y prepara la cadencia en Do; la música gana continuidad y expresividad sin necesidad de acordes cromáticos.</p>"
        }
      ],
      "quiz": [
        {
          "q": "El primer paso del método de análisis propuesto es…",
          "options": [
            "Cifrar los acordes",
            "Escuchar con partitura",
            "Cambiar la digitación",
            "Escribir una reducción"
          ],
          "answer": 1,
          "explain": "Se empieza escuchando atentamente con la partitura para percibir frases y cadencias."
        },
        {
          "q": "En Do–Sol/Si–La menor–Fa–Sol7, el bajo hace…",
          "options": [
            "Do–Sol–La–Fa–Sol",
            "Do–Si–La–Fa–Sol",
            "Do–Re–Mi–Fa–Sol",
            "Do–Si–La–Sol–Fa"
          ],
          "answer": 1,
          "explain": "Sol/Si es Sol mayor con Si en el bajo; el bajo desciende Do–Si–La–Fa–Sol."
        },
        {
          "q": "Una bordadura es…",
          "options": [
            "Una nota que pasa entre dos sonidos",
            "Una nota que sale y vuelve a la misma nota",
            "Un acorde de séptima",
            "Un silencio"
          ],
          "answer": 1,
          "explain": "La bordadura (o nota auxiliar) sale de una nota y vuelve a ella."
        }
      ],
      "takeaways": [
        "El análisis de una obra de guitarra requiere escuchar, reducir, cifrar, interpretar y comentar.",
        "La reducción separa bajo estructural, melodía y armonía de los arpejos y adornos.",
        "El bajo caminante enriquece la armonía con movimientos por grados.",
        "El comentario debe relacionar armonía, textura, digitación y efecto expresivo."
      ]
    }
  ]
});
