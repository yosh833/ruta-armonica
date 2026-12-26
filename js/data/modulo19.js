/* Módulo 17 · La forma clásica: teoría de las funciones formales (Caplin) (William E. Caplin, Classical Form) */
(function () {
  "use strict";

  window.COURSE_MODULES = window.COURSE_MODULES || [];
  window.COURSE_MODULES.push(
{
  "id": "m19",
  "number": 17,
  "title": "La forma clásica: teoría de las funciones formales (Caplin)",
  "color": "#6b4a86",
  "tagline": "La teoría de las funciones formales de William E. Caplin: frase sentencial, período, híbridos, temas compuestos, pequeño ternario y binario, regiones sueltas, desarrollo, recapitulación, coda y formas de movimiento completo en Haydn, Mozart y Beethoven.",
  "description": "Módulo dedicado a Classical Form: A Theory of Formal Functions for the Instrumental Music of Haydn, Mozart, and Beethoven, de William E. Caplin (Oxford University Press, 1998). Amplía la teoría de la forma con una distinción precisa entre función formal y estructura de agrupación; estudia los fundamentos armónicos de la función formal (prolongación, progresión, progresión cadencial, cadencias y ritmo armónico); la frase sentencial y el período; los cuatro temas híbridos y los temas compuestos de dieciséis compases; el pequeño ternario y el pequeño binario; las técnicas de aflojamiento, el tema subordinado, la transición y la sección de cierre; el desarrollo (pre-core, core, retransición), la recapitulación y la coda; y las formas de movimiento completo: sonata, movimiento lento, ternario amplio, sonata sin desarrollo, variaciones, minueto/trío, rondó y concierto. Se apoya en ejemplos esquemáticos propios en gran pentagrama.",
  "sourceIds": [
    "caplin",
    "kuhn",
    "sch_fund",
    "formas"
  ],
  "sources": [
    "Caplin, Classical Form (Oxford, 1998), caps. 1–17 y glosario",
    "Kühn, Tratado de la forma musical (cap. A–C y F)",
    "Schoenberg, Fundamentos de la composición musical",
    "Zamacois, Curso de formas musicales (sonata y formas afines)"
  ],
  "project": "Elige el primer movimiento de una sonata, un cuarteto o una sinfonía de Haydn, Mozart o Beethoven (por ejemplo, Mozart, Sonata K. 545, i; Haydn, Cuarteto op. 76/2, i; Beethoven, Sinfonía n.º 5, i) y haz un análisis funcional completo: (1) delimita la exposición, el desarrollo y la recapitulación; (2) identifica el tema principal y clasifícalo (sentence, período, híbrido, pequeño ternario o binario); (3) localiza la transición, el tema subordinado y la sección de cierre, con sus tonalidades y cadencias; (4) describe el pre-core, el core y la retransición del desarrollo; (5) señala cómo se ajusta el tema subordinado en la recapitulación y qué hace la coda si existe. Acompaña el análisis con un mapa tonal y una grabación de referencia.",
  "lessons": [
    {
      "id": "m19l1",
      "title": "La forma como función: una nueva Formenlehre",
      "subtitle": "Por qué Caplin propone hablar de funciones formales y no solo de esquemas; función frente a agrupación; niveles y procesos.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Caplin, Classical Form (introducción y cap. 1)",
        "Kühn, Tratado de la forma musical (cap. A)",
        "Schoenberg, Fundamentos de la composición musical"
      ],
      "objectives": [
        "Explicar qué critica Caplin de la Formenlehre tradicional y qué propone en su lugar.",
        "Distinguir la función formal de la estructura de agrupación (grouping structure).",
        "Reconocer las funciones iniciales, mediales, concluyentes y de enmarcado.",
        "Situar la música de Haydn, Mozart y Beethoven como campo de la teoría."
      ],
      "intro": "William E. Caplin publica <em>Classical Form</em> (Oxford, 1998) para renovar la vieja <em>Formenlehre</em> alemana. Su idea central es sencilla pero transforma la manera de analizar: la forma no es un molde exterior donde metemos la música, sino un conjunto de <strong>funciones</strong> que los procesos armónicos, melódicos y rítmicos hacen emerger en varios niveles. Esta lección presenta el marco general antes de entrar en las frases y los temas.",
      "sections": [
        {
          "type": "text",
          "h": "Una teoría para Haydn, Mozart y Beethoven",
          "html": "<p><strong>Caplin</strong> parte de una queja: los manuales de formas suelen usar conceptos ambiguos y términos heredados que no explican la música clásica con precisión. Frente a ellos, propone una teoría sistemática de las <strong>funciones formales</strong> en la música instrumental de Haydn, Mozart y Beethoven, con ejemplos anotados de sonatas, cuartetos, tríos, sinfonías y conciertos.</p><p>La empresa continúa, por un lado, la tradición de <strong>Schoenberg</strong> y de su discípulo <strong>Erwin Ratz</strong>: la forma se comprende desde la frase, el motivo y la progresión armónica. Por otro, discute con la crítica de <strong>Schenker</strong> —que reducía la forma a la manifestación superficial de procesos contrapuntísticos y armónicos más profundos— y con la desconfianza de la «nueva musicología» hacia los modelos clasificatorios.</p><p>El resultado no es un catálogo de moldes, sino un vocabulario preciso para describir <em>qué está haciendo</em> la música en cada momento.</p>"
        },
        {
          "type": "text",
          "h": "Función formal frente a agrupación",
          "html": "<p>La distinción más importante del libro es entre <strong>función formal</strong> y <strong>estructura de agrupación</strong> (<em>grouping structure</em>):</p><ul><li>La <strong>agrupación</strong> es la organización de tramos discretos de música —grupos, unidades, frases, partes, secciones, movimientos— en niveles jerárquicos. Es una pregunta por los límites: ¿dónde empieza y dónde termina cada unidad?</li><li>La <strong>función formal</strong> es el sentido temporal que una música expresa: comienzo, continuidad, alejamiento, preparación, cierre. Nace de procesos armónicos, melódicos, rítmicos y de textura, y no coincide necesariamente con los límites del grupo.</li></ul><p>Por eso un fragmento puede sonar a «continuación» incluso antes de que se cierre su grupo, o una cadencia puede llegar cuando el oyente todavía espera continuación. La función no es una etiqueta pegada a un bloque: es una cualidad que emerge de la progresión musical.</p>"
        },
        {
          "type": "text",
          "h": "Funciones temporales y niveles",
          "html": "<p>Caplin clasifica las funciones principales según su sentido temporal:</p><ul><li><strong>Funciones iniciales</strong>: la <em>presentación</em> (<em>presentation</em>) de una idea que se establece; el <em>antecedente</em> de un período, que abre y deja una expectativa de cierre.</li><li><strong>Funciones mediales</strong>: la <em>continuación</em> (<em>continuation</em>), que desestabiliza lo presentado mediante fragmentación, aceleración armónica, secuencia y mayor movimiento; el <em>comienzo contrastante</em> (<em>contrasting middle</em>), que abre una sección intermedia.</li><li><strong>Funciones concluyentes</strong>: la <em>función cadencial</em> (<em>cadential</em>), el <em>consecuente</em> y la <em>recapitulación</em> cuando vuelve y cierra lo antes presentado.</li><li><strong>Funciones de enmarcado</strong> (<em>framing functions</em>): la introducción antes del comienzo, la coda después del final, o una música que se queda «detenida» sobre la dominante.</li></ul><p>Estas funciones operan en <strong>varios niveles</strong> a la vez: dentro de una frase de cuatro compases, dentro de un tema de ocho, dentro de una sección y dentro del movimiento completo. Un mismo pasaje puede ser, por ejemplo, «continuación» en el nivel de la frase y «exposición» en el nivel del movimiento.</p>"
        },
        {
          "type": "table",
          "head": [
            "Concepto",
            "Definición operativa",
            "Pregunta de análisis"
          ],
          "rows": [
            [
              "<strong>Función formal</strong>",
              "Sentido temporal (inicio, continuidad, cierre) producido por procesos musicales.",
              "¿Qué está haciendo la música aquí?"
            ],
            [
              "<strong>Agrupación</strong>",
              "División jerárquica en grupos y unidades discretas.",
              "¿Dónde empieza y termina la unidad?"
            ],
            [
              "<strong>Tema</strong>",
              "Unidad temática con organización formal reconocible (frase sentencial, período, etc.).",
              "¿Qué tipo de tema es?"
            ],
            [
              "<strong>Frase</strong>",
              "Unidad que suele abarcar cuatro compases y cumple una función dentro del tema.",
              "¿Es presentación, continuación o cadencial?"
            ],
            [
              "<strong>Función de enmarcado</strong>",
              "Introducción, coda o pasaje que precede al inicio o sigue al final.",
              "¿Está antes del comienzo o después del final?"
            ],
            [
              "<strong>Fusión</strong>",
              "Dos funciones distintas realizadas dentro de una misma unidad.",
              "¿Qué funciones se superponen aquí?"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Un tema breve como proceso funcional",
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
                "l": "Presentación",
                "s": "idea básica y repetición (I)"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Continuación",
                "s": "fragmentación y secuencia (IV–V)"
              },
              {
                "n": [
                  "G2",
                  "D3",
                  "B3",
                  "D4"
                ],
                "l": "Cadencia",
                "s": "llegada a la dominante (V)"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Cierre",
                "s": "resolución en la tónica (I)"
              }
            ]
          },
          "caption": "Esquema didáctico, no una cita literal: la armonía en gran pentagrama (clave de sol y clave de fa) articula las funciones. La presentación afirma la tónica; la continuación mueve la armonía y acelera el ritmo armónico; la cadencia prepara y realiza el cierre. Escucha cómo el sentido formal cambia aunque la textura sea la misma."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "La armonía local decide",
          "html": "<p>Caplin insiste en que el <strong>análisis armónico local</strong> es la primera tarea del análisis formal. Antes de preguntar «¿qué forma tiene?», hay que preguntar «¿qué progresión armónica sostiene esta función?». Una presentación se apoya en la prolongación de la tónica; una continuación suele acelerar el ritmo armónico y usar secuencias; una cadencia necesita una progresión cadencial reconocible.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Caplin, Classical Form (1998):</strong> introducción («The time is ripe for a new theory of classical form»), cap. 1 («Some Basic Formal Functions: An Overview») y glosario de términos (pp. 253–258). Se recomienda leer esta lección junto con el cap. A de Kühn (Módulo 14) y los <em>Fundamentos</em> de Schoenberg (Módulo 14).</p>"
        },
        {
          "type": "widget",
          "widget": "formas",
          "props": {},
          "title": "Explorador de formas musicales: compara los esquemas que estudiaremos"
        }
      ],
      "exercises": [
        {
          "title": "Función frente a agrupación",
          "prompt": "Explica con tus palabras la diferencia entre función formal y estructura de agrupación, y pon un ejemplo de un pasaje que sea función de continuación sin coincidir con el comienzo de un nuevo grupo.",
          "hint": "Función = sentido temporal (inicio, continuidad, cierre); agrupación = límites y jerarquía de unidades. Pueden no coincidir.",
          "solution": "<p>La <strong>agrupación</strong> se refiere a los límites y la jerarquía de las unidades (frases, secciones, movimientos); la <strong>función formal</strong> es el sentido temporal que surge de los procesos musicales. Por ejemplo, dentro de una frase de continuación, la fragmentación y la secuencia pueden comenzar antes o después del límite de un grupo: el oyente ya percibe «continuación» por el ritmo armónico y la pérdida de estabilidad, aunque el grupo no haya cambiado todavía.</p><p>Caplin insiste en que una misma unidad puede fusionar funciones (continuación + cadencia) y que la función no se deduce solo del corte de compases.</p>"
        },
        {
          "title": "Clasifica funciones",
          "prompt": "Clasifica como inicial, medial, concluyente o de enmarcado: (a) presentación; (b) continuación; (c) coda; (d) consecuente; (e) introducción; (f) comienzo contrastante.",
          "hint": "Inicial: presentación, antecedente. Medial: continuación, comienzo contrastante. Concluyente: cadencia, consecuente. Enmarcado: introducción, coda.",
          "solution": "<p>(a) <strong>Presentación</strong>: inicial. (b) <strong>Continuación</strong>: medial. (c) <strong>Coda</strong>: de enmarcado, posterior al final. (d) <strong>Consecuente</strong>: concluyente. (e) <strong>Introducción</strong>: de enmarcado, anterior al comienzo. (f) <strong>Comienzo contrastante</strong>: medial.</p>"
        },
        {
          "title": "Detecta la tesis de Caplin",
          "prompt": "¿Por qué Caplin sostiene que la forma no es un esquema exterior? Sintetiza su crítica de la Formenlehre tradicional.",
          "hint": "Los manuales usan conceptos ambiguos; la forma emerge de procesos armónicos, melódicos y rítmicos en niveles jerárquicos.",
          "solution": "<p>Caplin critica que la <em>Formenlehre</em> tradicional aplica etiquetas ambiguas y moldes rígidos que no explican la música concreta. Su alternativa es una <strong>teoría de funciones formales</strong>: la forma resulta de procesos armónicos, melódicos y rítmicos que actúan en varios niveles y que el oyente percibe como inicio, continuidad, alejamiento y cierre. El análisis debe mostrar esos procesos en la partitura, no solo clasificar la obra en un esquema.</p>"
        }
      ],
      "quiz": [
        {
          "q": "Según Caplin, la función formal se distingue de la agrupación porque…",
          "options": [
            "la función depende solo del número de compases",
            "la función es el sentido temporal producido por procesos musicales y puede no coincidir con los límites del grupo",
            "la agrupación solo existe en la música vocal",
            "la función es un adorno de la partitura"
          ],
          "answer": 1,
          "explain": "La agrupación describe límites jerárquicos; la función describe el sentido de inicio, continuidad o cierre generado por procesos armónicos, melódicos y rítmicos."
        },
        {
          "q": "¿Cuál de estas es una función de enmarcado?",
          "options": [
            "La presentación",
            "La continuación",
            "La coda",
            "El antecedente"
          ],
          "answer": 2,
          "explain": "Las funciones de enmarcado preceden al inicio o siguen al final: introducción, coda o pasaje sobre la dominante."
        },
        {
          "q": "La continuación se reconoce a menudo por…",
          "options": [
            "la prolongación estable de la tónica sin cambios",
            "la fragmentación, la aceleración del ritmo armónico, la secuencia y el mayor movimiento superficial",
            "la ausencia de cadencia durante todo el tema",
            "el cambio de instrumento"
          ],
          "answer": 1,
          "explain": "Caplin describe la continuación como un proceso desestabilizador: fragmentación, aceleración armónica, ritmo más rápido, secuencia y reducción de unidades."
        }
      ],
      "takeaways": [
        "Caplin renueva la Formenlehre con una teoría de funciones formales para Haydn, Mozart y Beethoven.",
        "Función formal (sentido de inicio, continuidad, cierre) no es lo mismo que agrupación (límites jerárquicos).",
        "Las funciones operan en varios niveles: frase, tema, sección y movimiento.",
        "Funciones iniciales, mediales, concluyentes y de enmarcado organizan el discurso musical.",
        "La armonía local es la primera pista para identificar una función formal."
      ]
    },
    {
      "id": "m19l2",
      "title": "Los cimientos armónicos de la función formal",
      "subtitle": "Prolongación, progresión, función cadencial y ritmo armónico: el «pequeño Harmonielehre» con el que Caplin explica las funciones.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Caplin, Classical Form, cap. 2 «Fundamental Progressions of Harmony»",
        "Piston, Armonía (caps. sobre funciones y cadencias)",
        "Kühn, Tratado de la forma musical (cap. C)"
      ],
      "objectives": [
        "Distinguir funciones armónicas de funciones formales.",
        "Reconocer progresiones de prolongación, progresión y cadencia.",
        "Diferenciar cadencia auténtica perfecta, imperfecta, semicadencia y llegada a la dominante.",
        "Relacionar ritmo armónico, secuencia y aceleración armónica con la función formal."
      ],
      "intro": "Antes de clasificar temas, Caplin dedica un capítulo a la armonía. Su idea es que las funciones formales se sostienen en <strong>progresiones armónicas fundamentales</strong>. Esta lección resume ese capítulo y lo conecta con tus módulos anteriores de armonía funcional y frase.",
      "sections": [
        {
          "type": "text",
          "h": "Funciones armónicas y niveles de estabilidad",
          "html": "<p>Caplin distingue tres grandes funciones armónicas dentro de una tonalidad: <strong>tónica</strong> (reposo y punto de partida), <strong>predominante</strong> (alejamiento de la tónica) y <strong>dominante</strong> (tensión que resuelve en la tónica). Pero su interés no está en etiquetar acordes aislados, sino en describir <strong>procesos</strong>:</p><ul><li><strong>Prolongación</strong>: una armonía principal permanece a través de acordes subordinados (por ejemplo, I–V6–I o I–IV6–I como prolongación de la tónica).</li><li><strong>Progresión</strong>: un movimiento hacia una armonía distinta, que puede ser funcional (I–IV–V–I) o secuencial (un modelo que se traslada por grados).</li><li><strong>Progresión cadencial</strong>: una fórmula que prepara y realiza un cierre. En su forma completa combina tónica —a menudo en primera inversión—, predominante y dominante, y concluye en la tónica.</li></ul><p>La <strong>función de enmarcado</strong> incluye las armonías que preceden o siguen a la progresión principal (introducciones, prolongaciones de dominante antes del comienzo, cadencias extendidas).</p>"
        },
        {
          "type": "text",
          "h": "Cadencias: no todas cierran igual",
          "html": "<p>En la teoría de Caplin la cadencia es una <strong>llegada</strong> articulada por la tónica final de una progresión cadencial auténtica. De ahí surgen distinciones finas:</p><ul><li><strong>Cadencia auténtica perfecta (CAP)</strong>: dominante en estado fundamental y tónica en estado fundamental, con la voz superior sobre la tónica (o escala 3→1/5→1 cuando la melodía lo permite).</li><li><strong>Cadencia auténtica imperfecta (CAI)</strong>: dominante o tónica invertida, o melodía que no cierra en la fundamental; hay llegada a tónica, pero más débil.</li><li><strong>Semicadencia (HC)</strong>: llegada sobre la dominante, con sensación de pregunta o apertura.</li><li><strong>Llegada a la dominante</strong> (<em>dominant arrival</em>): la dominante se alcanza sin haber completado la progresión cadencial; no debe confundirse con una semicadencia plena.</li><li><strong>Cadencia evadida</strong> o <strong>abandonada</strong>: la progresión se desvía o se interrumpe antes de la llegada esperada, a menudo para prolongar el tema.</li></ul>"
        },
        {
          "type": "table",
          "head": [
            "Tipo de proceso",
            "Qué hace",
            "Ejemplo esquemático en Do",
            "Efecto formal"
          ],
          "rows": [
            [
              "<strong>Prolongación de tónica</strong>",
              "Mantiene la tónica a través de acordes subordinados",
              "I – V6 – I – IV6 – I",
              "Presentación / estabilidad inicial"
            ],
            [
              "<strong>Progresión funcional</strong>",
              "Encadena funciones hacia un objetivo",
              "I – IV – V7",
              "Movimiento hacia la cadencia"
            ],
            [
              "<strong>Progresión cadencial</strong>",
              "Prepara y realiza el cierre",
              "I6 – IV – V7 – I",
              "Función cadencial concluyente"
            ],
            [
              "<strong>Semicadencia</strong>",
              "Se detiene en la dominante",
              "I – IV – V",
              "Cierre abierto; invita a continuar"
            ],
            [
              "<strong>Progresión secuencial</strong>",
              "Repite un modelo a distinta altura",
              "I–IV / II–V / III–VI",
              "Continuación; apertura"
            ],
            [
              "<strong>Prolongación de dominante</strong>",
              "Mantiene la dominante en espera",
              "V – V7 – V",
              "Enmarcado o preparación"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Enmarcado, progresión y cadencia en gran pentagrama",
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
                "l": "Tónica",
                "s": "I (prolongación)"
              },
              {
                "n": [
                  "E3",
                  "G3",
                  "C4",
                  "E4"
                ],
                "l": "T6",
                "s": "I6 (prolongación)"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Subdominante",
                "s": "IV (predominante)"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Dominante",
                "s": "V7 (tensión)"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Tónica",
                "s": "I (llegada cadencial)"
              }
            ]
          },
          "caption": "La progresión se lee en dos escalas: los dos primeros acordes <b>prolongan</b> la tónica; los dos siguientes forman una <b>progresión cadencial</b> que culmina en la llegada. Observa las claves: las voces graves (Do3, Mi3, Fa3, Sol2, Do3) están en clave de fa; las superiores en clave de sol."
        },
        {
          "type": "text",
          "h": "Ritmo armónico, secuencia y aceleración",
          "html": "<p>El <strong>ritmo armónico</strong> es la frecuencia con que cambian los acordes. En una presentación suele ser estable y lento; en una continuación se acelera. La <strong>aceleración armónica</strong> —más cambios de acorde por compás— es uno de los rasgos más fiables de la función de continuación, junto con la <strong>fragmentación</strong> (unidades cada vez más cortas) y la <strong>progresión secuencial</strong>.</p><p>Estas categorías conectan con el Módulo 02 (frase, cadencia y melodía) y el Módulo 05 (acordes extendidos), pero Caplin las integra en una teoría global: la armonía no «acompaña» la forma, la <strong>constituye</strong>.</p>"
        },
        {
          "type": "note",
          "tone": "ojo",
          "title": "No confundir cadencia con simple reposo",
          "html": "<p>Una llegada a la dominante puede producir sensación de pausa sin ser una semicadencia completa; una cadencia auténtica imperfecta sigue siendo auténtica aunque la melodía no cierre en la fundamental. Por eso conviene anotar siempre <strong>qué acordes</strong> forman la progresión cadencial y <strong>cómo</strong> llegan las voces.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Caplin, cap. 2:</strong> «Harmonic Functions», «Harmonic Progressions» y «Framing Functions». Términos como <em>tonic prolongational progression</em>, <em>cadential progression</em>, <em>authentic cadence</em>, <em>half cadence</em> y <em>dominant arrival</em> aparecen definidos en el glosario (pp. 253–258).</p>"
        }
      ],
      "exercises": [
        {
          "title": "Prolongación o progresión",
          "prompt": "Indica si cada caso es prolongación o progresión: (a) I–V6–I; (b) I–IV–V7–I; (c) I–IV–II–V. Explica por qué.",
          "hint": "Prolongación mantiene la misma función principal; progresión busca un objetivo distinto.",
          "solution": "<p>(a) <b>Prolongación de tónica</b>: la tónica permanece como armonía principal y V6 es un acorde subordinado de paso. (b) <b>Progresión</b> (y cadencial): se pasa por predominante y dominante antes de volver a la tónica. (c) <b>Progresión funcional</b> con predominantes sucesivas que se dirigen a la dominante.</p>"
        },
        {
          "title": "Progresión cadencial",
          "prompt": "Señala qué acordes forman una progresión cadencial completa y qué tipos de cadencia pueden resultar según la posición de los acordes y de la melodía.",
          "hint": "Tónica (a menudo I6) → predominante → dominante → tónica; CAP si ambos en estado fundamental y melodía en tónica; CAI si hay inversión u otra voz superior; semicadencia si se detiene en V.",
          "solution": "<p>La fórmula completa es <strong>tónica – predominante – dominante – tónica</strong>. La cadencia será <strong>auténtica perfecta</strong> si la dominante y la tónica están en estado fundamental y la melodía cierra en la fundamental (o en las voces permitidas); <strong>auténtica imperfecta</strong> si hay inversiones o la voz superior no cierra en la tónica; <strong>semicadencia</strong> si el proceso se detiene en la dominante sin continuar.</p>"
        },
        {
          "title": "Ritmo armónico y función",
          "prompt": "Un tema presenta un acorde por compás durante cuatro compases; luego cambia a dos acordes por compás y reduce sus motivos a medio compás. ¿Qué función formal sugiere ese cambio y por qué?",
          "hint": "La aceleración armónica y la fragmentación son rasgos típicos de la continuación.",
          "solution": "<p>Sugiere una <strong>continuación</strong>: el ritmo armónico se acelera (dos acordes por compás), las unidades melódicas se fragmentan (medio compás) y desaparece la estabilidad de la prolongación. Si después llega a una cadencia, la continuación cumple también función cadencial.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué caracteriza a una progresión de prolongación?",
          "options": [
            "Mantener una función principal a través de acordes subordinados",
            "Cambiar siempre a una tonalidad lejana",
            "Evitar cualquier cadencia",
            "Aumentar el número de instrumentos"
          ],
          "answer": 0,
          "explain": "La prolongación mantiene la armonía principal (por ejemplo, la tónica) mediante acordes que la rodean o prolongan."
        },
        {
          "q": "La cadencia auténtica imperfecta se diferencia de la perfecta sobre todo por…",
          "options": [
            "no llegar a la tónica",
            "la presencia de inversiones o de una voz superior que no cierra en la fundamental",
            "terminar siempre en la dominante",
            "carecer de predominante"
          ],
          "answer": 1,
          "explain": "La CAI llega a la tónica, pero con alguna inversión en dominante o tónica o sin el cierre melódico característico de la CAP."
        },
        {
          "q": "La aceleración armónica consiste en…",
          "options": [
            "tocar más fuerte",
            "aumentar la frecuencia de cambio de acordes",
            "disminuir el tempo",
            "usar acordes más graves"
          ],
          "answer": 1,
          "explain": "Es el aumento de la frecuencia con que cambian los acordes, un recurso típico de la continuación."
        }
      ],
      "takeaways": [
        "Las funciones formales se sostienen en progresiones armónicas: prolongación, progresión y cadencia.",
        "La progresión cadencial combina tónica, predominante y dominante para realizar un cierre.",
        "CAP, CAI, semicadencia, llegada a la dominante y cadencia evadida miden distintos grados de cierre.",
        "La aceleración armónica y la secuencia acompañan típicamente a la continuación.",
        "Antes de etiquetar un tema, analiza su armonía local."
      ]
    },
    {
      "id": "m19l3",
      "title": "La frase sentencial (sentence)",
      "subtitle": "Presentación (idea básica y repetición) y continuación (fragmentación, aceleración, secuencia) hasta la cadencia. La sentence de 8 y de 16 compases.",
      "minutes": 30,
      "level": 2,
      "sources": [
        "Caplin, Classical Form, cap. 3 «Sentence»",
        "Schoenberg, Fundamentos de la composición musical (construcción de temas)",
        "Kühn, Tratado de la forma musical (cap. C)"
      ],
      "objectives": [
        "Identificar las dos frases de una sentence: presentación y continuación.",
        "Reconocer la idea básica, su repetición y los recursos de continuación.",
        "Diferenciar la sentence simple de la compuesta.",
        "Analizar una sentence en una reducción armónica en gran pentagrama."
      ],
      "intro": "La <strong>sentence</strong> (frase sentencial) es una de las formas de tema más importantes del Clasicismo. No es una «oración» gramatical: es una estructura en dos frases, <strong>presentación</strong> y <strong>continuación</strong>, que suele ocupar ocho compases y que termina en cadencia. Entenderla es la llave para reconocer temas de sonatas, sinfonías y cuartetos de Haydn, Mozart y Beethoven.",
      "sections": [
        {
          "type": "text",
          "h": "La presentación: idea básica y repetición",
          "html": "<p>La primera frase de una sentence es la <strong>presentación</strong> (<em>presentation phrase</em>), normalmente de cuatro compases. Contiene:</p><ul><li>Una <strong>idea básica</strong> (<em>basic idea</em>), unidad de aproximadamente dos compases que expone el material principal del tema.</li><li>Una <strong>repetición inmediata</strong> de esa idea —a menudo como <strong>respuesta</strong>, con cambio de final cadencial o de armonía— que confirma y «presenta» el material.</li></ul><p>Armónicamente, la presentación se apoya en una <strong>prolongación de la tónica</strong> (o de la armonía inicial). Esa estabilidad es lo que permite que el oyente reconozca la idea como algo establecido. La repetición no tiene que ser literal: puede cambiar la instrumentación, la octava, el final melódico o el bajo.</p>"
        },
        {
          "type": "text",
          "h": "La continuación: desestabilizar y conducir a la cadencia",
          "html": "<p>La segunda frase, la <strong>continuación</strong> (<em>continuation phrase</em>), rompe la estabilidad de la presentación mediante varios recursos que suelen combinarse:</p><ul><li><strong>Fragmentación</strong>: la idea básica se divide en unidades más pequeñas (un compás, medio compás).</li><li><strong>Aceleración armónica</strong>: los acordes cambian más a menudo.</li><li><strong>Mayor movimiento superficial</strong>: corcheas, semicorcheas o figuraciones más rápidas.</li><li><strong>Progresión secuencial</strong>: un modelo se repite a distintas alturas.</li><li><strong>Reducción</strong> (<em>reduction</em>): simplificación del movimiento melódico hacia un gesto más elemental.</li><li><strong>Función cadencial</strong>: al final, la continuación suele fusionarse con una progresión cadencial que cierra el tema.</li></ul><p>Cuando continuación y cadencia se funden en una sola frase, Caplin la llama <strong>continuación→cadencial</strong> (<em>continuation ⇒ cadential phrase</em>).</p>"
        },
        {
          "type": "table",
          "head": [
            "Parte de la sentence",
            "Extensión típica",
            "Funciones internas",
            "Rasgos armónicos y melódicos"
          ],
          "rows": [
            [
              "<strong>Presentación</strong>",
              "4 compases (a veces 2 o más)",
              "Idea básica + repetición / respuesta",
              "Prolongación de la tónica; estabilidad; motivos completos"
            ],
            [
              "<strong>Continuación</strong>",
              "4 compases (o continuación→cadencial)",
              "Continuación + cadencia",
              "Fragmentación, aceleración armónica, secuencia, cadencia final"
            ],
            [
              "<strong>Sentence simple</strong>",
              "8 compases (4 + 4)",
              "Presentación (4) + continuación→cadencial (4)",
              "Modelo normativo"
            ],
            [
              "<strong>Sentence compuesta</strong>",
              "16 compases (8 + 8)",
              "Presentación (idea básica + idea contrastante o idea compuesta) + continuación (8)",
              "Temas amplios; presentación de 8 compases y continuación de 8"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Sentence de ocho compases: presentación y continuación→cadencial",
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
                "l": "Idea básica",
                "s": "presentación (I)"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "D5"
                ],
                "l": "Repetición",
                "s": "respuesta sobre I"
              },
              {
                "n": [
                  "C3",
                  "A3",
                  "E4",
                  "C5"
                ],
                "l": "Continuación",
                "s": "fragmentación (IV6)"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Cadencia",
                "s": "V7 → I"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Cierre",
                "s": "I (llegada)"
              }
            ]
          },
          "caption": "Esquema didáctico de una <em>sentence</em>: los dos primeros acordes <b>presentan</b> la idea y su repetición sobre la tónica; los dos siguientes <b>fragmentan</b> y aceleran el movimiento armónico; el último realiza la <b>cadencia</b>. En una partitura real la melodía y el ritmo hacen aún más evidente la diferencia entre presentación y continuación."
        },
        {
          "type": "text",
          "h": "La sentence compuesta",
          "html": "<p>Cuando el tema se amplía a dieciséis compases, la presentación puede durar ocho: una <strong>idea básica</strong> seguida de una <strong>idea contrastante</strong> (o de una repetición ampliada) que juntas forman una <strong>idea compuesta</strong>. La continuación ocupa otros ocho compases y puede ser una continuación→cadencial extendida o una continuación seguida de cadencia.</p><p>Esto conecta con los <strong>temas compuestos</strong> del capítulo 5 de Caplin y con las <strong>frases de ocho compases</strong> que ya estudiaste en el Módulo 02 y en el Módulo 14.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Reconocer la sentence en tres preguntas",
          "html": "<ol><li>¿Hay una idea breve que se repite de inmediato sobre la tónica? → <b>presentación</b>.</li><li>¿La música se fragmenta, acelera el ritmo armónico o secuencia? → <b>continuación</b>.</li><li>¿Termina en una cadencia clara? → <b>continuación→cadencial</b> o cadencia separada.</li></ol><p>Si las tres respuestas son afirmativas, estás ante una sentence (o un tema construido con esa lógica).</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Caplin, Classical Form, cap. 3:</strong> «Presentation Phrase», «Basic Idea», «Continuation Phrase», «Continuation⇒Cadential Phrase». Ejemplos comentados: Mozart, Sonata K. 332, ii, 1–4; Beethoven, Sinfonía n.º 5, op. 67, i, 6–21; Mozart, Sonata K. 283, i, 1–10.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Reconoce las frases de la sentence",
          "prompt": "¿Cuáles son las dos frases de una sentence y qué funciones cumple cada una?",
          "hint": "Presentación (idea básica + repetición) y continuación (fragmentación, aceleración, secuencia, cadencia).",
          "solution": "<p>La <strong>presentación</strong> establece la idea básica y su repetición o respuesta, normalmente sobre una prolongación de tónica. La <strong>continuación</strong> desestabiliza esa presentación mediante fragmentación, aceleración armónica, secuencia y mayor movimiento, y termina cumple función cadencial (continuación→cadencial).</p>"
        },
        {
          "title": "Analiza la melodía",
          "prompt": "Observa esta melodía: Do4–Mi4–Sol4–Do5 (compases 1–2), repetida en compases 3–4 con final Si4–Do5; después Sol4–Fa4 (c. 5), Mi4–Re4 (c. 6), Sol4–Fa4–Mi4–Re4 (c. 7) y Do4 (c. 8). ¿Qué función tiene cada tramo?",
          "hint": "c. 1–4 idea básica + repetición; c. 5–6 fragmentación/secuencia; c. 7–8 continuación y cadencia final.",
          "solution": "<p>Compases 1–2: <strong>idea básica</strong>. Compases 3–4: <strong>repetición</strong> (presentación). Compases 5–6: <strong>continuación</strong> por fragmentación y secuencia. Compases 7–8: continuación que conduce a la <strong>cadencia</strong> final; en conjunto, una <strong>sentence</strong> de ocho compases.</p>"
        },
        {
          "title": "Ejercicio de pentagrama",
          "prompt": "En el pentagrama se muestra una sentence incompleta: falta el acorde cadencial final. Escribe en tu cuaderno qué acorde esperarías y con qué función.",
          "hint": "La presentación está en Do mayor; la continuación acelera el ritmo armónico y se detiene en V7.",
          "solution": "<p>La continuación llega a <strong>V7</strong> (Sol7); el cierre esperado es la <strong>tónica I</strong> de Do mayor, que completa la progresión cadencial y da a la continuación su función cadencial.</p>",
          "givenStaff": {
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
                "l": "Idea básica",
                "s": "I"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "D5"
                ],
                "l": "Repetición",
                "s": "I"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Continuación",
                "s": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Continuación",
                "s": "V7"
              }
            ]
          },
          "givenLabel": "Sentence incompleta en Do mayor",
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
                "l": "Idea básica",
                "s": "I"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "D5"
                ],
                "l": "Repetición",
                "s": "I"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Continuación",
                "s": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Continuación",
                "s": "V7"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Cierre",
                "s": "I"
              }
            ]
          },
          "solutionLabel": "Sentence con la llegada a la tónica"
        }
      ],
      "quiz": [
        {
          "q": "La presentación de una sentence contiene…",
          "options": [
            "una idea básica y su repetición o respuesta",
            "una cadencia perfecta obligatoria",
            "un desarrollo temático",
            "una fuga completa"
          ],
          "answer": 0,
          "explain": "La presentación está formada por la idea básica y su repetición inmediata (a menudo como respuesta)."
        },
        {
          "q": "¿Qué recurso NO es típico de la continuación?",
          "options": [
            "Fragmentación",
            "Aceleración del ritmo armónico",
            "Prolongación estable de la tónica sin cambios",
            "Progresión secuencial"
          ],
          "answer": 2,
          "explain": "La continuación desestabiliza; la prolongación estable de la tónica pertenece más bien a la presentación."
        },
        {
          "q": "Una sentence compuesta normalmente…",
          "options": [
            "tiene 16 compases, con presentación ampliada y continuación",
            "carece de cadencia",
            "solo tiene presentación",
            "es siempre binaria"
          ],
          "answer": 0,
          "explain": "La sentence compuesta amplía el modelo a 16 compases (presentación de 8 + continuación de 8, o variantes)."
        }
      ],
      "takeaways": [
        "La sentence tiene dos frases: presentación y continuación.",
        "La presentación combina idea básica y repetición (a menudo respuesta) sobre una prolongación de tónica.",
        "La continuación fragmenta, acelera el ritmo armónico, secuencia y conduce a la cadencia.",
        "La continuación→cadencial funde ambas funciones en una frase.",
        "La sentence compuesta amplía el modelo a 16 compases."
      ]
    },
    {
      "id": "m19l4",
      "title": "El período y sus cadencias",
      "subtitle": "Antecedente y consecuente: idea básica, idea contrastante, cadencia débil y cadencia fuerte. Cómo distinguir período y sentence.",
      "minutes": 30,
      "level": 2,
      "sources": [
        "Caplin, Classical Form, cap. 4 «Period»",
        "Kühn, Tratado de la forma musical (cap. C)",
        "Schoenberg, Fundamentos de la composición musical (período, antecedente y consecuente)"
      ],
      "objectives": [
        "Reconocer las frases antecedente y consecuente de un período.",
        "Distinguir idea básica, idea contrastante e idea cadencial.",
        "Diferenciar cadencia auténtica perfecta, imperfecta, semicadencia y cadencia evadida.",
        "Comparar período y sentence en ejemplos breves."
      ],
      "intro": "Si la sentence organiza el tema como <strong>presentación + continuación</strong>, el <strong>período</strong> lo organiza como <strong>antecedente + consecuente</strong>: una primera frase que plantea una pregunta armónica y una segunda que la responde con un cierre más fuerte. Ambos conviven en la música clásica y reconocerlos cambia por completo la manera de escuchar un tema.",
      "sections": [
        {
          "type": "text",
          "h": "El antecedente: idea básica + idea contrastante",
          "html": "<p>El <strong>antecedente</strong> (<em>antecedent phrase</em>) es una frase normalmente de cuatro compases que contiene:</p><ul><li>Una <strong>idea básica</strong> de dos compases.</li><li>Una <strong>idea contrastante</strong> (<em>contrasting idea</em>) de dos compases que no es una repetición de la básica: cambia el contorno melódico, el ritmo o la armonía.</li><li>Una <strong>cadencia débil</strong> al final: con mucha frecuencia una <strong>semicadencia</strong> (llegada a la dominante), aunque puede ser una cadencia auténtica imperfecta o una llegada a la dominante.</li></ul><p>La cadencia débil deja una expectativa: el oyente espera una continuación que cierre con más fuerza. Esa expectativa es el motor del período.</p>"
        },
        {
          "type": "text",
          "h": "El consecuente: retorno de la idea básica y cierre fuerte",
          "html": "<p>El <strong>consecuente</strong> (<em>consequent phrase</em>) suele durar otros cuatro compases y:</p><ul><li>Retoma la <strong>idea básica</strong> del antecedente (a veces variada ornamentalmente).</li><li>La conduce a una <strong>idea cadencial</strong> —o a una idea contrastante transformada— que termina en una <strong>cadencia fuerte</strong>, habitualmente una <strong>cadencia auténtica perfecta</strong>.</li></ul><p>Si el consecuente repite la idea básica pero cambia el final para cerrar en tónica, se percibe como «respuesta» a la apertura del antecedente. El período es, por tanto, una estructura de <strong>pregunta y respuesta</strong> armónica y melódica.</p>"
        },
        {
          "type": "table",
          "head": [
            "Concepto",
            "Antecedente",
            "Consecuente"
          ],
          "rows": [
            [
              "<strong>Duración típica</strong>",
              "4 compases",
              "4 compases"
            ],
            [
              "<strong>Material</strong>",
              "Idea básica (2) + idea contrastante (2)",
              "Idea básica (2) + idea cadencial o contrastante (2)"
            ],
            [
              "<strong>Cadencia</strong>",
              "Débil: semicadencia, CAI o llegada a la dominante",
              "Fuerte: cadencia auténtica perfecta (a menudo)"
            ],
            [
              "<strong>Función</strong>",
              "Iniciar y abrir expectativa",
              "Concluir y confirmar"
            ],
            [
              "<strong>Efecto</strong>",
              "Pregunta, suspensión",
              "Respuesta, reposo"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Período en Do mayor: antecedente (semicadencia) y consecuente (CAP)",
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
                "l": "Idea básica",
                "s": "antecedente: I"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "F4",
                  "D5"
                ],
                "l": "Idea contrastante",
                "s": "IV–V"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "Semicadencia",
                "s": "V (final abierto)"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Idea básica",
                "s": "consecuente: I"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Idea cadencial",
                "s": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Dominante",
                "s": "V7"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "CAP",
                "s": "I (cierre)"
              }
            ]
          },
          "caption": "Esquema didáctico de un período: el <b>antecedente</b> presenta la idea básica, la contrasta y se detiene en la dominante (semicadencia). El <b>consecuente</b> recupera la idea básica y la lleva a una cadencia auténtica perfecta. Compara la dirección del bajo y la voz superior en ambos cierres."
        },
        {
          "type": "text",
          "h": "Período frente a sentence",
          "html": "<p>La diferencia principal está en la organización de la continuación:</p><ul><li>En la <strong>sentence</strong>, la segunda frase es una <strong>continuación</strong>: fragmenta, acelera y secuencia; no se limita a responder.</li><li>En el <strong>período</strong>, la segunda frase es un <strong>consecuente</strong>: retoma la idea básica y la conduce a una cadencia más fuerte.</li></ul><p>Hay formas híbridas y ampliaciones (período con antecedente ampliado, consecuente con idea básica variada, cadencias evitadas o «una vez más»). Reconocer el tipo de cierre y la relación entre las dos frases es más importante que decidir una etiqueta.</p>"
        },
        {
          "type": "text",
          "h": "Cadencias que juegan con la expectativa",
          "html": "<p>Un recurso expresivo muy frecuente es la <strong>cadencia evadida</strong> (<em>evaded cadence</em>): la progresión cadencial llega al punto en que esperaríamos la tónica, pero el compositor la sustituye por otra armonía o la desvía, prolongando el tema. También aparece la <strong>cadencia abandonada</strong> cuando se elimina la dominante en estado fundamental o se invierte antes de resolver.</p><p>Cuando tras una cadencia evadida se repite la idea cadencial para intentar el cierre de nuevo, Caplin habla de la técnica del «otra vez» (<em>“one more time” technique</em>). Es un mecanismo muy habitual en los temas de Mozart y Beethoven para ampliar el final sin perder la función de cierre.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Tres preguntas para distinguir período y sentence",
          "html": "<ol><li>¿La segunda frase <b>retoma la idea básica</b> del inicio? → probable <b>período</b> (consecuente).</li><li>¿La segunda frase <b>fragmenta y acelera</b> el material sin repetir la idea básica? → probable <b>sentence</b> (continuación).</li><li>¿La primera frase termina en <b>semicadencia</b> y la segunda en <b>CAP</b>? → <b>período</b>.</li></ol>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Caplin, Classical Form, cap. 4:</strong> «Antecedent Phrase», «Contrasting Idea», «Consequent Phrase», «Authentic Cadence», «Half Cadence», «Evaded Cadence». Ejemplos: Haydn, Trío con piano Hob. XV:27, iii, 1–8; Mozart, Sonata K. 281, i, 1–8; Mozart, Sonata K. 331, i, 1–8.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Partes del período",
          "prompt": "Define antecedente y consecuente e indica qué cadencia suele cerrar cada uno.",
          "hint": "Antecedente: idea básica + idea contrastante → cadencia débil (a menudo semicadencia). Consecuente: retorno de la idea básica + idea cadencial → cadencia fuerte (a menudo CAP).",
          "solution": "<p>El <strong>antecedente</strong> es la primera frase del período: idea básica, idea contrastante y cadencia débil (semicadencia, CAI o llegada a la dominante). El <strong>consecuente</strong> retoma la idea básica del antecedente y la conduce a una cadencia fuerte, normalmente auténtica perfecta.</p>"
        },
        {
          "title": "Identifica el tipo de cadencia",
          "prompt": "En un antecedente, la frase termina sobre V después de una progresión I–IV–V. ¿Qué cadencia es y qué expectativa crea?",
          "hint": "Semicadencia; crea expectativa de un consecuente que cierre en tónica.",
          "solution": "<p>Es una <strong>semicadencia</strong> (llegada a la dominante). Crea una expectativa de continuación y cierre; el consecuente responderá normalmente con una cadencia auténtica (a menudo perfecta) en la tónica.</p>"
        },
        {
          "title": "Ejercicio de pentagrama: completa el consecuente",
          "prompt": "El pentagrama muestra un antecedente que termina en V. Escribe en tu cuaderno un consecuente de cuatro compases que retome la idea básica y cierre en I (CAP).",
          "hint": "Reutiliza el primer acorde (I), pasa por IV y V7 y cierra en I; cuida que la melodía termine en la fundamental o en una voz estable.",
          "solution": "<p>El consecuente debe retomar la idea básica (I) y conducirla a una cadencia auténtica perfecta: <strong>I – IV – V7 – I</strong>, con la voz superior cerrando en Do (o en las voces permitidas) y el bajo en Do3 en la llegada. El ejercicio no busca una única solución: cualquier progresión que cumpla la función y las reglas de conducción de voces es válida.</p>",
          "givenStaff": {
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
                "l": "Idea básica",
                "s": "I"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "F4",
                  "D5"
                ],
                "l": "Idea contrastante",
                "s": "IV–V"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "Semicadencia",
                "s": "V"
              }
            ]
          },
          "givenLabel": "Antecedente en Do mayor",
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
                "l": "Idea básica",
                "s": "I"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "F4",
                  "D5"
                ],
                "l": "Idea contrastante",
                "s": "IV–V"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "Semicadencia",
                "s": "V"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Consecuente",
                "s": "I"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Idea cadencial",
                "s": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Dominante",
                "s": "V7"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "CAP",
                "s": "I"
              }
            ]
          },
          "solutionLabel": "Período completo con consecuente"
        }
      ],
      "quiz": [
        {
          "q": "El consecuente de un período se caracteriza por…",
          "options": [
            "presentar una idea básica nueva y sin relación con el antecedente",
            "retomar la idea básica y cerrar con una cadencia más fuerte",
            "fragmentar siempre en semifrases",
            "evitar la tónica"
          ],
          "answer": 1,
          "explain": "El consecuente retoma la idea básica del antecedente y la conduce a un cierre más fuerte, generalmente una cadencia auténtica perfecta."
        },
        {
          "q": "¿Qué cadencia es típica del antecedente?",
          "options": [
            "Cadencia auténtica perfecta",
            "Semicadencia",
            "Cadencia plagal",
            "Cadencia frigia"
          ],
          "answer": 1,
          "explain": "El antecedente suele cerrar con una cadencia débil, a menudo semicadencia."
        },
        {
          "q": "La «cadencia evadida» consiste en…",
          "options": [
            "llegar a la tónica en estado fundamental sin preparación",
            "desviar la progresión cadencial antes de la llegada esperada a la tónica",
            "terminar en la dominante y detenerse",
            "repetir literalmente el antecedente"
          ],
          "answer": 1,
          "explain": "En la cadencia evadida la progresión cadencial no realiza la llegada esperada: se desvía o se sustituye, prolongando el tema."
        }
      ],
      "takeaways": [
        "El período organiza el tema como antecedente + consecuente.",
        "El antecedente contiene idea básica + idea contrastante y cierra con cadencia débil.",
        "El consecuente retoma la idea básica y cierra con cadencia fuerte (a menudo CAP).",
        "La cadencia evadida y la técnica del «otra vez» amplían el cierre sin perder la función.",
        "Período y sentence se distinguen por la función de la segunda frase."
      ]
    },
    {
      "id": "m19l5",
      "title": "Temas híbridos y temas compuestos",
      "subtitle": "Los cuatro híbridos (antecedente + continuación, antecedente + cadencial, idea compuesta + continuación, idea compuesta + consecuente) y los temas de 16 compases.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Caplin, Classical Form, cap. 5 «Hybrid Themes and Compound Themes»",
        "Kühn, Tratado de la forma musical (cap. C)",
        "Schoenberg, Fundamentos de la composición musical"
      ],
      "objectives": [
        "Identificar los cuatro tipos de temas híbridos.",
        "Reconocer la idea compuesta (basic idea + contrasting idea sin cadencia).",
        "Distinguir sentence compuesta, período compuesto y temas compuestos híbridos.",
        "Analizar la función de cada frase en temas de 8 y 16 compases."
      ],
      "intro": "No todos los temas son sentences o períodos «puros». Caplin describe cuatro <strong>temas híbridos</strong> de ocho compases que combinan componentes de ambos, y varios <strong>temas compuestos</strong> de dieciséis compases. Conocerlos permite analizar con precisión temas que de otro modo quedarían como «irregulares».",
      "sections": [
        {
          "type": "text",
          "h": "Qué es un tema híbrido",
          "html": "<p>Un <strong>tema híbrido</strong> (<em>hybrid theme</em>) combina funciones provenientes de la sentence y del período. Sus frases suelen durar cuatro compases cada una (8 en total) y se clasifican según cómo se relacionan:</p><ol><li><strong>Híbrido 1: antecedente + continuación</strong>. Empieza como período (idea básica + idea contrastante y cadencia débil) y termina como sentence (fragmentación, aceleración, secuencia y cadencia).</li><li><strong>Híbrido 2: antecedente + cadencial</strong>. Primera frase = antecedente; segunda = una frase construida solo sobre una progresión cadencial expandida (continuación→cadencial sin material de presentación).</li><li><strong>Híbrido 3: idea compuesta + continuación</strong>. La primera frase presenta una idea básica y una idea contrastante <em>sin cadencia</em> (idea compuesta); la segunda es una continuación.</li><li><strong>Híbrido 4: idea compuesta + consecuente</strong>. Idea compuesta sin cadencia seguida de un consecuente que retoma la idea básica y cierra con CAP. Se parece a un período, pero falta la cadencia débil del antecedente.</li></ol>"
        },
        {
          "type": "table",
          "head": [
            "Tipo de híbrido",
            "Primera frase",
            "Segunda frase",
            "Se parece a…"
          ],
          "rows": [
            [
              "<strong>Híbrido 1</strong>",
              "Antecedente (idea básica + contrastante + cadencia débil)",
              "Continuación (fragmentación, aceleración, secuencia)",
              "Sentence con inicio de período"
            ],
            [
              "<strong>Híbrido 2</strong>",
              "Antecedente",
              "Frase cadencial expandida",
              "Período con segunda frase muy cadencial"
            ],
            [
              "<strong>Híbrido 3</strong>",
              "Idea compuesta (idea básica + contrastante, sin cadencia)",
              "Continuación",
              "Sentence sin repetición literal de la idea básica"
            ],
            [
              "<strong>Híbrido 4</strong>",
              "Idea compuesta (sin cadencia)",
              "Consecuente (retoma idea básica y cierra CAP)",
              "Período sin semicadencia en la primera frase"
            ]
          ]
        },
        {
          "type": "text",
          "h": "La idea compuesta y los temas compuestos",
          "html": "<p>Una <strong>idea compuesta</strong> (<em>compound basic idea</em>) está formada por una idea básica seguida de una idea contrastante, pero <strong>no termina en cadencia</strong>. Al no cerrar, deja la frase abierta y permite que la segunda frase cumpla la función de continuación o de consecuente.</p><p>Los <strong>temas compuestos</strong> (<em>compound themes</em>) amplían el modelo a dieciséis compases, con dos frases de ocho:</p><ul><li><strong>Sentence compuesta</strong>: presentación de ocho compases (idea compuesta o idea básica ampliada) + continuación de ocho (a menudo continuación→cadencial).</li><li><strong>Período compuesto</strong>: antecedente de ocho (que puede ser a su vez una sentence o una idea compuesta + continuación) + consecuente de ocho.</li><li><strong>Híbridos compuestos</strong>: combinaciones de idea compuesta ampliada con continuación o consecuente.</li></ul>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Híbrido 1: antecedente (semicadencia) + continuación",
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
                "l": "Idea básica",
                "s": "antecedente: I"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "F4",
                  "D5"
                ],
                "l": "Idea contrastante",
                "s": "IV–V"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "Cadencia débil",
                "s": "V (semicadencia)"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "Continuación",
                "s": "VI (fragmentación)"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Secuencia",
                "s": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Cadencia",
                "s": "V7 → I"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Cierre",
                "s": "I"
              }
            ]
          },
          "caption": "El <b>Híbrido 1</b> comienza como un período —idea básica, idea contrastante y semicadencia— pero la segunda frase no es un consecuente: fragmenta y secuencia hasta la cadencia final. Es uno de los temas más frecuentes en Mozart y Haydn."
        },
        {
          "type": "note",
          "tone": "ojo",
          "title": "No confundir híbrido con «tema defectuoso»",
          "html": "<p>Los híbridos no son errores ni temas incompletos: son <strong>tipos formales estables</strong> con lógica propia. El análisis debe decir qué funciones están presentes, no forzar el tema dentro de un período o una sentence «puros».</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Caplin, cap. 5:</strong> «Hybrid Themes» (Hybrid 1–4), «Compound Themes», «Compound Basic Idea». Ejemplos citados: Mozart, Sonata K. 330, ii, 1–8; Beethoven, Sinfonía n.º 2, ii, 1–8; Haydn, Cuarteto op. 64/4, ii, 1–8.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Reconoce el híbrido",
          "prompt": "Una frase de cuatro compases presenta idea básica + idea contrastante y termina en semicadencia. La segunda frase comienza con el mismo material fragmentado, acelera la armonía y cierra en V7–I. ¿Qué tipo de híbrido es?",
          "hint": "Primera frase = antecedente; segunda = continuación.",
          "solution": "<p>Es un <strong>híbrido 1</strong> (antecedente + continuación): la primera frase cumple función de antecedente con semicadencia, y la segunda es una continuación que conduce a la cadencia.</p>"
        },
        {
          "title": "Idea compuesta",
          "prompt": "¿Qué es una idea compuesta y en qué se diferencia de un antecedente?",
          "hint": "Idea básica + idea contrastante, pero sin cadencia final; el antecedente sí termina en cadencia débil.",
          "solution": "<p>La <strong>idea compuesta</strong> (<em>compound basic idea</em>) combina una idea básica con una idea contrastante, pero <strong>no cierra con cadencia</strong>. El antecedente, en cambio, incluye una cadencia débil (por ejemplo, semicadencia) al final de la frase. Esa ausencia de cadencia deja la idea compuesta abierta para una continuación o un consecuente.</p>"
        },
        {
          "title": "Tema compuesto",
          "prompt": "Describe la organización de una sentence compuesta de 16 compases y en qué se diferencia de una sentence simple de 8.",
          "hint": "Presentación de 8 + continuación de 8; la presentación puede contener idea básica + idea contrastante o una ampliación de la idea básica.",
          "solution": "<p>La <strong>sentence compuesta</strong> tiene dos frases de ocho compases: una <strong>presentación ampliada</strong> (a menudo idea básica + idea contrastante o idea básica ampliada) y una <strong>continuación</strong> de ocho compases que puede ser continuación→cadencial. La simple tiene 4 + 4: idea básica y repetición, seguidas de continuación→cadencial.</p>"
        }
      ],
      "quiz": [
        {
          "q": "El híbrido 3 está formado por…",
          "options": [
            "antecedente + continuación",
            "idea compuesta + continuación",
            "presentación + continuación→cadencial",
            "período compuesto"
          ],
          "answer": 1,
          "explain": "El híbrido 3 contiene una idea compuesta (sin cadencia) y una continuación."
        },
        {
          "q": "¿Qué distingue al híbrido 4 de un período?",
          "options": [
            "No tiene segunda frase",
            "No presenta cadencia débil al final de la primera frase",
            "No tiene idea básica",
            "Termina en la dominante"
          ],
          "answer": 1,
          "explain": "El híbrido 4 usa una idea compuesta sin cadencia seguida de un consecuente; el período sí tiene cadencia débil en el antecedente."
        },
        {
          "q": "Un tema compuesto de 16 compases suele organizarse en…",
          "options": [
            "dos frases de 8 compases",
            "cuatro frases de 4 compases sin relación",
            "tres secciones de 5, 5 y 6",
            "una sola frase"
          ],
          "answer": 0,
          "explain": "Los temas compuestos se organizan típicamente en dos frases de ocho compases (presentación/continuación o antecedente/consecuente ampliados)."
        }
      ],
      "takeaways": [
        "Los temas híbridos combinan funciones de sentence y período en cuatro tipos.",
        "La idea compuesta (idea básica + contrastante sin cadencia) abre paso a continuación o consecuente.",
        "Los temas compuestos de 16 compases amplían presentación y continuación o antecedente y consecuente.",
        "El análisis debe describir funciones presentes, no forzar moldes puros.",
        "Híbrido 1 (antecedente + continuación) es especialmente frecuente en Mozart y Haydn."
      ]
    },
    {
      "id": "m19l6",
      "title": "Pequeño ternario y pequeño binario",
      "subtitle": "Exposición (A), comienzo contrastante (B) y recapitulación (A') en el pequeño ternario; el pequeño binario y sus dos partes.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Caplin, Classical Form, caps. 6–7",
        "Kühn, Tratado de la forma musical (cap. F: formas ternarias y binarias)",
        "Zamacois, Curso de formas musicales (formas binarias y ternarias)"
      ],
      "objectives": [
        "Reconocer las tres funciones del pequeño ternario: exposición, comienzo contrastante y recapitulación.",
        "Explicar qué es la organización suelta (loose organization) del contraste.",
        "Diferenciar pequeño binario y pequeño ternario.",
        "Identificar las partes y repeticiones del pequeño binario."
      ],
      "intro": "Los temas de ocho o dieciséis compases pueden ser solo el comienzo de una forma mayor. Cuando adquieren autonomía como tema cerrado, aparecen el <strong>pequeño ternario</strong> (A–B–A') y el <strong>pequeño binario</strong> (dos partes con o sin retorno). Caplin los estudia como estructuras temáticas completas dentro de la música clásica.",
      "sections": [
        {
          "type": "text",
          "h": "El pequeño ternario: A – B – A'",
          "html": "<p>El <strong>pequeño ternario</strong> (<em>small ternary</em>) consta de tres funciones:</p><ul><li><strong>Exposición (A)</strong>: una frase o tema inicial, a menudo una sentence o un período, que establece la tónica. Puede repetirse.</li><li><strong>Comienzo contrastante (B)</strong>: una sección intermedia que se aleja del material y de la tonalidad inicial, con organización más <strong>suelta</strong> (<em>loose organization</em>): mayor inestabilidad armónica, secuencias, fragmentación, textura distinta.</li><li><strong>Recapitulación (A')</strong>: retorno del material de la exposición, a menudo modificado y con cierre fuerte en la tónica.</li></ul><p>El pequeño ternario no es todavía una forma de movimiento completo, sino un <strong>tipo de tema</strong> que puede aparecer como tema principal, tema subordinado o base de un movimiento de variaciones.</p>"
        },
        {
          "type": "text",
          "h": "Organización apretada y organización suelta",
          "html": "<p>Caplin distingue grados de <strong>apretado</strong> (<em>tight-knit</em>) y <strong>suelto</strong> (<em>loose</em>) en la organización formal:</p><ul><li>Un tema <strong>apretado</strong> tiene funciones claras, simetría, estabilidad tonal y cadencias previsibles (la sentence o el período típicos).</li><li>Un pasaje <strong>suelto</strong> presenta mayor asimetría, mayor variedad, cadencias evitadas o debilitadas, secuencias amplias, cambios de textura y mayor extensión.</li></ul><p>El comienzo contrastante del pequeño ternario es el ámbito por excelencia de la organización suelta: allí el compositor puede «salirse» del molde sin perder el sentido de la forma.</p>"
        },
        {
          "type": "text",
          "h": "El pequeño binario",
          "html": "<p>El <strong>pequeño binario</strong> (<em>small binary</em>) es un tema en dos partes:</p><ul><li><strong>Primera parte</strong>: una frase o tema que va de la tónica a la dominante (o a otra tonalidad cercana), a menudo con una cadencia.</li><li><strong>Segunda parte</strong>: comienza contrastando y conduce de vuelta a la tónica, con frecuencia mediante secuencias y dominantes de la tónica, y termina con cadencia.</li></ul><p>Puede ser <strong>reexpositivo</strong> si la segunda parte reexpone material de la primera, o no serlo. Se distingue del pequeño ternario en que no tiene una recapitulación clara de la exposición como sección independiente. El <strong>binario redondeado</strong> (<em>rounded binary</em>) se considera una versión del pequeño ternario con repeticiones de las secciones.</p>"
        },
        {
          "type": "table",
          "head": [
            "Forma",
            "Secciones",
            "Funciones",
            "Cierre"
          ],
          "rows": [
            [
              "<strong>Pequeño ternario</strong>",
              "A – B – A'",
              "Exposición + comienzo contrastante + recapitulación",
              "La recapitulación suele cerrar en tónica"
            ],
            [
              "<strong>Binario redondeado</strong>",
              "A : B A' :",
              "Exposición repetida + contraste y recapitulación",
              "Cierre en tónica; es una variante del ternario"
            ],
            [
              "<strong>Pequeño binario</strong>",
              "Parte I – Parte II",
              "Primera parte hacia la dominante; segunda parte de retorno",
              "Segunda parte cierra en tónica"
            ],
            [
              "<strong>Comienzo contrastante</strong>",
              "B",
              "Organización suelta, alejamiento tonal",
              "Prepara el retorno de A'"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Pequeño ternario: exposición, contraste y recapitulación",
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
                "l": "A: exposición",
                "s": "I (idea básica)"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "A: exposición",
                "s": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "A: cierre",
                "s": "V–I"
              },
              {
                "n": [
                  "A3",
                  "C4",
                  "E4",
                  "A4"
                ],
                "l": "B: contraste",
                "s": "VI (alejamiento)"
              },
              {
                "n": [
                  "D3",
                  "F3",
                  "A3",
                  "D4"
                ],
                "l": "B: contraste",
                "s": "II (secuencia)"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "B: preparación",
                "s": "V7 de la tónica"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "A': recapitulación",
                "s": "I"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "A': cadencia",
                "s": "V7"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "A': cierre",
                "s": "I (CAP)"
              }
            ]
          },
          "caption": "Esquema armónico del <b>pequeño ternario</b>: A afirma la tónica y cierra; B abre el ámbito de la submediante y la supertónica, con secuencia y dominante de la tónica; A' retoma la idea inicial y cierra con cadencia auténtica. Las etiquetas indican funciones, no límites de compases."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Escuchar la forma ternaria",
          "html": "<p>En el pequeño ternario el oyente percibe tres momentos: <strong>afirmación</strong> (A), <strong>alejamiento</strong> (B) y <strong>retorno</strong> (A'). Si no hay sensación de retorno, probablemente estés ante un binario. Si hay retorno pero no una sección intermedia contrastante, piensa en una reexposición interna de un período ampliado.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Caplin, caps. 6–7:</strong> «Exposition», «Contrasting Middle», «Loose Organization», «Recapitulation»; «First Part», «Second Part», «Deviations from the Norm» (pequeño binario). <strong>Kühn, cap. F:</strong> formas binarias y ternarias; <strong>Zamacois:</strong> tipos binario y ternario (Módulo 15).</p>"
        }
      ],
      "exercises": [
        {
          "title": "Partes del pequeño ternario",
          "prompt": "Nombra las tres secciones del pequeño ternario y la función de cada una.",
          "hint": "A exposición; B comienzo contrastante; A' recapitulación.",
          "solution": "<p><strong>A (exposición)</strong>: presenta el material y la tónica. <strong>B (comienzo contrastante)</strong>: se aleja con organización más suelta, secuencias y otras tonalidades. <strong>A' (recapitulación)</strong>: retorna el material de A, a menudo modificado, y cierra en la tónica.</p>"
        },
        {
          "title": "Ternario o binario",
          "prompt": "Un tema tiene dos partes: la primera va de I a V; la segunda comienza con material nuevo, modula y vuelve a I sin reexponer claramente la primera parte. ¿Qué tipo es y por qué?",
          "hint": "No hay recapitulación clara de A: pequeño binario.",
          "solution": "<p>Es un <strong>pequeño binario</strong>: dos partes articuladas por el movimiento hacia la dominante y el retorno a la tónica. No se percibe una recapitulación independiente de la primera parte, por lo que no es un pequeño ternario.</p>"
        },
        {
          "title": "Organización suelta",
          "prompt": "Cita tres rasgos que hacen «suelta» la organización del comienzo contrastante B.",
          "hint": "Secuencias, fragmentación, cadencias evitadas, cambios de textura, alejamiento tonal.",
          "solution": "<p>El comienzo contrastante suele presentar <strong>secuencias amplias</strong>, <strong>fragmentación</strong>, <strong>inestabilidad tonal</strong> (modulaciones o tonicizaciones), <strong>cadencias débiles o evitadas</strong>, cambios de textura y mayor asimetría. Todo ello lo distingue de la organización más apretada de la exposición.</p>"
        }
      ],
      "quiz": [
        {
          "q": "La recapitulación del pequeño ternario cumple la función de…",
          "options": [
            "presentar material nuevo",
            "retornar el material de la exposición y cerrar",
            "modular a la dominante",
            "abrir un desarrollo"
          ],
          "answer": 1,
          "explain": "A' retoma el material de la exposición, a menudo transformado, y conduce al cierre en la tónica."
        },
        {
          "q": "¿Qué diferencia al pequeño binario del pequeño ternario?",
          "options": [
            "El binario no tiene dos partes",
            "El binario carece de una recapitulación autónoma clara de la exposición",
            "El binario solo existe en el Romanticismo",
            "El ternario no tiene cadencia"
          ],
          "answer": 1,
          "explain": "El pequeño binario se organiza en dos partes articuladas por el paso a la dominante y el retorno; el ternario tiene exposición, contraste y recapitulación."
        },
        {
          "q": "El comienzo contrastante (B) se caracteriza por…",
          "options": [
            "organización más suelta y alejamiento tonal",
            "una presentación estable de la tónica",
            "una cadencia perfecta inicial",
            "repetir literalmente toda la exposición"
          ],
          "answer": 0,
          "explain": "B suele tener organización suelta, secuencias, fragmentación y alejamiento tonal para preparar el retorno."
        }
      ],
      "takeaways": [
        "El pequeño ternario tiene tres funciones: exposición (A), comienzo contrastante (B), recapitulación (A').",
        "El comienzo contrastante B suele presentar organización suelta.",
        "El pequeño binario tiene dos partes articuladas por el paso a la dominante y el retorno.",
        "El binario redondeado se considera una variante del pequeño ternario.",
        "Reconocer el retorno de A' es clave para distinguir ternario de binario."
      ]
    },
    {
      "id": "m19l7",
      "title": "Regiones más sueltas: tema subordinado, transición y cierre",
      "subtitle": "Cómo se afloja la organización al salir del tema principal: tema subordinado, grupo de temas subordinados, transición modulante o no modulante y sección de cierre.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Caplin, Classical Form, caps. 8–9",
        "Zamacois, Curso de formas musicales (sonata, cap. V)",
        "Kühn, Tratado de la forma musical (cap. F)"
      ],
      "objectives": [
        "Reconocer las técnicas que aflojan la organización temática.",
        "Explicar la función del tema subordinado y del grupo de temas subordinados.",
        "Distinguir transición modulante, no modulante y de dos partes.",
        "Identificar la sección de cierre y su relación con la cadencia."
      ],
      "intro": "Después del tema principal, la música clásica suele abandonar la organización apretada del inicio para entrar en regiones más sueltas: un <strong>tema subordinado</strong> en otra tonalidad, una <strong>transición</strong> que prepara ese cambio y una <strong>sección de cierre</strong> que lo confirma. Son las piezas que hacen posible la gran forma de sonata.",
      "sections": [
        {
          "type": "text",
          "h": "Aflojar la organización",
          "html": "<p>Caplin llama <strong>técnicas de aflojamiento</strong> (<em>loosening techniques</em>) a los recursos que vuelven más flexible la organización formal. Entre ellos:</p><ul><li><strong>Funciones sentenciales más sueltas</strong>: continuaciones ampliadas, presentaciones irregulares, frases cadenciales expandidas.</li><li><strong>Progresiones cadenciales expandidas</strong>: la cadencia ocupa varios compases con predominantes extendidas y dominantes prolongadas.</li><li><strong>Mayor extensión y asimetría</strong>: frases más largas o irregulares.</li><li><strong>Modulación y tonicización</strong>: la música se aleja de la tónica de inicio y establece una tonalidad subordinada.</li><li><strong>Mayor cromatismo y variedad</strong>: acordes alterados, secuencias, cambios de textura.</li></ul>"
        },
        {
          "type": "text",
          "h": "El tema subordinado",
          "html": "<p>El <strong>tema subordinado</strong> (<em>subordinate theme</em>) es el tema que sigue al tema principal y a la transición, y que establece la <strong>tonalidad subordinada</strong> (en obras mayores, casi siempre la dominante; en menores, el relativo mayor o la dominante).</p><p>El tema subordinado suele ser más <strong>suelto</strong> que el principal: más amplio, lírico, con cadencias expandidas y a menudo con un carácter contrastante. Puede haber un <strong>grupo de temas subordinados</strong> (<em>subordinate-theme group</em>) de dos o más temas; cada tema suele cerrar con una cadencia auténtica perfecta, y el último de ellos confirma la tonalidad subordinada.</p><p>Su organización interna puede ser una sentence, un período, un tema híbrido o una forma ternaria; lo específico es su <strong>posición tonal y su función de contraste</strong>.</p>"
        },
        {
          "type": "text",
          "h": "La transición",
          "html": "<p>La <strong>transición</strong> (<em>transition</em>) es la función intertemática que desestabiliza la tónica inicial y prepara la llegada del tema subordinado. Caplin distingue:</p><ul><li><strong>Transición modulante</strong>: abandona la tonalidad inicial y modula a la tonalidad subordinada; termina normalmente sobre la dominante de esa nueva tonalidad.</li><li><strong>Transición no modulante</strong>: permanece en la tonalidad inicial, pero suele terminar igualmente sobre la dominante, creando la expectativa de un tema subordinado que aparecerá en otra tonalidad (o en la misma, según el caso).</li><li><strong>Transición en dos partes</strong>: combina una primera parte no modulante con una segunda modulante.</li></ul><p>La transición suele contener secuencias, fragmentación y progresiones de dominantes encadenadas; puede tener organización sentencial o más libre.</p>"
        },
        {
          "type": "text",
          "h": "La sección de cierre",
          "html": "<p>La <strong>sección de cierre</strong> (<em>closing section</em>) aparece al final de la exposición o del tema subordinado, después de que la tonalidad subordinada ha sido confirmada. Su función es <strong>reforzar el cierre tonal</strong> mediante cadencias auténticas repetidas o expandidas, a menudo con material nuevo o derivado del tema subordinado. En la recapitulación, el cierre se ajusta a la tonalidad principal.</p>"
        },
        {
          "type": "table",
          "head": [
            "Función intertemática",
            "Posición",
            "Objetivo tonal",
            "Recursos frecuentes"
          ],
          "rows": [
            [
              "<strong>Tema principal</strong>",
              "Inicio",
              "Tónica (o modo inicial)",
              "Sentence, período, híbrido, pequeño ternario"
            ],
            [
              "<strong>Transición</strong>",
              "Entre tema principal y subordinado",
              "Sale de la tónica; suele llegar a la dominante de la tonalidad subordinada",
              "Secuencia, fragmentación, dominantes encadenadas"
            ],
            [
              "<strong>Tema subordinado</strong>",
              "Tras la transición",
              "Establece la tonalidad subordinada",
              "Organización más suelta; cadencias expandidas"
            ],
            [
              "<strong>Sección de cierre</strong>",
              "Final de la exposición",
              "Confirma la tonalidad subordinada",
              "Cadencias auténticas repetidas o expandidas"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "De la tónica a la tonalidad subordinada: transición y llegada",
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
                "l": "Tema principal",
                "s": "I (Do mayor)"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "Transición",
                "s": "VI = II de Sol"
              },
              {
                "n": [
                  "D3",
                  "F#3",
                  "C4",
                  "A4"
                ],
                "l": "Transición",
                "s": "V7 de Sol (D7)"
              },
              {
                "n": [
                  "G2",
                  "D3",
                  "B3",
                  "G4"
                ],
                "l": "Tema subordinado",
                "s": "I de Sol (Sol mayor)"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Cierre",
                "s": "IV de Sol"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "F#4",
                  "A4"
                ],
                "l": "Cierre",
                "s": "V7 de Sol"
              },
              {
                "n": [
                  "G2",
                  "D3",
                  "B3",
                  "G4"
                ],
                "l": "CAP en Sol",
                "s": "I de Sol"
              }
            ]
          },
          "caption": "Esquema de exposición en Do mayor: la transición usa La menor como acorde común (VI en Do = II en Sol), confirma con Re7 (V7/Sol) y llega a la tónica subordinada, Sol mayor. El tema subordinado y su cierre confirman la nueva tonalidad. En la recapitulación, este material se «ajustará» para quedar en Do."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "¿Transición o tema subordinado?",
          "html": "<p>Pregunta siempre por la <strong>función tonal</strong>: la transición <strong>abandona</strong> la tónica y <strong>prepara</strong> una llegada; el tema subordinado <strong>establece</strong> la nueva tonalidad y suele tener material temático reconocible. La frontera puede ser borrosa (Caplin habla de <em>obscured boundary</em>), y a veces una transición continúa en el tema subordinado.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Caplin, caps. 8–9:</strong> «Subordinate Theme», «Looser Sentential Functions», «Additional Loosening Techniques», «Multiple Subordinate Themes», «Closing Section», «Transition», «Modulating Versus Nonmodulating Transitions», «Two-Part Transition». Ejemplos: Mozart, Sonata K. 576, i, 28–58; Beethoven, Sonata op. 2/2, i, 92–116; Haydn, Trío Hob. XV:30, i, 15–44.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Función de la transición",
          "prompt": "Explica la diferencia entre transición modulante y no modulante, y di en qué suelen coincidir ambas.",
          "hint": "Modulante cambia de tonalidad; no modulante permanece en la inicial; ambas suelen terminar en la dominante y preparar la llegada del tema subordinado.",
          "solution": "<p>La <strong>transición modulante</strong> abandona la tonalidad inicial y modula a la subordinada; la <strong>no modulante</strong> permanece en la tonalidad inicial. Ambas suelen desestabilizar el inicio, usar secuencias o fragmentación y terminar sobre la <strong>dominante</strong> (de la tonalidad inicial o de la subordinada), creando la expectativa de la llegada del tema subordinado.</p>"
        },
        {
          "title": "Técnicas de aflojamiento",
          "prompt": "Menciona cuatro técnicas que vuelven más «suelta» la organización de un tema subordinado.",
          "hint": "Cadencias expandidas, mayor extensión y asimetría, secuencias, cromatismo, presentaciones irregulares.",
          "solution": "<p>Entre las técnicas de aflojamiento están: <strong>funciones sentenciales más sueltas</strong> (presentaciones y continuaciones ampliadas o irregulares), <strong>progresiones cadenciales expandidas</strong>, <strong>mayor extensión y asimetría</strong>, <strong>secuencias y cromatismo</strong>, y <strong>modulación o tonicización</strong> hacia tonalidades vecinas. El tema subordinado suele combinar varias.</p>"
        },
        {
          "title": "Sección de cierre",
          "prompt": "¿Qué función cumple la sección de cierre en la exposición y cómo suele hacerlo?",
          "hint": "Confirma la tonalidad subordinada mediante cadencias auténticas repetidas o expandidas.",
          "solution": "<p>La <strong>sección de cierre</strong> aparece al final de la exposición (o del grupo subordinado) para <strong>reforzar la tonalidad subordinada</strong>. Lo hace con cadencias auténticas repetidas o expandidas, a menudo sobre material derivado del tema subordinado o con gestos cadenciales nuevos.</p>"
        }
      ],
      "quiz": [
        {
          "q": "El tema subordinado de una obra en modo mayor suele establecer…",
          "options": [
            "la tónica inicial",
            "la tonalidad de la dominante (o el relativo)",
            "una tonalidad lejana sin relación",
            "el modo frigio"
          ],
          "answer": 1,
          "explain": "En una obra mayor, la tonalidad subordinada es casi siempre la dominante; en menor, el relativo mayor o la dominante."
        },
        {
          "q": "Una transición no modulante…",
          "options": [
            "se queda en la tonalidad inicial, a menudo hasta la dominante",
            "cambia obligatoriamente al relativo menor",
            "no puede usar secuencias",
            "concluye siempre en la tónica"
          ],
          "answer": 0,
          "explain": "La transición no modulante permanece en la tonalidad inicial y suele terminar en su dominante."
        },
        {
          "q": "La sección de cierre se reconoce por…",
          "options": [
            "presentar el tema principal en la tónica",
            "las cadencias auténticas repetidas o expandidas que confirman la tonalidad subordinada",
            "una fuga a cuatro voces",
            "un cambio de compás"
          ],
          "answer": 1,
          "explain": "La sección de cierre refuerza el cierre tonal con cadencias auténticas, repetidas o expandidas."
        }
      ],
      "takeaways": [
        "Las técnicas de aflojamiento (cadencias expandidas, secuencias, cromatismo, asimetría) vuelven más flexible la organización.",
        "El tema subordinado establece la tonalidad subordinada y suele ser más suelto que el principal.",
        "La transición puede ser modulante, no modulante o de dos partes.",
        "La sección de cierre confirma la tonalidad subordinada con cadencias repetidas o expandidas.",
        "La función tonal ayuda a distinguir transición de tema subordinado."
      ]
    },
    {
      "id": "m19l8",
      "title": "Desarrollo, recapitulación y coda",
      "subtitle": "Organización tonal del desarrollo, pre-core/core, retransición; la recapitulación y el ajuste del tema subordinado; funciones de la coda.",
      "minutes": 30,
      "level": 2,
      "sources": [
        "Caplin, Classical Form, caps. 10–12",
        "Zamacois, Curso de formas musicales (desarrollo y reexposición)",
        "Kühn, Tratado de la forma musical (cap. G)"
      ],
      "objectives": [
        "Explicar la organización tonal y funcional del desarrollo.",
        "Reconocer pre-core, core y retransición.",
        "Analizar los cambios de la recapitulación respecto de la exposición.",
        "Identificar las funciones de la coda en la forma de sonata."
      ],
      "intro": "Después de la exposición llega el <strong>desarrollo</strong>, la sección donde el material se «trabaja» y se aleja de la tónica; luego la <strong>recapitulación</strong> devuelve el tema principal y ajusta el subordinado a la tonalidad inicial; finalmente, la <strong>coda</strong> puede prolongar y compensar el cierre. Estas tres funciones completan la forma de sonata y muchas otras formas de movimiento.",
      "sections": [
        {
          "type": "text",
          "h": "El desarrollo",
          "html": "<p>El <strong>desarrollo</strong> (<em>development</em>) es una sección de organización suelta que sigue a la exposición. Caplin distingue en él:</p><ul><li><strong>Organización tonal</strong>: el desarrollo abandona la tónica y establece una o varias <strong>tonalidades de desarrollo</strong>; la principal suele ser la submediante (VI) en obras mayores, o la mediante (III), con otras secundarias. También puede haber una <strong>tonalidad de desarrollo secundaria</strong>.</li><li><strong>Pre-core</strong>: pasaje inicial que prepara el núcleo, a menudo de carácter transitorio o modulante; puede ser una unidad temática de tipo sentencial que lleva a la dominante de la tonalidad de desarrollo.</li><li><strong>Core</strong>: núcleo del desarrollo, donde el material se somete a elaboración intensa: secuencias, imitaciones, cánones, aumento del ritmo armónico y de la actividad rítmica, textura más densa, cromatismo. Es el momento de mayor tensión («trabajo» temático).</li><li><strong>Retransición</strong> (<em>retransition</em>): parte final que prepara el regreso de la tónica, normalmente mediante la dominante de la tonalidad principal (a menudo un pedal de dominante).</li></ul><p>No todos los desarrollos tienen core: existen desarrollos sin núcleo, más breves o basados en otros procedimientos.</p>"
        },
        {
          "type": "text",
          "h": "La recapitulación",
          "html": "<p>La <strong>recapitulación</strong> (<em>recapitulation</em>) reexposición transformada del material de la exposición: el tema principal vuelve en la tónica y el tema subordinado se <strong>ajusta</strong> (<em>adjustment</em>) para permanecer en la tonalidad principal, resolviendo el conflicto tonal de la exposición.</p><ul><li><strong>Tema principal</strong>: suele volver como en la exposición, con cambios ornamentales o ampliaciones.</li><li><strong>Transición</strong>: puede cambiar su rumbo tonal; a veces se <strong>fusiona</strong> con el tema principal (<em>fusion of main theme and transition</em>) para dirigirse directamente al tema subordinado en la tónica.</li><li><strong>Tema subordinado</strong>: se transporta y ajusta a la tónica; conserva su organización suelta, pero ahora afirma la tonalidad principal con mayor amplitud.</li><li><strong>Desarrollo secundario</strong> (<em>secondary development</em>): en algunas recapitulaciones aparece un pasaje nuevo con secuencias y tonicizaciones de regiones bemoladas antes del tema subordinado.</li></ul>"
        },
        {
          "type": "table",
          "head": [
            "Sección",
            "Función principal",
            "Tonalidad",
            "Recursos típicos"
          ],
          "rows": [
            [
              "<strong>Exposición</strong>",
              "Presentar tema principal, transición, subordinado y cierre",
              "Tónica → subordinada",
              "Tema principal apretado; subordinado suelto"
            ],
            [
              "<strong>Desarrollo</strong>",
              "Elaborar y alejar el material",
              "Tonalidades de desarrollo (VI, III, etc.)",
              "Pre-core, core, retransición; secuencias, imitaciones"
            ],
            [
              "<strong>Recapitulación</strong>",
              "Resolver el conflicto tonal y cerrar en la tónica",
              "Tónica",
              "Ajuste del subordinado; fusión; desarrollo secundario"
            ],
            [
              "<strong>Coda</strong>",
              "Prolongar y compensar el cierre",
              "Tónica (con posibles tonicizaciones)",
              "Cadencias expandidas, material temático, gestos finales"
            ]
          ]
        },
        {
          "type": "text",
          "h": "La coda",
          "html": "<p>La <strong>coda</strong> es una función de enmarcado posterior al final de la recapitulación. Caplin estudia tres aspectos:</p><ul><li><strong>Comienzo de la coda</strong> (<em>start of the coda</em>): cómo se articula su inicio respecto del final de la recapitulación (a menudo con una cadencia o un gesto de cierre).</li><li><strong>Organización fraseológica</strong>: puede contener temas propios, a menudo de organización suelta y con cadencias expandidas.</li><li><strong>Funciones compensatorias</strong> (<em>compensatory functions</em>): la coda puede compensar lo que la recapitulación no pudo desarrollar (por ejemplo, material del desarrollo, regiones tonales, gestos conclusivos) y dar mayor equilibrio al movimiento.</li></ul><p>No todas las obras tienen coda; cuando aparece, suele reforzar el cierre y ampliar la expresión final.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Desarrollo y retransición: del VI a la dominante de la tónica",
          "staff": {
            "clef": "grand",
            "key": 0,
            "events": [
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "Desarrollo: VI",
                "s": "La menor (tonalidad de desarrollo)"
              },
              {
                "n": [
                  "D3",
                  "F3",
                  "A3",
                  "D4"
                ],
                "l": "Secuencia",
                "s": "II (modelo)"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "Retransición",
                "s": "V de Do (pedal)"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "dominante de la tónica"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Recapitulación",
                "s": "I (tema principal)"
              }
            ]
          },
          "caption": "Esquema tonal mínimo de un desarrollo: se afirma una tonalidad de desarrollo (VI, La menor), se secuencia el material y una <b>retransición</b> sobre la dominante de Do prepara el regreso de la tónica en la recapitulación."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Tres preguntas para analizar un desarrollo",
          "html": "<ol><li>¿Cuál es la <b>tonalidad de desarrollo</b> principal y hay alguna secundaria?</li><li>¿Dónde está el <b>core</b> y qué recursos de elaboración usa (secuencia, imitación, canon, aumento del ritmo armónico)?</li><li>¿Cómo se prepara el regreso? → <b>retransición</b> sobre la dominante de la tónica.</li></ol>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Caplin, caps. 10–12:</strong> «Tonal Organization», «Pre-Core/Core Technique», «Development Sections Without a Core», «Retransition»; «Main Theme», «Transition», «Fusion of Main Theme and Transition», «Subordinate Theme (Group)», «Secondary Development»; «Start of the Coda», «Phrase-Structural Organization», «Compensatory Functions».</p>"
        }
      ],
      "exercises": [
        {
          "title": "Pre-core, core, retransición",
          "prompt": "Define las tres partes del desarrollo y di cuál prepara el regreso de la tónica.",
          "hint": "Pre-core: prepara el núcleo; core: elabora el material con secuencias/imitaciones; retransición: prepara la vuelta a la tónica, a menudo sobre la dominante.",
          "solution": "<p><strong>Pre-core</strong>: pasaje inicial que conduce hacia el núcleo y suele establecer la tonalidad de desarrollo. <strong>Core</strong>: núcleo de elaboración intensa (secuencias, imitaciones, cánones, aceleración rítmica y armónica). <strong>Retransición</strong>: parte final que prepara el regreso de la tónica, normalmente mediante la dominante de la tonalidad principal.</p>"
        },
        {
          "title": "El ajuste en la recapitulación",
          "prompt": "¿Qué significa que el tema subordinado se «ajusta» en la recapitulación?",
          "hint": "Se transporta y modifica para quedar en la tonalidad principal (la tónica), resolviendo el conflicto tonal.",
          "solution": "<p>En la exposición el tema subordinado está en la tonalidad subordinada; en la recapitulación se <strong>ajusta</strong> (se transporta y se modifica si es necesario) para permanecer en la <strong>tonalidad principal</strong>. Así se resuelve la tensión tonal que estructuraba la forma y la obra puede cerrar en su tónica.</p>"
        },
        {
          "title": "Función de la coda",
          "prompt": "Menciona dos funciones que puede cumplir la coda según Caplin.",
          "hint": "Prolongar el cierre con cadencias expandidas; compensar material o regiones tonales no desarrolladas.",
          "solution": "<p>La coda puede <strong>prolongar y reforzar el cierre</strong> con cadencias expandidas y gestos conclusivos, y puede cumplir <strong>funciones compensatorias</strong>: recuperar material del desarrollo u otras regiones tonales, ampliando el equilibrio y la expresión del final. También puede tener temas propios de organización suelta.</p>"
        }
      ],
      "quiz": [
        {
          "q": "La retransición tiene como función principal…",
          "options": [
            "presentar el tema subordinado por primera vez",
            "preparar el regreso de la tonalidad principal, a menudo con la dominante",
            "iniciar el desarrollo secundario",
            "cerrar la coda"
          ],
          "answer": 1,
          "explain": "La retransición prepara el regreso de la tónica, frecuentemente mediante la dominante de la tonalidad principal."
        },
        {
          "q": "En el desarrollo, el «core» se caracteriza por…",
          "options": [
            "la exposición del tema principal en la tónica",
            "la elaboración intensa del material mediante secuencias, imitaciones y mayor actividad",
            "la presentación de un tema nuevo en la dominante",
            "la cadencia final de la obra"
          ],
          "answer": 1,
          "explain": "El core es el núcleo de elaboración del desarrollo, con secuencias, imitaciones, cánones y aumento de la actividad armónica y rítmica."
        },
        {
          "q": "El ajuste del tema subordinado en la recapitulación consiste en…",
          "options": [
            "cambiarlo por material nuevo",
            "transportarlo y modificarlo para que quede en la tonalidad principal",
            "eliminarlo definitivamente",
            "tocarlo más fuerte"
          ],
          "answer": 1,
          "explain": "El ajuste permite que el tema subordinado, que en la exposición estaba en otra tonalidad, quede en la tonalidad principal."
        }
      ],
      "takeaways": [
        "El desarrollo organiza tonalidades de desarrollo y suele tener pre-core, core y retransición.",
        "El core es el núcleo de elaboración (secuencias, imitaciones, cánones, aceleración).",
        "La retransición prepara el regreso de la tónica, a menudo mediante su dominante.",
        "La recapitulación ajusta el tema subordinado a la tónica y puede fusionar tema principal y transición.",
        "La coda prolonga el cierre y puede cumplir funciones compensatorias."
      ]
    },
    {
      "id": "m19l9",
      "title": "Las formas de movimiento completo",
      "subtitle": "Sonata, movimiento lento, minueto/trío, rondó y concierto: cómo las funciones de Caplin se integran en el movimiento entero.",
      "minutes": 32,
      "level": 3,
      "sources": [
        "Caplin, Classical Form, caps. 13–17 y glosario",
        "Zamacois, Curso de formas musicales (sonata, sinfonía, obertura, concierto)",
        "Kühn, Tratado de la forma musical (cap. G)",
        "Piston, Armonía (formas clásicas)"
      ],
      "objectives": [
        "Reconocer la organización tonal global de la forma de sonata clásica.",
        "Diferenciar sonata, forma ternaria amplia, sonata sin desarrollo y variaciones en movimientos lentos.",
        "Identificar minueto/trío, rondó (de cinco partes y sonata-rondó) y concierto.",
        "Aplicar el vocabulario de funciones formales a una audición completa."
      ],
      "intro": "Las funciones que estudiamos en las frases y los temas se combinan en las <strong>formas de movimiento completo</strong> de la música clásica: sonata, movimiento lento, minueto y trío, rondó y concierto. Caplin no las presenta como esquemas rígidos, sino como grandes articulaciones de funciones intertemáticas y tonales. Esta lección resume los capítulos 13–17 y sirve de puente con los módulos 15 y 16 de Zamacois.",
      "sections": [
        {
          "type": "text",
          "h": "La forma de sonata",
          "html": "<p>La <strong>forma de sonata</strong> es la forma de movimiento completo más importante del Clasicismo. Organiza tres grandes regiones:</p><ol><li><strong>Exposición</strong>: tema principal (o grupo de tema principal) en la tónica, transición, tema subordinado (o grupo) en la tonalidad subordinada y sección de cierre. Sus metas cadenciales están jerarquizadas: la cadencia del tema subordinado suele ser la más fuerte de la exposición.</li><li><strong>Desarrollo</strong>: pre-core, core y retransición; elabora el material y recorre tonalidades de desarrollo.</li><li><strong>Recapitulación</strong>: retorno del tema principal y ajuste del tema subordinado a la tónica; puede incluir desarrollo secundario, fusión de tema principal y transición, etc. Puede seguir una <strong>coda</strong>.</li></ol><p>Caplin insiste en que la <strong>organización tonal global</strong> —qué cadencias se alcanzan y con qué fuerza— importa tanto como el orden de los temas. También estudia la <strong>introducción lenta</strong> y los casos de frontera borrosa entre transición y tema subordinado.</p>"
        },
        {
          "type": "text",
          "h": "Movimientos lentos, minueto y trío",
          "html": "<p>En los movimientos lentos de sonatas, sinfonías y cuartetos Caplin distingue varias formas:</p><ul><li><strong>Forma de sonata en movimiento lento</strong>: con exposición, desarrollo y recapitulación, a menudo con ausencia de desarrollo o con desarrollos breves.</li><li><strong>Ternario amplio</strong> (<em>large ternary</em>): tres secciones amplias (A – B – A'), con un tema interior contrastante en B y un retorno de A; puede tener coda.</li><li><strong>Sonata sin desarrollo</strong>: exposición seguida inmediatamente de recapitulación; a veces con recapitulación truncada (solo el tema principal).</li><li><strong>Tema con variaciones</strong>: un tema cerrado (a menudo un pequeño ternario o binario) seguido de variaciones; suele incluir una variación en la modalidad opuesta (<em>minore</em>/<em>maggiore</em>).</li></ul><p>El <strong>minueto/trío</strong> (<em>minuet/trio form</em>) es la forma del minueto y del scherzo clásicos: un <strong>minueto</strong> (A) con repeticiones internas, un <strong>trío</strong> contrastante (B) y la reaparición del minueto (<em>da capo</em>), a menudo sin repetir los ritornelos. El trío se construye también como minueto o binario y suele estar en la misma tónica (con cambio de modo) o en una tonalidad vecina.</p>"
        },
        {
          "type": "text",
          "h": "Rondó y concierto",
          "html": "<p>El <strong>rondó</strong> (<em>rondo</em>) es una forma de movimiento completo en la que un <strong>estribillo</strong> (<em>refrain</em>) se alterna con <strong>episodios</strong> o <strong>coplas</strong> (<em>couplets</em>). Caplin distingue el <strong>rondó de cinco partes</strong> (A–B–A–C–A, con posibles variantes) y el <strong>sonata-rondó</strong>, que combina el retorno del estribillo con la lógica tonal de la sonata. También considera estribillos abreviados, incompletos o ampliados.</p><p>La <strong>forma de concierto</strong> (<em>concerto form</em>) es una forma de movimiento completo con seis secciones:</p><ol><li><strong>Ritornelo inicial</strong> (<em>opening ritornello</em>): la orquesta presenta el material principal y permanece en la tónica; funciona como una exposición sin modulación.</li><li><strong>Exposición del solista</strong> (<em>solo exposition</em>): el solista (con la orquesta) presenta el tema principal, la transición, el tema subordinado y el cierre; puede incluir un tema principal alternativo.</li><li><strong>Ritornelo en la tonalidad subordinada</strong> (<em>subordinate-key ritornello</em>): la orquesta confirma la tonalidad subordinada.</li><li><strong>Desarrollo del solista</strong> (<em>solo development</em>).</li><li><strong>Recapitulación del solista</strong> (<em>solo recapitulation</em>).</li><li><strong>Ritornelo final</strong> (<em>closing ritornello</em>): la orquesta cierra; en Mozart y Beethoven suele incluir la <strong>cadenza</strong> del solista.</li></ol>"
        },
        {
          "type": "table",
          "head": [
            "Forma",
            "Grandes secciones",
            "Rasgo distintivo"
          ],
          "rows": [
            [
              "<strong>Sonata</strong>",
              "Exposición – Desarrollo – Recapitulación (+ coda)",
              "Conflicto tonal tónica/subordinada y ajuste en la recapitulación"
            ],
            [
              "<strong>Ternario amplio</strong>",
              "A – B – A'",
              "Tema interior contrastante; sin desarrollo temático extenso"
            ],
            [
              "<strong>Sonata sin desarrollo</strong>",
              "Exposición – Recapitulación",
              "Ausencia de desarrollo; a veces recapitulación truncada"
            ],
            [
              "<strong>Tema con variaciones</strong>",
              "Tema – variaciones",
              "Variación ornamental, armónica, de textura; minore/maggiore"
            ],
            [
              "<strong>Minueto/trío</strong>",
              "Minueto – Trío – Minueto (da capo)",
              "Ritmo ternario, carácter de danza, contraste de trío"
            ],
            [
              "<strong>Rondó</strong>",
              "Estribillo – coplas / estribillo – sonata-rondó",
              "Alternancia de estribillo y episodios"
            ],
            [
              "<strong>Concierto</strong>",
              "Ritornelo – solista – ritornelo – desarrollo – recapitulación – ritornelo",
              "Diálogo orquesta/solista; cadenza"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Forma de sonata: tonalidades y grandes funciones",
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
                "l": "Tema principal",
                "s": "I (Do mayor)"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "Transición",
                "s": "modula hacia Sol"
              },
              {
                "n": [
                  "D3",
                  "F#3",
                  "C4",
                  "A4"
                ],
                "l": "Dominante de Sol",
                "s": "V7/Sol"
              },
              {
                "n": [
                  "G2",
                  "D3",
                  "B3",
                  "G4"
                ],
                "l": "Tema subordinado",
                "s": "I de Sol"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "Desarrollo",
                "s": "VI (La menor)"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Retransición",
                "s": "V7 de Do"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Recapitulación",
                "s": "I (tema principal)"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "C4",
                  "F#4"
                ],
                "l": "Tema subordinado ajustado",
                "s": "V7 de Do"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Cierre",
                "s": "I (Do mayor)"
              }
            ]
          },
          "caption": "Recorrido tonal esquemático de una forma de sonata en Do mayor: la exposición sale hacia Sol mayor; el desarrollo se mueve por La menor y retransiciona sobre Sol7; la recapitulación devuelve el tema principal y ajusta el subordinado a Do, cerrando en la tónica."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Del tema al movimiento",
          "html": "<p>No pierdas de vista la <strong>jerarquía</strong>: una frase sentencial puede ser el tema principal; el tema principal puede ser la primera unidad de una exposición; la exposición es una sección de la forma de sonata; y la forma de sonata es la forma de un movimiento. Las mismas categorías (presentación, continuación, cadencia) reaparecen en niveles distintos.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Caplin, caps. 13–17:</strong> «Sonata Form», «Slow-Movement Forms», «Minuet/Trio Form», «Rondo Forms», «Concerto Form». Ejemplos: Haydn, Cuarteto op. 74/3, iv, 1–8; Mozart, Sinfonía K. 504, i, 37–45; Beethoven, Sonata op. 7, iii, 1–24; Mozart, Concierto K. 466, i. Compara con Zamacois, Módulos 15 y 16.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Secciones de la sonata",
          "prompt": "Enumera las tres grandes secciones de la forma de sonata y las funciones que contiene cada una.",
          "hint": "Exposición (tema principal, transición, subordinado, cierre); desarrollo (pre-core, core, retransición); recapitulación (tema principal, transición, subordinado ajustado, coda opcional).",
          "solution": "<p><strong>Exposición</strong>: tema principal (o grupo), transición, tema subordinado (o grupo) y sección de cierre; la tonalidad subordinada se establece y confirma. <strong>Desarrollo</strong>: pre-core, core y retransición; elabora el material en tonalidades de desarrollo. <strong>Recapitulación</strong>: retorno del tema principal, transición (a veces fusionada), tema subordinado ajustado a la tónica y cierre; puede seguir una coda.</p>"
        },
        {
          "title": "Concierto y ritornelos",
          "prompt": "¿Qué es el ritornelo en la forma de concierto y cuántos aparecen en las seis secciones descritas por Caplin?",
          "hint": "Es una sección a cargo de la orquesta; hay tres ritornelos: inicial, en la tonalidad subordinada y final.",
          "solution": "<p>El <strong>ritornelo</strong> es una sección orquestal que enmarca la acción del solista. En la forma de concierto de Caplin hay tres: el <strong>ritornelo inicial</strong> (en la tónica, con función de exposición), el <strong>ritornelo en la tonalidad subordinada</strong> (confirma la nueva tonalidad) y el <strong>ritornelo final</strong> (cierra la obra y suele incluir la cadenza).</p>"
        },
        {
          "title": "Reconoce la forma",
          "prompt": "Una obra tiene tres secciones A–B–A': A es amplia y cerrada; B es un tema contrastante en otra tonalidad; A' retoma A y concluye con coda. No hay una gran sección de desarrollo temático. ¿Qué forma es y con qué otra no debe confundirse?",
          "hint": "Ternario amplio; no debe confundirse con una forma de sonata (aunque comparte A–B–A', carece de la lógica exposición-desarrollo-recapitulación).",
          "solution": "<p>Es un <strong>ternario amplio</strong> (<em>large ternary</em>): tres secciones amplias con un tema interior contrastante y retorno de A, frecuente en movimientos lentos. Se diferencia de la forma de sonata en que no organiza el conflicto tonal exposición–desarrollo–recapitulación ni el ajuste de un tema subordinado; A' suele ser un retorno del tema inicial, no una recapitulación de una exposición modulante.</p>"
        }
      ],
      "quiz": [
        {
          "q": "En la forma de sonata, el tema subordinado aparece en la exposición…",
          "options": [
            "en la tonalidad principal",
            "en la tonalidad subordinada (a menudo la dominante o el relativo)",
            "en ninguna tonalidad definida",
            "siempre en modo menor"
          ],
          "answer": 1,
          "explain": "La exposición establece el tema subordinado en la tonalidad subordinada; en la recapitulación se ajusta a la tónica."
        },
        {
          "q": "El ritornelo inicial del concierto se parece a una exposición, pero…",
          "options": [
            "modula a la tonalidad subordinada",
            "permanece en la tonalidad principal",
            "carece de temas",
            "solo lo toca el solista"
          ],
          "answer": 1,
          "explain": "El ritornelo inicial presenta el material principal y permanece en la tónica; la exposición del solista es la que modula."
        },
        {
          "q": "¿Cuál de estas formas NO es una forma de movimiento completo descrita por Caplin?",
          "options": [
            "Sonata",
            "Rondó de cinco partes",
            "Pequeño ternario",
            "Concierto"
          ],
          "answer": 2,
          "explain": "El pequeño ternario es un tipo de tema (cap. 6), no una forma de movimiento completo."
        }
      ],
      "takeaways": [
        "La forma de sonata articula exposición (tema principal, transición, subordinado, cierre), desarrollo y recapitulación.",
        "Los movimientos lentos pueden ser sonata, ternario amplio, sonata sin desarrollo o tema con variaciones.",
        "El minueto/trío alterna minueto, trío y da capo del minueto.",
        "El rondó alterna estribillo y episodios; el sonata-rondó combina retorno y lógica tonal de sonata.",
        "El concierto tiene seis secciones y tres ritornelos; la cadenza suele aparecer en el ritornelo final."
      ]
    }
  ]
}
  );
})();
