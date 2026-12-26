/* Módulo 4 · Tríadas secundarias y tonalidad ensanchada */
(function () {
  "use strict";

  window.COURSE_MODULES = window.COURSE_MODULES || [];
  window.COURSE_MODULES.push(
{
  "id": "m4",
  "number": 4,
  "title": "Tríadas secundarias y tonalidad ensanchada",
  "color": "#4d6b3c",
  "tagline": "Los acordes de II, III, VI y VII como sustitutos funcionales; secuencias; dominantes secundarias; napolitano, tríadas rebajadas y sextas aumentadas.",
  "description": "Con las tríadas principales ya se puede armonizar, pero la música tonal real es mucho más rica. Las tríadas construidas sobre los grados II, III, VI y VII pueden sustituir a las principales (TVI por T, SII por S, DIII y DVII por D) o funcionar con vida propia en las secuencias. Además, cualquier acorde puede tonicizarse con su propia dominante, y el cromatismo introduce el napolitano, las tríadas rebajadas y las sextas aumentadas. Este módulo sigue los capítulos 1–7 de Armonía II y los capítulos 16, 20 y 25–28 de Piston. Se añade un taller final de análisis y práctica que integra todos los recursos de tonalidad ensanchada.",
  "sourceIds": [
    "armonia2",
    "piston"
  ],
  "sources": [
    "Armonía II, caps. 1–7",
    "Piston, caps. 16, 20 y 25–28"
  ],
  "project": "Analiza una página de un coral de Bach o de un preludio de Chopin identificando al menos un sustituto funcional, una secuencia, una dominante secundaria y un acorde cromático; justifica cada etiqueta con sus notas y su resolución.",
  "lessons": [
    {
      "id": "m4l1",
      "title": "Tríadas secundarias y sustitutos funcionales",
      "subtitle": "Los acordes de II, III, VI y VII: parientes cercanos de T, S y D, con dos notas comunes que explican su parentesco.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Armonía II, caps. 1, 3 y 4",
        "Piston, cap. 16"
      ],
      "objectives": [
        "Definir tríada secundaria y nombrar las cuatro (II, III, VI y VII).",
        "Explicar el parentesco funcional por notas comunes entre cada secundaria y su principal.",
        "Leer y usar los cifrados SII, sII, TVI, SVI, DIII, DVII.",
        "Distinguir el uso funcional (sustituto) del uso independiente en las secuencias."
      ],
      "intro": "En el capítulo 2 ya aparecieron las siete tríadas de la escala. Las principales (I, IV, V) forman las funciones T, S y D. Las otras cuatro —las construidas sobre II, III, VI y VII— no son acordes de segunda categoría: pueden reemplazar a las principales porque comparten con ellas dos notas, o pueden brillar con luz propia en las secuencias. Lárez las llama tríadas secundarias y las bautiza con una notación muy expresiva: la función en mayúscula o minúscula seguida del grado.",
      "sections": [
        {
          "type": "text",
          "h": "Qué son y cómo se analizan",
          "html": "<p>Las <strong>tríadas secundarias</strong> son los acordes construidos sobre los grados <strong>II, III, VI y VII</strong> de las escalas mayores y menores. En la armonía clásica no solo se usan los acordes principales: cualquier grado puede actuar como sustituto de una función si comparte con ella sus notas más importantes. Lárez explica que lo decisivo no es la constitución interválica del acorde (mayor, menor, disminuido), sino su <strong>relación con el resto de la música</strong>: importa más que un acorde sea tónica o subdominante (función) que si es una tríada mayor o menor.</p><p>El cifrado funcional de las secundarias combina la <strong>letra de la función que sustituyen</strong> con el <strong>grado romano</strong> en que se construyen: <span class=\"fn\">SII</span> = función subdominante sobre el II grado; <span class=\"fn\">TVI</span> = función tónica sobre el VI; <span class=\"fn\">DIII</span> = función dominante sobre el III; <span class=\"fn\">DVII</span> = función dominante sobre el VII. La mayúscula o minúscula indica la modalidad de la función (mayor o menor) y suele coincidir con la nota modal que contiene el acorde.</p>"
        },
        {
          "type": "table",
          "h": "Las tríadas secundarias en Do mayor y en La menor armónica",
          "head": [
            "Grado",
            "En Do mayor (natural)",
            "Cifrado y función",
            "En La menor armónica",
            "Cifrado y función"
          ],
          "rows": [
            [
              "II",
              "Re–Fa–La (menor)",
              "<span class=\"fn\">SII</span> — subdominante (sustituye a IV)",
              "Si–Re–Fa (disminuida)",
              "<span class=\"fn\">sII</span> — subdominante menor"
            ],
            [
              "II (con VI♭)",
              "Re–Fa–La♭ (disminuida)",
              "<span class=\"fn\">sII</span> — subdominante menor (mayor armónica)",
              "—",
              "—"
            ],
            [
              "III",
              "Mi–Sol–Si (menor)",
              "<span class=\"fn\">DIII</span> — dominante (contiene Sol y Si)",
              "Do–Mi–Sol♯ (aumentada) o Do–Mi–Sol (eólica)",
              "<span class=\"fn\">DIII</span> (contiene Mi y Sol♯, de D)"
            ],
            [
              "VI",
              "La–Do–Mi (menor)",
              "<span class=\"fn\">TVI</span> — tónica (contiene Do y Mi); también <span class=\"fn\">SVI</span> débil",
              "Fa–La–Do (mayor)",
              "<span class=\"fn\">tVI</span> — tónica menor (contiene La y Do)"
            ],
            [
              "VII",
              "Si–Re–Fa (disminuida)",
              "<span class=\"fn\">DVII</span> — dominante sin fundamental",
              "Sol♯–Si–Re (disminuida)",
              "<span class=\"fn\">DVII</span> — dominante sin fundamental"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Los cuatro sustitutos en Do mayor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "A2",
                  "E3",
                  "A3",
                  "C4"
                ],
                "l": "TVI",
                "s": "La menor: sustituye a T"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "D4",
                  "F4"
                ],
                "l": "SII",
                "s": "Re menor: sustituye a S"
              },
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "DIII",
                "s": "Mi menor: sustituye a D"
              },
              {
                "n": [
                  "B2",
                  "D3",
                  "F3",
                  "D4"
                ],
                "l": "DVII",
                "s": "Si disminuido: D sin fundamental"
              }
            ]
          },
          "caption": "<b>Cuatro acordes, tres funciones.</b> La menor comparte Do y Mi con Do mayor (TVI). Re menor comparte Fa y La con Fa mayor (SII). Mi menor comparte Sol y Si con Sol mayor (DIII). Si–Re–Fa es la dominante sin fundamental (DVII)."
        },
        {
          "type": "text",
          "h": "Dos maneras de usarlas",
          "html": "<p>Lárez distingue dos usos de las tríadas secundarias:</p><ol><li><strong>Funcionalmente</strong>: se comportan como suplentes o sustitutos de las principales. El II grado sustituye a la subdominante (SII), el VI a la tónica (TVI), el III y el VII a la dominante (DIII, DVII). En este uso importa su <strong>afinidad de notas comunes</strong> y su resolución.</li><li><strong>Como acordes independientes</strong>: función que adquieren sobre todo en las <strong>secuencias</strong> (por los momentos no modulantes), donde las relaciones tonales quedan en suspenso y los acordes se encadenan por imitación de un modelo.</li></ol><p>El parentesco funcional se mide por las notas comunes. La <strong>relación de tercera</strong> entre fundamentales da <strong>dos notas comunes</strong>, lo que explica los sustitutos: SII respecto de S (Fa mayor / Re menor: comparten Fa y La), TVI respecto de T (Do mayor / La menor: Do y Mi), DIII respecto de D (Sol mayor / Mi menor: Sol y Si). La <strong>relación de quinta</strong> (un sonido común) corresponde a la progresión más fuerte (S–D–T); la <strong>relación de segunda</strong> (ningún sonido común) pide movimiento contrario.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "La nota modal decide la función",
          "html": "<p>¿Por qué Re menor en Do mayor es SII («subdominante mayor») y no una subdominante menor? Porque contiene <strong>Fa</strong>, la tercera de la subdominante mayor (nota modal del modo mayor). En cambio, Si–Re–Fa (sII) contiene Fa, que es la tercera de la subdominante menor (Fa–La♭–Do) en el modo menor: por eso su función es menor. El grado donde se construye el acorde y la nota modal que contiene determinan su etiqueta funcional.</p>"
        },
        {
          "type": "widget",
          "widget": "progresiones",
          "props": {
            "key": 0,
            "mode": "major",
            "prog": "sii"
          },
          "title": "SII en acción: T – SII – D7 – T"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Armonía II, cap. 1:</strong> definición de tríadas secundarias; <strong>cap. 3:</strong> tríadas secundarias como acordes reemplazantes (sustitutos) de las tríadas principales; <strong>cap. 4:</strong> tríadas sobre el II grado en modo mayor. <strong>Piston, cap. 16:</strong> dominantes secundarias y acordes afines.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Identificar el sustituto",
          "prompt": "En Sol mayor, escribe las notas de los cuatro sustitutos y su cifrado funcional: II, III, VI y VII.",
          "hint": "Sol mayor: Sol–La–Si–Do–Re–Mi–Fa♯.",
          "solution": "<p><strong>II:</strong> La–Do–Mi (menor) → <span class=\"fn\">SII</span>. <strong>III:</strong> Si–Re–Fa♯ (menor) → <span class=\"fn\">DIII</span>. <strong>VI:</strong> Mi–Sol–Si (menor) → <span class=\"fn\">TVI</span>. <strong>VII:</strong> Fa♯–La–Do (disminuida) → <span class=\"fn\">DVII</span>.</p>"
        },
        {
          "title": "Notas comunes",
          "prompt": "En Do mayor, ¿con qué tríada principal comparte más notas Mi menor (DIII)? Nómbralas. ¿Y con cuál comparte La menor (TVI)?",
          "hint": "Compara las notas de cada acorde.",
          "solution": "<p>Mi–Sol–Si comparte <strong>Sol y Si</strong> con Sol mayor (D): por eso sustituye a la dominante. La–Do–Mi comparte <strong>Do y Mi</strong> con Do mayor (T): por eso sustituye a la tónica. Además, comparte <strong>La y Do</strong> con Fa mayor (S), por eso puede actuar débilmente como SVI.</p>"
        },
        {
          "title": "¿Por qué DVII es dominante?",
          "prompt": "En Do mayor, el acorde Si–Re–Fa se escribe DVII. Si su fundamental es Si, ¿por qué se analiza como dominante y no como un simple VII grado?",
          "hint": "Fíjate en las notas que comparte con Sol–Si–Re–Fa.",
          "solution": "<p>Porque Si–Re–Fa contiene la <strong>sensible</strong> (Si) y la <strong>séptima</strong> (Fa) que forman el tritono de Sol7; solo le falta la fundamental Sol. Por eso funciona como dominante sin fundamental y contiene la nota modal del modo mayor (Si, sensible).</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué tríadas se consideran secundarias?",
          "options": [
            "I, IV y V",
            "II, III, VI y VII",
            "Solo II y VI",
            "Las que están en primera inversión"
          ],
          "answer": 1,
          "explain": "Las tríadas secundarias son las construidas sobre los grados II, III, VI y VII; las principales son I, IV y V."
        },
        {
          "q": "En Do mayor, el acorde La–Do–Mi se cifra como…",
          "options": [
            "SII",
            "TVI",
            "DIII",
            "DVII"
          ],
          "answer": 1,
          "explain": "La menor comparte con Do mayor (T) la fundamental Do y la tercera Mi; por eso es sustituta de la tónica: TVI."
        },
        {
          "q": "Las tríadas secundarias pueden usarse…",
          "options": [
            "Solo como sustitutos de T",
            "Solo en modo menor",
            "Como sustitutos funcionales o como acordes independientes en secuencias",
            "Únicamente en segunda inversión"
          ],
          "answer": 2,
          "explain": "Lárez distingue dos usos: funcional (sustituyendo a T, S o D) e independiente, propio sobre todo de las secuencias no modulantes."
        }
      ],
      "takeaways": [
        "Secundarias = tríadas de <strong>II, III, VI y VII</strong>.",
        "Sustitutos por notas comunes: <span class=\"fn\">SII</span> (a S), <span class=\"fn\">TVI</span> (a T), <span class=\"fn\">DIII</span> (a D), <span class=\"fn\">DVII</span> (dominante sin fundamental).",
        "La etiqueta funcional depende de la <strong>nota modal</strong> que contiene el acorde.",
        "En las <strong>secuencias</strong> las secundarias actúan como acordes independientes."
      ]
    },
    {
      "id": "m4l2",
      "title": "La secuencia",
      "subtitle": "Repetición de un modelo armónico-melódico a distintos grados: cómo suena, cómo se analiza y qué reglas se relajan.",
      "minutes": 24,
      "level": 2,
      "sources": [
        "Armonía II, cap. 2",
        "Piston, cap. 20"
      ],
      "objectives": [
        "Definir secuencia y distinguirla de la repetición literal y de la variación.",
        "Analizar una secuencia no modulante por grados, suspendiendo las funciones tonales.",
        "Reconocer las libertades que permite (cuarta aumentada, duplicaciones) y sus límites.",
        "Reconocer auditivamente secuencias por quintas y por grados conjuntos."
      ],
      "intro": "Uno de los recursos organizativos más importantes de toda la música: tomar una idea breve y repetirla a otra altura. En la armonía tonal, esa repetición puede quedarse dentro de la tonalidad (secuencia no modulante) o confirmar una nueva tonalidad en cada eslabón (secuencia modulante). Su fuerza reside en la expectativa: el oyente reconoce el modelo y anticipa su continuación.",
      "sections": [
        {
          "type": "text",
          "h": "Qué es una secuencia",
          "html": "<p>Lárez define la <strong>secuencia</strong> como la recurrencia directa de una idea musical a diferentes alturas. Es la repetición de un <strong>modelo armónico-melódico</strong> (a menudo también rítmico) en diferentes grados de la escala o a diferentes alturas, hacia arriba o hacia abajo. Constituye uno de los factores organizativos más importantes de la música y afecta por igual a la melodía y a la armonía.</p><p>En las repeticiones, las relaciones tonales dejan de funcionar como tales y los acordes <strong>se analizan por grado</strong>, comprobando la imitación del modelo a otra altura. Es decir: en una secuencia no modulante no preguntamos «¿qué función cumple este acorde?» con el rigor de siempre, sino «¿qué grado ocupa respecto del modelo?».</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Secuencia no modulante por quintas descendentes en Do mayor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "III",
                "s": "Mi menor (modelo)"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "A3",
                  "C4"
                ],
                "l": "VI",
                "s": "La menor (una 5ª abajo)"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "D4",
                  "F4"
                ],
                "l": "II",
                "s": "Re menor (otra 5ª)"
              },
              {
                "n": [
                  "G2",
                  "D3",
                  "G3",
                  "B3"
                ],
                "l": "V",
                "s": "Sol mayor"
              },
              {
                "n": [
                  "C3",
                  "E3",
                  "G3",
                  "C4"
                ],
                "l": "I",
                "s": "Do mayor (resolución)"
              }
            ]
          },
          "caption": "<b>Cada fundamental desciende una quinta</b>: Mi → La → Re → Sol → Do. El modelo (un acorde cuyo bajo baja una quinta) se imita sucesivamente en los grados III–VI–II–V–I. La secuencia se cierra con la cadencia en Do."
        },
        {
          "type": "text",
          "h": "Secuencia no modulante y secuencia modulante",
          "html": "<p><strong>Secuencia no modulante:</strong> las repeticiones permanecen en la escala de la tonalidad. En modo mayor se realiza con la escala mayor natural; en modo menor se utiliza la escala menor eólica (natural), y solo la <strong>última repetición</strong> se efectúa con la menor armónica (para poder cadencar con la sensible). Ejemplos del repertorio que cita Lárez: la <em>Giga</em> de Bach, <em>Autumn Leaves</em> (Kosma–Mercer) y la <em>Danza</em> de Federico Villena.</p><p><strong>Secuencia modulante:</strong> cada repetición del modelo se realiza y confirma en una nueva tonalidad (por ejemplo, mediante la dominante de cada nuevo grado). Se estudia en el capítulo 6 de Armonía II junto a las dominantes secundarias.</p>"
        },
        {
          "type": "note",
          "tone": "ojo",
          "title": "Libertades y límites de la secuencia",
          "html": "<p>Lárez observa que en las secuencias pueden aparecer movimientos melódicos prohibidos en otros contextos —como la <strong>cuarta aumentada</strong>— y duplicaciones no permitidas (del VII grado), porque lo que manda es la fidelidad al modelo. Ahora bien, esto no significa que todo valga: conviene evitar la cuarta aumentada en las voces extremas y cuidar que el resultado siga siendo cantable. En la secuencia pueden incluirse notas de adorno (paso, bordaduras, retardos…) y también realizarse con acordes invertidos.</p>"
        },
        {
          "type": "list",
          "h": "Cómo analizar una secuencia",
          "ordered": true,
          "items": [
            "Identifica el <strong>modelo</strong>: el primer eslabón (dos o más acordes) con su ritmo y su melodía.",
            "Marca los <strong>eslabones</strong> sucesivos y comprueba a qué distancia se repite el modelo (por grado, por quinta, por tercera…).",
            "Numera los acordes <strong>por grado</strong> dentro de la escala en que se mueve la secuencia.",
            "Indica si es <strong>no modulante</strong> (vuelve a la tonalidad inicial, análisis por grados) o <strong>modulante</strong> (cada eslabón confirma una nueva tonalidad).",
            "Señala cómo se cierra: normalmente con una cadencia en la tonalidad principal."
          ]
        },
        {
          "type": "text",
          "h": "Secuencias ascendentes y descendentes",
          "html": "<p>Las secuencias más comunes son:</p><ul><li><strong>Por grados conjuntos</strong>: el modelo sube o baja un grado en cada repetición (muy frecuente en el Barroco: «rompe» la tonalidad o la recorre).</li><li><strong>Por quintas</strong>: el modelo desciende una quinta (o asciende una cuarta) en cada eslabón; es la base de <em>Autumn Leaves</em> y de innumerables círculos de quintas.</li><li><strong>Por terceras</strong>: menos frecuente, produce coloraciones modales.</li></ul><p>Piston (cap. 20) estudia la secuencia como recurso de ampliación formal: permite extender una idea sin repetirla literalmente y crear movimiento direccional (ascendente o descendente) que prepara un clímax o una cadencia.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Armonía II, cap. 2:</strong> «Secuencias»: definición, uso funcional e independiente, análisis por grados, escala natural en mayor/eólica en menor, última repetición armónica, notas de adorno. <strong>Piston, cap. 20:</strong> la secuencia.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Identificar el modelo",
          "prompt": "Una secuencia en Do mayor hace: Re menor – Sol7 | Mi menor – La7? | … Explica si es una secuencia no modulante o modulante. (Pista: fíjate en el La7, que contiene Do♯.)",
          "hint": "Si aparece una dominante de la dominante con alteración, cada eslabón puede estar confirmando una nueva tónica.",
          "solution": "<p>El modelo es <strong>II–V</strong> (Re menor–Sol7, es decir, SII–D7 en Do). Al repetirlo un tono arriba aparece <strong>Mi menor–La7</strong> (con Do♯), que es II–V de Re mayor: cada eslabón modula a una nueva tonalidad. Es una <strong>secuencia modulante</strong>. Si en cambio fuera Re menor–Sol (sin séptima ni alteraciones) y siguiera Mi menor–Fa, se trataría de una secuencia no modulante analizada por grados.</p>"
        },
        {
          "title": "Secuencia no modulante en menor",
          "prompt": "En La menor eólica, construye una secuencia no modulante a partir del modelo Do mayor–Fa mayor, transportándolo sucesivamente un grado descendente: Do–Fa | Si°–Mi m | … Completa los dos eslabones restantes y explica cómo se cierra.",
          "hint": "Cada eslabón baja un grado respecto del anterior. En La menor natural los acordes son La m, Si°, Do, Re m, Mi m, Fa, Sol. El cierre usa la escala armónica: Mi mayor → La menor.",
          "solution": "<p>Secuencia completa: <strong>Do–Fa | Si°–Mi m | La m–Re m | Sol–Do | Mi (armónica)–La m</strong>. Cada eslabón transporta el modelo (un acorde cuya fundamental sube una cuarta / baja una quinta) un grado descendente. Las repeticiones usan la escala eólica; la <strong>última repetición</strong> emplea la escala armónica (Mi mayor con Sol♯) para poder cadencar en La menor con la sensible.</p>"
        },
        {
          "title": "Secuencia o repetición literal",
          "prompt": "¿Qué diferencia hay entre repetir exactamente los mismos acordes y hacer una secuencia?",
          "hint": "Piensa en la altura del modelo.",
          "solution": "<p>La repetición literal mantiene los mismos acordes a la misma altura; la <strong>secuencia</strong> transporta el modelo a otras alturas (otros grados) manteniendo su estructura interválica y rítmica. La secuencia implica, por tanto, movimiento y desarrollo.</p>"
        }
      ],
      "quiz": [
        {
          "q": "Una secuencia no modulante en modo menor se construye preferentemente con la escala…",
          "options": [
            "Armónica en todas las repeticiones",
            "Eólica (natural), reservando la armónica para la última repetición",
            "Dórica en todas las repeticiones",
            "Cromática"
          ],
          "answer": 1,
          "explain": "Lárez indica que en modo menor la secuencia no modulante se realiza en la escala eólica y solo la última repetición se efectúa con la armónica, para poder cerrar con la sensible."
        },
        {
          "q": "En una secuencia no modulante, los acordes se analizan…",
          "options": [
            "Por su función tonal estricta",
            "Por grados, comprobando la imitación del modelo a otra altura",
            "Solo como acordes de séptima",
            "Como modulaciones definitivas"
          ],
          "answer": 1,
          "explain": "En la secuencia las relaciones tonales quedan en suspenso: los acordes se analizan por grado, como imitaciones del modelo a distintas alturas."
        },
        {
          "q": "¿Cuál de estos fenómenos es característico de las secuencias?",
          "options": [
            "La desaparición total del ritmo",
            "La aparición de movimientos como la cuarta aumentada o duplicaciones antes prohibidas",
            "La obligación de usar solo acordes en estado fundamental",
            "La ausencia de cadencia final"
          ],
          "answer": 1,
          "explain": "La fidelidad al modelo puede generar movimientos prohibidos en otros contextos (cuarta aumentada, duplicación del VII grado); Lárez lo constata al analizar ejemplos de secuencias."
        }
      ],
      "takeaways": [
        "Secuencia = repetición de un <strong>modelo armónico-melódico</strong> a distintas alturas o grados.",
        "<strong>No modulante</strong>: se analiza por grados; en mayor se usa la escala natural y en menor la eólica (la última repetición, armónica).",
        "<strong>Modulante</strong>: cada eslabón confirma una nueva tonalidad.",
        "Admite notas de adorno e inversiones; se cierra normalmente con cadencia en la tonalidad principal."
      ]
    },
    {
      "id": "m4l3",
      "title": "Las tríadas secundarias en modo mayor y en modo menor",
      "subtitle": "II, VI, III y VII en acción: duplicaciones, inversiones, la cadencia rota y el comportamiento de cada escala.",
      "minutes": 30,
      "level": 2,
      "sources": [
        "Armonía II, caps. 4–5",
        "Piston, caps. 16 y 21"
      ],
      "objectives": [
        "Escribir y resolver SII, sII, TVI, SVI, DIII y DVII en modo mayor y menor.",
        "Aplicar las duplicaciones y posiciones habituales de cada tríada secundaria.",
        "Explicar la cadencia rota (D7 → TVI) y la progresión D7 → SVI.",
        "Distinguir las tríadas secundarias disponibles en cada escala menor (armónica, eólica, dórica)."
      ],
      "intro": "Después de conocerlas, toca usarlas. Cada tríada secundaria tiene sus posiciones preferidas, sus duplicaciones características y sus enlaces naturales. Violeta Lárez las estudia una por una en los capítulos 4 y 5 de Armonía II; aquí tienes lo esencial de cada una y los giros que debes reconocer de oído.",
      "sections": [
        {
          "type": "text",
          "h": "II grado en modo mayor: SII y sII",
          "html": "<p>Sobre el II grado de una escala mayor se pueden construir dos tríadas: en la escala <strong>mayor natural</strong>, una tríada <strong>menor</strong> (<span class=\"fn\">SII</span>); en la <strong>mayor armónica</strong> (con VI♭), una tríada <strong>disminuida</strong> (<span class=\"fn\">sII</span>).</p><ul><li><strong>SII</strong> (Re–Fa–La en Do) es el principal sustituto de la subdominante: comparte dos notas con S y conduce naturalmente a D. Suele aparecer en primera inversión con la <strong>tercera duplicada</strong> (Fa en el bajo y duplicado: acentúa la función de subdominante, porque el Fa es la fundamental de S). También puede ir en estado fundamental con la fundamental o la tercera duplicada. Su segunda inversión es rara.</li><li><strong>sII</strong> (Re–Fa–La♭ en Do) aparece casi siempre en primera inversión con la tercera (Fa) duplicada y resuelve en la dominante por movimiento contrario al bajo.</li><li>El II grado también puede enlazarse con la tónica sustituyendo a S; en ese caso se coloca en primera inversión con la tercera duplicada y se puede analizar como una subdominante con sexta en lugar de quinta.</li></ul>"
        },
        {
          "type": "text",
          "h": "VI grado: TVI y SVI",
          "html": "<p>En modo mayor, la tríada del VI grado es <strong>menor</strong> (La–Do–Mi en Do). Tiene dos notas comunes con la tónica (Do y Mi) y dos con la subdominante (La y Do). Como contiene los elementos más importantes de la tónica —fundamental y tercera—, es ante todo <strong>sustituto de la tónica</strong>: se cifra <span class=\"fn\">TVI</span>. Aparece con frecuencia en estado fundamental o en primera inversión con la <strong>tercera duplicada</strong> (Do), lo que refuerza su carácter de tónica.</p><p>Su enlace más famoso es el que ya conoces: <strong>D o D7 → TVI</strong> es la <strong>cadencia rota</strong>. La sensible sube a la tónica y la séptima baja a la tercera de TVI; en el VI grado se duplica la tercera (Do) por movimiento contrario. El VI grado también puede ser un sustituto débil de la subdominante (<span class=\"fn\">SVI</span>): sobre todo en estado fundamental con la tercera o la fundamental duplicada, antecediendo a la dominante; y puede reemplazar a S en la cadencia plagal (S–T → TVI–T).</p>"
        },
        {
          "type": "text",
          "h": "III grado: DIII",
          "html": "<p>La tríada del III grado en modo mayor es menor (Mi–Sol–Si en Do). Contiene dos notas de la dominante (Sol y Si), por lo que es su sustituto: <span class=\"fn\">DIII</span>. Su carácter dominante se manifiesta mejor en <strong>primera inversión y con la tercera duplicada</strong> (es decir, con la sensible Si en el bajo y duplicada), estado muy frecuente en las cadencias; así puede interpretarse como una dominante cuya quinta se ha sustituido por la sexta. En ese caso funciona como una variedad de D6/5 sin fundamental.</p>"
        },
        {
          "type": "text",
          "h": "VII grado: DVII",
          "html": "<p>La tríada del VII grado en modo mayor (y en menor armónica) es <strong>disminuida</strong> (Si–Re–Fa en Do): es la dominante sin fundamental, <span class=\"fn\">DVII</span>. Se usa casi exclusivamente en <strong>primera inversión</strong> (con la sensible en el bajo) y con la <strong>tercera duplicada</strong>; resuelve en la tónica. En estado fundamental es rara por la quinta disminuida sobre el bajo. Ya la estudiaste como D7 sin fundamental en el módulo 3; Armonía II la presenta como tríada secundaria, y en el módulo 5 la verás convertida en tétrada (<span class=\"fn\">D/9</span>).</p>"
        },
        {
          "type": "example",
          "n": "3",
          "title": "Tres enlaces característicos en Do mayor",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "D3",
                  "A3",
                  "D4",
                  "F4"
                ],
                "l": "SII",
                "s": "Re menor"
              },
              {
                "n": [
                  "G2",
                  "D3",
                  "G3",
                  "B3"
                ],
                "l": "D",
                "s": "→ dominante"
              },
              {
                "n": [
                  "G2",
                  "D3",
                  "F3",
                  "B3"
                ],
                "l": "D7",
                "s": "dominante séptima"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "A3",
                  "C4"
                ],
                "l": "TVI",
                "s": "cadencia rota"
              },
              {
                "n": [
                  "E3",
                  "B3",
                  "E4",
                  "G4"
                ],
                "l": "DIII",
                "s": "Mi menor (sustituto de D)"
              }
            ]
          },
          "caption": "<b>SII → D → D7 → TVI → DIII.</b> Re menor conduce a Sol; Sol7 engaña hacia La menor (cadencia rota); Mi menor es el sustituto de la dominante. Observa cómo las fundamentales se mueven por quintas (Re→Sol), segunda (Sol→La) y tercera (Sol→Mi)."
        },
        {
          "type": "example",
          "n": "4",
          "title": "DIII en primera inversión con la tercera duplicada",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "B3",
                  "D4",
                  "G4",
                  "B4"
                ],
                "l": "DIII 6",
                "s": "Mi menor con Si en el bajo (3ª duplicada)"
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
          },
          "caption": "<b>Si–Re–Sol–Si → Do.</b> La sensible Si está en el bajo y duplicada en el soprano; sube a Do. El Sol se mantiene y el Re baja a Do? El Re baja a Do y el Si del bajo sube a Do: el resultado es Do mayor completo (Do–Do–Mi–Sol)."
        },
        {
          "type": "text",
          "h": "Las secundarias en modo menor",
          "html": "<p>En modo menor, la disponibilidad de cada tríada secundaria depende de la escala que se use. Lárez distingue:</p><div class=\"table-wrap\"><table class=\"tbl\"><thead><tr><th>Grado</th><th>Menor armónica</th><th>Menor eólica (natural)</th><th>Menor dórica (melódica)</th></tr></thead><tbody><tr><td><strong>II</strong></td><td>Si–Re–Fa (disminuida): <span class=\"fn\">sII</span>, casi siempre en 1.ª inversión con la 3ª duplicada</td><td>Si–Re–Fa (disminuida)</td><td>Si–Re–Fa♯ (menor): <span class=\"fn\">SII</span>; la sexta dórica (Fa♯) debe subir a la sensible</td></tr><tr><td><strong>VI</strong></td><td>Fa–La–Do (mayor): <span class=\"fn\">tVI</span>, sustituto de t (contiene La y Do); también VI como subdominante</td><td>Fa–La–Do (mayor): <span class=\"fn\">tVI</span> / S</td><td>Fa♯–La–Do (disminuida, al usar VI♯)</td></tr><tr><td><strong>III</strong></td><td>Do–Mi–Sol♯ (aumentada): <span class=\"fn\">DIII</span></td><td>Do–Mi–Sol (mayor): <span class=\"fn\">DIII</span> (contiene Mi y Sol, de d)</td><td>Do–Mi–Sol (mayor): <span class=\"fn\">DIII</span></td></tr><tr><td><strong>VII</strong></td><td>Sol♯–Si–Re (disminuida): <span class=\"fn\">DVII</span></td><td>Sol–Si–Re (mayor): VII natural, sin función dominante (no contiene sensible)</td><td>Sol♯–Si–Re (disminuida): <span class=\"fn\">DVII</span></td></tr></tbody></table></div><p>Fíjate en que el <strong>II grado</strong> es el gran protagonista: según la escala, puede ser disonante (sII), menor (SII) o disminuido; su tercera (la sexta de la escala) es la nota que decide si la subdominante será menor o mayor.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Cómo estudiar estas tríadas",
          "html": "<p>Para cada una, memoriza cuatro cosas: (1) sus notas en una tonalidad de referencia; (2) su cifrado; (3) su estado y duplicación preferidos; (4) el acorde al que resuelve de forma natural. Con eso ya puedes reconocerlas en un coral y usarlas en tus ejercicios.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Armonía II, cap. 4:</strong> tríadas sobre el II, VI, III y VII grados en modo mayor (duplicaciones, posiciones, resoluciones, ejemplos de Haydn, Schubert y Chopin); <strong>cap. 5:</strong> tríadas secundarias en modo menor. <strong>Piston, caps. 16 y 21:</strong> dominantes secundarias, acordes afines y séptima disminuida.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Escribir y resolver SII",
          "prompt": "En Fa mayor, escribe SII en primera inversión con la tercera duplicada (cuatro voces) y resuélvela en la dominante. Indica las notas.",
          "hint": "Fa mayor: Sol–La–Si♭–Do–Re–Mi–Fa. SII = Sol menor (Sol–Si♭–Re); en 1.ª inversión el bajo es Si♭ (su tercera, que se duplica). La dominante es Do mayor.",
          "solution": "<p>SII6: <strong>Si♭2 (bajo), Re3, Sol3, Si♭3</strong> (tercera duplicada). Dominante (Do mayor): <strong>Do3, Mi3, Sol3, Do4</strong>? Resolución natural: el bajo Si♭→Do? (SII6 → D: bajo sube por grado conjunto, movimiento contrario en las voces superiores). Una resolución: Si♭2→Do3 (bajo), Re3→Mi3 (sube), Sol3→Sol3 (se mantiene), Si♭3→Do4? → Do–Mi–Sol–Do ✓.</p>"
        },
        {
          "title": "Cadencia rota en La menor",
          "prompt": "En La menor armónica, construye la cadencia rota D7 → tVI. ¿Cuáles son las notas de ambos acordes y cómo resuelven la sensible y la séptima?",
          "hint": "D7 de La menor: Mi–Sol♯–Si–Re. tVI: Fa–La–Do.",
          "solution": "<p><strong>D7:</strong> Mi–Sol♯–Si–Re. <strong>tVI:</strong> Fa–La–Do. La sensible <strong>Sol♯</strong> sube a La; la séptima <strong>Re</strong> baja a Do; el Si puede subir a Do (duplicando la tercera de tVI) o quedarse; el Mi va a Fa. Resultado típico: Fa–La–Do–La? En cuatro voces: Fa2? (bajo Fa), Do4, La4, etc. Lo esencial: Sol♯→La y Re→Do.</p>"
        },
        {
          "title": "Elegir sII o SII",
          "prompt": "En Do mayor, ¿cuándo usarías Re–Fa–La♭ (sII) en lugar de Re–Fa–La (SII)? ¿Qué escala lo hace posible y cómo resolverías sII?",
          "hint": "sII aparece en la escala mayor armónica (VI♭ = La♭).",
          "solution": "<p>Usarías <strong>sII</strong> cuando quieras una subdominante de color menor dentro de Do mayor (escala mayor armónica, con La♭). Se emplea casi siempre en primera inversión con la tercera duplicada (Fa en el bajo y duplicado) y resuelve en la dominante por movimiento contrario al bajo: Fa→Sol; La♭→Sol? o La♭→Si? La♭ desciende a Sol (quinta de D).</p>"
        }
      ],
      "quiz": [
        {
          "q": "La tríada de VI grado en Do mayor (La–Do–Mi) se usa principalmente como…",
          "options": [
            "Sustituto de la dominante",
            "Sustituto de la tónica (TVI), con la tercera duplicada",
            "Subdominante en segunda inversión",
            "Acorde napolitano"
          ],
          "answer": 1,
          "explain": "La menor contiene Do y Mi, fundamental y tercera de la tónica; por eso es sustituta de T (TVI) y suele duplicar la tercera (Do) para reforzar ese carácter."
        },
        {
          "q": "La cadencia rota se produce en el enlace…",
          "options": [
            "S–T",
            "D (o D7) → TVI",
            "T–D",
            "DVII–T"
          ],
          "answer": 1,
          "explain": "La cadencia rota es la sucesión de engaño D → TVI (por ejemplo Sol7 → La menor): la sensible y la séptima resuelven naturalmente, pero el acorde de llegada no es la tónica."
        },
        {
          "q": "La tríada disminuida sobre el VII grado (DVII) se emplea normalmente…",
          "options": [
            "En estado fundamental con la fundamental duplicada",
            "En primera inversión con la tercera duplicada",
            "En segunda inversión",
            "Solo en modo menor"
          ],
          "answer": 1,
          "explain": "Lárez señala que la tríada disminuida sobre el VII se usa casi exclusivamente en primera inversión con la tercera (la sensible) duplicada, y resuelve en la tónica."
        }
      ],
      "takeaways": [
        "<strong>SII/sII</strong>: sustituto de S; en 1.ª inversión con la 3ª duplicada; conduce a D.",
        "<strong>TVI</strong>: sustituto de T (3ª duplicada); destino de la <strong>cadencia rota</strong> D7→TVI; <strong>SVI</strong> es un sustituto débil de S.",
        "<strong>DIII</strong> (1.ª inversión, 3ª duplicada) y <strong>DVII</strong> (1.ª inversión, 3ª duplicada) sustituyen a la dominante.",
        "En modo menor, el II grado cambia según la escala: sII (armónica), SII (dórica); VI es tVI (mayor) y VII natural no tiene función dominante."
      ]
    },
    {
      "id": "m4l4",
      "title": "Dominantes y subdominantes secundarias; secuencias modulantes",
      "subtitle": "Tonicizar cualquier grado: (D7)SII, (D7)TIII…, subdominantes desviativas, secuencias modulantes y dominantes retrógradas.",
      "minutes": 26,
      "level": 2,
      "sources": [
        "Armonía II, cap. 6",
        "Piston, cap. 16"
      ],
      "objectives": [
        "Tonicizar acordes secundarios mediante sus propias dominantes y subdominantes.",
        "Leer y escribir la notación (D7)SII, (s)…, (D7 → tVI) s.",
        "Construir una secuencia modulante con dominantes desviativas.",
        "Reconocer las dominantes retrógradas."
      ],
      "intro": "En el módulo anterior viste cómo la dominante de la dominante y la dominante de la subdominante amplían la tonalidad. Armonía II generaliza la idea: cualquier acorde mayor o menor puede convertirse en una tónica pasajera si lo precede su propia dominante. Esto multiplica las posibilidades expresivas sin necesidad de modular de verdad y es la base de las secuencias modulantes.",
      "sections": [
        {
          "type": "text",
          "h": "Tonalidad ensanchada",
          "html": "<p>Todos los acordes con <strong>estructura armónica</strong> (acordes mayores y menores) pueden ser confirmados por sus respectivas dominantes, transformándose así en <strong>tónicas secundarias</strong>. La desviación también puede crearse con las <strong>subdominantes secundarias</strong>. Obtenemos así la llamada <strong>tonalidad ensanchada</strong> (o extendida): esas dominantes y subdominantes secundarias no nos hacen perder la tonalidad principal; al contrario, la confirman.</p><p>Las dominantes desviativas —mejor en sus formas disonantes (D7, D/9) — y las subdominantes desviativas se señalan <strong>entre paréntesis y delante de su tónica</strong>:</p><ul><li><span class=\"fn\">(D7)TIII</span>: dominante séptima del III grado (en Do mayor, Si7 → Mi menor).</li><li><span class=\"fn\">(D7)SII</span>: dominante de la subdominante sobre II (en Do mayor, La7 → Re menor).</li><li><span class=\"fn\">(s)dIII</span>: subdominante menor del III grado.</li><li><span class=\"fn\">(D/9)SII</span>: dominante novena sin fundamental del SII.</li></ul><p>Cuando la dominante desviativa <strong>no resuelve en su tónica</strong>, sino que enlaza con otro acorde (a menudo situado a una segunda superior), se escribe primero el paréntesis con la D y su tónica y, fuera del paréntesis, el acorde que sigue: <span class=\"fn\">(D7 → tVI) s</span>.</p>"
        },
        {
          "type": "example",
          "n": "5",
          "title": "Dominante secundaria de SII: T – (D7)SII – SII – D7 – T en Do mayor",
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
                  "A2",
                  "G3",
                  "C#4",
                  "E4"
                ],
                "l": "(D7)SII",
                "s": "La7: dominante de Re menor"
              },
              {
                "n": [
                  "D3",
                  "A3",
                  "D4",
                  "F4"
                ],
                "l": "SII",
                "s": "Re menor (tónica pasajera)"
              },
              {
                "n": [
                  "G2",
                  "D3",
                  "F3",
                  "B3"
                ],
                "l": "D7",
                "s": "dominante de Do"
              },
              {
                "n": [
                  "C3",
                  "E3",
                  "G3",
                  "C4"
                ],
                "l": "T",
                "s": "Do"
              }
            ]
          },
          "caption": "<b>La7 → Re menor.</b> El Do♯ del La7 es la sensible de Re: sube a Re. La séptima Sol baja a Fa. La menor? La7 es el D7 de Re menor (SII de Do). Después, D7 → T devuelve todo a Do."
        },
        {
          "type": "text",
          "h": "La secuencia modulante",
          "html": "<p>Con los acordes secundarios y sus respectivas dominantes y subdominantes desviativas podemos crear <strong>secuencias modulantes</strong>. Ya sabes que una secuencia es la repetición sucesiva de un diseño melódico-armónico (a menudo también rítmico) cada vez a otra distancia superior o inferior. En la <strong>secuencia modulante</strong>, cada repetición del modelo se realiza en una tonalidad distinta, confirmada por su propia dominante.</p><p>Ejemplo típico: un modelo <strong>II–V–I</strong> (SII–D–T) en Do mayor se repite un tono arriba: III–VI–II? Lo verás en los ejercicios. Otro modelo muy usado es la sucesión de dominantes secundarias que tonicizan grados sucesivos: (D7)TVI → (D7)SII → (D7)D → D7 → T.</p>"
        },
        {
          "type": "text",
          "h": "Dominantes retrógradas",
          "html": "<p>Lárez llama <strong>dominantes retrógradas</strong> a las que aparecen cuando primero suena una tónica y después su propia dominante desviativa. Se anota primero el acorde que se supone tónica y luego su D entre paréntesis, precedida de una flecha que indica que la tónica de esa D es el acorde anterior.</p><p>Por ejemplo, en Do mayor: <span class=\"fn\">S → (← D7)S</span> significa que sobre el acorde de Fa (S) aparece después su dominante Do7, como si Fa fuera la tónica y Do7 su dominante colocada detrás. Es un recurso frecuente en las secuencias y en la música romántica, y contribuye a la sensación de ambigüedad tonal.</p>"
        },
        {
          "type": "table",
          "head": [
            "Acorde en Do mayor",
            "Función",
            "Cifrado funcional",
            "Resuelve en"
          ],
          "rows": [
            [
              "La7 = La–Do♯–Mi–Sol",
              "Dominante de Re menor",
              "<span class=\"fn\">(D7)SII</span>",
              "Re menor (SII)"
            ],
            [
              "Mi7 = Mi–Sol♯–Si–Re",
              "Dominante de La menor",
              "<span class=\"fn\">(D7)TVI</span>",
              "La menor (TVI)"
            ],
            [
              "Si7 = Si–Re♯–Fa♯–La",
              "Dominante de Mi menor",
              "<span class=\"fn\">(D7)DIII</span>",
              "Mi menor (DIII)"
            ],
            [
              "Do7 = Do–Mi–Sol–Si♭",
              "Dominante de Fa mayor",
              "<span class=\"fn\">(D7)S</span>",
              "Fa mayor (S)"
            ],
            [
              "Re7 = Re–Fa♯–La–Do",
              "Dominante de Sol mayor",
              "<span class=\"fn\">(D7)D</span>",
              "Sol mayor (D)"
            ]
          ]
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Cómo reconocer una dominante secundaria",
          "html": "<p>Busca un acorde <strong>mayor con séptima menor</strong> (o una tríada mayor) que contenga una nota alterada ajena a la tonalidad y que resuelva descendiendo su fundamental una quinta (o ascendiendo una cuarta). Esa nota alterada suele ser la <strong>sensible</strong> de la tonalidad de destino. En Do mayor: Do♯ → Re (La7 → Re m); Fa♯ → Sol (Re7 → Sol); Sol♯ → La (Mi7 → La m); Re♯ → Mi (Si7 → Mi m).</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Armonía II, cap. 6:</strong> «Desviaciones modulantes. Dominantes y subdominantes secundarias. Secuencia modulante. Dominantes retrógradas»: notación entre paréntesis, dominantes que no resuelven en su tónica, ejemplos. <strong>Piston, cap. 16:</strong> dominantes secundarias.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Tonicizar grados en Fa mayor",
          "prompt": "En Fa mayor, escribe la dominante secundaria (con séptima) que toniciza cada grado y la tónica pasajera correspondiente: (a) II grado (Sol menor); (b) VI grado (Re menor); (c) III grado (La menor).",
          "hint": "La dominante de Sol menor es Re mayor; la de Re menor es La mayor; la de La menor es Mi mayor. Añade la séptima menor a cada una.",
          "solution": "<p>(a) <strong>(D7)SII:</strong> Re7 (Re–Fa♯–La–Do) → Sol menor. (b) <strong>(D7)TVI:</strong> La7 (La–Do♯–Mi–Sol) → Re menor. (c) <strong>(D7)DIII:</strong> Mi7 (Mi–Sol♯–Si–Re) → La menor. En cada caso, la nota alterada que actúa como sensible de la tónica pasajera es Do♯ (en La7) o Sol♯ (en Mi7).</p>"
        },
        {
          "title": "Analizar una cadena",
          "prompt": "En Do mayor: Do – Mi7 – La menor – La7 – Re menor – Sol7 – Do. Analiza cada acorde e indica qué grados se tonicizan.",
          "hint": "Mi7 es dominante de La; La7 es dominante de Re.",
          "solution": "<p><strong>Do = T</strong>; <strong>Mi7 = (D7)TVI</strong>; <strong>La menor = TVI</strong> (tónica pasajera); <strong>La7 = (D7)SII</strong>; <strong>Re menor = SII</strong> (tónica pasajera); <strong>Sol7 = D7</strong>; <strong>Do = T</strong>. Se tonicizan el VI grado (La menor) y el II grado (Re menor) dentro de la tonalidad principal.</p>"
        },
        {
          "title": "Dominante retrógrada",
          "prompt": "Explica qué significa la notación S → (← D7)S en Do mayor y escribe las notas de los dos acordes.",
          "hint": "Primero suena Fa mayor y después su dominante (Do7).",
          "solution": "<p>Significa que primero suena la subdominante <strong>Fa mayor</strong> (Fa–La–Do) y a continuación su propia dominante <strong>Do7</strong> (Do–Mi–Sol–Si♭), colocada «detrás» de su tónica. Es una dominante retrógrada: la séptima Si♭ tiende a resolver en La (tercera de Fa), por lo que el oyente espera volver a Fa.</p>"
        }
      ],
      "quiz": [
        {
          "q": "En Do mayor, el acorde Mi7 (Mi–Sol♯–Si–Re) seguido de La menor se cifra como…",
          "options": [
            "D7",
            "(D7)TVI",
            "(D7)DIII",
            "SII"
          ],
          "answer": 1,
          "explain": "Mi7 es el D7 de La menor, que es el VI grado de Do mayor: (D7)TVI. La sensible Sol♯ resuelve en La."
        },
        {
          "q": "La notación (D7 → tVI) s indica que…",
          "options": [
            "La dominante desviativa de tVI no resuelve en su tónica sino en s",
            "Hay dos dominantes simultáneas",
            "El acorde s es la tónica principal",
            "Se trata de una cadencia plagal"
          ],
          "answer": 0,
          "explain": "Cuando la dominante secundaria no resuelve en su tónica, se escribe el paréntesis con la D y su tónica y, fuera, el acorde que realmente sigue (aquí s)."
        },
        {
          "q": "Una secuencia modulante se caracteriza porque…",
          "options": [
            "Repite el modelo siempre en la misma tonalidad",
            "Cada repetición se realiza en una tonalidad distinta confirmada por su dominante",
            "No utiliza dominantes",
            "Solo usa acordes en estado fundamental"
          ],
          "answer": 1,
          "explain": "En la secuencia modulante cada eslabón del modelo se afirma en una nueva tonalidad, normalmente con su propia dominante (a menudo secundaria)."
        }
      ],
      "takeaways": [
        "Cualquier acorde mayor o menor puede tonicizarse con su <strong>dominante</strong> (y a veces su subdominante) secundaria.",
        "Notación: <span class=\"fn\">(D7)SII</span>, <span class=\"fn\">(D7)TVI</span>, <span class=\"fn\">(D7)DIII</span>…; si no resuelve en su tónica: <span class=\"fn\">(D7 → tVI) s</span>.",
        "La <strong>secuencia modulante</strong> encadena eslabones en tonalidades distintas; la <strong>dominante retrógrada</strong> aparece después de su tónica.",
        "La tonalidad ensanchada enriquece sin abandonar el centro tonal principal."
      ]
    },
    {
      "id": "m4l5",
      "title": "El napolitano y las tríadas rebajadas",
      "subtitle": "sII♭ (sexta napolitana), tVI♭ y tIII♭: cómo el cromatismo modal amplía la subdominante y la tónica.",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Armonía II, cap. 7",
        "Piston, cap. 26"
      ],
      "objectives": [
        "Construir el acorde napolitano (sII♭) en modo mayor y menor y reconocer la sexta napolitana.",
        "Explicar su función de subdominante menor y su resolución a la dominante.",
        "Identificar tVI♭ y tIII♭ como tríadas rebajadas prestadas del modo menor.",
        "Analizar cadencias que incorporan estos acordes cromáticos."
      ],
      "intro": "Hasta ahora las tríadas secundarias se construían con las notas de la escala. Pero el cromatismo permite rebajar algunos grados y obtener acordes nuevos, muy expresivos: el napolitano (sII♭), la tríada del VI rebajado (tVI♭) y la del III rebajado (tIII♭). No son acordes «de paso»: tienen funciones claras y cadencias propias.",
      "sections": [
        {
          "type": "text",
          "h": "El acorde napolitano: sII♭",
          "html": "<p>La <strong>sII♭</strong> es una tríada <strong>mayor</strong> construida sobre el <strong>II grado rebajado</strong> de las escalas mayores y menores; es <strong>idéntica para ambos modos</strong>. En Do mayor o Do menor: <strong>Re♭–Fa–La♭</strong>.</p><p>Tiene <strong>función menor</strong> (subdominante menor, <span class=\"fn\">sII♭</span>), porque sustituye a la subdominante menor (Fa–La♭–Do), con la que comparte dos notas: Fa y La♭. Es decir, contiene la nota modal de la subdominante menor (La♭/Fa) y por eso suena oscura, «a la vez mayor y menor».</p><p>En la armonía clásica se usa casi siempre en <strong>primera inversión y con la tercera duplicada</strong> (Fa en el bajo, y Fa duplicado): esa disposición recibe el nombre de <strong>sexta napolitana</strong>. La definición de Max Reger que cita Lárez lo explica así: es la subdominante menor de una tonalidad mayor o menor con un retardo sin preparar de la sexta menor en lugar de la quinta.</p>"
        },
        {
          "type": "text",
          "h": "Resolución del napolitano",
          "html": "<p>Su resolución convencional es a la <strong>dominante en estado fundamental</strong>, con movimiento de <strong>segunda ascendente en el bajo</strong> (Fa → Sol en Do) y movimiento contrario en las voces superiores. El sonido rebajado (Re♭) desciende una <strong>tercera disminuida</strong> (equivalente a una segunda mayor) hasta la tercera de la dominante (Si♮ en Do): es una falsa relación cromática permitida, pues el Re♭ camina por grado y el segundo acorde puede ser disonante.</p><p>Cuidados:</p><ul><li>Cuando el napolitano resuelve en una dominante con 6/4–5/3 (o en D6/4 cadencial), hay que evitar las <strong>quintas paralelas</strong> que podrían formarse, invirtiendo las quintas en cuartas.</li><li>En la armonía romántica también se usa en <strong>estado fundamental</strong> con la fundamental duplicada: una de las fundamentales se convierte cromáticamente en la quinta de la dominante y la otra desciende a la sensible.</li><li>Puede formar <strong>cadencia plagal</strong> sustituyendo al IV grado: sII♭6 → T (por ejemplo, Re♭/Fa → Do).</li></ul>"
        },
        {
          "type": "example",
          "n": "6",
          "title": "Sexta napolitana en Do menor: t – sII♭6 – D – t",
          "staff": {
            "clef": "grand",
            "events": [
              {
                "n": [
                  "C3",
                  "Eb3",
                  "G3",
                  "C4"
                ],
                "l": "t",
                "s": "Do menor"
              },
              {
                "n": [
                  "F3",
                  "Db4",
                  "F4",
                  "Ab4"
                ],
                "l": "sII♭ 6",
                "s": "Re♭ mayor / Fa (3ª duplicada)"
              },
              {
                "n": [
                  "G3",
                  "B3",
                  "D4",
                  "G4"
                ],
                "l": "D",
                "s": "Sol mayor"
              },
              {
                "n": [
                  "C3",
                  "Eb3",
                  "G3",
                  "C4"
                ],
                "l": "t",
                "s": "Do menor"
              }
            ]
          },
          "caption": "<b>Fa–Re♭–Fa–La♭ → Sol–Si–Re–Sol.</b> El bajo sube por grado conjunto (Fa→Sol); el Re♭ desciende a Si (tercera de Sol) y el La♭ baja a Sol; el Fa se mantiene como nota común. El acorde napolitano suena idéntico en Do mayor: Re♭–Fa–La♭."
        },
        {
          "type": "text",
          "h": "Las tríadas rebajadas: tVI♭ y tIII♭",
          "html": "<p>Además del napolitano, Lárez estudia en modo mayor dos tríadas mayores construidas sobre grados rebajados, tomadas del modo menor homónimo (acordes «prestados»):</p><ul><li><strong>tVI♭</strong> (VI grado rebajado): en Do mayor, <strong>La♭–Do–Mi♭</strong> (La♭ mayor). Contiene la nota modal de la tónica menor (Mi♭) y funciona como sustituto de la tónica menor; se enlaza muy bien con la subdominante menor (s: Fa–La♭–Do), con la que comparte dos notas.</li><li><strong>tIII♭</strong> (III grado rebajado): en Do mayor, <strong>Mi♭–Sol–Si♭</strong> (Mi♭ mayor). Contiene la nota modal de la tónica menor (Mi♭) y suele enlazarse con la subdominante menor (Fa–La♭–Do), pasando por tVI♭ o directamente mediante un cromatismo bien conducido.</li></ul><p>Recuerda la regla de oro del cromatismo: <strong>los cambios cromáticos deben hacerse en la misma voz</strong> para evitar falsas relaciones cromáticas. Por ejemplo, al pasar de La menor (La–Do–Mi) a La♭ mayor (La♭–Do–Mi♭), el Do se mantiene; el Mi baja a Mi♭ en una misma voz y el La baja a La♭ en otra voz (cada cambio cromático dentro de su propia voz).</p>"
        },
        {
          "type": "table",
          "head": [
            "Acorde en Do",
            "Notas",
            "Cifrado",
            "Función",
            "Resuelve típicamente en"
          ],
          "rows": [
            [
              "Napolitano (6ª napolitana)",
              "Re♭–Fa–La♭ (bajo Fa)",
              "<span class=\"fn\">sII♭</span> (6)",
              "Subdominante menor",
              "D (Sol mayor) o t/T"
            ],
            [
              "VI rebajado",
              "La♭–Do–Mi♭",
              "<span class=\"fn\">tVI♭</span>",
              "Tónica menor (prestado)",
              "s (Fa menor), D, t"
            ],
            [
              "III rebajado",
              "Mi♭–Sol–Si♭",
              "<span class=\"fn\">tIII♭</span>",
              "Tónica menor (prestado)",
              "s, tVI♭, D"
            ],
            [
              "Subdominante menor",
              "Fa–La♭–Do",
              "<span class=\"fn\">s</span>",
              "Subdominante menor",
              "D, t/T"
            ]
          ]
        },
        {
          "type": "text",
          "h": "Un color para cada época",
          "html": "<p>El napolitano aparece ya en el Barroco y se convierte en un recurso expresivo central del Clasicismo y del Romanticismo (piensa en el inicio de la <em>Patética</em> de Beethoven o en tantos pasajes de Chopin). Las tríadas rebajadas tVI♭ y tIII♭ son más propias del Romanticismo y de la música de cine, donde el «acorde prestado del modo menor» produce un efecto inmediato de oscuridad y nostalgia. Piston estudia además la <strong>sexta napolitana</strong> en el capítulo 26 y los acordes alterados cromáticamente (supertónica y submediante elevadas) en el 25.</p>"
        },
        {
          "type": "widget",
          "widget": "progresiones",
          "props": {
            "key": 0,
            "mode": "minor",
            "prog": "nap"
          },
          "title": "Escucha el napolitano en menor: t – sII♭ – D – t"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Armonía II, cap. 7:</strong> subdominante menor sobre el II grado rebajado (acorde napolitano), definición de Reger, resolución convencional, quintas paralelas evitadas, uso romántico en estado fundamental, cadencia plagal; acordes sobre el VI rebajado y el III rebajado. <strong>Piston, cap. 26:</strong> la sexta napolitana.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Construir napolitanos",
          "prompt": "Escribe el acorde napolitano (sII♭) en primera inversión con la tercera duplicada para: (a) Re mayor; (b) Mi menor. Después resuélvelo en la dominante.",
          "hint": "(a) II grado rebajado de Re: Mi♭; sII♭ = Mi♭–Sol–Si♭; 1.ª inversión = Sol en el bajo. (b) II rebajado de Mi: Fa♮; sII♭ = Fa–La–Do.",
          "solution": "<p>(a) Re mayor: sII♭ = <strong>Mi♭–Sol–Si♭</strong>; 1.ª inversión con 3ª duplicada (Sol): <strong>Sol2–Si♭3–Mi♭4–Sol4</strong>. Resuelve en la dominante <strong>La mayor</strong> (La–Do♯–Mi): Sol2→La2 (bajo sube por grado conjunto); Si♭3→La3; Mi♭4→Do♯4 (tercera disminuida descendente); Sol4→Mi4. Resultado: La–La–Do♯–Mi.</p><p>(b) Mi menor: sII♭ = <strong>Fa–La–Do</strong>; 1.ª inversión con 3ª duplicada (La): <strong>La2–Do4–Fa4–La4</strong>. Resuelve en <strong>Si mayor</strong> (Si–Re♯–Fa♯): La2→Si2 (bajo sube por grado conjunto); Do4→Si3; Fa4→Re♯4 (tercera disminuida descendente); La4→Fa♯4. Resultado: Si–Si–Re♯–Fa♯.</p>"
        },
        {
          "title": "Pasar de VI a VI rebajado",
          "prompt": "En Do mayor, transforma La menor (La–Do–Mi) en La♭ mayor (La♭–Do–Mi♭) conduciendo las voces correctamente. ¿Qué voz hace cada cambio cromático?",
          "hint": "Comparten Do. El Mi baja a Mi♭ y el La sube a La♭.",
          "solution": "<p>La menor: La–Do–Mi → La♭ mayor: La♭–Do–Mi♭. Hay dos cambios cromáticos: <strong>La→La♭</strong> (baja un semitono; la fundamental se rebaja) y <strong>Mi→Mi♭</strong> (baja un semitono). Para no producir falsas relaciones, el cambio Mi→Mi♭ debe hacerse en la misma voz; el La→La♭ también conviene hacerlo en la misma voz. El Do se mantiene. En la práctica se colocan las voces de modo que la voz que tenía La baje a La♭ y la que tenía Mi baje a Mi♭.</p>"
        },
        {
          "title": "Analizar la cadencia",
          "prompt": "En Do menor: Do menor – Fa menor – Re♭/Fa – Sol mayor – Do menor. Identifica el acorde napolitano y explica por qué se dice que tiene función de subdominante menor.",
          "hint": "Re♭–Fa–La♭ es el napolitano; compáralo con Fa menor.",
          "solution": "<p>El napolitano es <strong>Re♭/Fa</strong> (Re♭–Fa–La♭ con Fa en el bajo). Tiene función de subdominante menor porque sustituye a <strong>Fa menor</strong> (Fa–La♭–Do), con la que comparte Fa y La♭, y contiene la nota modal La♭; su bajo Fa asciende por grado conjunto a Sol (dominante), como haría la subdominante. Es un acorde mayor, pero su función es menor.</p>"
        }
      ],
      "quiz": [
        {
          "q": "El acorde napolitano en Do (mayor o menor) está formado por…",
          "options": [
            "Re–Fa–La",
            "Re♭–Fa–La♭",
            "Re♯–Fa♯–La♯",
            "Si–Re–Fa"
          ],
          "answer": 1,
          "explain": "Es la tríada mayor sobre el II grado rebajado: Re♭–Fa–La♭. Su primera inversión con la tercera duplicada (Fa en el bajo) es la sexta napolitana."
        },
        {
          "q": "La sexta napolitana resuelve convencionalmente en…",
          "options": [
            "La tónica en estado fundamental",
            "La dominante en estado fundamental, con el bajo subiendo una segunda",
            "La subdominante",
            "El VI grado rebajado"
          ],
          "answer": 1,
          "explain": "El bajo (Fa) asciende por segunda a la dominante (Sol); las voces superiores se mueven en sentido contrario y el Re♭ desciende a Si, tercera de la dominante."
        },
        {
          "q": "En Do mayor, el acorde Mi♭–Sol–Si♭ se cifra como…",
          "options": [
            "DIII",
            "tIII♭",
            "sII♭",
            "DVII"
          ],
          "answer": 1,
          "explain": "Es la tríada mayor sobre el III grado rebajado, tomada del modo menor homónimo; contiene la nota modal Mi♭ de la tónica menor y se cifra tIII♭."
        }
      ],
      "takeaways": [
        "<strong>Napolitano sII♭</strong> = tríada mayor sobre el II rebajado (Re♭–Fa–La♭ en Do), igual en mayor y menor.",
        "Su forma habitual es la <strong>sexta napolitana</strong> (1.ª inversión, 3ª duplicada): bajo ↑ 2ª hacia la dominante; Re♭ ↓ 3ª disminuida a la sensible.",
        "Prestados del modo menor: <strong>tVI♭</strong> (La♭–Do–Mi♭) y <strong>tIII♭</strong> (Mi♭–Sol–Si♭) en Do mayor.",
        "En todo cambio cromático, cambia la nota <strong>en la misma voz</strong> para evitar falsas relaciones."
      ]
    },
    {
      "id": "m4l6",
      "title": "Sextas aumentadas y otros acordes cromáticos",
      "subtitle": "Italianas, francesas y alemanas; supertónica y submediante elevadas; alterados y otros recursos del cromatismo (Piston, caps. 25, 27 y 28).",
      "minutes": 28,
      "level": 2,
      "sources": [
        "Piston, caps. 25, 27 y 28",
        "Armonía II, cap. 7 (conexiones)"
      ],
      "objectives": [
        "Construir las tres sextas aumentadas (italiana, francesa y alemana) y resolverlas en la dominante.",
        "Reconocer los acordes de supertónica y submediante elevadas como dominantes secundarias.",
        "Explicar el efecto de la sexta aumentada y su posible reinterpretación enarmónica.",
        "Identificar otros acordes alterados cromáticamente."
      ],
      "intro": "Las sextas aumentadas son la familia cromática más célebre del siglo XIX. Su nombre describe su forma: un intervalo de sexta aumentada entre el VI grado rebajado y el IV grado elevado (en Do: La♭–Fa♯), que se abre en octava sobre la dominante. Piston les dedica el capítulo 27; estudiarlas completa el mapa del cromatismo armónico que empezaste con el napolitano.",
      "sections": [
        {
          "type": "text",
          "h": "La sexta aumentada: una disonancia que se abre",
          "html": "<p>En Do mayor o menor, considera las notas <strong>La♭</strong> (VI grado rebajado) y <strong>Fa♯</strong> (IV grado elevado). Entre ellas hay una <strong>sexta aumentada</strong>. La♭ tiende a bajar a Sol y Fa♯ tiende a subir a Sol: ambas resuelven en la dominante, abriéndose en una octava (Sol–Sol). Este mecanismo es el mismo en las tres variedades principales, que se diferencian por las notas que se añaden por encima del bajo:</p><ul><li><strong>Sexta aumentada italiana</strong>: La♭–Do–Fa♯ (VI♭, 1, ♯4): solo tres sonidos; al resolver a la dominante suele duplicarse el Sol o la tercera.</li><li><strong>Sexta aumentada francesa</strong>: La♭–Do–Re–Fa♯ (VI♭, 1, 2, ♯4): añade la <strong>segunda</strong> (Re), que también conduce a Sol o Re.</li><li><strong>Sexta aumentada alemana</strong>: La♭–Do–Mi♭–Fa♯ (VI♭, 1, ♭3, ♯4): añade la <strong>tercera menor</strong> (Mi♭). Es enarmónicamente idéntica a un acorde de séptima de dominante: La♭–Do–Mi♭–Sol♭ (La♭7).</li></ul><p>Todas suelen aparecer en estado fundamental (con el VI♭ en el bajo) y resolver en la dominante. En la alemana, La♭ desciende a Sol, Fa♯ asciende a Sol, Mi♭ desciende a Re (quinta de la dominante) y Do se mantiene o pasa a Si. Si la alemana se lee como La♭7 (con Sol♭ en lugar de Fa♯), su séptima Sol♭ baja a Fa y resuelve en Re♭: es la base de la modulación enarmónica.</p>"
        },
        {
          "type": "example",
          "n": "7",
          "title": "Sextas aumentadas en Do y su resolución en la dominante",
          "staff": {
            "clef": "treble",
            "events": [
              {
                "n": [
                  "Ab4",
                  "C5",
                  "F#5"
                ],
                "l": "Italiana",
                "s": "La♭–Do–Fa♯"
              },
              {
                "n": [
                  "G4",
                  "B4",
                  "D5",
                  "G5"
                ],
                "l": "D",
                "s": "resolución"
              },
              {
                "n": [
                  "Ab4",
                  "C5",
                  "D5",
                  "F#5"
                ],
                "l": "Francesa",
                "s": "La♭–Do–Re–Fa♯"
              },
              {
                "n": [
                  "G4",
                  "B4",
                  "D5",
                  "G5"
                ],
                "l": "D",
                "s": "resolución"
              },
              {
                "n": [
                  "Ab4",
                  "C5",
                  "Eb5",
                  "F#5"
                ],
                "l": "Alemana",
                "s": "La♭–Do–Mi♭–Fa♯"
              },
              {
                "n": [
                  "G4",
                  "B4",
                  "D5",
                  "G5"
                ],
                "l": "D",
                "s": "resolución"
              }
            ]
          },
          "caption": "<b>La♭ baja a Sol; Fa♯ sube a Sol.</b> La sexta aumentada se abre en octava (Sol–Sol). En la italiana y la francesa, Do permanece como común; en la alemana, Mi♭ baja a Re, quinta de la dominante."
        },
        {
          "type": "text",
          "h": "La supertónica y la submediante elevadas",
          "html": "<p>Piston estudia en el capítulo 25 dos acordes alterados cromáticamente que son, en realidad, dominantes secundarias: los construidos sobre la <strong>supertónica elevada</strong> (II♯) y la <strong>submediante elevada</strong> (VI♯). En Do mayor:</p><ul><li><strong>II♯</strong>: Re mayor (Re–Fa♯–La), que es la dominante de Sol (V): <span class=\"fn\">(D)D</span> o V/V. Con séptima: Re7.</li><li><strong>VI♯</strong>: La mayor (La–Do♯–Mi), dominante de Re menor (II): <span class=\"fn\">(D)SII</span> o V/ii. Con séptima: La7.</li><li>Del mismo modo, la <strong>mediante elevada</strong> (III♯: Mi mayor) es dominante de La menor (VI); son las dominantes secundarias que ya conoces del capítulo anterior.</li></ul><p>Piston las llama «acordes alterados cromáticamente» porque su nota alterada (Fa♯ en Re mayor, Do♯ en La mayor) no pertenece a la escala. Su tratamiento es el de cualquier dominante: la nota alterada es la sensible de la tonalidad de destino y resuelve ascendiendo.</p>"
        },
        {
          "type": "text",
          "h": "Otros acordes cromáticos y alterados",
          "html": "<p>Piston dedica el capítulo 28 a «otros acordes cromáticos». Además de las sextas aumentadas, el napolitano y las dominantes secundarias, conviene conocer:</p><ul><li><strong>Acordes de séptima de dominante con quinta alterada</strong>: dominantes con quinta aumentada o disminuida (por ejemplo, Sol7 con Re♭), que añaden color y tensión.</li><li><strong>Acordes de séptima disminuida «prestados»</strong> a otras tonalidades, que funcionan como dominantes sin fundamental de la tonalidad de destino.</li><li><strong>Acordes aumentados</strong> (III grado de la menor armónica) y su resolución.</li><li><strong>Acordes de sexta aumentada en otras posiciones</strong> y su reinterpretación enarmónica: la sexta alemana La♭–Do–Mi♭–Fa♯ suena igual que La♭7 (La♭–Do–Mi♭–Sol♭): si se escribe como séptima de dominante, modula a Re♭; si se escribe como sexta aumentada, resuelve a Sol. Esa doble lectura es una de las claves de la modulación enarmónica del Romanticismo.</li></ul>"
        },
        {
          "type": "table",
          "head": [
            "Acorde en Do",
            "Notas",
            "Cifrado analítico",
            "Resuelve en"
          ],
          "rows": [
            [
              "II♯ (supertónica elevada)",
              "Re–Fa♯–La (o Re7)",
              "(D)D = V/V",
              "Sol mayor (D)"
            ],
            [
              "VI♯ (submediante elevada)",
              "La–Do♯–Mi (o La7)",
              "(D)SII = V/ii",
              "Re menor (SII)"
            ],
            [
              "III♯ (mediante elevada)",
              "Mi–Sol♯–Si (o Mi7)",
              "(D)TVI = V/vi",
              "La menor (TVI)"
            ],
            [
              "Sexta italiana",
              "La♭–Do–Fa♯",
              "6ª It.",
              "Sol (D)"
            ],
            [
              "Sexta francesa",
              "La♭–Do–Re–Fa♯",
              "6ª Fr.",
              "Sol (D)"
            ],
            [
              "Sexta alemana",
              "La♭–Do–Mi♭–Fa♯",
              "6ª Alm.",
              "Sol (D) o se reinterpreta como La♭7 → Re♭"
            ]
          ]
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "El sonido de la sexta aumentada",
          "html": "<p>Escucha el intervalo La♭–Fa♯: suena como una séptima menor (o una sexta) amplia, inestable, «demasiado grande». Al resolver, las dos notas se separan hacia la octava de Sol. Ese movimiento de apertura —las voces que estaban «demasiado juntas» se abren— es lo que da a la dominante su fuerza de llegada.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Piston, cap. 25:</strong> acordes alterados cromáticamente: supertónica y submediante elevadas; <strong>cap. 27:</strong> acordes de sexta aumentada (italiana, francesa, alemana); <strong>cap. 28:</strong> otros acordes cromáticos. <strong>Armonía II, cap. 7:</strong> el napolitano y las tríadas rebajadas como antecedentes cromáticos.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Construir sextas aumentadas",
          "prompt": "En Re mayor, escribe las notas de las sextas aumentadas italiana, francesa y alemana, y la resolución de la italiana en la dominante (La mayor).",
          "hint": "En Re mayor, el VI grado rebajado es Si♭ y el IV elevado es Sol♯. La sexta aumentada se forma entre Si♭ y Sol♯.",
          "solution": "<p><strong>Italiana:</strong> Si♭–Re–Sol♯. <strong>Francesa:</strong> Si♭–Re–Mi–Sol♯. <strong>Alemana:</strong> Si♭–Re–Fa–Sol♯. Resolución de la italiana en La mayor: Si♭→La (baja), Sol♯→La (sube), Re se mantiene (o se duplica La): La–La–Re–La? En cuatro voces: La–Do♯–Mi–La; el Re conduce a Do♯ o a Mi.</p>"
        },
        {
          "title": "Reinterpretación enarmónica",
          "prompt": "La sexta alemana de Do mayor es La♭–Do–Mi♭–Fa♯. ¿Con qué acorde de séptima de dominante es enarmónicamente idéntica? ¿A qué tonalidad resolvería si se interpretara como dominante?",
          "hint": "Sustituye Fa♯ por Sol♭ y lee el acorde desde La♭.",
          "solution": "<p>La♭–Do–Mi♭–Sol♭ (Fa♯ = Sol♭) es un acorde de <strong>séptima de dominante de La♭</strong>: La♭7 (La♭–Do–Mi♭–Sol♭). Si se interpreta así, su séptima Sol♭ debe bajar a Fa y resolvería en <strong>Re♭ mayor o menor</strong>. Como sexta aumentada, en cambio, resuelve en Sol (dominante de Do).</p>"
        },
        {
          "title": "¿Qué dominante es?",
          "prompt": "En Do mayor, identifica la función de cada acorde: (a) Re7; (b) La7; (c) Si7; (d) Mi7. ¿Qué grado toniciza cada uno?",
          "hint": "Cada uno es la dominante del grado situado una quinta por debajo de su fundamental.",
          "solution": "<p>(a) Re7 → dominante de Sol (V): <span class=\"fn\">(D7)D</span>. (b) La7 → dominante de Re menor (II): <span class=\"fn\">(D7)SII</span>. (c) Si7 → dominante de Mi menor (III): <span class=\"fn\">(D7)DIII</span>. (d) Mi7 → dominante de La menor (VI): <span class=\"fn\">(D7)TVI</span>.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué notas forman la sexta aumentada italiana en Do?",
          "options": [
            "La♭–Do–Fa♯",
            "La♭–Do–Re–Fa♯",
            "La♭–Do–Mi♭–Fa♯",
            "La♭–Si♭–Do–Fa♯"
          ],
          "answer": 0,
          "explain": "La italiana tiene tres sonidos: VI♭ (La♭), 1 (Do) y ♯4 (Fa♯). La francesa añade la 2ª (Re) y la alemana la ♭3 (Mi♭)."
        },
        {
          "q": "En la sexta aumentada, las notas La♭ y Fa♯ resuelven…",
          "options": [
            "Ambas subiendo",
            "Ambas bajando",
            "La♭ baja a Sol y Fa♯ sube a Sol (se abren en octava)",
            "La♭ sube a La y Fa♯ baja a Fa"
          ],
          "answer": 2,
          "explain": "La sexta aumentada se abre en octava: La♭ desciende a Sol (fundamental de la dominante) y Fa♯ asciende a Sol. Esa apertura es la fuerza de la resolución."
        },
        {
          "q": "El acorde de Re mayor (Re–Fa♯–La) en Do mayor se analiza como…",
          "options": [
            "Subdominante menor",
            "Sexta napolitana",
            "Dominante secundaria de la dominante (II♯ = V/V)",
            "DVII"
          ],
          "answer": 2,
          "explain": "Re mayor es la supertónica elevada (II♯): la dominante de Sol, que es la dominante de Do. Se cifra (D)D o V/V y su nota alterada Fa♯ es la sensible de Sol."
        }
      ],
      "takeaways": [
        "La <strong>sexta aumentada</strong> (VI♭–♯IV) se abre en octava sobre la dominante: La♭→Sol y Fa♯→Sol.",
        "Variantes: <strong>italiana</strong> (La♭–Do–Fa♯), <strong>francesa</strong> (+Re) y <strong>alemana</strong> (+Mi♭); la alemana es enarmónica de una séptima de dominante (La♭7).",
        "<strong>II♯, VI♯, III♯</strong> son dominantes secundarias de V, ii y vi.",
        "Los acordes alterados y las sextas aumentadas amplían la tonalidad y hacen posibles modulaciones enarmónicas."
      ]
    },
    {
      "id": "m4l7",
      "title": "Taller de tonalidad ensanchada: análisis y práctica",
      "subtitle": "Integrar tríadas secundarias, dominantes y subdominantes secundarias, secuencias, napolitano y sextas aumentadas en el análisis de una frase cromática.",
      "minutes": 30,
      "level": 3,
      "sources": [
        "Lárez, Armonía II (caps. 1–7)",
        "Piston, Armonía (caps. 16, 20 y 25–28)",
        "Kühn, Tratado de la forma musical (color y contraste)"
      ],
      "objectives": [
        "Integrar los recursos de tonalidad ensanchada en un método de análisis.",
        "Distinguir tonicización, intercambio modal y modulación.",
        "Escribir correctamente acordes cromáticos y resolver sus tensiones.",
        "Detectar errores frecuentes de análisis y de conducción de voces."
      ],
      "intro": "Los recursos de las seis lecciones anteriores —tríadas secundarias, dominantes y subdominantes secundarias, napolitano, sextas aumentadas— no son piezas sueltas: forman un vocabulario para ampliar la tonalidad. Este taller propone un método ordenado para analizar una frase cromática y ejercicios de síntesis.",
      "sections": [
        {
          "type": "text",
          "h": "Un mapa de recursos",
          "html": "<p>Antes de analizar, recuerda qué hace cada recurso:</p><ul><li><strong>Tríadas secundarias</strong>: sustituyen a una función diatónica (VI por I, II por IV, III por V, etc.) y añaden color o suavizan el enlace.</li><li><strong>Dominantes secundarias</strong>: V7 de otro grado (V7/II, V7/V…); su sensible secundaria atrae hacia el acorde de destino.</li><li><strong>Subdominantes secundarias</strong>: II7 de otro grado (SII del V, etc.); suavizan la llegada a la dominante.</li><li><strong>Secuencia</strong>: repetición de un modelo a otra altura; puede ser diatónica, cromática o modulante.</li><li><strong>Napolitano (♭II6)</strong>: acorde mayor rebajado en primera inversión, con función subdominante; muy expresivo antes de V o I.</li><li><strong>Sextas aumentadas</strong>: italiana, francesa y alemana; resuelven por la ampliación del intervalo de sexta aumentada hacia la octava.</li></ul><p>La pregunta clave es siempre: <strong>¿qué función cumple este acorde en esta frase?</strong> Un mismo sonido puede ser dominante secundaria, sexta alemana o SubV7 según el contexto y la resolución.</p>"
        },
        {
          "type": "text",
          "h": "Método de análisis en cinco pasos",
          "html": "<p>Aplica este orden a cualquier frase cromática:</p><ol><li><strong>Tonalidad de partida y de llegada</strong>: identifica la tónica, la armadura y las cadencias principales.</li><li><strong>Esqueleto diatónico</strong>: marca los acordes que pertenecen a la tonalidad y su función (T, S, D).</li><li><strong>Notas y acordes cromáticos</strong>: localiza alteraciones, tritonos y acordes extraños.</li><li><strong>Clasificación</strong>: asigna cada acorde extraño a su categoría (secundaria, napolitano, sexta aumentada, préstamo, SubV) según su construcción y resolución.</li><li><strong>Efecto global</strong>: decide si hay simple tonicización (el centro tonal no cambia) o modulación (nuevo centro confirmado por cadencia).</li></ol>"
        },
        {
          "type": "text",
          "h": "Errores frecuentes",
          "html": "<ul><li><strong>Analizar por la nota del bajo</strong> sin leer el acorde completo (un mismo bajo puede sostener acordes distintos).</li><li><strong>Confundir séptima de dominante con sexta alemana</strong>: suenan igual en temperamento igual (por ejemplo, Sol7 y La♭–Do–Mi♭–Fa♯), pero la grafía y la resolución son distintas.</li><li><strong>Ortografía incorrecta</strong>: escribir Sol♭ en lugar de Fa♯ cuando la nota debe ascender.</li><li><strong>Paralelas y sensibles mal resueltas</strong> al enlazar acordes cromáticos.</li><li><strong>Exceso de cromatismo sin dirección</strong>: si todo es excepcional, nada se percibe como excepcional.</li></ul>"
        },
        {
          "type": "table",
          "head": [
            "Acorde cromático",
            "Construcción en Do",
            "Resuelve típicamente en",
            "Efecto"
          ],
          "rows": [
            [
              "<strong>V7/II</strong>",
              "A7 (La–Do♯–Mi–Sol)",
              "D−7 (II)",
              "Toniciza la subdominante"
            ],
            [
              "<strong>V7/V</strong>",
              "D7 (Re–Fa♯–La–Do)",
              "G7 (V)",
              "Refuerza la dominante"
            ],
            [
              "<strong>V7/IV</strong>",
              "C7 (Do–Mi–Sol–Si♭)",
              "F Maj7 (IV)",
              "Toniciza la subdominante"
            ],
            [
              "<strong>V7/VI</strong>",
              "E7 (Mi–Sol♯–Si–Re)",
              "A−7 (VI)",
              "Toniciza el relativo menor"
            ],
            [
              "<strong>Napolitano (♭II6)</strong>",
              "Re♭ mayor / Fa en el bajo",
              "V7 o I",
              "Color frigio, subdominante"
            ],
            [
              "<strong>Sexta italiana / francesa / alemana</strong>",
              "La♭–Do–Fa♯ / +Re / +Mi♭",
              "V7 (Sol7)",
              "Amplía la cadencia hacia la dominante"
            ],
            [
              "<strong>Sexta napolitana</strong>",
              "Re♭–Fa–La♭ (♭II6)",
              "V7 o I",
              "Color oscuro, subdominante"
            ],
            [
              "<strong>SubV7/V (jazz)</strong>",
              "La♭7 (La♭–Do–Mi♭–Sol♭)",
              "G7 (V)",
              "Sustitución por tritono"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Frase cromática en Do mayor: I – V7/II – II – N6 – V7 – I",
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
                "s": "Do mayor"
              },
              {
                "n": [
                  "A2",
                  "G3",
                  "C#4",
                  "E4"
                ],
                "l": "V7/II",
                "s": "La7 (dominante de Re)"
              },
              {
                "n": [
                  "D3",
                  "F3",
                  "A3",
                  "C4"
                ],
                "l": "II",
                "s": "Re−7"
              },
              {
                "n": [
                  "F3",
                  "Ab3",
                  "Db4",
                  "F4"
                ],
                "l": "N6",
                "s": "Re♭ mayor / Fa (napolitano)"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "V7",
                "s": "Sol7"
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ],
                "l": "I",
                "s": "Do mayor"
              }
            ]
          },
          "caption": "Análisis en gran pentagrama: la dominante secundaria La7 (Do♯ como sensible secundaria) conduce a Re−7; el napolitano en primera inversión (Fa–La♭–Re♭–Fa) aporta color subdominante antes de Sol7, que resuelve en Do mayor. Observa cómo el cromatismo (Do♯, La♭, Re♭) tiene dirección tonal y no rompe el centro de Do."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Cromatismo con dirección",
          "html": "<p>El oído tolera y disfruta el cromatismo cuando percibe <strong>hacia dónde va</strong>. Cada nota alterada debe tener una tendencia clara (resolver por semitono o formar parte de un acorde con función reconocible). Si el cromatismo no conduce a ningún sitio, suena a error o a saturación.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Lárez, Armonía II, caps. 1–7:</strong> tríadas secundarias, sustituciones, secuencias, dominantes y subdominantes secundarias, napolitano y tríadas rebajadas, sextas aumentadas. <strong>Piston, caps. 16, 20 y 25–28:</strong> acordes alterados, cromatismo y modulación. <strong>Kühn:</strong> color y contraste.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Clasifica los acordes",
          "prompt": "En Do mayor, clasifica: A7 → D−7; D7 → G7; E7 → A−7; F3–Ab3–Db4–F4 → G7.",
          "hint": "V7/II; V7/V; V7/VI; napolitano (N6).",
          "solution": "<p><strong>A7 → D−7</strong>: V7/II (dominante de Re menor). <strong>D7 → G7</strong>: V7/V (dominante de la dominante). <strong>E7 → A−7</strong>: V7/VI (dominante del relativo menor). <strong>Fa–La♭–Re♭–Fa → Sol7</strong>: napolitano (♭II6) en primera inversión, con función subdominante.</p>"
        },
        {
          "title": "Tonicización o modulación",
          "prompt": "¿Qué diferencia hay entre tonicizar un grado y modular a una nueva tonalidad?",
          "hint": "La tonicización es momentánea (un acorde actúa como tónica local sin confirmarse); la modulación confirma un nuevo centro con cadencia y permanencia.",
          "solution": "<p>La <strong>tonicización</strong> es una afirmación breve de un grado mediante su dominante (por ejemplo, A7 → D−7 tonicizamomentáneamente Re menor), pero el centro tonal sigue siendo Do. La <strong>modulación</strong> establece un nuevo centro tonal que desplaza al anterior y se confirma con una cadencia y una sección en la nueva tonalidad.</p>"
        },
        {
          "title": "Ejercicio de pentagrama: analiza la progresión",
          "prompt": "En el pentagrama se da una progresión cromática en Do mayor. Identifica cada acorde y su función; después compárala con la solución.",
          "hint": "Busca la sensible secundaria (Do♯ en A7) y el acorde napolitano (Fa–La♭–Re♭–Fa).",
          "solution": "<p><strong>Do Mayor (I) – La7 (V7/II) – Re−7 (II) – Fa–La♭–Re♭–Fa (N6) – Sol7 (V7) – Do Mayor (I).</strong> La frase toniciza brevemente la subdominante (La7 → Re−7) y usa el napolitano como subdominante coloreada antes de la cadencia final.</p>",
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
                ]
              },
              {
                "n": [
                  "A2",
                  "G3",
                  "C#4",
                  "E4"
                ]
              },
              {
                "n": [
                  "D3",
                  "F3",
                  "A3",
                  "C4"
                ]
              },
              {
                "n": [
                  "F3",
                  "Ab3",
                  "Db4",
                  "F4"
                ]
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ]
              },
              {
                "n": [
                  "C3",
                  "G3",
                  "E4",
                  "C5"
                ]
              }
            ]
          },
          "givenLabel": "Progresión cromática en Do mayor",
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
                  "A2",
                  "G3",
                  "C#4",
                  "E4"
                ],
                "l": "V7/II"
              },
              {
                "n": [
                  "D3",
                  "F3",
                  "A3",
                  "C4"
                ],
                "l": "II"
              },
              {
                "n": [
                  "F3",
                  "Ab3",
                  "Db4",
                  "F4"
                ],
                "l": "N6"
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
                "l": "I"
              }
            ]
          },
          "solutionLabel": "Análisis funcional de la progresión"
        }
      ],
      "quiz": [
        {
          "q": "En Do mayor, un acorde La7 (La–Do♯–Mi–Sol) que resuelve en Re−7 se analiza como…",
          "options": [
            "V7/V",
            "V7/II",
            "Napolitano",
            "Sexta alemana"
          ],
          "answer": 1,
          "explain": "Es la dominante secundaria del II grado (Re−7): V7/II."
        },
        {
          "q": "El napolitano en Do mayor es…",
          "options": [
            "Sol7",
            "Re♭ mayor en primera inversión (Fa–La♭–Re♭)",
            "La7",
            "Mi7"
          ],
          "answer": 1,
          "explain": "El napolitano es el acorde mayor rebajado del II grado (Re♭ mayor), habitualmente en primera inversión (♭II6)."
        },
        {
          "q": "¿Cuál de estas afirmaciones sobre las sextas aumentadas es correcta?",
          "options": [
            "Suenan exactamente igual que un acorde de séptima de dominante y se escriben igual",
            "Amplían un intervalo de sexta aumentada que resuelve hacia la octava; su grafía y resolución las distinguen del dominante",
            "Solo existen en música atonal",
            "Nunca resuelven en la dominante"
          ],
          "answer": 1,
          "explain": "Las sextas aumentadas italianas, francesas y alemanas contienen una sexta aumentada que se amplía a octava al resolver, normalmente en la dominante; su grafía las diferencia de un dominante enarmónico."
        }
      ],
      "takeaways": [
        "Los recursos de tonalidad ensanchada se integran por función y resolución, no como lista de acordes.",
        "V7/II, V7/V, V7/IV y V7/VI tonicizan grados sin cambiar necesariamente de tonalidad.",
        "El napolitano (♭II6) aporta color subdominante y suele preceder a V o I.",
        "Las sextas aumentadas amplían la cadencia hacia la dominante y deben escribirse según su resolución.",
        "La ortografía, la dirección del cromatismo y la conducción de voces son decisivas."
      ]
    }
  ]
}
  );
})();
