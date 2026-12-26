/* Módulo 14 · La forma musical: principios y análisis */
(function () {
  "use strict";

  window.COURSE_MODULES = window.COURSE_MODULES || [];
  window.COURSE_MODULES.push(
{
  "id": "m16",
  "number": 14,
  "title": "La forma musical: principios y análisis",
  "color": "#4e7a6a",
  "tagline": "Cómo se construye y se analiza la forma: repetición, variante y contraste; movimiento y equilibrio; lógica y desarrollo; reexposición, lo cíclico y la libertad.",
  "description": "Módulo conceptual e histórico sobre la forma musical, basado en el Tratado de la forma musical de Clemens Kühn y en Fundamentos de la composición musical de Arnold Schoenberg, en diálogo con la Guía analítica de formas musicales de Pla Llacer. Estudia la forma como proceso (repetición, variante, diversidad, contraste, coherencia); el movimiento (gregoriano, Ockeghem y Josquin, Monteverdi, Vivaldi–Bach y la Fortspinnung); el equilibrio y el agrupamiento (organum, danza, período y frase, forma Lied, frase y oración según Schoenberg); la lógica y el desarrollo (elaboración motívico-temática de Haydn y Beethoven, variación progresiva de Brahms a Schoenberg, construcción y expresividad en Lutosławski, Boulez y Ligeti); la reexposición y las formas (suite, aria da capo, concierto, rondó); lo cíclico (Lied y ciclo, misa, sinfonía y sonata, variación, suite); y los condicionantes de la libertad (juego con las expectativas, forma compuesta, individualización). Complementa los módulos de formas musicales basados en Zamacois.",
  "sourceIds": [
    "kuhn",
    "sch_fund",
    "plallacer"
  ],
  "sources": [
    "Kühn, Tratado de la forma musical",
    "Schoenberg, Fundamentos de la composición musical",
    "Pla Llacer, Guía analítica de formas musicales"
  ],
  "project": "Elige una obra breve (un preludio, una canción, una mazurca o un movimiento de sonata) y analízala en tres pasos: (1) identifica los principios de conformación (repetición, variante, contraste) y los motivos con que se construye; (2) describe el equilibrio de sus frases y su lógica de desarrollo; (3) sitúa la obra entre los grandes tipos formales (Lied, suite, sonata, rondó, forma cíclica) y justifica si respeta o juega con las expectativas del género.",
  "lessons": [
    {
      "id": "m16l1",
      "title": "Conformación y coherencia: repetición, variante y contraste",
      "subtitle": "La forma como proceso; la crítica de los esquemas vacíos; repetición, variante, diversidad y contraste; el fragmento fraseológico y el motivo.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Kühn, Tratado de la forma musical, cap. A «Conformación y coherencia»",
        "Schoenberg, Fundamentos de la composición musical, parte I (fragmento fraseológico y motivo)"
      ],
      "objectives": [
        "Explicar la concepción de la forma como proceso frente a los esquemas rígidos.",
        "Distinguir repetición, variante, diversidad y contraste como fuerzas de conformación.",
        "Definir el fragmento fraseológico y el motivo según Schoenberg.",
        "Reconocer la repetición, la variante y el contraste en un ejemplo musical."
      ],
      "intro": "Clemens Kühn abre su Tratado de la forma musical con una advertencia: las formas no son cáscaras vacías ni esquemas que se aplican desde fuera a las obras. Cada obra se conforma en un proceso histórico y concreto. Para comprender la forma hay que observar las fuerzas que la construyen: la repetición, la variante, la diversidad y el contraste. Schoenberg, por su parte, muestra cómo esa construcción comienza en la unidad mínima: el motivo.",
      "sections": [
        {
          "type": "text",
          "h": "La forma como proceso",
          "html": "<p>Kühn rechaza dos extremos: el <strong>esquematismo</strong> (reducir cada obra a una fórmula como «ABA») y el <strong>individualismo radical</strong> (creer que cada obra es única e irrepetible). Entre ambos propone una tercera vía: la forma es un <strong>proceso</strong> que se despliega en el tiempo y que puede describirse con principios generales, pero que solo se comprende en cada obra concreta.</p><p>Formar es, ante todo, <strong>relacionar</strong>: percibir semejanzas y diferencias, recordar lo ya oído, esperar lo que vendrá. La memoria del oyente es el material con el que trabaja el compositor.</p>"
        },
        {
          "type": "text",
          "h": "Repetición, variante, diversidad y contraste",
          "html": "<p>Kühn ordena las fuerzas de conformación según el grado de relación entre los elementos:</p><ul><li><strong>Repetición</strong>: volver a presentar algo idéntico. Da orden, claridad y unidad; en exceso, monotonía.</li><li><strong>Variante</strong>: volver a presentar algo cambiado (ornamentación, armonía, instrumentación, registro, modo…). Mantiene el reconocimiento y añade novedad.</li><li><strong>Diversidad</strong>: varios elementos distintos que conviven sin oponerse radicalmente.</li><li><strong>Contraste</strong>: oposición fuerte entre elementos (carácter, tempo, tonalidad, textura).</li><li><strong>Carencia de relación</strong>: ausencia de conexión reconocible; puede crear extrañeza o libertad, pero exige un contexto que la sostenga.</li></ul><p>Toda forma viva combina estos principios en proporciones distintas: la coherencia nace del equilibrio entre lo que se repite y lo que sorprende.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Repetición, contraste y variante en una frase con retorno",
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
                "l": "a",
                "s": "I (Do mayor)"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "a",
                "s": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "a",
                "s": "V"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "a",
                "s": "I"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "b",
                "s": "VI (La menor): contraste"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "F4",
                  "D5"
                ],
                "l": "b",
                "s": "II (Re menor)"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "a'",
                "s": "V7: variante"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "a'",
                "s": "I"
              }
            ]
          },
          "caption": "La primera frase (<b>a</b>) afirma Do mayor y repite la fórmula I–IV–V–I. El <b>contraste</b> (<b>b</b>) lleva la armonía al relativo menor y al segundo grado. El retorno <b>a'</b> recupera la frase inicial, pero la <b>variante</b> sustituye el V por un V7 antes de cerrar en I. Repetición, contraste y variante organizan la forma con solo ocho acordes."
        },
        {
          "type": "text",
          "h": "El fragmento fraseológico y el motivo (Schoenberg)",
          "html": "<p>Para Schoenberg, la unidad mínima de la forma no es el compás ni la escala, sino el <strong>fragmento fraseológico</strong> (<em>phrase fragment</em>): un gesto con sentido propio que suele contener un <strong>motivo</strong>. El motivo se define por:</p><ul><li>Sus <strong>intervalos</strong> (contorno melódico) y su <strong>ritmo</strong>.</li><li>La <strong>armonía implícita</strong> que sugiere.</li><li>Su capacidad de <strong>transformación</strong>: cambio de intervalo, de ritmo, de orden, de dirección; adición de notas de paso o de adorno; fragmentación, aumento, disminución, inversión, transporte…</li></ul><p>La música homófona procede, según Schoenberg, mediante el <strong>desarrollo a través de la variación</strong>: las formas derivadas del motivo básico se suceden y se transforman para crecer y desarrollarse; los cambios menores que no tienen consecuencias estructurales son simples <strong>variantes</strong> ornamentales.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "La forma está en el oyente",
          "html": "<p>Repetición y variante solo tienen sentido si el oyente <strong>reconoce</strong> lo que vuelve. Por eso la forma no se analiza contando compases ni letras, sino preguntándose: ¿qué recuerdo?, ¿qué esperaba?, ¿qué se ha transformado?, ¿qué me sorprende? Kühn y Schoenberg coinciden en este punto: la forma es una experiencia del tiempo.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Kühn, Tratado de la forma musical, cap. A:</strong> conformación y coherencia (repetición, variante, diversidad, contraste, carencia de relación). <strong>Schoenberg, Fundamentos de la composición musical, parte I:</strong> construcción de temas; el fragmento fraseológico; el motivo; el desarrollo a través de la variación.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Cuatro fuerzas de conformación",
          "prompt": "Define repetición, variante, diversidad y contraste, y pon un ejemplo breve de cada una.",
          "hint": "Repetición = idéntico; variante = cambiado pero reconocible; diversidad = distintos en convivencia; contraste = oposición fuerte.",
          "solution": "<p><strong>Repetición</strong>: volver a presentar algo idéntico (un estribillo que se repite exactamente). <strong>Variante</strong>: presentarlo cambiado pero reconocible (el mismo tema ornamentado o en otro instrumento). <strong>Diversidad</strong>: varios elementos distintos que conviven (dos temas complementarios). <strong>Contraste</strong>: oposición fuerte (un episodio en modo menor y forte frente a un tema mayor y piano).</p>"
        },
        {
          "title": "El motivo según Schoenberg",
          "prompt": "¿Qué elementos configuran un motivo y qué significa «desarrollo a través de la variación»?",
          "hint": "Intervalos, ritmo y armonía implícita; el desarrollo transforma continuamente el motivo básico.",
          "solution": "<p>Un motivo se configura por sus <strong>intervalos</strong>, su <strong>ritmo</strong> y la <strong>armonía implícita</strong>. El <strong>desarrollo a través de la variación</strong> (<em>developing variation</em>) consiste en transformar continuamente el motivo básico —cambiando intervalos, ritmo, dirección, añadiendo notas de adorno o fragmentando— de modo que la música crece y se desarrolla sin repetirse literalmente.</p>"
        },
        {
          "title": "Los esquemas vacíos",
          "prompt": "¿Qué critica Kühn a los esquemas formales como «ABA» o «forma sonata» y qué propone en su lugar?",
          "hint": "Critica su uso como cáscaras vacías; propone comprender la forma como proceso histórico y concreto.",
          "solution": "<p>Kühn critica que los esquemas se conviertan en <strong>cáscaras vacías</strong> que reducen la música a fórmulas alejadas de lo que suena. Propone comprender cada forma como un <strong>proceso histórico y concreto</strong>, describiendo los principios de conformación y la lógica interna de cada obra, sin renunciar a la comparación histórica.</p>"
        }
      ],
      "quiz": [
        {
          "q": "Según Schoenberg, la unidad mínima de la forma es…",
          "options": [
            "el compás",
            "el fragmento fraseológico",
            "la tonalidad",
            "la cadencia"
          ],
          "answer": 1,
          "explain": "El fragmento fraseológico es el gesto mínimo con sentido; suele contener un motivo (intervalos + ritmo + armonía implícita)."
        },
        {
          "q": "El «desarrollo a través de la variación» significa…",
          "options": [
            "repetir literalmente cada frase",
            "transformar continuamente el motivo básico para que la música crezca",
            "cambiar de tonalidad en cada compás",
            "suprimir la repetición"
          ],
          "answer": 1,
          "explain": "Es el principio de la música homófona según Schoenberg: las formas derivadas del motivo se transforman de modo continuo."
        },
        {
          "q": "¿Cuál de estos principios NO forma parte de la conformación según Kühn?",
          "options": [
            "Repetición",
            "Variante",
            "Contraste",
            "Obligatoriedad de la forma sonata"
          ],
          "answer": 3,
          "explain": "Repetición, variante, diversidad, contraste y carencia de relación son fuerzas de conformación; Kühn rechaza la forma sonata como esquema obligatorio."
        }
      ],
      "takeaways": [
        "La forma es un proceso histórico y concreto, no una cáscara vacía (Kühn).",
        "Fuerzas de conformación: repetición, variante, diversidad, contraste, carencia de relación.",
        "Schoenberg: el fragmento fraseológico y el motivo (intervalos, ritmo, armonía implícita).",
        "Desarrollo a través de la variación: transformación continua del motivo básico.",
        "La forma se percibe en la memoria del oyente: reconocer, esperar, sorprenderse."
      ]
    },
    {
      "id": "m16l2",
      "title": "Movimiento y equilibrio: del gregoriano al período y la forma Lied",
      "subtitle": "Gregoriano, Ockeghem y Josquin, Monteverdi, Vivaldi y Bach (Fortspinnung); organum, danza, período y frase, agrupamiento, forma Lied; frase, oración y período según Schoenberg.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Kühn, Tratado de la forma musical, caps. B «Movimiento» y C «Equilibrio»",
        "Schoenberg, Fundamentos de la composición musical (período, frase, antecedente y consecuente)"
      ],
      "objectives": [
        "Explicar el movimiento como fuerza de conformación en distintos momentos históricos.",
        "Reconocer el Fortspinnung y su papel en la forma barroca.",
        "Distinguir período, frase y oración y sus componentes.",
        "Identificar la forma Lied y los principios de agrupamiento."
      ],
      "intro": "Junto a la repetición y el contraste, la forma nace del movimiento: la música fluye, se despliega, se equilibra. Kühn recorre las distintas maneras en que la historia ha dado forma al movimiento —del canto gregoriano a la Fortspinnung barroca— y muestra cómo el equilibrio entre unidades da lugar al período, a la frase y a la forma Lied. Schoenberg aporta el análisis preciso de esas unidades.",
      "sections": [
        {
          "type": "text",
          "h": "El movimiento: continuidad y transformación",
          "html": "<p>Kühn estudia el movimiento como fuerza de conformación a lo largo de cuatro hitos históricos:</p><ul><li><strong>Gregoriano</strong>: la melodía se despliega con fluidez, sin simetría métrica ni compases regulares; la forma nace del texto y de la respiración del canto.</li><li><strong>Ockeghem y Josquin: varietas y soggello</strong>. En el Renacimiento, la polifonía dosifica la variedad (<em>varietas</em>) para evitar la monotonía y el <em>soggello</em> (giro característico de cada voz) da identidad a las líneas.</li><li><strong>Monteverdi: madrigal y stile recitativo</strong>: la música se pone al servicio de la palabra; el madrigal explora la expresividad armónica del texto y el recitativo hace avanzar el drama.</li><li><strong>Vivaldi y Bach: Fortspinnung</strong>: la <em>Fortspinnung</em> («hilado continuo») es la continuación de un motivo mediante secuencias y desarrollos que mantienen el impulso; es la base del concierto y del ritmo barroco.</li></ul>"
        },
        {
          "type": "text",
          "h": "Equilibrio y agrupamiento",
          "html": "<p>La forma también nace del <strong>equilibrio</strong> entre unidades (simetría, correspondencia, proporción) y de su <strong>agrupamiento</strong> en conjuntos mayores:</p><ul><li><strong>Organum</strong>: primeras formas de polifonía basadas en el paralelismo y la organización de las voces.</li><li><strong>Música de danza</strong>: frases simétricas, repetidas, en pares y con proporciones claras; de la danza pasan a la suite y a la música instrumental.</li><li><strong>Período y frase</strong>: dos maneras de agrupar los <em>fragmentos fraseológicos</em> en secciones con sentido y cadencia.</li><li><strong>Mezclas</strong>: combinaciones de pasajes con distinto carácter o metro.</li><li><strong>Forma Lied</strong>: unión de dos secciones contrastantes con retorno (A–B–A), que será el modelo de muchos tiempos lentos y de la canción romántica.</li></ul>"
        },
        {
          "type": "text",
          "h": "Frase, período y oración según Schoenberg",
          "html": "<p>Schoenberg precisa las unidades de construcción del tema:</p><table class=\"tbl\" style=\"margin:10px 0\"><thead><tr><th>Unidad</th><th>Estructura</th><th>Rasgos</th></tr></thead><tbody><tr><td><strong>Frase</strong> (<em>phrase</em>)</td><td>Idea básica + continuación</td><td>La continuación puede desarrollar, variar o contrastar la idea; no exige simetría.</td></tr><tr><td><strong>Período</strong></td><td>Antecedente + consecuente</td><td>El antecedente suele cerrar en semicadencia o dominante; el consecuente lo repite con un cierre conclusivo (cadencia perfecta).</td></tr><tr><td><strong>Oración</strong> (<em>sentence</em>)</td><td>Presentación (idea básica + repetición transportada) + continuación + cierre cadencial</td><td>Típica del Clasicismo (sobre todo en Beethoven): «tema con repetición, desarrollo y cadencia».</td></tr></tbody></table><p>Con estas unidades, «repetir», «variar» y «contrastar» dejan de ser intuiciones y se convierten en operaciones formales precisas.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Reconocer el agrupamiento",
          "html": "<p>Una obra no se analiza frase por frase como una lista plana. Kühn llama <strong>agrupamiento</strong> a la capacidad de percibir unidades menores integradas en otras mayores: dos frases pueden formar un período; varios períodos, una sección; varias secciones, la forma completa. El análisis es como un mapa de niveles: conviene anotar primero lo pequeño y comprobar después cómo se integra en lo grande.</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Período: antecedente y consecuente",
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
                "s": "I (antecedente)"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Idea contrastante",
                "s": "IV"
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
                "l": "Idea básica",
                "s": "I (consecuente)"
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
          "caption": "El <b>período</b> como proceso de pregunta y respuesta: el antecedente presenta la idea básica, la contrasta y se detiene en la dominante; el consecuente retoma la idea básica y cierra con una cadencia auténtica perfecta. Compara este esquema con la <em>sentence</em> de una sola frase presentacional."
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Kühn, Tratado de la forma musical, caps. B y C:</strong> movimiento (gregoriano; Ockeghem–Josquin: varietas y soggello; Monteverdi: madrigal y stile recitativo; Vivaldi–Bach: Fortspinnung) y equilibrio (organum; música de danza; período y frase; mezclas; forma Lied; agrupamiento). <strong>Schoenberg, Fundamentos de la composición musical:</strong> construcción de temas simples: el período, la frase, el antecedente y el consecuente, el comienzo y la terminación de la frase.</p>"
        }
      ],
      "exercises": [
        {
          "title": "¿Qué es la Fortspinnung?",
          "prompt": "Explica qué significa esta palabra alemana y en qué periodo y género tiene especial importancia.",
          "hint": "«Hilado continuo»: continuación de un motivo por secuencias e imitaciones; Barroco (Vivaldi, Bach).",
          "solution": "<p><strong>Fortspinnung</strong> significa «hilado continuo» o «continuación hilvanada»: es el procedimiento por el cual un motivo inicial se continúa mediante secuencias, repeticiones e imitaciones que mantienen el impulso sin necesidad de un contraste temático. Es característico del Barroco, especialmente de Vivaldi y Bach, y de formas como el concierto y el ritornello.</p>"
        },
        {
          "title": "Período y oración",
          "prompt": "Distingue el período de la oración (sentence) según Schoenberg, indicando las partes de cada uno.",
          "hint": "Período = antecedente + consecuente; oración = presentación (idea + repetición) + continuación + cierre.",
          "solution": "<p><strong>Período</strong>: dos frases relacionadas, <strong>antecedente</strong> (a menudo con semicadencia o dominante) y <strong>consecuente</strong> (que suele repetir el material y cerrar con cadencia perfecta). <strong>Oración</strong>: <strong>presentación</strong> (idea básica y su repetición transportada), <strong>continuación</strong> (desarrollo o reducción) y <strong>cierre cadencial</strong>; es muy frecuente en Beethoven.</p>"
        },
        {
          "title": "La forma Lied",
          "prompt": "¿Qué es la forma Lied y con qué esquema se representa?",
          "hint": "Dos secciones contrastantes con retorno de la primera; A–B–A.",
          "solution": "<p>La <strong>forma Lied</strong> es un tipo ternario <strong>A–B–A</strong>: una primera sección, una sección central contrastante y el retorno de la primera. Se llama así por su uso en el lied (canción) romántico, pero aparece también en tiempos lentos de sonatas y sinfonías, en el minué con trío y en muchas otras formas.</p>"
        }
      ],
      "quiz": [
        {
          "q": "La Fortspinnung se asocia sobre todo con…",
          "options": [
            "el canto gregoriano",
            "Vivaldi y Bach (Barroco)",
            "Debussy",
            "los Beatles"
          ],
          "answer": 1,
          "explain": "La Fortspinnung («hilado continuo») es un procedimiento barroco de continuación motívica por secuencias e imitaciones, típico de Vivaldi y Bach."
        },
        {
          "q": "En el período, el antecedente suele…",
          "options": [
            "cerrar con cadencia perfecta",
            "cerrar de forma suspensiva (semicadencia o dominante)",
            "ser más largo que el consecuente",
            "no tener ninguna cadencia"
          ],
          "answer": 1,
          "explain": "El antecedente deja la música abierta (semicadencia o dominante) y el consecuente repite el material con cierre conclusivo."
        },
        {
          "q": "El agrupamiento, según Kühn, es…",
          "options": [
            "la integración de unidades menores en unidades mayores",
            "la suma de compases",
            "la repetición exacta de una sección",
            "el cambio de instrumentación"
          ],
          "answer": 0,
          "explain": "Agrupar es percibir cómo las unidades pequeñas forman otras mayores (frases → períodos → secciones → forma), lo que da estructura a la obra."
        }
      ],
      "takeaways": [
        "El movimiento como fuerza de forma: gregoriano, varietas/soggello, Monteverdi, Fortspinnung.",
        "Fortspinnung: «hilado continuo» barroco por secuencias e imitaciones.",
        "Equilibrio y danza: simetría, frases en pares, organum, mezclas.",
        "Forma Lied: A–B–A, base de tiempos lentos y canciones.",
        "Schoenberg: frase, período (antecedente + consecuente) y oración (presentación + continuación + cierre).",
        "Agrupamiento: percibir unidades dentro de unidades."
      ]
    },
    {
      "id": "m16l3",
      "title": "Lógica y desarrollo: elaboración motívica y variación progresiva",
      "subtitle": "Haydn–Beethoven: elaboración motívico-temática; Brahms–Mahler–Schoenberg: variación progresiva; Lutosławski, Boulez y Ligeti: construcción y expresividad.",
      "minutes": 28,
      "level": 3,
      "sources": [
        "Kühn, Tratado de la forma musical, cap. D «Lógica»",
        "Schoenberg, Fundamentos de la composición musical (el motivo y su elaboración)"
      ],
      "objectives": [
        "Explicar la elaboración motívico-temática como motor de la forma clásica.",
        "Definir la variación progresiva y reconocerla en Brahms y Schoenberg.",
        "Describir cómo el siglo XX construye la forma desde el timbre, la textura y los procesos.",
        "Reconocer los procedimientos de transformación motívica."
      ],
      "intro": "La forma no solo repite o contrasta: también razona. Kühn llama «lógica» a esa dimensión de la forma que se manifiesta en el desarrollo. En el Clasicismo se logra mediante la elaboración del material temático; en el Romanticismo tardío, mediante la variación progresiva; en el siglo XX, mediante procedimientos de construcción que integran sonido, textura y forma.",
      "sections": [
        {
          "type": "text",
          "h": "La elaboración motívico-temática: Haydn y Beethoven",
          "html": "<p>En la música de Haydn y Beethoven, el material temático no se presenta para repetirse sin más: se <strong>elabora</strong>. Los motivos se fragmentan, se invierten, se transportan, se combinan, se amplían o se reducen; el desarrollo se convierte en el lugar donde el compositor demuestra su invención.</p><p>Este trabajo temático cumple una función de <strong>lógica</strong>: las secciones se encadenan porque unas se derivan de otras. La forma sonata lleva esta lógica al máximo: el desarrollo transforma los motivos de la exposición antes de la reexposición.</p>"
        },
        {
          "type": "text",
          "h": "La variación progresiva: Brahms–Mahler–Schoenberg",
          "html": "<p>Kühn opone a la variación clásica (tema y variaciones sobre un tema fijo) la <strong>variación progresiva</strong> (<em>entwickelnde Variation</em>), que Schoenberg observó en Brahms y aplicó después en su propia música:</p><ul><li>El material inicial se transforma de manera continua a lo largo de toda la pieza.</li><li>No hay un tema que permanezca idéntico: cada aparición es una modificación sutil de lo anterior.</li><li>La cohesión no depende de la repetición literal, sino de la <strong>derivación</strong>: los motivos crecen unos de otros.</li></ul><p>El resultado es una forma orgánica, en la que la música parece desarrollarse como un organismo vivo. Es la línea que va de Brahms a Mahler y a Schoenberg.</p>"
        },
        {
          "type": "text",
          "h": "Construcción y expresividad: Lutosławski, Boulez y Ligeti",
          "html": "<p>En la segunda mitad del siglo XX la forma se construye con procedimientos nuevos:</p><ul><li><strong>Lutosławski</strong>: el <strong>aleatorismo controlado</strong> y la escritura <em>ad libitum</em> en las partes de la orquesta (el compositor deja márgenes de libertad a los ejecutantes para crear texturas); la forma alterna secciones de actividades distintas.</li><li><strong>Boulez</strong>: la <strong>forma serial</strong> y el pensamiento estructural; la música se piensa como un sistema de relaciones que se despliegan en el tiempo.</li><li><strong>Ligeti</strong>: la <strong>micropolifonía</strong>, el sonido-masa y las texturas; la forma emerge de la densidad, el timbre y el color más que de temas y cadencias.</li></ul><p>En estos autores, forma y sonoridad están inseparablemente unidas: la construcción formal es al mismo tiempo una forma de expresividad.</p>"
        },
        {
          "type": "table",
          "head": [
            "Procedimiento",
            "Transformación",
            "Efecto formal"
          ],
          "rows": [
            [
              "<strong>Repetición literal</strong>",
              "El motivo no cambia",
              "Afirma y graba en la memoria"
            ],
            [
              "<strong>Repetición variada</strong>",
              "Cambia un parámetro: ornamento, registro, instrumentación",
              "Unidad dentro de la variedad"
            ],
            [
              "<strong>Fragmentación</strong>",
              "El motivo se divide en células menores",
              "Impulso y desarrollo (típico del Clasicismo)"
            ],
            [
              "<strong>Inversión</strong>",
              "Se invierte la dirección de los intervalos",
              "Variedad manteniendo la identidad"
            ],
            [
              "<strong>Aumentación / disminución</strong>",
              "Se duplican o reducen los valores",
              "Ampliación expresiva o dinamismo"
            ],
            [
              "<strong>Transporte / secuencia</strong>",
              "El motivo se repite a distinta altura",
              "Continuidad y modulación"
            ],
            [
              "<strong>Liquidación</strong>",
              "El material se reduce hasta desaparecer en la cadencia",
              "Cierre y transición (Schoenberg)"
            ]
          ]
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Lógica no es rigidez",
          "html": "<p>Que la forma tenga lógica no significa que sea mecánica. La lógica de la elaboración motívica es la de la <strong>invención que desarrolla</strong>: cada transformación es una decisión musical. Por eso Kühn une en un mismo movimiento la lógica y la expresividad: una buena forma no es un silogismo, sino un discurso que convence porque cada paso parece necesario.</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Variación progresiva: el tema se transforma sin repetirse",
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
                "l": "Tema",
                "s": "I"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "B4"
                ],
                "l": "Transformación",
                "s": "I Maj7"
              },
              {
                "n": [
                  "A2",
                  "F3",
                  "C4",
                  "E4"
                ],
                "l": "Transformación",
                "s": "VI7 (cromatismo)"
              },
              {
                "n": [
                  "D3",
                  "Ab3",
                  "C4",
                  "F#4"
                ],
                "l": "Transformación",
                "s": "II alterado"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Tensión",
                "s": "V7"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "B3",
                  "E4"
                ],
                "l": "Resolución",
                "s": "I Maj7"
              }
            ]
          },
          "caption": "Modelo didáctico de <b>variación progresiva</b>: el material inicial no se repite igual, sino que se transforma paso a paso (cambios de calidad, cromatismo, alteraciones) hasta un punto de tensión y resolución. Es el procedimiento que Kühn y Schoenberg observan en Brahms y que lleva a la forma orgánica."
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Kühn, Tratado de la forma musical, cap. D «Lógica»:</strong> Haydn–Beethoven (elaboración motívico-temática); Brahms–Mahler–Schoenberg (la variación progresiva); Lutosławski, Boulez, Ligeti (construcción y expresividad). <strong>Schoenberg, Fundamentos de la composición musical:</strong> transformaciones del motivo y construcción de temas.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Variación clásica y variación progresiva",
          "prompt": "Explica la diferencia entre el tema con variaciones clásico y la variación progresiva, e indica dos compositores que la cultivaron.",
          "hint": "En el primero hay un tema fijo que se varía en cada repetición; en la segunda el material se transforma continuamente, sin tema fijo.",
          "solution": "<p>En el <strong>tema con variaciones</strong> clásico hay un tema fijo y varias versiones de él: el tema permanece reconocible como referencia. En la <strong>variación progresiva</strong>, el material inicial se transforma de manera continua a lo largo de la obra: no hay un tema que se repita idéntico, sino una derivación permanente de motivos. La cultivaron <strong>Brahms, Mahler y Schoenberg</strong> (que tomó el concepto de Brahms).</p>",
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
                "l": "Tema"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Tema"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "Tema"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Tema"
              }
            ]
          },
          "givenLabel": "Tema armónico en Do mayor",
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
                "l": "Tema",
                "s": "I"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "B4"
                ],
                "l": "Variación",
                "s": "I Maj7"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Variación",
                "s": "V7"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Retorno",
                "s": "I"
              }
            ]
          },
          "solutionLabel": "Posible transformación por variación armónica"
        },
        {
          "title": "El siglo XX: tres maneras de construir la forma",
          "prompt": "Relaciona cada compositor con su procedimiento: Lutosławski, Boulez, Ligeti; aleatorismo controlado, micropolifonía, forma serial.",
          "hint": "Lutosławski: aleatorismo controlado; Boulez: forma serial; Ligeti: micropolifonía.",
          "solution": "<p><strong>Lutosławski</strong>: aleatorismo controlado (márgenes de libertad para los ejecutantes en la textura). <strong>Boulez</strong>: forma serial y pensamiento estructural (relaciones seriales que se despliegan en el tiempo). <strong>Ligeti</strong>: micropolifonía y sonido-masa (la forma nace de la densidad y el timbre).</p>"
        },
        {
          "title": "Liquidación",
          "prompt": "¿Qué es la «liquidación» en el análisis schoenbergiano y para qué sirve?",
          "hint": "Reducción progresiva del material motívico hasta que desaparece, para cerrar o pasar a otra sección.",
          "solution": "<p>La <strong>liquidación</strong> es el procedimiento por el cual el material motívico se va reduciendo y simplificando progresivamente hasta desaparecer o fundirse en la cadencia. Sirve para <strong>cerrar</strong> una frase o sección y preparar una transición sin brusquedad, ya que el oyente pierde el motivo poco a poco en lugar de encontrarse con un corte.</p>"
        }
      ],
      "quiz": [
        {
          "q": "La «variación progresiva» se asocia principalmente con…",
          "options": [
            "Haydn y Mozart",
            "Brahms, Mahler y Schoenberg",
            "Vivaldi y Bach",
            "Lutosławski y Penderecki"
          ],
          "answer": 1,
          "explain": "Schoenberg observó en Brahms la variación progresiva (transformación continua del material) y la aplicó en su propia música; Mahler también la cultiva."
        },
        {
          "q": "La micropolifonía es un procedimiento de…",
          "options": [
            "Ligeti",
            "Mozart",
            "Beethoven",
            "Puccini"
          ],
          "answer": 0,
          "explain": "Ligeti construye texturas densas a partir de muchas líneas que se entrecruzan de forma casi imperceptible (micropolifonía), como en Atmósferas."
        },
        {
          "q": "¿Qué procedimiento de transformación motívica invierte la dirección de los intervalos?",
          "options": [
            "La inversión",
            "La aumentación",
            "La liquidación",
            "El transporte"
          ],
          "answer": 0,
          "explain": "La inversión refleja el contorno melódico invirtiendo la dirección de los intervalos; la aumentación alarga los valores y la liquidación reduce el material."
        }
      ],
      "takeaways": [
        "Haydn y Beethoven: elaboración motívico-temática = lógica de la forma clásica.",
        "Variación progresiva: transformación continua del material (Brahms, Mahler, Schoenberg).",
        "Siglo XX: aleatorismo controlado (Lutosławski), forma serial (Boulez), micropolifonía (Ligeti).",
        "Procedimientos: repetición, variación, fragmentación, inversión, aumentación/disminución, transporte, liquidación.",
        "Lógica y expresividad no se oponen: cada transformación es una decisión musical."
      ]
    },
    {
      "id": "m16l4",
      "title": "Reexposición, formas cíclicas y libertad de la forma",
      "subtitle": "La herencia de lo vocal y las formas instrumentales; el acontecimiento de la reexposición; la idea de lo cíclico; los condicionantes y la libertad.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Kühn, Tratado de la forma musical, caps. E–I",
        "Pla Llacer, Guía analítica de formas musicales (método de análisis)"
      ],
      "objectives": [
        "Relacionar las formas instrumentales con la herencia de lo vocal.",
        "Explicar por qué la reexposición es un «acontecimiento» formal.",
        "Reconocer las formas cíclicas y sus procedimientos de unidad.",
        "Comprender los condicionantes de la forma y el juego con las expectativas."
      ],
      "intro": "Las formas instrumentales no nacen de la nada: heredan gestos de la música vocal y de la danza. Kühn muestra cómo la reexposición se convierte en un verdadero acontecimiento para el oyente, cómo la idea de lo cíclico recorre la misa, la sinfonía, el Lied y la suite, y cómo las grandes obras juegan con las expectativas del género sin traicionar del todo sus convenciones.",
      "sections": [
        {
          "type": "text",
          "h": "La herencia de lo vocal y las formas instrumentales",
          "html": "<p>Kühn recuerda que muchas formas instrumentales proceden de modelos vocales o de danza:</p><ul><li><strong>Sinfonía</strong>: de la obertura de ópera y del concierto, pasando por la sinfonía clásica, hasta la gran forma sinfónica romántica.</li><li><strong>Solosonata y triosonata</strong>: la sonata barroca para un instrumento (con bajo continuo) o para trío (dos instrumentos agudos y bajo continuo).</li><li><strong>Concerto</strong>: del concerto grosso y el concierto solista barrocos al concierto clásico y romántico.</li><li><strong>Ricercar, canzona, toccata</strong>: formas instrumentales tempranas que desembocan en el preludio, la fuga y la fantasía.</li></ul><p>En todas ellas se plantea la relación entre <strong>modelo e idea</strong>: el modelo formal existe, pero cada obra propone una idea propia que lo transforma. La <strong>armonía</strong> y la <strong>forma</strong> no son dos capas separadas: la armonía sostiene y articula la forma.</p>"
        },
        {
          "type": "text",
          "h": "El acontecimiento de la reexposición",
          "html": "<p>Kühn estudia la <strong>reexposición</strong> como un verdadero acontecimiento: el momento en que el oyente reconoce algo que ya había oído. Analiza sus distintas materializaciones:</p><ul><li><strong>Forma de pieza de suite</strong>: piezas binarias con repeticiones y retornos reconocibles.</li><li><strong>Aria da capo</strong>: A–B–A, donde el retorno de A se indica con <em>da capo</em>.</li><li><strong>Forma de movimiento de concierto</strong>: el ritornello y el retorno del tema en la orquesta o el solista.</li><li><strong>Rondó</strong>: el estribillo que vuelve una y otra vez entre los episodios.</li></ul><p>El retorno no es una simple repetición: después de lo escuchado entretanto, el oyente oye la primera idea con otros oídos. Esa es la razón por la que la reexposición puede tener un efecto emocional tan intenso.</p>"
        },
        {
          "type": "text",
          "h": "La idea de lo cíclico",
          "html": "<p>Las formas musicales no solo se repiten dentro de un movimiento: también pueden enlazar varios movimientos o piezas entre sí. Kühn reúne bajo la idea de <strong>lo cíclico</strong>:</p><ul><li><strong>Lied y ciclo de Lieder</strong>: una serie de canciones que forman un todo poético-musical.</li><li><strong>Misa</strong>: el conjunto de movimientos (Kyrie, Gloria, Credo, Sanctus, Agnus Dei) como ciclo litúrgico y musical.</li><li><strong>Sinfonía y sonata</strong>: movimientos relacionados por tonalidad, carácter o recuerdos temáticos (la sonata cíclica romántica).</li><li><strong>Variación</strong>: un tema que genera una serie de piezas o secciones.</li><li><strong>Suite</strong>: una sucesión de danzas o piezas en torno a una tonalidad o a un proyecto común.</li></ul>"
        },
        {
          "type": "text",
          "h": "Condicionantes y libertad de la forma",
          "html": "<p>El último capítulo de Kühn trata de la relación entre las convenciones y la libertad del compositor:</p><ul><li><strong>Juego con las expectativas</strong>: el oyente conoce las convenciones de un género y espera ciertas cosas; la obra puede confirmarlas, retrasarlas, frustrarlas o superarlas. La forma es en parte un diálogo con la expectativa.</li><li><strong>Forma compuesta</strong>: el compositor funde dos o más formas en una sola (por ejemplo, sonata y rondó, o forma sonata y variación).</li><li><strong>Entre dos aguas</strong>: obras que se sitúan entre dos formas o dos géneros sin pertenecer del todo a ninguno.</li><li><strong>Individualización</strong>: cada obra puede desviarse del modelo en puntos concretos; el análisis debe describir esa desviación, no meterla a la fuerza en el esquema.</li></ul><p>La <strong>Guía analítica de formas musicales</strong> de Pla Llacer propone precisamente un método de análisis que procede por delimitación de secciones, identificación de la forma de referencia y descripción de las desviaciones. El buen análisis no concluye con una etiqueta, sino con una explicación de cómo la obra construye su forma.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "La forma como diálogo",
          "html": "<p>Después de recorrer estos principios quizá la definición más útil de forma sea esta: <strong>un diálogo entre lo que el oyente espera y lo que la obra decide</strong>. Repetición, variante, contraste, desarrollo, reexposición, ciclo: todos los recursos sirven para crear, confirmar o sorprender esa expectativa. Analizar una forma es escuchar ese diálogo y explicarlo.</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Forma cíclica: un tema retorna transformado",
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
                "l": "Movimiento I",
                "s": "tema en Do mayor"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "Movimiento II",
                "s": "recuerdo en La menor"
              },
              {
                "n": [
                  "F2",
                  "C3",
                  "A3",
                  "F4"
                ],
                "l": "Movimiento III",
                "s": "ampliación en Fa"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "Final",
                "s": "retorno transformado en Do"
              }
            ]
          },
          "caption": "La <b>transformación cíclica</b> reutiliza un mismo tema, transformado, en varios movimientos. Es el recurso que da unidad a la sonata cíclica romántica (Berlioz, Franck, Liszt, d'Indy) y que Kühn incluye bajo la «idea de lo cíclico»."
        },
        {
          "type": "text",
          "h": "El método de Pla Llacer en cuatro pasos",
          "html": "<p>La <strong>Guía analítica de formas musicales para estudiantes</strong> de Francisco Llacer Pla propone un método práctico que puede aplicarse a cualquier obra: <ol><li><strong>Delimitar</strong>: escuchar y marcar las unidades y secciones por sus cadencias y cambios de textura.</li><li><strong>Identificar</strong>: reconocer la forma de referencia (binaria, ternaria, sonata, rondó, variación…) o el modelo del que parte la obra.</li><li><strong>Comparar</strong>: contrastar la obra concreta con el modelo y localizar sus ampliaciones, contracciones o modificaciones.</li><li><strong>Describir las desviaciones</strong>: explicar por qué el compositor se aparta del esquema y qué efecto expresivo o formal consigue.</li></ol></p><p>En el Módulo 15 (formas musicales según Zamacois) y en el Módulo 16 encontrarás el vocabulario de formas; esta guía te ayuda a convertir ese vocabulario en un trabajo de análisis ordenado.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "Ampliación de la fuente",
          "html": "<p><strong>Llacer Pla, Guía analítica de formas musicales para estudiantes:</strong> método de delimitación de secciones, identificación de la forma de referencia y análisis de las desviaciones. <strong>Schoenberg, Fundamentos de la composición musical:</strong> frase, oración y período; motivo y elaboración temática. <strong>Kühn:</strong> idea de lo cíclico y condicionantes de la libertad formal.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Kühn, Tratado de la forma musical, caps. E–I:</strong> la herencia de lo vocal (sinfonía, solosonata y triosonata, concerto, ricercar, canzona, toccata; modelo e idea; armonía y forma); el acontecimiento de la reexposición (forma de pieza de suite, aria da capo, forma de movimiento de concierto, rondó); la idea de lo cíclico (Lied y ciclo de Lieder, misa, sinfonía y sonata, variación, suite); condicionantes y libertad (juego con las expectativas, forma compuesta, entre dos aguas, individualización). <strong>Pla Llacer, Guía analítica de formas musicales:</strong> método de delimitación de secciones y análisis de las formas.</p>"
        }
      ],
      "exercises": [
        {
          "title": "La reexposición como acontecimiento",
          "prompt": "¿Por qué Kühn llama a la reexposición un «acontecimiento»? Cita dos formas en las que se manifiesta.",
          "hint": "Porque el oyente reconoce algo ya oído después de lo escuchado entretanto; aria da capo, rondó, minué con da capo…",
          "solution": "<p>Porque no es una simple repetición mecánica: el oyente reconoce una idea ya escuchada <strong>después de haber vivido otras músicas</strong>, de modo que la oye transformada por la memoria. Se manifiesta, por ejemplo, en el <strong>aria da capo</strong> (A–B–A), en el <strong>rondó</strong> (retorno del estribillo), en el <strong>minué con da capo</strong> o en el ritornello del concierto.</p>"
        },
        {
          "title": "Formas cíclicas",
          "prompt": "Cita tres manifestaciones de la idea de lo cíclico que estudia Kühn y explica qué comparten.",
          "hint": "Lied y ciclo de Lieder, misa, sinfonía y sonata, variación, suite.",
          "solution": "<p>Por ejemplo: <strong>ciclo de Lieder</strong>, <strong>misa</strong> y <strong>sinfonía/sonata cíclica</strong> (también la variación y la suite). Comparten el hecho de que varias piezas o movimientos forman un <strong>todo unitario</strong>, sea por un texto común, una liturgia, una tonalidad, un tema que retorna o un proyecto expresivo compartido.</p>"
        },
        {
          "title": "Jugar con las expectativas",
          "prompt": "Explica qué significa «juego con las expectativas» y qué son una forma compuesta y una obra «entre dos aguas».",
          "hint": "La obra confirma, retrasa o frustra lo que el género hace esperar; la forma compuesta funde dos formas; entre dos aguas se sitúa entre dos géneros.",
          "solution": "<p><strong>Jugar con las expectativas</strong> es confirmar, retrasar o frustrar lo que el oyente espera según las convenciones del género. Una <strong>forma compuesta</strong> fusiona dos o más formas en una (por ejemplo, sonata y rondó). Una obra <strong>entre dos aguas</strong> se sitúa entre dos géneros o formas sin pertenecer del todo a ninguno. En todos los casos, el análisis debe describir la desviación concreta, no forzar el esquema.</p>"
        }
      ],
      "quiz": [
        {
          "q": "El aria da capo tiene la forma…",
          "options": [
            "A–B–A",
            "A–A–B",
            "A–B–C",
            "solo A"
          ],
          "answer": 0,
          "explain": "El aria da capo presenta una sección A, una sección B contrastante y el retorno de A indicado con da capo."
        },
        {
          "q": "«Forma compuesta» significa…",
          "options": [
            "una forma con muchos compases",
            "la fusión de dos o más formas en una sola",
            "una sinfonía sin movimientos",
            "una forma vocal"
          ],
          "answer": 1,
          "explain": "La forma compuesta combina dos o más modelos formales (por ejemplo, sonata y rondó) en una misma obra."
        },
        {
          "q": "Según Kühn, el análisis de una forma debe…",
          "options": [
            "asignar una etiqueta y terminar",
            "explicar cómo la obra construye su forma y en qué se desvía del modelo",
            "contar solo los compases",
            "ignorar las convenciones del género"
          ],
          "answer": 1,
          "explain": "El análisis no termina en la etiqueta: debe explicar cómo la obra dialoga con las convenciones y se individualiza."
        }
      ],
      "takeaways": [
        "Las formas instrumentales heredan modelos vocales y de danza; la armonía articula la forma.",
        "Reexposición como acontecimiento: aria da capo, rondó, minué con da capo, ritornello.",
        "Lo cíclico: ciclo de Lieder, misa, sinfonía y sonata, variación, suite.",
        "La forma dialoga con las expectativas del oyente: confirmar, retrasar, frustrar.",
        "Forma compuesta y obras «entre dos aguas»: fusiones y casos fronterizos.",
        "Analizar es explicar cómo la obra construye su forma, no solo etiquetarla."
      ]
    }
  ]
}
  );
})();
