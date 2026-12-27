window.COURSE_MODULES.push({
  "id": "m25",
  "number": 25,
  "title": "Componer para guitarra: estilos y talleres",
  "color": "#7a3f6d",
  "tagline": "De la célula inicial al taller de composición: barroco, clasicismo, primeros y últimos románticos, nacionalismo, siglo XX y proyecto final.",
  "description": "Tercer módulo del itinerario de guitarra clásica y taller de composición. Parte de la idea compositiva y del gesto guitarrístico para recorrer estilos y técnicas: la invención y el bajo continuo barrocos; la frase, la simetría y la variación clásicas; el arpegio y el color del primer romanticismo; el cromatismo, la expresividad y el nacionalismo del romanticismo tardío; y la anacrusa, el ostinato, las cuartas y el silencio del siglo XX y de Leo Brouwer. Termina con la planificación, escritura, interpretación y revisión de una obra propia para guitarra.",
  "sourceIds": [
    "sor",
    "aguado",
    "carcassi",
    "tarrega",
    "brouwer",
    "ensayos",
    "piston",
    "sch_fund"
  ],
  "sources": [
    "Sor, Méthode complète (1830)",
    "Aguado, Método completo (1843)",
    "Carcassi, Méthode complète (1836)",
    "Tárrega, obras y estudios",
    "Brouwer, obras y escritos sobre la guitarra",
    "Schoenberg, Fundamentos de la composición musical",
    "Piston, Armonía"
  ],
  "project": "Compón una obra original para guitarra sola de 24 a 32 compases, en la forma y el estilo que elijas (binary, ternaria, tema con variaciones o microformas). Entrega partitura con digitación y posiciones, esquema formal y tonal, análisis armónico de los puntos de llegada, una grabación y una autoevaluación breve.",
  "lessons": [
    {
      "id": "m25l1",
      "title": "La idea compositiva y el taller de guitarra",
      "subtitle": "Célula, motivo, gesto y textura: cómo nace una obra pensada para el mástil.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Schoenberg, Fundamentos de la composición musical",
        "Sor, Méthode complète",
        "Brouwer, escritos sobre la guitarra"
      ],
      "objectives": [
        "Distinguir célula, motivo y tema y reconocer sus posibilidades de transformación.",
        "Elegir la textura y el registro adecuados al carácter de una idea.",
        "Comprender las ventajas y los límites de componer en la guitarra o para la guitarra.",
        "Escribir un esquema armónico y textural de un estudio breve."
      ],
      "intro": "Componer para guitarra empieza con una idea que pertenece al instrumento: un intervalo que la mano encuentra con facilidad, un ritmo que el pulgar y los dedos pueden sostener, una resonancia de cuerda al aire. Este primer taller propone pensar la obra como un proyecto que va de la célula al plan formal, sin separar la invención de la digitación.",
      "sections": [
        {
          "type": "text",
          "h": "Célula, motivo, tema",
          "html": "<p>Una <strong>célula</strong> es la unidad mínima reconocible: dos o tres notas, un intervalo, un ritmo. Un <strong>motivo</strong> es una figura breve con identidad suficiente para ser recordada y transformada. Un <strong>tema</strong> es una idea más amplia —a menudo una frase de cuatro u ocho compases— que integra motivo, armonía y carácter.</p><ul><li><strong>Repetición:</strong> la misma célula en el mismo registro o en otro.</li><li><strong>Variación:</strong> cambia el ritmo, el intervalo, la armonía o el timbre.</li><li><strong>Secuencia:</strong> traslado de la célula a otro grado o altura.</li><li><strong>Inversión:</strong> los intervalos cambian de dirección.</li><li><strong>Fragmentación:</strong> se usa solo una parte del motivo para desarrollar.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Célula y respuesta en La menor",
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
          },
          "caption": "<b>Mi–Re–Do–Si–La | Do–Si–La (silencio).</b> El descenso por grados alterna negras y corcheas, y la respuesta más breve deja un silencio final. La célula ya contiene el ADN melódico de la pieza; el silencio abre espacio a la repetición o a la transformación."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Esquema armónico de taller en La menor",
          "staff": {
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
          },
          "caption": "<b>La menor–Fa–Do–Mi.</b> Un esquema de cuatro acordes que puede sostener un estudio: i–VI–III–V. La mano izquierda encuentra formas abiertas y la melodía puede desarrollarse sobre él con la célula anterior. Observa el descenso del bajo La–Fa–Do–Mi y el Sol♯ del V."
        },
        {
          "type": "list",
          "h": "Componer en la guitarra o para la guitarra",
          "ordered": false,
          "items": [
            "Componer <strong>en</strong> la guitarra aprovecha la resonancia, las cuerdas al aire y los gestos de la mano; el riesgo es repetir fórmulas cómodas.",
            "Componer <strong>para</strong> la guitarra (lejos del instrumento) favorece la imaginación formal, pero exige comprobar la digitación y el registro.",
            "El mejor método combina ambos: <strong>boceto en el instrumento</strong> y <strong>plan en papel</strong>, con revisión constante.",
            "Escribe siempre lo que suena: no confíes solo en la memoria de la forma; dibuja el bajo y la melodía."
          ]
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "La idea manda, la guitarra responde",
          "html": "<p>Una buena idea para guitarra no es la que cabe en la mano, sino la que <strong>suena necesaria</strong> en la guitarra. Si una célula pide una cuerda al aire o un arpegio, déjala crecer ahí; si el plan formal pide un registro que la guitarra no tiene, transpórtalo o redistribuye las octavas.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Schoenberg (Fundamentos)</strong> aporta los conceptos de motivo, transformación y desarrollo; <strong>Sor</strong> muestra cómo una idea sencilla se convierte en estudio; <strong>Brouwer</strong> insiste en que la guitarra tiene su propia lógica de timbre y resonancia.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Reconocer la célula",
          "prompt": "En Mi–Sol–Fa–Mi, ¿qué intervalos forman la célula y cómo podrías invertirla?",
          "hint": "Mi–Sol: tercera menor ascendente; Sol–Fa: segunda mayor descendente; Fa–Mi: segunda menor descendente.",
          "solution": "<p>La célula es <strong>Mi–Sol–Fa–Mi</strong>. Invertida (cada intervalo en dirección contraria) sería <strong>Mi–Do–Re–Mi</strong> (tercera menor descendente, segunda mayor ascendente, segunda menor ascendente). La inversión conserva el ritmo y cambia el contorno.</p>"
        },
        {
          "title": "Plan textural",
          "prompt": "Elige una textura para un estudio en La menor: ¿arpegio, bloque o campanella? Justifica tu elección según el carácter.",
          "hint": "Cualquiera puede servir si se justifica; por ejemplo, arpegio para un carácter fluido y melancólico.",
          "solution": "<p>Por ejemplo, el <strong>arpegio</strong> permite una línea continua y deja oír la resonancia; el <strong>bloque</strong> destaca los acentos rítmicos; la <strong>campanella</strong> crea un halo transparente. La elección depende del carácter que busques y del nivel técnico.</p>"
        },
        {
          "title": "Esquema armónico",
          "prompt": "Escribe un esquema de cuatro acordes en Do mayor que pueda servir para un estudio de 16 compases.",
          "hint": "Por ejemplo: C–Am–Dm–G7, o C–F–C–G7.",
          "solution": "<p>Una propuesta: <strong>Do–La menor–Re menor–Sol7</strong> (I–vi–ii–V7), repetida con variaciones. Otra: <strong>Do–Fa–Do–Sol7</strong> (I–IV–I–V7). Lo importante es que el último acorde prepare el regreso a la tónica y que la mano izquierda pueda realizarlo con fluidez.</p>"
        }
      ],
      "quiz": [
        {
          "q": "La unidad mínima reconocible de una idea musical es…",
          "options": [
            "El tema",
            "La célula",
            "La forma",
            "La cadencia"
          ],
          "answer": 1,
          "explain": "La célula es la unidad mínima (dos o tres notas, un intervalo, un ritmo)."
        },
        {
          "q": "Invertir un motivo significa…",
          "options": [
            "Tocarlo más rápido",
            "Cambiar la dirección de sus intervalos",
            "Transportarlo una quinta",
            "Añadir una tercera"
          ],
          "answer": 1,
          "explain": "La inversión cambia la dirección de los intervalos manteniendo su estructura interválica."
        },
        {
          "q": "Componer «en» la guitarra aprovecha sobre todo…",
          "options": [
            "La resonancia y los gestos del instrumento",
            "La imposibilidad de tocar acordes",
            "El piano",
            "La orquesta"
          ],
          "answer": 0,
          "explain": "Componer en la guitarra se apoya en cuerdas al aire, resonancias y gestos de la mano."
        }
      ],
      "takeaways": [
        "Célula, motivo y tema son niveles de una misma idea; la célula es la unidad mínima.",
        "Repetición, variación, secuencia, inversión y fragmentación desarrollan el material.",
        "Componer en la guitarra y planificar en papel se complementan.",
        "El esquema armónico y la textura se eligen junto con el carácter de la obra."
      ]
    },
    {
      "id": "m25l2",
      "title": "Taller de estilo barroco: invención, danza y bajo continuo",
      "subtitle": "Bajo cifrado, secuencias, imitación, ornamentos y forma binaria en la guitarra.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Bach, obras para laúd y transcripciones (referencia de estilo)",
        "Sor, Méthode complète",
        "Piston, Armonía, caps. 12–15"
      ],
      "objectives": [
        "Reconocer los elementos armónicos y formales del estilo barroco.",
        "Construir una secuencia por quintas y un bajo con sentido de continuo.",
        "Planificar una pieza breve en forma binaria con modulación a la dominante.",
        "Adaptar la escritura barroca a las posibilidades de la guitarra."
      ],
      "intro": "El Barroco es el gran laboratorio del bajo continuo y de la forma binaria. Componer para guitarra en este estilo no consiste en imitar a Bach, sino en comprender sus reglas: una línea de bajo que camina, secuencias que impulsan el discurso, cadencias que modulan y una textura que puede ser contrapuntística o de arpegio. La guitarra aporta resonancia, cuerdas al aire y ornamentos propios.",
      "sections": [
        {
          "type": "text",
          "h": "La gramática del Barroco",
          "html": "<p>En el Barroco, la música se organiza sobre un <strong>bajo continuo</strong> que define la armonía y que puede cifrarse (6, 6/4, 7, 6/5…). Sobre ese bajo, las voces superiores se mueven con gran libertad: imitación, secuencias, notas de paso, retardos y ornamentos. La <strong>forma binaria</strong> (A–B, con repeticiones) es la estructura típica de las danzas de suite (allemande, courante, sarabande, gigue, minueto).</p><ul><li>La sección A suele ir de la tónica a la dominante (o a la relativa) y la B regresa a la tónica.</li><li>Las <strong>secuencias</strong> (por quintas o por grados conjuntos) generan desarrollo.</li><li>La <strong>imitación</strong> y el contrapunto a dos o tres voces dan unidad.</li><li>Los <strong>ornamentos</strong> (trinos, mordentes, apoyaturas) son parte del estilo y se improvisaban en la ejecución.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Secuencia por quintas con bajo caminante",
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
          },
          "caption": "<b>Do–La menor–Re menor–Sol7–Do.</b> El bajo desciende por quintas (Do–La–Re–Sol–Do) y cada acorde prepara el siguiente. Es un modelo de secuencia barroca que puede ornamentarse con notas de paso en las voces superiores y repetirse en otra posición."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Plan armónico de una forma binaria en 8 compases",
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
                "s": "vi (o nueva región)"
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
          },
          "caption": "<b>Sol–Mi menor–Do–Re7 | Mi menor–Re7.</b> La sección A parte de Sol mayor y se detiene en la dominante; la B explora la relativa menor y vuelve a la dominante para cerrar. En una forma binaria completa se añade la vuelta a la tónica (Sol) tras el V7; el esquema sirve para planificar el viaje tonal antes de escribir las notas."
        },
        {
          "type": "list",
          "h": "Cómo trasladarlo a la guitarra",
          "ordered": false,
          "items": [
            "Escribe primero el <strong>bajo</strong> en valores largos (redondas o blancas) y cántalo: si funciona solo, la pieza ya tiene columna.",
            "Realiza el cifrado con <strong>voces cercanas</strong> y deja que las cuerdas al aire aporten resonancia.",
            "Las <strong>secuencias</strong> pueden ejecutarse en distintas posiciones; cambiar de posición a lo largo de la repetición es un recurso de variedad.",
            "Los <strong>ornamentos</strong> van en la melodía o en el bajo: trinos, apoyaturas y mordentes deben resolver por grado conjunto.",
            "La <strong>campanella</strong> y los arpegios son idiomáticos: permiten que las voces se superpongan y la armonía resuene."
          ]
        },
        {
          "type": "note",
          "tone": "ojo",
          "title": "Barroco no es solo acordes",
          "html": "<p>Un error frecuente es escribir una serie de acordes en bloque y llamarlo barroco. El estilo pide <strong>movimiento de voces</strong>: pasa de un acorde a otro conduciendo las líneas, introduce notas de paso, retardos y ornamentos, y deja que el bajo tenga una vida propia. La armonía se oye en el movimiento.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Bach</strong> (obras para laúd y transcripciones) y los compositores de suite son la referencia de estilo; <strong>Sor</strong> y la tradición guitarrística muestran cómo adaptar el contrapunto a las seis cuerdas; <strong>Piston (caps. 12–15)</strong> sistematiza secuencias, cadencias y modulación. Los ejemplos de esta lección son modelos didácticos originales.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Construir una secuencia",
          "prompt": "Escribe una secuencia de cuatro acordes por quintas en Do mayor que empiece en Do y termine en Sol7.",
          "hint": "Do–La menor–Re menor–Sol7 (I–vi–ii–V7).",
          "solution": "<p><strong>Do–La menor–Re menor–Sol7</strong>. Las fundamentales descienden por quintas (Do–La–Re–Sol) y cada acorde conduce al siguiente. Puede repetirse transportada o continuar a Do.</p>"
        },
        {
          "title": "Plan binario",
          "prompt": "Diseña el plan tonal de una forma binaria de 16 compases en La menor: ¿dónde cadenciaría A y por dónde empezaría B?",
          "hint": "A: La menor → Do mayor (relativa) o Mi menor (dominante); B: regreso a La menor.",
          "solution": "<p>Una opción: <strong>A</strong> (8 compases) va de La menor a Do mayor o a Mi menor y cadencia en la dominante/relativa; <strong>B</strong> (8 compases) comienza en la nueva región y vuelve a La menor con una cadencia final. También cabría A en La menor → Mi menor y B en Fa mayor → Mi7 → La menor.</p>"
        },
        {
          "title": "Bajo continuo",
          "prompt": "Cifra un bajo La–Sol–Fa–Mi en La menor con acordes y resuélvelo en La menor.",
          "hint": "Am–G–F–E7 → Am (i–VII–VI–V7–i).",
          "solution": "<p>Una realización idiomática: <strong>La menor (i) – Sol mayor (VII) – Fa mayor (VI) – Mi7 (V7) – La menor (i)</strong>. El bajo desciende La–Sol–Fa–Mi–La; el Mi7 aporta la sensible Sol♯. Es la cadencia andaluza ampliada con la resolución final.</p>"
        }
      ],
      "quiz": [
        {
          "q": "La forma típica de las danzas barrocas es…",
          "options": [
            "La sonata",
            "La forma binaria (A–B)",
            "El rondó",
            "La forma ternaria A–B–A"
          ],
          "answer": 1,
          "explain": "Las danzas de suite usan forma binaria con repeticiones."
        },
        {
          "q": "Una secuencia por quintas en Do mayor es…",
          "options": [
            "Do–Sol–Re–La",
            "Do–La menor–Re menor–Sol7",
            "Do–Re–Mi–Fa",
            "Do–Fa–Sol–Do"
          ],
          "answer": 1,
          "explain": "Las fundamentales descienden por quintas: Do–La–Re–Sol."
        },
        {
          "q": "El bajo continuo es…",
          "options": [
            "Una línea melódica secundaria",
            "La línea de bajo que sostiene y cifra la armonía",
            "Un adorno de la melodía",
            "Un tipo de forma binaria"
          ],
          "answer": 1,
          "explain": "Es la línea de bajo cifrada que define la armonía que las voces superiores realizan."
        }
      ],
      "takeaways": [
        "El barroco se organiza sobre el bajo continuo, la secuencia, la imitación y la forma binaria.",
        "La secuencia por quintas (I–vi–ii–V7–I) es un motor de desarrollo y modulación.",
        "En la guitarra, el bajo debe escribirse y cantarse primero; las cuerdas al aire y la campanella enriquecen la textura.",
        "Los ornamentos y el movimiento de voces son parte del estilo, no un añadido superficial."
      ]
    },
    {
      "id": "m25l3",
      "title": "Taller de estilo clásico: frase, simetría y variación",
      "subtitle": "Oración, período, cadencia, tema con variaciones y minueto en la guitarra de Sor y Aguado.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Sor, Méthode complète (1830)",
        "Aguado, Método completo (1843)",
        "Piston, Armonía, cap. 9",
        "Lárez, Armonía I, cap. 7"
      ],
      "objectives": [
        "Construir una frase clásica simétrica con semifrase y cadencia.",
        "Escribir un tema y planificar sus variaciones armónicas y texturales.",
        "Reconocer el ritmo armónico y su papel en la forma clásica.",
        "Componer un minueto o un tema con variaciones breve para guitarra."
      ],
      "intro": "El clasicismo no busca la sorpresa constante sino el equilibrio: frases que se responden, cadencias que puntúan, un tema que se reconoce y se transforma. En la guitarra, Sor y Aguado demostraron que ese ideal podía realizarse con melodía cantabile, bajo funcional y un acompañamiento transparente. Este taller enseña a componer con claridad y simetría.",
      "sections": [
        {
          "type": "text",
          "h": "La frase clásica",
          "html": "<p>Una <strong>frase</strong> es una unidad musical con sentido propio que suele cerrar con una cadencia. Se organiza en <strong>semifrases</strong> (a menudo de dos compases) y puede adoptar la forma de <strong>oración</strong> (idea básica + continuación + cadencia) o de <strong>período</strong> (antecedente que suspende + consecuente que concluye). El <strong>ritmo armónico</strong> —la velocidad a la que cambian los acordes— suele ser más rápido al acercarse a la cadencia.</p><ul><li>La <strong>simetría</strong> de compases produce equilibrio y facilita la memoria.</li><li>La <strong>contraste</strong> entre dos frases puede ser melódico, textural o modal.</li><li>La cadencia final es el punto de llegada: no conviene gastarla antes.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Tema clásico en Do mayor: I–vi–ii–V7–I",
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
          },
          "caption": "<b>Do–La menor–Re menor–Sol7–Do.</b> Esquema del tema: la idea básica ocupa dos compases, el contraste otros dos y la cadencia cierra. El Sol7 conserva la sensible y la séptima; la mano izquierda puede acompañar con arpegios y una melodía sencilla."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Gesto de minueto en 3/4",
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
          },
          "caption": "<b>Sol (blanca)–La (negra) | Si (blanca)–Do (negra).</b> El tres por tres del minueto se apoya en el orden blanco–negra. La melodía asciende por grados y deja espacio para que el acompañamiento marque el pulso; una segunda semifrase podría responder descendiendo y cerrar en la tónica."
        },
        {
          "type": "list",
          "h": "Tema con variaciones para guitarra",
          "ordered": false,
          "items": [
            "<strong>Tema:</strong> melodía clara, armonía sencilla, 8 o 16 compases, con repeticiones.",
            "<strong>Variación 1:</strong> arpegio del acompañamiento y melodía en la voz superior.",
            "<strong>Variación 2:</strong> melodía en el bajo o en la voz interna, con el acompañamiento arriba.",
            "<strong>Variación 3:</strong> figuraciones rítmicas (corcheas, síncopas) o cambio de modo (mayor/menor).",
            "<strong>Variación 4:</strong> campanella, armónicos o contraste de registro; la última puede ser una coda.",
            "Recuerda: la <strong>estructura armónica</strong> se mantiene reconocible; si cambia demasiado, el oyente pierde el tema."
          ]
        },
        {
          "type": "note",
          "tone": "tip",
          "title": "Escribe la melodía primero",
          "html": "<p>En el estilo clásico la melodía manda. Escribe primero la línea superior, cántala y comprueba que tiene un contorno claro; después armonízala con el bajo y el relleno. Si empiezas por los acordes, es fácil que la melodía quede rígida o se pierda entre las voces.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Sor (Méthode complète)</strong> y <strong>Aguado (Método completo)</strong> ofrecen el modelo de melodía acompañada y de estudios clásicos; <strong>Piston (cap. 9)</strong> y <strong>Lárez (Armonía I, cap. 7)</strong> explican las cadencias y la frase. Los esquemas de este taller son originales.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Analizar la frase",
          "prompt": "En el tema Do–La menor–Re menor–Sol7–Do, ¿qué acordes forman la cadencia y qué tipo de cadencia es?",
          "hint": "V7 (Sol7) → I (Do): cadencia perfecta auténtica si la tónica está en la voz superior.",
          "solution": "<p>La cadencia es <strong>Sol7 → Do</strong> (V7–I). Es una <strong>cadencia perfecta auténtica</strong> si ambos acordes están en estado fundamental y la tónica queda en la voz superior; al ser un esquema reducido, lo esencial es la llegada de la dominante a la tónica.</p>"
        },
        {
          "title": "Planificar variaciones",
          "prompt": "Propón tres variaciones para un tema de 8 compases en La menor: una rítmica, una de textura y una de color.",
          "hint": "Rítmica: arpegio en corcheas; textura: melodía en el bajo; color: armónicos o campanella.",
          "solution": "<p>Por ejemplo: <strong>1)</strong> acompañamiento en corcheas con melodía en la voz superior; <strong>2)</strong> melodía en el bajo con acordes arpegiados en las voces superiores; <strong>3)</strong> campanella o armónicos en la repetición final, con un pequeño cambio de registro. Mantén la armonía y el fraseo reconocibles.</p>"
        },
        {
          "title": "Escribir una semifrase",
          "prompt": "Escribe una semifrase de dos compases en 2/4 que termine en semicadencia en Sol mayor.",
          "hint": "Por ejemplo: Sol mayor (I) → Re mayor (V) con melodía que descienda hasta Re.",
          "solution": "<p>Una propuesta: <strong>Sol mayor (I) → Re mayor (V)</strong>, con melodía Sol–Fa♯–Mi–Re o similar que descienda hasta Re y deje la frase suspendida. La semicadencia queda abierta para que la segunda semifrase responda con Sol.</p>"
        }
      ],
      "quiz": [
        {
          "q": "Un período clásico está formado por…",
          "options": [
            "Dos frases: antecedente y consecuente",
            "Tres movimientos",
            "Un tema y cinco variaciones",
            "Una escala"
          ],
          "answer": 0,
          "explain": "El período consta de antecedente (suspensivo) y consecuente (conclusivo)."
        },
        {
          "q": "En el tema Do–La menor–Re menor–Sol7–Do, el Sol7 cumple función de…",
          "options": [
            "Tónica",
            "Subdominante",
            "Dominante",
            "Relativa"
          ],
          "answer": 2,
          "explain": "Sol7 es el V7 de Do mayor: dominante."
        },
        {
          "q": "En una variación de tema clásico, lo que se mantiene reconocible es…",
          "options": [
            "La digitación exacta",
            "La estructura armónica y el fraseo",
            "El tempo",
            "El número de notas"
          ],
          "answer": 1,
          "explain": "La variación transforma textura, ritmo o color, pero conserva la armonía y el fraseo del tema."
        }
      ],
      "takeaways": [
        "La frase clásica se organiza en semifrases simétricas con cadencias claras.",
        "Oración (idea básica + continuación + cadencia) y período (antecedente + consecuente) son los esquemas básicos.",
        "El tema con variaciones mantiene la estructura armónica y transforma textura, ritmo, color o registro.",
        "La melodía se escribe y se canta primero; después se armoniza."
      ]
    },
    {
      "id": "m25l4",
      "title": "Primer romanticismo: canción, arpegio y color",
      "subtitle": "Melodía lírica, arpegio, dominantes secundarias, séptimas disminuidas y relaciones de tercera.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Sor, Méthode complète",
        "Tárrega, obras y estudios",
        "Piston, Armonía, caps. 16–17",
        "De la Motte, Armonía (Schubert–Schumann)"
      ],
      "objectives": [
        "Reconocer los rasgos armónicos y texturales del primer romanticismo.",
        "Escribir un preludio o romanze con melodía lírica y acompañamiento arpegiado.",
        "Emplear dominantes secundarias y acordes disminuidos con función expresiva.",
        "Utilizar relaciones de tercera y cambios de modo como recursos de color."
      ],
      "intro": "El primer romanticismo convierte la armonía en vehículo de emoción. La melodía se vuelve canción, el acompañamiento se arpegia, y los acordes se enriquecen con séptimas, dominantes secundarias y relaciones de tercera que sorprenden sin romper el centro tonal. En la guitarra, este estilo encontró un cauce natural en el preludio, la romanza y el nocturno.",
      "sections": [
        {
          "type": "text",
          "h": "La armonía como expresión",
          "html": "<p>En Schubert y los primeros románticos, la armonía amplía sus recursos: <strong>dominantes secundarias</strong>, <strong>séptimas disminuidas</strong>, <strong>intercambio modal</strong> y <strong>relaciones de tercera</strong> entre acordes o tonalidades. La música busca contrastes de luz y sombra, cambios de modo, modulaciones a la relativa o a la mediante, y un fraseo flexible que respira con la melodía.</p><ul><li>La <strong>melodía lírica</strong> se despliega sobre un acompañamiento arpegiado que mantiene la armonía.</li><li>El <strong>ritmo</strong> armónico puede acelerarse en los momentos de tensión.</li><li>Los <strong>cromatismos</strong> suelen aparecer en voces internas y se resuelven con cuidado.</li><li>El <strong>rubato</strong> y los cambios de dinámica son parte del lenguaje expresivo.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Preludio romántico en La menor: i–VI–III–V7–i",
          "staff": {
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
          },
          "caption": "<b>La menor–Fa–Do–Mi–La menor.</b> La progresión i–VI–III–V–i recorre la relativa mayor y vuelve a la tónica; el acompañamiento en arpegio y una melodía que asciende hacia el Mi agudo antes de descender crean el carácter de preludio romántico."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Color romántico: diminuido de paso",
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
          },
          "caption": "<b>Mi menor–Do–Re♯disminuido–Mi menor.</b> El acorde disminuido Re♯–Fa♯–La–Do actúa como dominante sin fundamental de Mi menor (sensible Re♯). Llega desde Do por cromatismo y resuelve en la tónica: una pequeña puerta de color romántico."
        },
        {
          "type": "list",
          "h": "Recursos para componer",
          "ordered": false,
          "items": [
            "Empieza por una <strong>melodía cantable</strong> de cuatro u ocho compases, con un punto culminante claro.",
            "Elige una <strong>célula de acompañamiento</strong> (arpegio ascendente, quebrado, acordes en contratiempo) y mantenla con variantes.",
            "Añade <strong>color</strong>: un IV menor, un VI rebajado, una dominante secundaria o un disminuido de paso.",
            "Trabaja el <strong>contraste</strong>: cambio de modo (mayor a menor), de registro, de textura o de dinámica.",
            "Cuida la <strong>resolución</strong> de cada cromatismo: sensible arriba, séptima o alteración descendente abajo."
          ]
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "La melodía y el acompañamiento respiran juntos",
          "html": "<p>En el romanticismo temprano, el arpegio no es un simple fondo: su <strong>dibujo rítmico</strong> y su registro sostienen la tensión de la melodía. Si la melodía se mueve en negras, el arpegio puede fluir en corcheas; si la melodía se detiene, el arpegio puede respirar o cambiar de color armónico.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Sor</strong> y <strong>Tárrega</strong> muestran el preludio y la romanza en la guitarra; <strong>De la Motte</strong> estudia la correspondencia de tercera y la transformación cromática en Schubert y Schumann; <strong>Piston (caps. 16–17)</strong> sistematiza las dominantes secundarias y los acordes alterados.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Construir un color romántico",
          "prompt": "En Do mayor, escribe una progresión de cuatro acordes que incluya un IV menor y resuelva en la tónica.",
          "hint": "C–F–Fm–C (I–IV–iv–I).",
          "solution": "<p><strong>Do–Fa–Fa menor–Do</strong> (I–IV–iv–I). El Fa menor (Fa–La♭–Do) aporta el color prestado del modo menor; solo cambia La por La♭ en una voz interna y resuelve en Do.</p>"
        },
        {
          "title": "Disminuido de paso",
          "prompt": "En Mi menor, ¿qué acorde disminuido puede conducir de Do mayor a Mi menor?",
          "hint": "Re♯ disminuido (Re♯–Fa♯–La–Do).",
          "solution": "<p><strong>Re♯ disminuido (Re♯–Fa♯–La–Do)</strong> actúa como vii°7 de Mi menor: el Re♯ es sensible de Mi y el Do puede bajar a Si o resolver a la tónica. Conecta Do mayor con Mi menor por cromatismo.</p>"
        },
        {
          "title": "Escribir un arpegio",
          "prompt": "Escribe el arpegio de La menor (La3–Mi4–La4–Do5–Mi5–Do5–La4–Mi4) en corcheas en 4/4.",
          "hint": "Ocho corcheas forman un compás de 4/4.",
          "solution": "<p>Las ocho corcheas <strong>La3–Mi4–La4–Do5–Mi5–Do5–La4–Mi4</strong> llenan un compás de 4/4 (ocho × 0,5 = 4 tiempos). El pulgar toca La3 y los dedos i–m–a el resto; la mano izquierda mantiene la forma de La menor.</p>"
        }
      ],
      "quiz": [
        {
          "q": "Una relación de tercera en armonía romántica consiste en…",
          "options": [
            "Relacionar acordes por quintas",
            "Relacionar acordes cuyas fundamentales distan una tercera",
            "Usar solo acordes de tres notas",
            "Tocar en 3/4"
          ],
          "answer": 1,
          "explain": "La correspondencia de tercera relaciona acordes o tonalidades por intervalos de tercera (Do–La♭, Do–Mi)."
        },
        {
          "q": "El acorde Re♯–Fa♯–La–Do en Mi menor funciona como…",
          "options": [
            "Tónica",
            "Dominante sin fundamental (vii°7)",
            "Subdominante",
            "Relativa mayor"
          ],
          "answer": 1,
          "explain": "Es un acorde disminuido sobre la sensible (vii°7) que resuelve en Mi menor."
        },
        {
          "q": "El acompañamiento arpegiado del primer romanticismo sirve para…",
          "options": [
            "Sostener la armonía y dar movimiento expresivo",
            "Sustituir la melodía",
            "Evitar las cadencias",
            "Cambiar de instrumento"
          ],
          "answer": 0,
          "explain": "El arpegio mantiene la armonía y crea una corriente expresiva bajo la melodía."
        }
      ],
      "takeaways": [
        "El primer romanticismo enriquece la armonía con dominantes secundarias, disminuidos, préstamos modales y relaciones de tercera.",
        "La melodía lírica y el acompañamiento arpegiado son su textura característica.",
        "El color se consigue por cromatismo y cambio de modo, siempre con resolución cuidada.",
        "La guitarra encuentra en el preludio, la romanza y el nocturno sus formas naturales."
      ]
    },
    {
      "id": "m25l5",
      "title": "Romanticismo tardío y nacionalismo: Tárrega, la guitarra española e impresionismo",
      "subtitle": "Sextas aumentadas, modulaciones enarmónicas, color español, rasgueado, armónicos y tremolo.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Tárrega, obras y estudios",
        "De la Motte, Armonía (Wagner, Liszt, Debussy)",
        "Brouwer, escritos",
        "Alirio Díaz, Ensayos"
      ],
      "objectives": [
        "Reconocer recursos del romanticismo tardío: sextas aumentadas, modulaciones enarmónicas y cromatismo.",
        "Escribir una progresión con una sexta aumentada que resuelva en la dominante.",
        "Integrar color nacional español (frigio, cadencia andaluza) y recursos de la guitarra.",
        "Componer un breve preludio tardorromántico o español para guitarra."
      ],
      "intro": "En las últimas décadas del siglo XIX la tonalidad se expande hasta sus límites: sextas aumentadas, acordes alterados, modulaciones enarmónicas y un cromatismo expresivo que anuncia a Wagner y a los impresionistas. Al mismo tiempo, la guitarra se convierte en emblema de lo español: Tárrega, y después los guitarristas del siglo XX, recogen el color andaluz y lo llevan al concierto. Este taller enseña a componer con esa tensión entre cromatismo y color.",
      "sections": [
        {
          "type": "text",
          "h": "La armonía tardorromántica",
          "html": "<p>El romanticismo tardío lleva al extremo los recursos del primero: <strong>sextas aumentadas</strong>, <strong>dominantes alteradas</strong>, <strong>acordes de séptima disminuida</strong> y <strong>modulaciones enarmónicas</strong>. La tonalidad sigue siendo el marco, pero se vuelve fluida: los acordes pueden cambiar de función según su escritura (una sexta alemana es también una séptima de dominante) y las relaciones de tercera amplían el espacio.</p><ul><li>La <strong>sexta aumentada</strong> (italiana, francesa o alemana) se expande hacia la octava de la dominante.</li><li>La <strong>modulación enarmónica</strong> reinterpreta un mismo sonido en otra tonalidad.</li><li>El <strong>cromatismo</strong> afecta a voces internas y al bajo, no solo a la melodía.</li><li>El <strong>color español</strong> aporta el modo frigio, la cadencia andaluza y giros modales.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Sexta aumentada alemana en La menor",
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
          },
          "caption": "<b>La menor–Fa–La–Do–Re♯ → Mi → La menor.</b> La sexta aumentada alemana en La menor es Fa–La–Do–Re♯: el Fa baja a Mi y el Re♯ sube a Mi, expandiéndose hacia la octava de Mi. En la guitarra, la disposición exacta varía según la posición y las cuerdas disponibles; lo esencial es oír la expansión Fa↓Mi y Re♯↑Mi."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Color español: i–VII–VI–V en La menor",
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
          "caption": "<b>La–Sol–Fa–Mi.</b> La cadencia andaluza aporta un color modal y español inmediato. En una pieza tardorromántica puede enmarcarse entre secciones cromáticas o combinarse con una melodía ornamentada y un acompañamiento de arpegios o rasgueos."
        },
        {
          "type": "list",
          "h": "Del color a la forma",
          "ordered": false,
          "items": [
            "Elige un <strong>centro tonal</strong> y un <strong>color</strong> (modal, español, cromático) para la sección principal.",
            "Diseña un <strong>contraste</strong>: una sección en la relativa o en la mediante, o un episodio con otra textura.",
            "Usa la <strong>sexta aumentada</strong> o la séptima disminuida como puerta hacia la dominante.",
            "Reserva los <strong>recursos de guitarra</strong> (tremolo, armónicos, rasgueado) para momentos climáticos.",
            "Revisa que cada cromatismo resuelva en la misma voz y con dirección clara."
          ]
        },
        {
          "type": "note",
          "tone": "ojo",
          "title": "El cromatismo pide dirección",
          "html": "<p>En el romanticismo tardío es fácil acumular alteraciones sin dirección. Cada nota cromática debe tener una <strong>tendencia</strong>: la sensible sube, la séptima baja, la sexta aumentada se expande. Si una alteración no resuelve ni pertenece a un acorde con función clara, pregunta si realmente aporta o solo oscurece.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Tárrega</strong> es el gran modelo guitarrístico del tránsito del romanticismo a la modernidad; <strong>De la Motte</strong> estudia a Wagner, Liszt y Debussy y las sextas aumentadas; <strong>Brouwer</strong> y <strong>Alirio Díaz</strong> iluminan la relación entre guitarra, nacionalismo y siglo XX.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Construir una sexta alemana",
          "prompt": "En Do mayor, escribe una sexta aumentada alemana y su resolución en el V.",
          "hint": "La♭–Do–Mi♭–Fa♯ → Sol (con Si y Re).",
          "solution": "<p><strong>La♭–Do–Mi♭–Fa♯</strong> es la sexta alemana de Do mayor: La♭ baja a Sol y Fa♯ sube a Sol, mientras Do y Mi♭ se mueven a Si y Re (o se mantienen/resuelven según la disposición). El acorde de llegada es <strong>Sol mayor</strong> (V).</p>"
        },
        {
          "title": "Reinterpretar enarmónicamente",
          "prompt": "La sonoridad La♭–Do–Mi♭–Fa♯ se reescribe con Sol♭. ¿Qué acorde resulta y a qué tonalidad conduce?",
          "hint": "La♭–Do–Mi♭–Sol♭ = La♭7, dominante de Re♭ mayor.",
          "solution": "<p>Al reescribir Fa♯ como <strong>Sol♭</strong>, el acorde es <strong>La♭7</strong> (La♭–Do–Mi♭–Sol♭), séptima de dominante de <strong>Re♭ mayor</strong>. La misma sonoridad cambia de función por enarmonía.</p>"
        },
        {
          "title": "Escribir un preludio español",
          "prompt": "Propón un esquema de ocho compases en Mi menor con una sección española (cadencia andaluza) y una vuelta a la tónica.",
          "hint": "Por ejemplo: i–VII–VI–V7–i con un contraste en Sol mayor.",
          "solution": "<p>Una propuesta: <strong>Mi menor–Re mayor–Do mayor–Si mayor–Mi menor</strong> (cadencia andaluza transportada, con Re♯ en el V) y una segunda parte que contraste en <strong>Sol mayor</strong> antes de volver a Mi menor. Reserva el Mi mayor final para el cierre.</p>"
        }
      ],
      "quiz": [
        {
          "q": "La sexta aumentada alemana en Do mayor es…",
          "options": [
            "La♭–Do–Fa♯",
            "La♭–Do–Mi♭–Fa♯",
            "La♭–Do–Re–Fa♯",
            "Sol–Si–Re–Fa"
          ],
          "answer": 1,
          "explain": "La alemana añade la tercera del modo (Mi♭) a la italiana: La♭–Do–Mi♭–Fa♯."
        },
        {
          "q": "La cadencia andaluza i–VII–VI–V en La menor es…",
          "options": [
            "La menor–Sol–Fa–Mi",
            "La menor–Re menor–Mi7–La menor",
            "La menor–Do–Sol–La",
            "La menor–Fa–Sol–Mi"
          ],
          "answer": 0,
          "explain": "Desciende por grados: La menor–Sol mayor–Fa mayor–Mi mayor."
        },
        {
          "q": "Reescribir La♭–Do–Mi♭–Fa♯ como La♭–Do–Mi♭–Sol♭ convierte el acorde en…",
          "options": [
            "Una sexta italiana",
            "Una séptima de dominante de Re♭",
            "Un acorde napolitano",
            "Una tríada de Re♭"
          ],
          "answer": 1,
          "explain": "La♭–Do–Mi♭–Sol♭ es La♭7, dominante de Re♭ mayor."
        }
      ],
      "takeaways": [
        "El romanticismo tardío usa sextas aumentadas, alteraciones y modulaciones enarmónicas.",
        "La sexta alemana se expande hacia la octava del V; su reescritura enarmónica abre otras tonalidades.",
        "El nacionalismo español aporta modo frigio, cadencia andaluza y recursos como rasgueado, tremolo y armónicos.",
        "Cada cromatismo debe resolverse con dirección clara; el color no sustituye la conducción."
      ]
    },
    {
      "id": "m25l6",
      "title": "El siglo XX y Leo Brouwer: anacrusa, ostinato y nuevas texturas",
      "subtitle": "Ritmo, silencio, capas, cuartas, técnicas extendidas y composición contemporánea para guitarra.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Brouwer, obras y escritos sobre la guitarra",
        "Schoenberg, Tratado de armonía",
        "De la Motte, Armonía (siglo XX)",
        "Piston, Armonía, caps. 29–32"
      ],
      "objectives": [
        "Reconocer recursos compositivos del siglo XX en la guitarra: anacrusa, silencio, ostinato, capas y cuartas.",
        "Escribir un pasaje con ostinato y una melodía que se transforma.",
        "Integrar ritmos sincopados y hemiolas en una textura guitarrística.",
        "Valorar la notación y la playabilidad de las técnicas extendidas."
      ],
      "intro": "El siglo XX abre la guitarra a territorios nuevos: el ruido, el silencio, el timbre, el ritmo y la forma abierta. Leo Brouwer, desde Cuba, sintetiza la herencia clásica con la experimentación contemporánea y con los ritmos afrocubanos. Componer hoy para guitarra exige conocer esos recursos y saber integrarlos con oficio, sin convertirlos en un catálogo de efectos.",
      "sections": [
        {
          "type": "text",
          "h": "La lección de Brouwer",
          "html": "<p>Para <strong>Leo Brouwer (1939)</strong>, la composición para guitarra parte de la <strong>anacrusa</strong>, del <strong>silencio</strong> y de la <strong>célula</strong> que se transforma. Su música explora el ritmo afrocubano (son, guajira, rumba), el ostinato, las texturas por capas, los acordes por cuartas y las técnicas extendidas. La forma no sigue necesariamente el esquema clásico de frases simétricas: puede ser una sucesión de <strong>microformas</strong> o un proceso de transformación gradual.</p><ul><li>El <strong>silencio</strong> es material: articula, crea expectativa y define la forma.</li><li>El <strong>ostinato</strong> (rítmico, melódico o armónico) genera continuidad y permite superponer capas.</li><li>Las <strong>cuartas</strong> y las cuerdas al aire crean sonoridades abiertas y modales.</li><li>Los <strong>ritmos cubanos</strong> aportan síncopas, contratiempos y desplazamientos del acento.</li><li>La <strong>técnica extendida</strong> (armónicos, percusión, cuerdas apagadas, tapping) amplía el timbre.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Ostinato y respuesta en 4/4",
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
          },
          "caption": "<b>La–Do–Si–La (silencio) | Mi–Re–Do–Si–La.</b> La primera célula actúa como ostinato; la segunda es una respuesta que amplía el ámbito y aterriza en La. El silencio de dos tiempos separa las capas y da espacio a la resonancia."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Cuartas y cuerdas al aire: A–D–G–C / E–A–D–G",
          "staff": {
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
          },
          "caption": "<b>La–Re–Sol–Do / Mi–La–Re–Sol / La–Re–Sol–Do.</b> Dos sonoridades por cuartas se alternan: una con notas pisadas y otra con cuerdas al aire. No hay función tonal ni cadencia; la forma nace de la alternancia y de la resonancia."
        },
        {
          "type": "list",
          "h": "Recursos del taller",
          "ordered": false,
          "items": [
            "Elige un <strong>ostinato</strong> de dos o cuatro notas y una <strong>duración</strong> (un compás, dos, cuatro); constrúyelo con cuerdas al aire siempre que sea posible.",
            "Superpón una <strong>melodía</strong> que entre en anacrusa o en contratiempo y que transforme su ritmo o su registro.",
            "Prueba <strong>compases de 3+3+2</strong> o cambios de acento para acercarte a los ritmos cubanos sin imitar un género.",
            "Usa el <strong>silencio</strong> como parte de la frase: no llenes todos los tiempos.",
            "Anota con precisión las <strong>técnicas extendidas</strong> (dónde se percute, con qué dedo, cuánto dura el apagado) para que otro intérprete pueda realizarlas."
          ]
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "La libertad necesita notación precisa",
          "html": "<p>Cuanto más libre es el lenguaje (ruido, silencio, técnicas extendidas, forma abierta), más precisa debe ser la <strong>notación</strong>. Indica siempre qué cuerda, qué dedo, qué efecto y cuánto dura. Una obra contemporánea mal notada no es libre: es ambigua.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Brouwer</strong> es la referencia directa: su obra y sus escritos sobre la guitarra, la anacrusa, el silencio y la creación contemporánea. <strong>Schoenberg</strong> (Tratado) y <strong>De la Motte</strong> aportan el marco de la armonía del siglo XX; <strong>Piston (caps. 29–32)</strong> completa la visión de la armonía moderna.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Escribir un ostinato",
          "prompt": "Escribe un ostinato de cuatro notas en 4/4 que use cuerdas al aire y una nota pisada.",
          "hint": "Por ejemplo: Mi4–La4–Re5–Sol4 en corcheas, repetido.",
          "solution": "<p>Un ejemplo: <strong>Mi4–La4–Re5–Sol4</strong> en corcheas, repetido cada compás. Usa cuerdas al aire (Mi, La, Re, Sol) y una nota pisada para evitar la monotonía; si todas las notas son al aire, el ostinato suena a pedal y pierde movimiento. Ajusta las octavas y las cuerdas según la comodidad de la mano.</p>"
        },
        {
          "title": "Anacrusa y silencio",
          "prompt": "¿Qué efecto produce comenzar una pieza con una anacrusa de dos corcheas y un silencio antes del primer tiempo fuerte?",
          "hint": "Sensación de impulso y de música que ya estaba en marcha.",
          "solution": "<p>La anacrusa crea un <strong>impulso hacia el tiempo fuerte</strong> y sugiere que la música viene de antes; el silencio previo aumenta la expectativa y hace que el primer tiempo fuerte llegue con más presencia.</p>"
        },
        {
          "title": "Playabilidad",
          "prompt": "¿Qué debes comprobar antes de escribir un acorde de cuatro notas con una cejilla y una extensión de cuatro trastes?",
          "hint": "Que la mano pueda alcanzarlo, que las cuerdas al aire o el bajo no se apaguen y que el cambio al acorde siguiente sea posible.",
          "solution": "<p>Comprueba la <strong>extensión</strong> real de la mano izquierda, que la cejilla no apague cuerdas que deben sonar al aire, que el bajo quede libre para el pulgar y que el paso al acorde siguiente no exija un salto inabordable. Si el acorde es imposible, redistribuye las notas o cambia la inversión.</p>"
        }
      ],
      "quiz": [
        {
          "q": "En la música de Brouwer, la anacrusa es…",
          "options": [
            "Un silencio final",
            "El impulso inicial que genera el material",
            "Un tipo de acorde por cuartas",
            "Una técnica de mano derecha"
          ],
          "answer": 1,
          "explain": "Brouwer convierte la anacrusa en célula generadora de la forma y del ritmo."
        },
        {
          "q": "Una textura por capas consiste en…",
          "options": [
            "Superponer ostinato, melodía y silencio con relaciones flexibles",
            "Tocar solo acordes en bloque",
            "Seguir siempre la forma sonata",
            "Usar únicamente arpegios"
          ],
          "answer": 0,
          "explain": "Las capas (ostinato, melodía, resonancias, silencios) se superponen y transforman por separado."
        },
        {
          "q": "Las técnicas extendidas en la guitarra…",
          "options": [
            "Sustituyen la notación precisa",
            "Amplían el timbre y deben anotarse con precisión",
            "Solo sirven para la música barroca",
            "Eliminan el ritmo"
          ],
          "answer": 1,
          "explain": "Amplían el vocabulario tímbrico y exigen indicaciones precisas de ejecución."
        }
      ],
      "takeaways": [
        "Brouwer integra anacrusa, silencio, ostinato, cuartas, ritmos cubanos y técnicas extendidas.",
        "La forma puede nacer de capas y transformaciones, no solo de frases simétricas.",
        "La alternancia de cuartas y cuerdas al aire crea sonoridades abiertas sin función tonal.",
        "La libertad contemporánea exige una notación y una digitación muy precisas."
      ]
    },
    {
      "id": "m25l7",
      "title": "Planificar una obra: forma, tonalidad, textura y digitación",
      "subtitle": "Arquitectura formal, plan tonal, transformación de motivos, clímax y escritura idiomática.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Schoenberg, Fundamentos de la composición musical",
        "Piston, Armonía",
        "Sor, Méthode complète",
        "Brouwer, escritos"
      ],
      "objectives": [
        "Diseñar un plan formal y tonal para una obra de 24 a 32 compases.",
        "Aplicar transformaciones motívicas (inversión, secuencia, aumento, fragmentación).",
        "Equilibrar textura, ritmo, dinámica y registro a lo largo de la obra.",
        "Elaborar una partitura legible con digitación y posiciones."
      ],
      "intro": "Una obra no se sostiene solo con ideas aisladas: necesita arquitectura. Este taller enseña a planificar antes de escribir notas: elegir forma y estilo, distribuir las secciones, decidir el viaje tonal, desarrollar los motivos, graduar la tensión y preparar la digitación. Es el puente entre el taller de estilos y el proyecto final.",
      "sections": [
        {
          "type": "text",
          "h": "Forma y plan tonal",
          "html": "<p>Antes de escribir compases, dibuja un <strong>mapa</strong> de la obra. Las formas más manejables para una pieza de 24–32 compases son:</p><ul><li><strong>Binaria (A–B):</strong> dos secciones contrastantes; A suele cerrar en otra tonalidad y B regresa.</li><li><strong>Ternaria (A–B–A'):</strong> A y su reexposición variada enmarcan un episodio contrastante.</li><li><strong>Tema con variaciones:</strong> una estructura armónica fija y varias texturas.</li><li><strong>Microformas enlazadas:</strong> células breves que se transforman, al estilo de Brouwer.</li></ul><p>En el plan tonal decide la tonalidad de partida, las regiones que visitarás (dominante, relativa, mediante), el momento del clímax y la cadencia final.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Plan de una forma ternaria en La menor",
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
          },
          "caption": "<b>A: La menor–Re menor–Mi7 | B: Do mayor–Sol mayor–Mi7.</b> La sección A presenta y cierra la tónica; la B explora la relativa mayor (Do) y prepara el regreso con el V7. En la reexposición A' se puede variar la textura o el registro."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Motivo e inversión en 4/4",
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
          },
          "caption": "<b>La–Do–Si–La | La–Fa–Sol–La.</b> El primer compás es el motivo (sube una tercera menor y baja por grados). El segundo invierte los intervalos (baja una tercera mayor y sube por grados). La inversión conserva el ritmo y crea una respuesta reconocible."
        },
        {
          "type": "list",
          "h": "Desarrollar y graduar la tensión",
          "ordered": false,
          "items": [
            "<strong>Motivo:</strong> preséntalo claro al inicio; no lo adornes demasiado pronto.",
            "<strong>Transformaciones:</strong> repetición, secuencia, inversión, aumento rítmico, fragmentación, cambio de modo.",
            "<strong>Clímax:</strong> llega una sola vez, hacia los dos tercios de la obra; prepáralo con ascenso de registro, densidad o armonía.",
            "<strong>Textura:</strong> alterna arpegio, bloque, campanella, silencios; evita la uniformidad.",
            "<strong>Ritmo armónico:</strong> más lento al inicio, más activo cerca del clímax, estable en la coda."
          ]
        },
        {
          "type": "note",
          "tone": "tip",
          "title": "Planifica la digitación",
          "html": "<p>Una obra para guitarra se escribe también con la mano izquierda en la mente. Anota las <strong>posiciones</strong> (I, II, V, VII…), las cuerdas cuando haya ambigüedad y los dedos en los pasajes difíciles. Si un acorde o un salto es imposible, cambia la inversión o el registro <strong>antes</strong> de encariñarte con la idea.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Schoenberg (Fundamentos)</strong> ofrece el método de motivo, transformación y arquitectura formal; <strong>Piston</strong> aporta la armonía y la conducción; <strong>Sor</strong> y <strong>Brouwer</strong> muestran cómo pensar con y para la guitarra.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Diseñar un plan ternario",
          "prompt": "Planifica una forma A–B–A' de 24 compases en Sol mayor: indica tonalidad y cadencia de cada sección.",
          "hint": "A: Sol → Re (V); B: Mi menor o Do mayor → Re7; A': Sol.",
          "solution": "<p>Una propuesta: <strong>A</strong> (8 compases) de Sol mayor a Re mayor (I–V); <strong>B</strong> (8 compases) en Mi menor o Do mayor, con cadencia en Re7 (dominante); <strong>A'</strong> (8 compases) reexposición variada en Sol mayor con cadencia final.</p>"
        },
        {
          "title": "Invertir un motivo",
          "prompt": "Invierte el motivo Do–Re–Mi–Do (2.ª mayor ascendente, 2.ª mayor ascendente, 3.ª mayor descendente).",
          "hint": "Inversión: Do–Si♭–La♭–Do (2.ª mayor descendente, 2.ª mayor descendente, 3.ª mayor ascendente).",
          "solution": "<p>El motivo <strong>Do–Re–Mi–Do</strong> sube dos segundas mayores y baja una tercera mayor. Al invertir las direcciones queda <strong>Do–Si♭–La♭–Do</strong>: baja una 2.ª mayor (Do→Si♭), baja otra 2.ª mayor (Si♭→La♭) y sube una 3.ª mayor (La♭→Do). Conserva el ritmo y cambia el color a menor.</p>"
        },
        {
          "title": "Mapa de tensión",
          "prompt": "¿En qué momento de una obra de 32 compases colocarías el clímax y por qué?",
          "hint": "Hacia los compases 20–24, es decir, en los dos tercios.",
          "solution": "<p>En los <strong>dos tercios</strong> (compases 20–24) para que haya tiempo de prepararlo y de resolverlo. Un clímax demasiado temprano deja la obra sin dirección; demasiado tarde no permite un descenso convincente.</p>"
        }
      ],
      "quiz": [
        {
          "q": "La forma A–B–A' se llama…",
          "options": [
            "Binaria",
            "Ternaria",
            "Rondó",
            "Tema con variaciones"
          ],
          "answer": 1,
          "explain": "La forma ternaria consta de una sección A, un episodio B y una reexposición A'."
        },
        {
          "q": "Invertir un motivo significa…",
          "options": [
            "Transportarlo una quinta",
            "Cambiar la dirección de sus intervalos",
            "Aumentar su ritmo al doble",
            "Tocarlo en acordes"
          ],
          "answer": 1,
          "explain": "La inversión cambia la dirección de cada intervalo manteniendo su estructura."
        },
        {
          "q": "El clímax de una obra breve suele colocarse…",
          "options": [
            "En el primer compás",
            "Hacia los dos tercios",
            "En el último compás",
            "En la anacrusa"
          ],
          "answer": 1,
          "explain": "Hacia los dos tercios hay tiempo para prepararlo y para resolverlo."
        }
      ],
      "takeaways": [
        "Antes de escribir notas, diseña un mapa formal y tonal de la obra.",
        "Binaria, ternaria, tema con variaciones y microformas son formas manejables para 24–32 compases.",
        "Los motivos se desarrollan por repetición, secuencia, inversión, aumento o fragmentación.",
        "La digitación, las posiciones y el clímax se planifican junto con la armonía y la textura."
      ]
    },
    {
      "id": "m25l8",
      "title": "Taller final: escribe, toca y revisa tu estudio",
      "subtitle": "Del boceto a la partitura definitiva: composición, digitación, interpretación, grabación y autoevaluación.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Sor, Méthode complète",
        "Aguado, Método completo",
        "Brouwer, escritos",
        "Schoenberg, Fundamentos"
      ],
      "objectives": [
        "Completar una obra original para guitarra con partitura, digitación y grabación.",
        "Aplicar una rúbrica de evaluación a la propia composición.",
        "Revisar la conducción de voces, la digitación y la forma de la obra.",
        "Reflexionar sobre el proceso creativo y el estilo elegido."
      ],
      "intro": "Último taller del itinerario de guitarra. Aquí se reúne todo: el instrumento, la armonía, los estilos y la composición. El objetivo es que termines una obra propia —aunque sea breve— con partitura legible, digitación cuidada, grabación y una autoevaluación honesta. Componer es también escuchar, corregir y volver a tocar.",
      "sections": [
        {
          "type": "text",
          "h": "Fases del proyecto final",
          "html": "<ol><li><strong>Boceto:</strong> célula, motivo, esquema armónico y forma elegida.</li><li><strong>Plan:</strong> mapa formal y tonal, textura por secciones, digitación general.</li><li><strong>Borrador:</strong> escribe la obra con notas, ritmo, dinámica y digitación básica.</li><li><strong>Revisión armónica:</strong> comprueba funciones, cadencias, resoluciones y posibles errores de conducción.</li><li><strong>Revisión guitarrística:</strong> toca despacio; ajusta posiciones, cuerdas, extensiones y saltos.</li><li><strong>Interpretación y grabación:</strong> graba al menos una versión completa y escúchala con oído crítico.</li><li><strong>Autoevaluación:</strong> aplica la rúbrica y anota qué cambiarías en una segunda versión.</li></ol>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Esquema de partida para un estudio en La menor",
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
          },
          "caption": "<b>i–iv–V7–i | VI–V7.</b> Esquema orientativo para un estudio de 24 compases: la sección A afirma la tónica y la B aporta contraste con el VI antes de preparar el regreso. Sobre este plan puedes escribir una melodía, arpegios, variaciones de textura y una coda."
        },
        {
          "type": "example",
          "n": "2",
          "title": "Modelo de estudio: A (i–iv–V7–i) y variante de textura",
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
          },
          "caption": "<b>La–Do–Si–La | arpegio La–Do–Mi–Do–La–Mi–Do–La.</b> El primer compás presenta la melodía; el segundo la convierte en arpegio. La misma armonía de La menor admite texturas distintas: esta es la idea de la variación aplicada al taller final."
        },
        {
          "type": "list",
          "h": "Rúbrica de autoevaluación",
          "ordered": false,
          "items": [
            "<strong>Idea y motivo (20 %):</strong> ¿se reconoce una célula/motivo? ¿Se transforma con lógica?",
            "<strong>Armonía y conducción (20 %):</strong> ¿las funciones son claras? ¿Las sensibles y séptimas resuelven? ¿Hay paralelas evitables?",
            "<strong>Idiomatismo y digitación (20 %):</strong> ¿la escritura es realmente para guitarra? ¿Las posiciones y digitaciones son cómodas y están indicadas?",
            "<strong>Forma y equilibrio (20 %):</strong> ¿hay secciones contrastantes, un clímax y un cierre convincente?",
            "<strong>Expresión e interpretación (10 %):</strong> ¿la dinámica, el tempo y el carácter están claros y bien ejecutados?",
            "<strong>Partitura y presentación (10 %):</strong> ¿la notación es legible, con compases, digitación y marcas necesarias?"
          ]
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Termina, luego mejora",
          "html": "<p>Un proyecto creativo puede no acabar nunca si buscas la perfección. Pon una <strong>fecha de cierre</strong>, termina una versión completa —aunque tenga imperfecciones—, grábala y evalúala. La segunda versión, informada por la escucha, suele ser mucho mejor que una primera versión eternamente aplazada.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Sor</strong> y <strong>Aguado</strong> enseñan el oficio de escribir para guitarra; <strong>Brouwer</strong> abre la puerta a la creación contemporánea; <strong>Schoenberg (Fundamentos)</strong> aporta el método compositivo. La obra que escribas será tu propia fuente: anota tus decisiones y lo que aprendiste.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Plan de 24 compases",
          "prompt": "Diseña el plan formal de tu proyecto: secciones, compases, tonalidades y cadencias.",
          "hint": "Ejemplo: A 1–8 (La menor, cadencia en V), B 9–16 (Do mayor), A' 17–24 (variación y cadencia en La menor).",
          "solution": "<p>Un plan posible: <strong>A</strong> compases 1–8, La menor, cadencia en Mi7 (V); <strong>B</strong> compases 9–16, Do mayor o Fa mayor, contraste de textura; <strong>A'</strong> compases 17–24, reexposición variada con cadencia final en La menor. Ajusta las tonalidades según el estilo elegido.</p>"
        },
        {
          "title": "Revisar la digitación",
          "prompt": "Toca tu borrador muy lento y marca tres posiciones o cambios que resulten incómodos. ¿Qué puedes cambiar?",
          "hint": "Inversión, cuerda, octava, cejilla o simplificación de la textura.",
          "solution": "<p>Prueba a cambiar la <strong>inversión</strong> del acorde, tocar una nota en otra <strong>cuerda</strong>, bajar o subir una <strong>octava</strong>, usar <strong>cejilla</strong> o simplificar la textura (menos notas simultáneas). Una obra bien escrita para guitarra suele poder tocarse con menos esfuerzo del que parece.</p>"
        },
        {
          "title": "Autoevaluación",
          "prompt": "Escucha tu grabación y asigna una puntuación del 1 al 5 a cada criterio de la rúbrica. ¿Cuál es tu prioridad de mejora?",
          "hint": "Sé honesto; elige un solo punto débil para la segunda versión.",
          "solution": "<p>Por ejemplo: si la armonía está clara pero la <strong>forma</strong> se dispersa, prioriza reestructurar las secciones y el clímax; si la idea es buena pero la <strong>digitación</strong> es incómoda, revisa posiciones antes de añadir notas. Mejora un aspecto cada vez.</p>"
        }
      ],
      "quiz": [
        {
          "q": "El primer paso del proyecto final es…",
          "options": [
            "Grabar la versión definitiva",
            "El boceto: célula, motivo, esquema y forma",
            "Imprimir la partitura",
            "Elegir el título"
          ],
          "answer": 1,
          "explain": "El proyecto comienza con un boceto de la idea, el esquema armónico y la forma."
        },
        {
          "q": "En la revisión guitarrística de una obra propia conviene…",
          "options": [
            "Tocarla muy rápido",
            "Tocar despacio y ajustar posiciones, cuerdas y extensiones",
            "Cambiar todas las notas",
            "Eliminar la digitación"
          ],
          "answer": 1,
          "explain": "La revisión guitarrística se hace despacio, comprobando la comodidad y la resonancia."
        },
        {
          "q": "Una rúbrica de autoevaluación sirve para…",
          "options": [
            "Sustituir la composición",
            "Valorar de forma ordenada los distintos aspectos de la obra",
            "Medir la velocidad de la mano",
            "Corregir la afinación de la guitarra"
          ],
          "answer": 1,
          "explain": "La rúbrica divide la evaluación en criterios (idea, armonía, idiomatismo, forma, expresión, partitura)."
        }
      ],
      "takeaways": [
        "El proyecto final integra idea, armonía, estilo, digitación e interpretación.",
        "El proceso incluye boceto, plan, borrador, revisión armónica y guitarrística, grabación y autoevaluación.",
        "La rúbrica permite valorar la obra con criterios claros y elegir una prioridad de mejora.",
        "Terminar una versión completa y escucharla críticamente es el mejor camino para mejorar."
      ]
    }
  ]
});
