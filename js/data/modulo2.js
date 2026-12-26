/* Módulo 2 · Frase, cadencia y melodía */
(function () {
  "use strict";

  window.COURSE_MODULES = window.COURSE_MODULES || [];
  window.COURSE_MODULES.push(
{
  "id": "m2",
  "number": 2,
  "title": "Frase, cadencia y melodía",
  "color": "#a2582f",
  "tagline": "Cómo se organiza el discurso musical: período y frase, cadencias que puntúan, armonización de melodías y método de análisis.",
  "description": "Los acordes no flotan en el aire: forman frases que preguntan y responden, y cadencias que hacen de signos de puntuación. Este módulo estudia el período (antecedente y consecuente), los distintos tipos de cadencia, el procedimiento para armonizar una melodía, la construcción de la línea de bajo y un método completo de análisis armónico. Se apoya en Armonía I (caps. 4, 7 y 10), Piston (caps. 7, 9, 11, 13 y 19) y en la noción de forma de Astor (Contrapunto para Hoy, Parte II). Se amplía con la construcción de melodías (lección 5) y con los procedimientos de ampliación y transformación de la frase (lección 6).",
  "sourceIds": [
    "armonia1",
    "piston",
    "contrapunto",
    "kuhn"
  ],
  "sources": [
    "Armonía I, caps. 4, 7 y 10",
    "Piston, caps. 7, 9, 11, 13 y 19",
    "Contrapunto para Hoy, Parte II, cap. II",
    "Kühn, Tratado de la forma musical (amplitud, asimetría y contraste)"
  ],
  "project": "Compón un período de ocho compases en Sol mayor para piano o coro: un antecedente de cuatro compases que cierre en semicadencia y un consecuente que concluya con una gran cadencia perfecta. Escribe el cifrado funcional, señala las notas extrañas y analiza el ritmo armónico.",
  "lessons": [
    {
      "id": "m2l1",
      "title": "Período, frase y melodía",
      "subtitle": "Antecedente y consecuente; la melodía como línea con función y estructura; células, incisos y motivos.",
      "minutes": 24,
      "level": 1,
      "sources": [
        "Armonía I, cap. 4",
        "Piston, caps. 7 y 13",
        "Contrapunto para Hoy, Parte II, cap. II"
      ],
      "objectives": [
        "Definir período, frase, antecedente y consecuente.",
        "Reconocer la función y la estructura de una melodía (grados, clímax, dirección).",
        "Distinguir las unidades formales básicas: motivo, inciso, frase y período.",
        "Relacionar el ritmo armónico con la forma de la frase."
      ],
      "intro": "Una sucesión de acordes correctos no hace todavía música. Para que haya discurso hace falta organización: unidades que se agrupan, tensiones que se acumulan y reposos que se alcanzan. La unidad cerrada más pequeña de ese discurso es el período, y su arquitectura básica —pregunta y respuesta— sigue viva desde el barroco hasta hoy.",
      "sections": [
        {
          "type": "text",
          "h": "El período: dos frases que se responden",
          "html": "<p>El <strong>período musical</strong> es el más pequeño pensamiento musical cerrado. Está compuesto, por lo común, por <strong>dos frases</strong>. En la música clásica suele tener <strong>ocho compases</strong>, con dos frases de cuatro compases cada una, que terminan en sucesiones de acordes características: las <strong>cadencias</strong>.</p><ul><li>La primera frase se llama <strong>antecedente</strong> o propuesta. Puede terminar en el acorde de dominante —precedido por tónica o subdominante—, creando una <strong>cadencia suspendida</strong>, de dominante o <strong>semicadencia</strong>.</li><li>La segunda frase se llama <strong>consecuente</strong> y concluye con la combinación dominante–tónica (<strong>pequeña cadencia perfecta</strong>) o subdominante–dominante–tónica (<strong>gran cadencia perfecta</strong> o cadencia completa). También puede cerrar con la combinación subdominante–tónica: la <strong>cadencia plagal</strong>.</li></ul><p>La relación entre ambas frases es de <strong>pregunta–respuesta</strong>: el antecedente deja la música «abierta» en la dominante; el consecuente la cierra en la tónica.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Esquema armónico de un período de 8 compases en Do mayor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "C3",
                  "E3",
                  "G3",
                  "C4"
                ],
                "l": "T",
                "s": "c. 1"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "S",
                "s": "c. 1"
              },
              {
                "n": [
                  "C3",
                  "E3",
                  "G3",
                  "C4"
                ],
                "l": "T",
                "s": "c. 2"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "D",
                "s": "semicadencia"
              },
              {
                "n": [
                  "C3",
                  "E3",
                  "G3",
                  "C4"
                ],
                "l": "T",
                "s": "c. 3"
              },
              {
                "n": [
                  "D3",
                  "F3",
                  "A3",
                  "D4"
                ],
                "l": "SII",
                "s": "c. 3"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "D7",
                "s": "c. 4"
              },
              {
                "n": [
                  "C3",
                  "E3",
                  "G3",
                  "C4"
                ],
                "l": "T",
                "s": "cadencia perfecta"
              }
            ]
          },
          "caption": "<b>Antecedente (compases 1–4):</b> T – S – T – D, semicadencia. <b>Consecuente (compases 5–8):</b> T – SII – D7 – T, cadencia perfecta. Observa cómo el consecuente reutiliza el impulso inicial (T) pero cambia el final para cerrar."
        },
        {
          "type": "text",
          "h": "La melodía: función y estructura",
          "html": "<p>Piston estudia la melodía en dos capítulos complementarios: su <strong>función</strong> (cap. 7) y su <strong>estructura</strong> (cap. 13). La melodía de una frase tonal no es una sucesión casual de notas:</p><ul><li>Tiene un <strong>perfil</strong>: comienza, alcanza un punto culminante (clímax) y desciende hacia el reposo. El clímax suele coincidir con la nota más aguda y con un momento de mayor tensión armónica.</li><li>Se apoya en las <strong>notas del acorde</strong> en los puntos métricamente fuertes y emplea notas extrañas (paso, bordadura, retardos) en los débiles.</li><li>Suele contener <strong>motivos</strong>: células melódico-rítmicas que se repiten, se transforman o se responden.</li><li>En el sistema tonal, la melodía «oy» la armonía incluso cuando no se toca: sus notas tienden hacia los acordes que las sostienen.</li></ul>"
        },
        {
          "type": "text",
          "h": "Unidades formales: de la célula al período",
          "html": "<p>Astor, siguiendo a Julien Falk, recuerda que la forma musical se organiza en estructuras complementarias de complejidad creciente:</p><table class=\"tbl\" style=\"margin:10px 0\"><thead><tr><th>Unidad</th><th>Extensión aproximada</th><th>Descripción</th></tr></thead><tbody><tr><td><strong>Célula</strong></td><td>1–2 tiempos</td><td>El gesto mínimo con identidad (un intervalo y un ritmo).</td></tr><tr><td><strong>Inciso</strong></td><td>1–2 compases</td><td>Una célula o un grupo de células con un pequeño reposo.</td></tr><tr><td><strong>Frase</strong></td><td>2–4 compases (u 8)</td><td>Unidad con sentido propio que suele cerrar con una cadencia.</td></tr><tr><td><strong>Período</strong></td><td>4–8 compases o más</td><td>Dos frases complementarias (antecedente + consecuente).</td></tr></tbody></table><p>En el contrapunto tonal, la melodía se construye con dos recursos básicos: la <strong>escala</strong> (movimiento por grado conjunto) y el <strong>arpegio</strong> (expresión melódica de las notas de un acorde), combinados con notas extrañas. En el contrapunto modal, en cambio, el arpegio es raro y la línea prefiere el grado conjunto.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Escuchar la forma",
          "html": "<p>Antes de analizar acordes, escucha la música y pregunta: ¿dónde «pregunta» y dónde «responde»? ¿Dónde respira? Las frases suelen separarse por cadencias, por notas largas o por cambios de registro. Localizar las cadencias es el primer paso de cualquier análisis.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Armonía I, cap. 4:</strong> período, frases y cadencias. <strong>Piston, cap. 7:</strong> función y estructura de la melodía; <strong>cap. 13:</strong> la estructura armónica de la frase. <strong>Contrapunto para Hoy, Parte II, cap. II:</strong> elementos de forma musical (célula, inciso, frase, período) y recursos melódicos de escala y arpegio.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Reconocer antecedente y consecuente",
          "prompt": "Una pieza de ocho compases tiene una primera frase que termina en el acorde de Sol mayor (en Do mayor) y una segunda que termina en Do mayor. ¿Qué grado es cada final? ¿Qué tipo de cadencia cierra cada frase?",
          "hint": "Sol es el V grado; Do es el I.",
          "solution": "<p>La primera frase termina en el V grado (Sol mayor): es una <strong>semicadencia</strong> o cadencia suspendida, típica del antecedente. La segunda termina en el I grado (Do mayor): si va precedida de la dominante, es una <strong>cadencia perfecta</strong> (conclusiva). Estructura: antecedente + consecuente.</p>"
        },
        {
          "title": "Perfil melódico",
          "prompt": "Inventa una melodía de cuatro compases en Do mayor que tenga su clímax en el tercer compás y descienda hacia un reposo en la tónica. Indica qué notas son reales y cuáles extrañas.",
          "hint": "Puedes empezar por Mi4–Sol4 y reservar la nota más aguda para el tercer compás.",
          "solution": "<p>Una melodía posible: <strong>Mi4–Sol4 | Fa4–Mi4 | La4–Sol4 | Fa4–Mi4–Re4–Do4</strong>. El clímax (La4) aparece una sola vez en el tercer compás; la línea asciende desde Mi4, salta a La4 y desciende después por grados hasta la tónica Do4, compensando el salto con movimiento conjunto contrario. Notas reales según los acordes: Mi, Sol (T); Fa, La, Do (S); Si, Re, Sol (D). Las notas que no pertenezcan al acorde de su compás pueden tratarse como notas de paso o bordaduras.</p>"
        },
        {
          "title": "Ritmo armónico y forma",
          "prompt": "¿Por qué en un período de ocho compases es frecuente que el ritmo armónico se acelere hacia el compás 3 (segundo compás del antecedente) y se frene en los compases 4 y 8?",
          "hint": "Relaciona el ritmo armónico con la creación de impulso y con la cadencia como reposo.",
          "solution": "<p>En el compás 3 el ritmo armónico más rápido (cambio de acorde en cada tiempo) <strong>impulsa</strong> el movimiento hacia la semicadencia del compás 4, donde la dominante puede ocupar un compás entero y producir reposo. Lo mismo ocurre en el consecuente: la actividad armónica conduce a la dominante y la <strong>tónica final</strong> se alarga para dar sensación de conclusión.</p>"
        }
      ],
      "quiz": [
        {
          "q": "El período musical clásico consta habitualmente de…",
          "options": [
            "Un solo compás",
            "Dos frases: antecedente y consecuente",
            "Tres movimientos",
            "Una escala ascendente y otra descendente"
          ],
          "answer": 1,
          "explain": "El período está formado normalmente por dos frases: el antecedente (propuesta), que suele terminar en semicadencia, y el consecuente (respuesta), que concluye en la tónica."
        },
        {
          "q": "El antecedente de un período clásico suele concluir con…",
          "options": [
            "Una cadencia perfecta",
            "Una semicadencia (reposo sobre la dominante)",
            "Una cadencia plagal",
            "Un acorde napolitano"
          ],
          "answer": 1,
          "explain": "El antecedente queda «abierto» en la dominante (semicadencia o cadencia de dominante); el consecuente es el que cierra en la tónica."
        },
        {
          "q": "¿Cuál de estas unidades formales es la más pequeña?",
          "options": [
            "La frase",
            "El período",
            "La célula",
            "El movimiento"
          ],
          "answer": 2,
          "explain": "La célula es el gesto mínimo con identidad melódico-rítmica; varias células forman un inciso, varios incisos una frase y dos frases complementarias un período."
        }
      ],
      "takeaways": [
        "El <strong>período</strong> suele tener dos frases de cuatro compases: <strong>antecedente</strong> (abierto, semicadencia) y <strong>consecuente</strong> (cerrado, cadencia en tónica).",
        "La melodía tonal tiene perfil, clímax, notas reales en los puntos fuertes y notas extrañas en los débiles.",
        "Unidades formales: <strong>célula → inciso → frase → período</strong>.",
        "El ritmo armónico colabora con la forma: se acelera para impulsar y se frena para reposar."
      ]
    },
    {
      "id": "m2l2",
      "title": "Cadencias: la puntuación del discurso musical",
      "subtitle": "Perfecta, plagal, semicadencia, rota, frigia, dórica y eólica; conclusivas y no conclusivas; la gran cadencia perfecta.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Armonía I, caps. 4, 7 y 10",
        "Piston, cap. 11",
        "Armonía II, cap. 4 (cadencia rota)"
      ],
      "objectives": [
        "Definir cadencia y distinguir las conclusivas de las no conclusivas.",
        "Identificar y construir la cadencia perfecta, la plagal, la semicadencia y la rota.",
        "Reconocer las cadencias modales: frigia, dórica y eólica.",
        "Explicar la gran cadencia perfecta con el doble retardo de la dominante."
      ],
      "intro": "Las cadencias son a la música lo que los signos de puntuación al lenguaje: una coma, un punto y seguido, un signo de interrogación o un punto final. Cada una combina unos acordes determinados con una posición del soprano y del bajo, y con una colocación métrica; cambiar uno de esos elementos cambia su fuerza.",
      "sections": [
        {
          "type": "text",
          "h": "Qué es una cadencia",
          "html": "<p>Lárez define la <strong>cadencia</strong> como el enlace de acordes diferentes que crea sensación de reposo en la construcción musical o en alguna de sus partes. Cada reposo debe definir claramente la tonalidad: por eso la cadencia está formada por tríadas que representan una función tonal.</p><ul><li><strong>Cadencia conclusiva</strong>: cierra toda la construcción musical. El acorde final debe ser la <strong>tónica en estado fundamental</strong>.</li><li><strong>Cadencia no conclusiva</strong>: crea un reposo en alguna parte del discurso. Su acorde final puede ser la tónica (fundamental o primera inversión) u otro acorde, especialmente la dominante.</li></ul><p>Las <strong>pequeñas cadencias</strong> constan de dos acordes; las <strong>grandes</strong> o completas añaden la subdominante (S–D–T).</p>"
        },
        {
          "type": "text",
          "h": "Cadencia perfecta o auténtica (D–T)",
          "html": "<p>Se forma al enlazar la <strong>dominante con la tónica</strong>. Al resolver la sensible en la tónica, crea la conclusión armónica más fuerte del sistema tonal. Para que sea <strong>conclusiva</strong> (perfecta) debe cumplir:</p><ul><li>Ambos acordes en <strong>estado fundamental</strong>.</li><li>La dominante en posición de tercera o quinta y la <strong>tónica en posición de octava</strong> (fundamental en el soprano).</li><li>La tónica resuelve en el <strong>tiempo fuerte</strong> del compás.</li></ul><p>Cuando faltan estas condiciones, la cadencia es imperfecta o no conclusiva y produce un reposo más suave. La <strong>gran cadencia perfecta</strong> (o cadencia completa) es la precedida por la subdominante: <span class=\"fn\">S – (D con doble retardo) – D – T</span>, o en versión con 6/4 cadencial: <span class=\"fn\">S – T6/4 – D7 – T</span>.</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Gran cadencia perfecta en Do mayor",
          "staff": {
            "clef": "treble",
            "events": [
              {
                "n": [
                  "F4",
                  "A4",
                  "C5"
                ],
                "l": "S"
              },
              {
                "n": [
                  "G4",
                  "C5",
                  "E5"
                ],
                "l": "D (4–3, 6–5)",
                "s": "doble retardo"
              },
              {
                "n": [
                  "G4",
                  "B4",
                  "D5",
                  "G5"
                ],
                "l": "D",
                "s": "dominante"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "T",
                "s": "tónica, 8ª en el soprano"
              }
            ]
          },
          "caption": "<b>Subdominante → doble retardo (cuarta y sexta sobre el bajo Sol) → dominante → tónica.</b> La sensible del acorde final sube a Do y la tónica queda en posición de octava en el tiempo fuerte: cadencia conclusiva."
        },
        {
          "type": "text",
          "h": "Cadencia plagal o eclesiástica (S–T)",
          "html": "<p>Enlaza la <strong>subdominante con la tónica</strong>. La atracción de la subdominante hacia la tónica es mucho menor que la de la dominante, de modo que la cadencia no es tan decisiva: su rasgo es la suavidad y la serenidad solemne, de ahí el nombre de <em>eclesiástica</em> y su uso frecuente en la música religiosa (el «Amén» final de muchos himnos).</p><p>Es más fuerte cuando: (1) ambos acordes están en estado fundamental; (2) la tónica final está en posición de octava y resuelve en tiempo fuerte; (3) la subdominante está en posición de quinta y conserva la nota común en el soprano. Con frecuencia aparece <em>después</em> de una cadencia perfecta, como refuerzo conclusivo (D–T–S–T).</p>"
        },
        {
          "type": "text",
          "h": "Semicadencia o cadencia de dominante (T–D, S–D)",
          "html": "<p>Llamada también <strong>cadencia suspendida</strong>, se forma del enlace de la tónica o la subdominante con la <strong>dominante</strong>. La semicadencia típica tiene ambos acordes en estado fundamental y la dominante final en posición de quinta, en tiempo fuerte o débil. No produce reposo definitivo: es una pausa que deja la frase «en el aire» y suele cerrar el antecedente.</p>"
        },
        {
          "type": "text",
          "h": "Cadencia rota (D–TVI)",
          "html": "<p>Cuando después de la dominante (D o D7) suena un acorde distinto del esperado I, se produce una <strong>sucesión de engaño</strong>. El caso más frecuente y natural es la <strong>cadencia rota</strong>: <span class=\"fn\">D7 → TVI</span> (en Do mayor, Sol7 → La menor).</p><p>¿Por qué es natural? Porque permite la resolución regular de la sensible (Si → Do) y de la séptima (Fa → Mi), ascendiendo y descendiendo por segunda; en el VI grado se duplica la tercera (Do, fundamental de la tónica) por movimiento contrario. Como reposo de una parte del discurso es una cadencia no conclusiva; usada como final, deja una tensión que pide una cadencia perfecta o plagal posterior.</p>"
        },
        {
          "type": "table",
          "head": [
            "Cadencia",
            "Enlace",
            "Fuerza / uso",
            "Ejemplo en Do mayor"
          ],
          "rows": [
            [
              "Perfecta (auténtica)",
              "D – T",
              "Conclusiva si D y T en estado fundamental, T en 8ª y en tiempo fuerte.",
              "Sol → Do"
            ],
            [
              "Gran cadencia perfecta",
              "S – (D con doble retardo) – D – T",
              "La conclusión más enfática.",
              "Fa → Sol(4-3,6-5) → Sol → Do"
            ],
            [
              "Plagal",
              "S – T",
              "Suave, solemne; a menudo tras la perfecta.",
              "Fa → Do"
            ],
            [
              "Semicadencia",
              "T – D  o  S – D",
              "Reposo abierto (antecedente).",
              "Do → Sol, Fa → Sol"
            ],
            [
              "Rota",
              "D (o D7) – TVI",
              "Engaño; reposo no conclusivo.",
              "Sol7 → La menor"
            ],
            [
              "Frigia",
              "s – D (final en menor)",
              "Propia del modo de Mi; en La menor, Re menor → Mi mayor.",
              "Re m → Mi M"
            ],
            [
              "Dórica",
              "S – t (subdominante mayor en menor)",
              "Propia del giro dórico (sexta dórica).",
              "Re M → La m"
            ],
            [
              "Eólica",
              "d – t (dominante menor)",
              "Propia de la escala eólica (sin sensible).",
              "Mi m → La m"
            ]
          ]
        },
        {
          "type": "text",
          "h": "Las cadencias modales: frigia, dórica y eólica",
          "html": "<p>Lárez estudia tres giros cadenciales en modo menor que proceden de otras escalas:</p><ul><li><strong>Cadencia frigia</strong>: el enlace <span class=\"fn\">s – D</span> en modo menor (por ejemplo, en La menor: Re menor → Mi mayor). Procede del giro frigio <span class=\"fn\">d – s – D</span> de la escala eólica y recuerda al modo de Mi, que desde el siglo XV se cerraba así. Aparece en corales de Bach, en el Polo de V. E. Sojo y en canciones del XVI como <em>Tres moriscas me enamoran</em>.</li><li><strong>Cadencia dórica</strong>: la cadencia <span class=\"fn\">S – t</span>, es decir, subdominante mayor → tónica menor, posible gracias a la sexta dórica.</li><li><strong>Cadencia eólica</strong>: el enlace <span class=\"fn\">d – t</span> (dominante menor → tónica menor), propio de la escala eólica, donde el VII grado natural tiende a descender al VI.</li></ul>"
        },
        {
          "type": "widget",
          "widget": "progresiones",
          "props": {
            "key": 0,
            "mode": "major",
            "prog": "rota"
          },
          "title": "Cadencia rota: T – S – D7 – TVI"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Armonía I:</strong> cap. 4 (período, frases y cadencias), cap. 7 (cadencias: definición, conclusivas y no conclusivas, perfecta, plagal, semicadencia), cap. 10 (cadencias frigia, dórica y eólica). <strong>Armonía II, cap. 4:</strong> cadencia rota (D7 → TVI). <strong>Piston, cap. 11:</strong> cadencias.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Clasificar cadencias",
          "prompt": "En Do mayor, identifica cada cadencia: (a) Fa mayor → Do mayor; (b) Sol mayor → Do mayor con Do en el soprano; (c) Do mayor → Sol mayor (Sol en el soprano); (d) Sol7 → La menor; (e) Fa mayor → Sol (con 4–3 y 6–5) → Sol → Do (Do en el soprano).",
          "hint": "Mira el enlace funcional y la fuerza del reposo.",
          "solution": "<p>(a) <strong>Plagal</strong> (S–T). (b) <strong>Perfecta o auténtica</strong> (D–T), conclusiva. (c) <strong>Semicadencia</strong> (T–D). (d) <strong>Rota</strong> (D7–TVI). (e) <strong>Gran cadencia perfecta</strong> con doble retardo de la dominante.</p>"
        },
        {
          "title": "Condiciones de la cadencia perfecta",
          "prompt": "¿Por qué D–T con la tónica en primera inversión (Do mayor con Mi en el bajo) no se considera una cadencia perfecta conclusiva?",
          "hint": "Repasa las tres condiciones: estado, posición del soprano y tiempo.",
          "solution": "<p>Porque falta la condición de que la tónica esté en <strong>estado fundamental</strong>. Con Mi en el bajo, la tónica está en primera inversión: el reposo es más débil y la cadencia se considera imperfecta o no conclusiva. Tampoco sería conclusiva si la tónica no llevara la fundamental en el soprano (posición de octava) o si resolviera en tiempo débil.</p>"
        },
        {
          "title": "Construir una cadencia rota",
          "prompt": "Construye en Mi♭ mayor la cadencia rota D7 → TVI. Escribe las notas de ambos acordes y explica cómo resuelven la sensible y la séptima.",
          "hint": "Dominante de Mi♭: Si♭–Re–Fa–La♭. VI grado: Do menor (Do–Mi♭–Sol).",
          "solution": "<p><strong>D7:</strong> Si♭–Re–Fa–La♭. <strong>TVI:</strong> Do–Mi♭–Sol. La sensible Re sube a Mi♭ (tercera de Do menor) y la séptima La♭ baja a Sol (quinta de Do menor). El acorde de Do menor suele llevar duplicada la tercera (Mi♭), fundamental de la tónica, alcanzada por movimiento contrario.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué cadencia está formada por el enlace subdominante–tónica?",
          "options": [
            "Perfecta",
            "Plagal",
            "Semicadencia",
            "Rota"
          ],
          "answer": 1,
          "explain": "La cadencia plagal o eclesiástica enlaza S–T (IV–I). Es más suave que la perfecta y se asocia a la música religiosa."
        },
        {
          "q": "Para que D–T sea una cadencia perfecta conclusiva se requiere…",
          "options": [
            "Que la tónica esté en primera inversión",
            "Que ambos acordes estén en estado fundamental, la tónica en posición de octava y en tiempo fuerte",
            "Que el soprano lleve la tercera de la tónica",
            "Que la dominante esté en segunda inversión"
          ],
          "answer": 1,
          "explain": "La cadencia perfecta exige D y T en estado fundamental, tónica con la fundamental en el soprano (posición de octava) y resolución en tiempo fuerte."
        },
        {
          "q": "La cadencia rota en Do mayor es…",
          "options": [
            "Sol mayor → Fa mayor",
            "Sol7 → La menor",
            "Fa mayor → Do mayor",
            "Do mayor → Sol mayor"
          ],
          "answer": 1,
          "explain": "La cadencia rota o de engaño es D7 → TVI: en Do mayor, Sol7 (Sol–Si–Re–Fa) → La menor (La–Do–Mi). La sensible Si sube a Do y la séptima Fa baja a Mi."
        }
      ],
      "takeaways": [
        "Cadencia = enlace de acordes que produce reposo; es <strong>conclusiva</strong> si termina en tónica fundamental.",
        "<strong>Perfecta</strong>: D–T (fundamental, tónica en 8ª, tiempo fuerte). <strong>Gran cadencia perfecta</strong>: S–D–T con doble retardo o 6/4 cadencial.",
        "<strong>Plagal</strong> S–T (suave), <strong>semicadencia</strong> T/S–D (abierta), <strong>rota</strong> D7–TVI (engaño).",
        "En modo menor: <strong>frigia</strong> s–D, <strong>dórica</strong> S–t, <strong>eólica</strong> d–t."
      ]
    },
    {
      "id": "m2l3",
      "title": "Armonización de melodías",
      "subtitle": "Cómo pasar de una melodía a una armonización a cuatro voces: reglas de Lárez, línea de bajo, disposición y ritmo.",
      "minutes": 30,
      "level": 2,
      "sources": [
        "Armonía I, caps. 4 y 6 (armonización de melodías)",
        "Piston, cap. 9",
        "Contrapunto para Hoy, Parte II, cap. I"
      ],
      "objectives": [
        "Asignar funciones armónicas a las notas de una melodía tonal.",
        "Aplicar las reglas de Lárez para armonizar melodías en el nivel inicial.",
        "Construir una línea de bajo complementaria y fluida.",
        "Completar las voces internas y revisar el resultado."
      ],
      "intro": "Armonizar una melodía es decidir qué acordes sostienen cada una de sus notas y escribir las demás voces. Esa decisión no es única: una misma melodía admite varias armonizaciones correctas, y el criterio para elegir es a la vez armónico (funciones y cadencias), melódico (línea del bajo y del soprano) y rítmico. Aquí empezamos con las reglas más seguras, las mismas que propone Violeta Lárez para sus primeros ejercicios.",
      "sections": [
        {
          "type": "text",
          "h": "Qué grado puede cumplir cada función",
          "html": "<p>En una melodía tonal cada nota pertenece, en principio, a varias funciones. En Do mayor:</p><table class=\"tbl\" style=\"margin:10px 0\"><thead><tr><th>Nota de la melodía</th><th>Funciones posibles (inicio del curso)</th><th>Observación</th></tr></thead><tbody><tr><td>I – Do</td><td><span class=\"fn\">T</span> (como fundamental) o <span class=\"fn\">S</span> (como quinta de Fa)</td><td>Ambiguo: decide el contexto.</td></tr><tr><td>II – Re</td><td><span class=\"fn\">S</span> (como sexta de Fa) o <span class=\"fn\">D</span> (como quinta de Sol)</td><td>Preferible con S al inicio; D cerca de cadencias.</td></tr><tr><td>III – Mi</td><td><span class=\"fn\">T</span> (tercera) o <span class=\"fn\">D</span>? → <span class=\"fn\">T</span></td><td>En nivel inicial se armoniza con T.</td></tr><tr><td>IV – Fa</td><td><span class=\"fn\">S</span> (fundamental)</td><td>Única función inicial.</td></tr><tr><td>V – Sol</td><td><span class=\"fn\">D</span> (fundamental) o <span class=\"fn\">T</span> (quinta)</td><td>Ambiguo: decide la dirección.</td></tr><tr><td>VI – La</td><td><span class=\"fn\">S</span> (tercera) o <span class=\"fn\">T</span> (sexta añadida no; en nivel inicial S)</td><td>Más adelante TVI.</td></tr><tr><td>VII – Si</td><td><span class=\"fn\">D</span> (tercera: sensible)</td><td>Debe resolver en Do.</td></tr></tbody></table>"
        },
        {
          "type": "list",
          "h": "Reglas iniciales de Lárez para armonizar melodías",
          "ordered": true,
          "items": [
            "El <strong>primer y el último acorde</strong> de la melodía deben ser la <strong>tónica</strong> (el último, en estado fundamental).",
            "La <strong>dominante</strong> se enlaza, en esta etapa, <strong>solamente con la tónica</strong>; la sensible presente en la dominante resuelve en la fundamental de la tónica.",
            "Si en la melodía aparece el I o el V grado que se repite o se mantiene con un valor largo, debe <strong>cambiarse la función</strong>.",
            "Si la melodía <strong>salta</strong> un intervalo de 3ª, 4ª, 5ª, 6ª u 8ª entre dos notas del mismo acorde, se mantiene la función y se cambia la <strong>posición</strong> (evitando grandes saltos en las demás voces).",
            "El acorde que aparece en tiempo débil <strong>no debe repetirse</strong> en el tiempo fuerte siguiente (evitar la síncopa armónica).",
            "Enlazar los acordes según las reglas estudiadas y <strong>señalar las cadencias</strong>."
          ]
        },
        {
          "type": "text",
          "h": "Posición de la melodía en la escala y disposición del acorde",
          "html": "<p>Piston propone clasificar las notas de la melodía según su posición en la escala (tónica, mediante, dominante…) y su <strong>peso métrico</strong>. Para la disposición a cuatro voces, Lárez recomienda:</p><ul><li>Las notas por debajo del <strong>Sol central</strong> (segunda línea del pentagrama en clave de sol) se armonizan mejor con disposición <strong>cerrada</strong>.</li><li>Las notas por encima del <strong>Re agudo</strong> (cuarta línea) admiten preferentemente disposición <strong>abierta</strong>.</li><li>Entre Sol4 y Re5 puede usarse cualquiera de las dos.</li></ul><p>Si el soprano salta entre notas de un mismo acorde, no cambies de función: cambia la disposición (abierta ↔ cerrada o posición) para que las voces internas puedan moverse por grado conjunto.</p>"
        },
        {
          "type": "example",
          "n": "3",
          "title": "Armonización de una melodía en Do mayor",
          "staff": {
            "clef": "treble",
            "events": [
              {
                "n": [
                  "C5"
                ],
                "l": "T",
                "s": "Do mayor"
              },
              {
                "n": [
                  "A4"
                ],
                "l": "S",
                "s": "Fa mayor (3ª)"
              },
              {
                "n": [
                  "G4"
                ],
                "l": "T",
                "s": "Do mayor (5ª)"
              },
              {
                "n": [
                  "F4"
                ],
                "l": "S",
                "s": "Fa mayor (fund.)"
              },
              {
                "n": [
                  "E4"
                ],
                "l": "T",
                "s": "Do mayor (3ª)"
              },
              {
                "n": [
                  "D4"
                ],
                "l": "D",
                "s": "Sol mayor (5ª)"
              },
              {
                "n": [
                  "C4"
                ],
                "l": "T",
                "s": "Do mayor (fund.)"
              }
            ]
          },
          "caption": "<b>Do–La–Sol–Fa–Mi–Re–Do.</b> La melodía desciende por grados y la armonía la sostiene con T–S–T–S–T–D–T. Fíjate en la penúltima nota Re: pertenece a la dominante (Sol–Si–Re) y prepara la cadencia perfecta. El primer y el último acorde son la tónica."
        },
        {
          "type": "list",
          "h": "Pasos para armonizar una melodía",
          "ordered": true,
          "items": [
            "Escribe la melodía con plicas hacia arriba y <strong>define las funciones armónicas</strong> probables.",
            "Elige la <strong>disposición</strong> del primer acorde (abierta o cerrada según el registro del soprano).",
            "Planifica las <strong>cadencias</strong>: ¿dónde termina el antecedente? ¿Qué cadencia cerrará el período?",
            "Enlaza los acordes evitando la síncopa armónica y las paralelas; si una función se repite, cambia la <strong>posición</strong>.",
            "Cuando el ejercicio lo pida, construye primero una <strong>línea de bajo</strong> complementaria (movimientos contrarios a la melodía, notas comunes, grado conjunto).",
            "Completa <strong>contralto y tenor</strong> con las notas restantes, cuidando las distancias.",
            "Señala cadencias, notas extrañas y ritmo armónico; toca el resultado al piano."
          ]
        },
        {
          "type": "example",
          "n": "4",
          "title": "Armonización con primera inversión para un bajo más fluido",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "C3",
                  "E3",
                  "G3",
                  "C4"
                ],
                "l": "T",
                "s": "Do"
              },
              {
                "n": [
                  "E3",
                  "G3",
                  "C4",
                  "E4"
                ],
                "l": "T6",
                "s": "Do/Mi"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "S",
                "s": "Fa"
              },
              {
                "n": [
                  "G3",
                  "C4",
                  "E4",
                  "G4"
                ],
                "l": "D 6/4",
                "s": "cadencial"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "D",
                "s": "Sol"
              },
              {
                "n": [
                  "C3",
                  "C3",
                  "E3",
                  "G3"
                ],
                "l": "T",
                "s": "Do (incompleta)"
              }
            ]
          },
          "caption": "<b>Un bajo que camina:</b> Do–Mi–Fa–Sol–Sol–Do. La primera inversión (T6) permite que el bajo ascienda por grado conjunto desde Do hasta Fa; después el 6/4 cadencial retrasa la dominante y la cadencia cierra con tónica incompleta."
        },
        {
          "type": "note",
          "tone": "tip",
          "title": "Del coral a la melodía",
          "html": "<p>Astor recuerda que en la armonización de coral (Parte II de Contrapunto para Hoy) no hay una única solución correcta. Ayuda pensar cada nota de la melodía con sus posibles funciones: en Do mayor, el I grado puede ser T o S; el III, T (o DIII); el V, D o T; etc. Las notas largas admiten cambio de función o de posición; las notas de paso pueden quedar sin acorde propio.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Armonía I, cap. 4:</strong> reglas para armonizar melodías y pasos a seguir; <strong>cap. 6:</strong> procedimiento con primera inversión. <strong>Piston, cap. 9:</strong> armonización de una melodía. <strong>Contrapunto para Hoy, Parte II, cap. I:</strong> funcionalidad tonal y armonización de coral.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Asignar funciones",
          "prompt": "En Re mayor, propón funciones (T, S, D) para esta melodía: Re – Sol – La – Si – La – Sol – Fa♯ – Mi – Re. Indica qué notas son notas reales o extrañas en tu propuesta.",
          "hint": "Re mayor: Re–Mi–Fa♯–Sol–La–Si–Do♯. T = Re mayor, S = Sol mayor, D = La mayor.",
          "solution": "<p>Una armonización funcional posible es <strong>T – S – D – S – T – S – T – D – T</strong>: Re (T) – Sol (S) – La (D) – Si (S, tercera de Sol) – La (T, quinta de Re) – Sol (S) – Fa♯ (T, tercera de Re) – Mi (D, quinta de La) – Re (T). Todas las notas de la melodía son notas reales de los acordes elegidos. La cadencia final D–T (La–Re) es una cadencia perfecta.</p>"
        },
        {
          "title": "Construir la línea de bajo",
          "prompt": "Para la melodía Do–La–Sol–Fa–Mi–Re–Do del ejemplo 3, propón una línea de bajo que use al menos una primera inversión y termine con una cadencia perfecta.",
          "hint": "Puedes empezar con Do–La–Sol–Fa–Mi–Sol–Do; prueba Mi en el bajo para el acorde de tónica (T6) cuando la melodía lleva Sol o Mi.",
          "solution": "<p>Una línea de bajo posible: <strong>Do3 – La2 – Sol2 (o Mi3) – Fa3 – Mi3 – Sol2 – Do3</strong>. Por ejemplo: T (Do–Mi–Sol con Do en el bajo) – S6 (Fa–La–Do con La en el bajo) – T6 (Do–Mi–Sol con Mi en el bajo) – S (Fa en el bajo) – T6 (Mi en el bajo) – D (Sol en el bajo) – T (Do en el bajo). El 6/4 cadencial antes de D también es posible. Lo esencial: bajo fluido, sin saltos de séptima ni paralelas, y cadencia final D–T.</p>"
        },
        {
          "title": "Reconocer una armonización incorrecta",
          "prompt": "En una armonización en Do mayor, la melodía hace Sol (tiempo 1) – Sol (tiempo 2). Un estudiante armoniza el primer Sol con T y el segundo con T, y luego en el tiempo fuerte del compás siguiente (otra vez Sol) pone D. ¿Qué regla ha respetado y qué otra está en riesgo?",
          "hint": "Lee las reglas 2, 3 y 5.",
          "solution": "<p>Al cambiar de T a D en el tiempo fuerte del compás siguiente ha evitado repetir el acorde del tiempo débil previo (no hay síncopa armónica), pero si el Sol se mantenía con valor largo dentro de un mismo compás y se armoniza dos veces con T, infringe la regla de <strong>cambiar la función</strong> cuando el I o el V se repite o se mantiene largo. Además debe comprobar que la dominante se enlace solo con la tónica (regla 2).</p>"
        }
      ],
      "quiz": [
        {
          "q": "Según las reglas iniciales de Lárez, el primer y el último acorde de una melodía deben ser…",
          "options": [
            "La dominante",
            "La subdominante",
            "La tónica",
            "Cualquiera"
          ],
          "answer": 2,
          "explain": "Toda melodía tonal comienza y termina en la tónica; el último acorde, además, debe estar en estado fundamental para que la cadencia sea conclusiva."
        },
        {
          "q": "Si una melodía salta de Do a Sol (ambas notas del acorde de tónica), lo recomendable es…",
          "options": [
            "Cambiar de función",
            "Mantener la función y cambiar la posición del acorde",
            "Usar la dominante",
            "Dejar un silencio"
          ],
          "answer": 1,
          "explain": "Cuando el salto une dos notas del mismo acorde, se mantiene la función y se cambia la posición (o la disposición), evitando grandes saltos en las otras voces."
        },
        {
          "q": "¿Cuál de estos recursos NO ayuda a evitar la síncopa armónica?",
          "options": [
            "Cambiar de función en el tiempo fuerte",
            "Repetir en el fuerte el mismo acorde que sonó en el débil",
            "Mantener la función pero cambiar la posición",
            "Planificar los cambios de armonía en los tiempos fuertes"
          ],
          "answer": 1,
          "explain": "La síncopa armónica consiste precisamente en repetir en el tiempo fuerte el acorde que apareció en el tiempo débil anterior. Las otras opciones ayudan a evitarla."
        }
      ],
      "takeaways": [
        "Reglas de oro: <strong>tónica al principio y al final</strong>; D solo con T (en la etapa inicial); cambiar función si se repite I o V; cambiar posición si hay salto.",
        "El registro del soprano orienta la disposición: notas graves → cerrada; agudas → abierta.",
        "Planifica las cadencias antes de rellenar las voces internas.",
        "La <strong>primera inversión</strong> permite que el bajo camine por grado conjunto."
      ]
    },
    {
      "id": "m2l4",
      "title": "El análisis armónico y la estructura de la frase",
      "subtitle": "Un método en siete pasos para analizar una partitura tonal, con las advertencias de Piston sobre los problemas del análisis.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Piston, caps. 13 y 19",
        "Armonía I, cap. 7",
        "Contrapunto para Hoy, Parte II, cap. I (funciones y grados)"
      ],
      "objectives": [
        "Aplicar un método ordenado al análisis armónico de una frase tonal.",
        "Elegir el cifrado adecuado (funcional, romano o americano) según el objetivo.",
        "Reconocer ambigüedades analíticas y justificar las propias decisiones.",
        "Relacionar armonía, melodía, ritmo y textura en un comentario."
      ],
      "intro": "Analizar no es poner etiquetas: es explicar por qué la música funciona como funciona. Un buen análisis responde a preguntas sobre tonalidad, forma, función, conducción de voces y expresión. Piston dedica un capítulo entero a los «problemas del análisis armónico», precisamente porque muchas veces no hay una única respuesta correcta: hay interpretaciones más o menos convincentes. Lo que nunca vale es etiquetar sin justificar.",
      "sections": [
        {
          "type": "list",
          "h": "Método de análisis en siete pasos",
          "ordered": true,
          "items": [
            "<strong>Escucha y describe</strong>: textura, carácter, tempo, instrumentos o voces. ¿Qué se oye en primer plano?",
            "<strong>Delimita la forma</strong>: frases, semifrases, período; localiza las cadencias por su posición y su fuerza.",
            "<strong>Determina la tonalidad</strong>: armadura, primera y última cadencia, notas alteradas, acordes de dominante. Comprueba si hay modulaciones o desviaciones.",
            "<strong>Segmenta la armonía</strong>: decide dónde hay cambio de acorde (ritmo armónico) y escribe el cifrado (romano, funcional o americano, siendo coherente).",
            "<strong>Analiza cada acorde</strong>: función, estado (inversión), notas duplicadas, notas extrañas y su tipo.",
            "<strong>Revisa la conducción de voces</strong>: movimientos entre voces, paralelismos (si los hay, explica si son excepcionales), líneas del bajo y del soprano.",
            "<strong>Interpreta</strong>: relaciona los hallazgos con la forma y la expresión (por ejemplo: «la semicadencia del compás 4 coincide con el clímax; la cadencia rota del compás 7 aplaza la conclusión»)."
          ]
        },
        {
          "type": "text",
          "h": "Elegir el cifrado",
          "html": "<p>Piston utiliza el <strong>cifrado por grados romanos</strong> (I, ii, V7, vi…), habitual en el análisis anglosajón: mayúsculas para acordes mayores o aumentados, minúsculas para menores o disminuidos, cifras para inversiones y séptimas. Lárez prefiere el <strong>cifrado funcional</strong> (T, S, D, SII, TVI, DIII, D7…), que responde directamente a la pregunta «¿qué función cumple?». El <strong>bajo cifrado</strong> (5/3, 6, 6/5…) indica la disposición interválica.</p><p>En esta aplicación usamos sobre todo el cifrado funcional porque es el de Armonía I–II, pero conviene que sepas traducir entre sistemas. Ejemplo en Do mayor: el acorde Re–Fa–La en primera inversión (con Fa en el bajo) se escribe <span class=\"fn\">SII</span> con la tercera en el bajo (funcional), <code>ii6</code> (grados romanos) y <code>6</code> (bajo cifrado). Si el acorde tuviera séptima (Re–Fa–La–Do) en primera inversión, el bajo cifrado sería <code>6/5</code>.</p>"
        },
        {
          "type": "table",
          "head": [
            "Acorde en Do mayor",
            "Romano (Piston)",
            "Funcional (Lárez)",
            "Bajo cifrado"
          ],
          "rows": [
            [
              "Do–Mi–Sol (Do en el bajo)",
              "I",
              "T",
              "5/3"
            ],
            [
              "Do–Mi–Sol (Mi en el bajo)",
              "I6",
              "T con 3 en el bajo",
              "6"
            ],
            [
              "Re–Fa–La (Re en el bajo)",
              "ii",
              "SII",
              "5/3"
            ],
            [
              "Re–Fa–La (Fa en el bajo)",
              "ii6",
              "SII con 3 en el bajo",
              "6"
            ],
            [
              "Sol–Si–Re–Fa (Sol en el bajo)",
              "V7",
              "D7",
              "7"
            ],
            [
              "Sol–Si–Re–Fa (Fa en el bajo)",
              "V4/2",
              "D7 en 2",
              "2 (4/2)"
            ],
            [
              "Sol–Si–Fa (Sol en el bajo, sin Re)",
              "V7 (incompleta)",
              "D7 sin quinta",
              "7"
            ]
          ]
        },
        {
          "type": "example",
          "n": "5",
          "title": "Frase modelo para analizar (Do mayor, 9 acordes)",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "C3",
                  "E3",
                  "G3",
                  "C4"
                ],
                "l": "T",
                "s": "I"
              },
              {
                "n": [
                  "E3",
                  "G3",
                  "C4",
                  "E4"
                ],
                "l": "T6",
                "s": "I6"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "S",
                "s": "IV"
              },
              {
                "n": [
                  "D3",
                  "F3",
                  "A3",
                  "D4"
                ],
                "l": "SII",
                "s": "ii"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "D7",
                "s": "V7"
              },
              {
                "n": [
                  "C3",
                  "E3",
                  "G3",
                  "C4"
                ],
                "l": "T",
                "s": "I"
              },
              {
                "n": [
                  "G2",
                  "C3",
                  "E3",
                  "G3"
                ],
                "l": "T 6/4",
                "s": "I64 (cadencial)"
              },
              {
                "n": [
                  "G2",
                  "B2",
                  "D3",
                  "F3"
                ],
                "l": "D7",
                "s": "V7"
              },
              {
                "n": [
                  "C3",
                  "E3",
                  "G3",
                  "C4"
                ],
                "l": "T",
                "s": "I"
              }
            ]
          },
          "caption": "<b>Cómo se lee:</b> nueve acordes: T–T6–S–SII–D7–T–T6/4–D7–T. La armonía parte de la tónica, pasa por la primera inversión y la subdominante hasta llegar a D7–T (cadencia interna que confirma Do); los tres últimos acordes (T6/4–D7–T) forman la <b>gran cadencia perfecta</b> final, con 6/4 cadencial y tónica completa."
        },
        {
          "type": "text",
          "h": "Los problemas del análisis",
          "html": "<p>Piston advierte de varias dificultades que todo analista encuentra:</p><ul><li><strong>Acordes ambiguos</strong>: un mismo conjunto de notas puede interpretarse de varias maneras según su contexto (por ejemplo, un acorde de séptima disminuida puede ser D7 sin fundamental de varias tonalidades).</li><li><strong>Notas extrañas o notas reales</strong>: una nota puede ser un adorno o formar parte de un acorde extendido; decide por su tratamiento (preparación, resolución, duración, acento).</li><li><strong>Modulación, desviación o acorde prestado</strong>: una alteración momentánea no siempre implica cambio de tonalidad. Busca la confirmación cadencial.</li><li><strong>Armonía implícita</strong>: en texturas monofónicas o poco densas hay acordes que solo se sugieren (por ejemplo, en una invención a dos voces de Bach).</li><li><strong>El bajo no siempre es la fundamental</strong>: no confundas la nota más grave con la raíz del acorde.</li></ul>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Un análisis, varias capas",
          "html": "<p>Un buen comentario distingue capas: lo que se <strong>ve</strong> (notas, cifras, cadencias), lo que se <strong>deduce</strong> (función, tonalidad, forma) y lo que se <strong>interpreta</strong> (efecto expresivo, intención). Sepáralas al escribir y evitarás mezclar opinión con dato.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Piston, cap. 13:</strong> la estructura armónica de la frase; <strong>cap. 19:</strong> problemas del análisis armónico. <strong>Armonía I, cap. 7:</strong> cadencias. <strong>Contrapunto para Hoy, Parte II, cap. I:</strong> notación por grados romanos y funcional en el análisis del coral.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Analizar el ejemplo 5",
          "prompt": "Sobre la frase modelo del ejemplo 5: (a) indica cuántos cambios de armonía hay por compás si cada acorde ocupa un tiempo de un compás 4/4; (b) localiza la cadencia final y clasifícala; (c) explica por qué el penúltimo acorde es D7 y no Sol mayor.",
          "hint": "Cuenta los acordes y fíjate en la última nota del acorde de dominante.",
          "solution": "<p>(a) Hay nueve acordes: T, T6, S, SII, D7, T, T6/4, D7, T (ritmo armónico rápido, un acorde por tiempo). (b) La cadencia final es <strong>T6/4 – D7 – T</strong>: gran cadencia perfecta con 6/4 cadencial (la tónica final aparece completa). (c) Porque incluye Fa (séptima) además de Sol–Si–Re: la séptima debe resolver descendiendo a Mi. Sin Fa sería simplemente Sol mayor (D).</p>"
        },
        {
          "title": "¿Acorde o nota extraña?",
          "prompt": "En un pasaje en Do mayor, sobre un acorde de Do mayor (Do–Mi–Sol) aparece un Fa en el soprano en el tiempo 2 (débil) y vuelve a Mi en el tiempo 3. ¿Cómo lo analizas? ¿Y si el Fa estuviera en el tiempo 1 y durara todo el compás?",
          "hint": "Distingue entre nota de paso/bordadura y nota real de un acorde de paso (S).",
          "solution": "<p>En el tiempo 2 (débil), un Fa entre Mi y Mi es una <strong>bordadura inferior</strong> (o nota de paso si viene de Sol y va a Mi) sobre la misma armonía de Do mayor: nota extraña. Si el Fa ocupa el tiempo fuerte y dura todo el compás, lo más razonable es considerar un <strong>cambio de acorde</strong> a Fa mayor (S) o, si el contexto lo permite, un acorde de paso; el análisis debe decidirse por el tratamiento métrico y por la conducción de las voces.</p>"
        },
        {
          "title": "Modulación o desviación",
          "prompt": "En una pieza en Do mayor aparece un Re7 (Re–Fa♯–La–Do) seguido de Sol mayor, y luego continúa en Do mayor. ¿Es una modulación a Sol mayor? Justifica.",
          "hint": "¿Qué es Re7 respecto de Sol? ¿Hay cadencia confirmatoria en Sol?",
          "solution": "<p>No necesariamente. Re7 es la <strong>dominante secundaria de Sol</strong> (<span class=\"fn\">(D7)D</span>: dominante de la dominante). Al resolver en Sol y volver después a Do, se trata de una <strong>desviación modulativa</strong> o tonicalización pasajera, no de una modulación confirmada: para hablar de modulación haría falta una cadencia en Sol (por ejemplo Re7–Sol con reposo y continuidad en la nueva tonalidad).</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Cuál es el primer paso recomendable de un análisis armónico?",
          "options": [
            "Escribir los cifrados de todos los acordes",
            "Delimitar la forma y localizar las cadencias",
            "Contar las notas del tema",
            "Buscar todas las alteraciones"
          ],
          "answer": 1,
          "explain": "Antes de etiquetar acordes conviene escuchar y delimitar la forma: frases, semifrases y cadencias. Las cadencias revelan la tonalidad y la estructura."
        },
        {
          "q": "La ambigüedad de un acorde de séptima disminuida se debe a que…",
          "options": [
            "Es siempre tónico",
            "Puede interpretarse como dominante sin fundamental de varias tonalidades",
            "No tiene sensible",
            "Solo existe en modo menor"
          ],
          "answer": 1,
          "explain": "La séptima disminuida es simétrica (terceras menores) y puede ser dominante novena sin fundamental en varias tonalidades distintas; el contexto decide."
        },
        {
          "q": "En el cifrado funcional de Lárez, SII en Do mayor (Re–Fa–La) equivale en grados romanos a…",
          "options": [
            "I",
            "ii (o ii6 si está en primera inversión)",
            "V",
            "vi"
          ],
          "answer": 1,
          "explain": "SII es el sustituto de la subdominante sobre el II grado: Re menor, que en cifrado romano es ii (ii6 en primera inversión)."
        }
      ],
      "takeaways": [
        "Analizar es explicar: <strong>forma → tonalidad → armonía → voces → interpretación</strong>.",
        "Elige un cifrado coherente; el funcional (T, S, D) responde por funciones y el romano por grados.",
        "Ante la duda entre nota extraña y nota real, decide por <strong>métrica, duración, preparación y resolución</strong>.",
        "Una alteración no es todavía una modulación: busca la <strong>confirmación cadencial</strong>."
      ]
    },
    {
      "id": "m2l5",
      "title": "Construcción de melodías: motivo, contorno, clímax y ritmo",
      "subtitle": "Cómo nace una melodía: motivo, idea básica, contorno, ámbito, clímax, ritmo y relación con la armonía.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Schoenberg, Fundamentos de la composición musical (melodía, motivo y frase)",
        "Piston, Armonía (cap. 7 y 19: melodía y estructura de la frase)",
        "Lárez, Armonía I (cap. 10)",
        "Astor, Contrapunto para Hoy (Parte II, cap. II)"
      ],
      "objectives": [
        "Construir una melodía a partir de un motivo breve.",
        "Reconocer contornos melódicos y situar el clímax.",
        "Equilibrar grados conjuntos, saltos y ritmo.",
        "Evaluar la relación entre melodía, texto y armonía."
      ],
      "intro": "Una melodía no es una sucesión casual de notas: es una línea con identidad, dirección y cierre. Schoenberg, Piston y Lárez coinciden en que se construye con <strong>motivos</strong> que se repiten y varían, con un <strong>contorno</strong> reconocible, un <strong>clímax</strong> preparado y un <strong>ritmo</strong> que le da carácter. Esta lección enseña a diseñarla con criterio.",
      "sections": [
        {
          "type": "text",
          "h": "Del motivo a la melodía",
          "html": "<p>Una melodía suele comenzar con un <strong>motivo</strong> o <strong>idea básica</strong> de uno o dos compases. Ese material inicial contiene intervalos, ritmo y un gesto expresivo; la melodía crece cuando el motivo se repite, se varía, se amplía o se contrasta. Schoenberg insiste en que la melodía es una <strong>idea</strong> que se desarrolla en el tiempo, no una colección de notas bonitas.</p><p>Una melodía bien formada tiene, como una frase, un <strong>comienzo</strong> que presenta el material, un <strong>desarrollo</strong> que lo transforma o lo conduce, un <strong>clímax</strong> y un <strong>cierre</strong> (a menudo con cadencia).</p>"
        },
        {
          "type": "text",
          "h": "Contorno, registro y clímax",
          "html": "<p>El <strong>contorno</strong> es el dibujo de la melodía en el tiempo:</p><ul><li><strong>Arco</strong>: asciende hacia un punto y desciende; el punto más alto suele ser el clímax.</li><li><strong>Onda</strong>: movimientos ascendentes y descendentes alternados.</li><li><strong>Descenso</strong>: línea que cae, asociada a relajación o lamento.</li><li><strong>Terrazas o escalones</strong>: frases que repiten un motivo en alturas cada vez más agudas.</li></ul><p>El <strong>ámbito</strong> (distancia entre la nota más grave y la más aguda) define la tensión expresiva. Los <strong>grados conjuntos</strong> y las terceras dan fluidez; los saltos (4ª, 5ª, 6ª, 8ª) aportan énfasis y deben equilibrarse después. El <strong>clímax</strong> suele situarse cerca del tercio o de los dos tercios de la frase y prepararse con ascenso, aumento de duración o intensidad.</p>"
        },
        {
          "type": "text",
          "h": "Ritmo, texto y armonía",
          "html": "<p>El ritmo da carácter a la melodía: figuras largas crean sosiego; corcheas y síncopas, movimiento; un anacrusa impulsa el inicio. El <strong>ritmo armónico</strong> (cada cuánto cambia el acorde) y la melodía deben complementarse: una melodía muy activa sobre un acompañamiento estático gana protagonismo; sobre armonía rápida, necesita notas más claras.</p><p>Si hay texto, la <strong>prosodia</strong> manda: las sílabas tónicas deben coincidir con acentos musicales. Las notas importantes de la melodía (fuertes, largas o culminantes) deben encajar con las tensiones o sonidos del acorde; las notas de paso y bordaduras enriquecen la línea.</p>"
        },
        {
          "type": "table",
          "head": [
            "Contorno",
            "Dibujo",
            "Carácter frecuente",
            "Consejo de escritura"
          ],
          "rows": [
            [
              "<strong>Arco ascendente-descendente</strong>",
              "Sube y baja",
              "Expresivo, amplio",
              "Coloca el clímax en la cima del arco y prepáralo con un ascenso"
            ],
            [
              "<strong>Onda</strong>",
              "Altibajos suaves",
              "Lírico, conversacional",
              "Repite el motivo con cambios de altura y final"
            ],
            [
              "<strong>Descenso</strong>",
              "De agudo a grave",
              "Relajación, lamento",
              "Compensa con un motivo ascendente antes"
            ],
            [
              "<strong>Escalera ascendente</strong>",
              "Repetición en alturas crecientes",
              "Tensión, impulso",
              "Usa secuencias y aumenta la intensidad"
            ],
            [
              "<strong>Línea quebrada</strong>",
              "Saltos amplios",
              "Enérgico, anguloso",
              "Compensa cada salto con grados conjuntos en sentido contrario"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Arco melódico en Do mayor",
          "staff": {
            "clef": "treble",
            "time": [
              4,
              4
            ],
            "key": 0,
            "barLabels": [
              "1",
              "2"
            ],
            "events": [
              {
                "n": [
                  "E4"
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
                  "C5"
                ],
                "d": 1
              },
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
                  "C5"
                ],
                "d": 1
              }
            ]
          },
          "caption": "Melodía esquemática en 4/4: el motivo inicial (Mi–Sol–Do) asciende hasta el clímax en Mi5 al final del primer compás; después desciende por grados y cierra en Do5. Observa cómo el salto de tercera y cuarta se compensa con el descenso posterior y cómo el ritmo se acelera en la segunda mitad."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Canta antes de escribir",
          "html": "<p>Si no puedes cantar tu melodía, probablemente sea demasiado difícil de recordar. Cántala sin instrumento: si los saltos son incómodos, simplifícalos; si no sabes dónde respirar, añade silencios o alarga una nota. La voz es el mejor detector de problemas melódicos.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Schoenberg, Fundamentos de la composición musical:</strong> el motivo, la frase melódica y la construcción de temas. <strong>Piston, Armonía:</strong> melodía, contorno y relación con la armonía (caps. 7 y 19). <strong>Lárez:</strong> melódica y armonización. <strong>Astor:</strong> la línea melódica en el contrapunto.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Analiza el contorno",
          "prompt": "Describe el contorno, el clímax y el ámbito de esta melodía: Do4–Mi4–Sol4–Do5–Si4–La4–Sol4–Do4 (todas negras).",
          "hint": "Comienza ascendiendo hasta Do5, desciende y vuelve a Do4; el clímax es Do5; ámbito de una octava.",
          "solution": "<p>Contorno en <strong>arco</strong>: asciende Do–Mi–Sol–Do (tríada de Do y octava), alcanza el <strong>clímax en Do5</strong>, desciende Si–La–Sol y salta a Do4. El <strong>ámbito</strong> es de una octava (Do4–Do5). El salto final de 4ª descendente es expresivo, pero podría compensarse con un paso por Sol o por la sensible Si.</p>"
        },
        {
          "title": "Construye una melodía",
          "prompt": "Crea una melodía de dos compases en Do mayor a partir del motivo Sol–La–Sol–Mi (negras). Escribe el motivo, una repetición variada y un cierre.",
          "hint": "Mantén el ritmo del motivo y cambia el final o la altura; termina en una nota estable (Do, Mi o Sol) del acorde de tónica.",
          "solution": "<p>Una respuesta posible: <strong>Sol4–La4–Sol4–Mi4 | Do5–Si4–Sol4–Do4</strong>. El motivo inicial se repite en parte (escalera ascendente Do) y se varía el final para cerrar en Do4; el conjunto forma un pequeño arco con clímax en Do5. Otras soluciones son válidas si respetan el motivo y el cierre tonal.</p>"
        },
        {
          "title": "Ritmo y texto",
          "prompt": "Si la frase «caminante no hay camino» se canta en negras, ¿qué sílabas son tónicas y cómo las alinearías con los acentos del compás?",
          "hint": "caminante → «nan»; camino → «mi»; reparte las sílabas átonas en tiempos débiles o partes débiles y las tónicas en tiempos fuertes.",
          "solution": "<p>Palabras: <em>caminante</em> (tónica «nan»), <em>no</em> (tónica), <em>hay</em> (tónica), <em>camino</em> (tónica «mi»). En un compás de 4/4, coloca «nan», «no»/«hay» y «mi» en tiempos fuertes o en notas más largas; las sílabas átonas («ca-mi», «ca-mi-no») pueden ir en anacrusa o en tiempos débiles. Una acentuación incorrecta («ca» fuerte y «nan» débil) deforma el texto.</p>"
        }
      ],
      "quiz": [
        {
          "q": "El clímax de una melodía es…",
          "options": [
            "el primer sonido",
            "el punto de mayor tensión, a menudo la nota más aguda o más intensa",
            "el silencio final",
            "la armadura"
          ],
          "answer": 1,
          "explain": "El clímax es el punto culminante de la línea melódica; suele prepararse con ascenso y situarse hacia el tercio o los dos tercios de la frase."
        },
        {
          "q": "Un salto melódico amplio debería…",
          "options": [
            "repetirse siempre en la misma dirección",
            "compensarse con grados conjuntos en sentido contrario",
            "eliminarse de toda melodía",
            "ir seguido de un silencio"
          ],
          "answer": 1,
          "explain": "Los saltos amplios se equilibran normalmente con movimiento conjunto posterior u opuesto."
        },
        {
          "q": "La prosodia musical se refiere a…",
          "options": [
            "la velocidad del pulso",
            "la adecuación entre acentos del texto y acentos musicales",
            "el número de instrumentos",
            "la armadura de la tonalidad"
          ],
          "answer": 1,
          "explain": "La prosodia cuida que las sílabas tónicas coincidan con los acentos y notas importantes de la música."
        }
      ],
      "takeaways": [
        "La melodía se construye a partir de un motivo que se repite, varía y desarrolla.",
        "El contorno (arco, onda, descenso, escalera) define el carácter y la dirección de la línea.",
        "El clímax se prepara y suele situarse hacia los dos tercios de la frase.",
        "Grados conjuntos y saltos deben equilibrarse; el ritmo da identidad.",
        "Las notas importantes de la melodía deben encajar con la armonía y, si hay texto, con la prosodia."
      ]
    },
    {
      "id": "m2l6",
      "title": "Ampliar y transformar la frase: repetición, secuencia, contracción y dilatación",
      "subtitle": "Repetición literal y variada, secuencias, ampliación y contracción, elisión, extensión cadencial y la técnica del «otra vez».",
      "minutes": 30,
      "level": 2,
      "sources": [
        "Lárez, Armonía I (cap. 10: ampliación de la frase)",
        "Piston, Armonía (caps. 7 y 19: estructura de la frase)",
        "Kühn, Tratado de la forma musical (asimetría y desarrollo)",
        "Astor, Contrapunto para Hoy (Parte II, cap. II)"
      ],
      "objectives": [
        "Reconocer los procedimientos de ampliación y contracción de una frase.",
        "Distinguir repetición, variante y secuencia.",
        "Explicar la cadencia evitada y la extensión del cierre.",
        "Aplicar un procedimiento de ampliación a una frase propia."
      ],
      "intro": "Las frases no siempre duran cuatro u ocho compases: el compositor las repite, las varía, las secuencia, las acorta o las amplía para ajustar la música a la expresión y a la forma. Esta lección estudia los principales procedimientos de <strong>transformación fraseológica</strong>, muchos de los cuales ya aparecen en los módulos de formas musicales y de análisis.",
      "sections": [
        {
          "type": "text",
          "h": "Repetición, variante y secuencia",
          "html": "<p><strong>Repetición literal</strong>: la frase o el motivo se repiten exactamente. Refuerza la memoria, pero puede volverse monótona.</p><p><strong>Variante</strong>: se repite el material cambiando un detalle (final melódico, armonía, registro, instrumentación o ritmo). Es la forma más frecuente de repetir con interés.</p><p><strong>Secuencia</strong>: un modelo breve se repite a otra altura (por grado conjunto o por intervalo). Puede ser <strong>diatónica</strong> (permanece en la tonalidad) o <strong>modulante</strong> (conduce a otra tonalidad). La secuencia es un motor de continuación y de desarrollo.</p>"
        },
        {
          "type": "text",
          "h": "Contracción y dilatación",
          "html": "<p>Kühn y los tratados de forma describen la <strong>asimetría</strong> de la frase: las frases pueden ser más cortas o más largas que el modelo simétrico.</p><ul><li><strong>Contracción</strong>: se reduce la extensión de una frase o sección (por ejemplo, una frase de ocho compases queda en cuatro).</li><li><strong>Dilatación o ampliación</strong>: se alarga la frase mediante repeticiones, extensiones, desarrollos parciales o puentes.</li><li><strong>Elisión</strong>: el final de una frase se superpone con el inicio de la siguiente (se ahorra un compás).</li><li><strong>Interpolación</strong>: se inserta material nuevo dentro de la frase.</li><li><strong>Extensión cadencial</strong>: la llegada a la tónica se aplaza mediante cadencias evitadas, dominantes repetidas o la técnica del «otra vez».</li></ul>"
        },
        {
          "type": "text",
          "h": "La cadencia como motor de ampliación",
          "html": "<p>La <strong>cadencia evitada</strong> es uno de los recursos más expresivos: la progresión cadencial llega al punto en que esperaríamos la tónica, pero se desvía (por ejemplo, V7 → VI en lugar de V7 → I). El oyente siente que «falta algo» y la frase continúa.</p><p>Tras una cadencia evitada puede aparecer la técnica del <strong>«otra vez»</strong> (<em>one more time</em>): se repite el gesto cadencial para intentar el cierre de nuevo, ahora sí en la tónica. Es frecuente en Mozart, Beethoven y en la música popular (repetición del último verso o del último giro instrumental).</p>"
        },
        {
          "type": "table",
          "head": [
            "Procedimiento",
            "Qué hace",
            "Efecto",
            "Ejemplo esquemático"
          ],
          "rows": [
            [
              "<strong>Repetición literal</strong>",
              "Repite igual",
              "Refuerza la memoria",
              "a – a"
            ],
            [
              "<strong>Variante</strong>",
              "Repite cambiando un detalle",
              "Continuidad sin monotonía",
              "a – a'"
            ],
            [
              "<strong>Secuencia</strong>",
              "Traslada el modelo a otra altura",
              "Impulso, desarrollo",
              "modelo – copia"
            ],
            [
              "<strong>Contracción</strong>",
              "Reduce la extensión",
              "Agilidad, urgencia",
              "8 compases → 4"
            ],
            [
              "<strong>Ampliación</strong>",
              "Alarga la frase",
              "Expansión lírica o tensión",
              "8 → 12 compases"
            ],
            [
              "<strong>Elisión</strong>",
              "Solapa final e inicio",
              "Fluidez, sense of continuity",
              "sin pausa cadencial"
            ],
            [
              "<strong>Extensión cadencial</strong>",
              "Aplaza el cierre",
              "Expectativa, clímax",
              "cadencia evitada + «otra vez»"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Frase ampliada con cadencia evitada y cierre posterior",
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
                "s": "inicio"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "IV",
                "s": "subdominante"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "dominante"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "VI",
                "s": "cadencia evitada"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "IV",
                "s": "«otra vez»"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "dominante"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "I",
                "s": "cierre definitivo"
              }
            ]
          },
          "caption": "La progresión I–IV–V7–VI evita la llegada a la tónica y prolonga la frase. Después se repite el gesto cadencial (IV–V7) y se cierra en I. Este esquema de <b>cadencia evitada + «otra vez»</b> es una de las formas más claras de dilatar el final de una frase sin salir de la tonalidad."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Ampliar con intención",
          "html": "<p>Ampliar una frase no es rellenar con notas: cada compás añadido debe cumplir una función (preparar el clímax, aplazar el cierre, crear contraste, dar espacio a un motivo). Si al quitar la ampliación la frase funciona igual, probablemente el material añadido sobra.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Lárez, Armonía I, cap. 10 y Piston, cap. 19:</strong> ampliación de la frase, repetición, secuencia, cadencias evitadas. <strong>Kühn:</strong> asimetría, contracción y dilatación. <strong>Caplin (Módulo 17):</strong> continuación, extensión cadencial y técnica del «otra vez».</p>"
        }
      ],
      "exercises": [
        {
          "title": "Identifica el procedimiento",
          "prompt": "Clasifica: (a) Do–Re–Mi repetido exactamente; (b) Do–Re–Mi seguido de Re–Mi–Fa♯; (c) una frase de 8 compases que se reduce a 4; (d) una cadencia V7 que en lugar de resolver en I va a VI.",
          "hint": "(a) repetición; (b) secuencia; (c) contracción; (d) cadencia evitada.",
          "solution": "<p>(a) <strong>Repetición literal</strong>. (b) <strong>Secuencia</strong> ascendente (el mismo modelo un grado más arriba). (c) <strong>Contracción</strong>. (d) <strong>Cadencia evitada</strong> (V7 → VI en lugar de V7 → I).</p>"
        },
        {
          "title": "Amplía una frase",
          "prompt": "Una frase de cuatro compases cierra con I–IV–V7–I. Propón una versión ampliada a seis compases usando una cadencia evitada.",
          "hint": "Sustituye el primer intento de cierre por V7–VI y repite la cadencia IV–V7–I para cerrar.",
          "solution": "<p>Versión posible: <strong>I – IV – V7 – VI | IV – V7 – I</strong>. El primer V7 no resuelve en I sino en VI (cadencia evitada); el segundo intento cierra en I. La frase pasa de cuatro a seis o siete acordes/compases según el ritmo armónico y gana expectativa.</p>"
        },
        {
          "title": "Ejercicio de pentagrama: amplía el cierre",
          "prompt": "El pentagrama muestra una frase I–IV–V7–VI. Escribe en tu cuaderno dos compases más que conduzcan a un cierre en I.",
          "hint": "Repite IV–V7 y resuelve en I; cuida la sensible (Si→Do) y la séptima (Fa→Mi).",
          "solution": "<p>La ampliación esperada es <strong>IV – V7 – I</strong> (con la sensible Si subiendo a Do y la séptima Fa bajando a Mi). El resultado completo: I – IV – V7 – VI – IV – V7 – I. En el pentagrama de solución se muestra el cierre; el VI funciona como acorde de engaño que prolonga la frase antes de la cadencia definitiva.</p>",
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
                "l": "I"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "VI (evitada)"
              }
            ]
          },
          "givenLabel": "Frase que evita el cierre",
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
                  "C4",
                  "F4"
                ],
                "l": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "VI (evitada)"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "IV"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "I (cierre)"
              }
            ]
          },
          "solutionLabel": "Frase ampliada con cierre definitivo"
        }
      ],
      "quiz": [
        {
          "q": "La secuencia consiste en…",
          "options": [
            "repetir un modelo a otra altura",
            "reducir la duración de una frase",
            "cambiar la tonalidad sin preparación",
            "eliminar la cadencia"
          ],
          "answer": 0,
          "explain": "La secuencia repite un modelo melódico o armónico a distinta altura."
        },
        {
          "q": "Una cadencia evitada se produce cuando…",
          "options": [
            "la dominante resuelve en otra armonía distinta de la tónica esperada",
            "la tónica llega en estado fundamental",
            "la frase termina en semicadencia",
            "se repite literalmente el motivo"
          ],
          "answer": 0,
          "explain": "En la cadencia evitada la progresión no realiza la llegada esperada a la tónica; por ejemplo V7 → VI."
        },
        {
          "q": "La elisión fraseológica consiste en…",
          "options": [
            "superponer el final de una frase con el inicio de la siguiente",
            "añadir un compás de silencio",
            "duplicar la orquesta",
            "cambiar el compás"
          ],
          "answer": 0,
          "explain": "La elisión solapa el final de una unidad con el comienzo de la siguiente, evitando una pausa completa."
        }
      ],
      "takeaways": [
        "La repetición literal refuerza la memoria; la variante evita la monotonía.",
        "La secuencia traslada un modelo a otra altura y impulsa el desarrollo.",
        "Contracción, dilatación, elisión e interpolación alteran la extensión de la frase.",
        "La cadencia evitada y la técnica del «otra vez» amplían el cierre.",
        "Toda ampliación debe tener una intención formal o expresiva."
      ]
    }
  ]
}
  );
})();
