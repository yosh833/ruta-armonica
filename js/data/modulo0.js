/* Módulo 0 · Fundamentos del lenguaje musical */
(function () {
  "use strict";

  window.COURSE_MODULES = window.COURSE_MODULES || [];
  window.COURSE_MODULES.push(
{
  "id": "m0",
  "number": 0,
  "title": "Fundamentos del lenguaje musical",
  "color": "#8a6f4d",
  "tagline": "Escalas, intervalos, tríadas y cifrados: el material con el que se construye toda la música tonal.",
  "description": "Antes de armonizar hace falta dominar el material. Este módulo repasa el sonido y la serie armónica, el sistema de escalas mayor-menor, los intervalos con su carácter y su inversión, las tríadas y sus inversiones, y los tres sistemas de cifrado que usarás durante todo el curso. Es la base de Piston (caps. 1–2) y de las primeras páginas de Armonía I. Se amplía con el ritmo, el compás y la métrica (lección 5) y con lectura, enarmonía y reconocimiento auditivo de intervalos y acordes (lección 6).",
  "sourceIds": [
    "piston",
    "armonia1"
  ],
  "sources": [
    "Piston, caps. 1–2 y 5",
    "Armonía I, caps. 1–2 y 6"
  ],
  "project": "Construye en papel la escala mayor y la menor armónica de tres tonalidades lejanas (por ejemplo Mi mayor, Si♭ menor y Fa♯ menor), escribe sus tríadas sobre los siete grados, clasifícalas y toca al piano las tres tríadas principales de cada una.",
  "lessons": [
    {
      "id": "m0l1",
      "title": "El sonido: materia prima de la armonía",
      "subtitle": "De la serie armónica al temperamento igual: por qué la octava, la quinta y la tercera mayor suenan tan estables.",
      "minutes": 22,
      "level": 1,
      "sources": [
        "Piston, cap. 1 y Apéndice 1",
        "Armonía I, cap. 1"
      ],
      "objectives": [
        "Reconocer las cuatro cualidades del sonido y las magnitudes que maneja la armonía.",
        "Explicar qué es la serie armónica y cómo sugiere la tríada mayor.",
        "Entender por qué el temperamento igual permite modular a cualquier tonalidad.",
        "Situar el sistema tonal (aproximadamente 1600–1900) como marco histórico del curso."
      ],
      "intro": "La armonía estudia los acordes, las relaciones entre ellos y la manera de enlazarlos. Pero antes de hablar de acordes conviene preguntarse por la materia con la que están hechos: el sonido. Dos ideas físicas —la serie de armónicos y la división de la octava en doce semitonos iguales— explican gran parte de lo que después será pura convención musical.",
      "sections": [
        {
          "type": "text",
          "h": "El sonido musical y sus cuatro cualidades",
          "html": "<p>Un sonido musical se describe por su <strong>altura</strong> (agudo o grave, ligada a la frecuencia), su <strong>duración</strong>, su <strong>intensidad</strong> (fuerte o débil) y su <strong>timbre</strong> (la voz propia de cada instrumento). La armonía trabaja sobre todo con la altura y la duración: los acordes son combinaciones de alturas, y el <em>ritmo armónico</em> estudia cuándo cambian.</p><p>La altura se mide en hertzios (Hz). Por convenio, el <strong>La4</strong> central suena a 440 Hz; una octava más agudo (La5) vibra al doble, 880 Hz; una octava más grave (La3), a la mitad, 220 Hz. El oído percibe como «misma nota» los sonidos separados por una u otra octava.</p>"
        },
        {
          "type": "text",
          "h": "La serie armónica: el origen físico de la consonancia",
          "html": "<p>Un instrumento no produce un solo sonido puro: al vibrar una cuerda o una columna de aire se generan simultáneamente <strong>armónicos</strong>, frecuencias múltiplos enteros de la fundamental. Si la fundamental es un Do de 100 Hz, junto a él suenan 200, 300, 400, 500… Hz. Ordenados, esos parciales forman una escala natural:</p><table class=\"tbl\" style=\"margin:10px 0\"><thead><tr><th>Armónico</th><th>Relación con la fundamental</th><th>Nota aproximada</th><th>Intervalo que aporta</th></tr></thead><tbody><tr><td>1.º</td><td>1 : 1</td><td>Do</td><td>Fundamental</td></tr><tr><td>2.º</td><td>2 : 1</td><td>Do</td><td>Octava</td></tr><tr><td>3.º</td><td>3 : 1</td><td>Sol</td><td>Quinta justa</td></tr><tr><td>4.º</td><td>4 : 1</td><td>Do</td><td>Octava de la octava</td></tr><tr><td>5.º</td><td>5 : 1</td><td>Mi</td><td>Tercera mayor</td></tr><tr><td>6.º</td><td>6 : 1</td><td>Sol</td><td>Quinta de la octava</td></tr><tr><td>7.º</td><td>7 : 1</td><td>Si♭ (aproximado)</td><td>Séptima menor</td></tr></tbody></table><p>Los primeros armónicos de un Do son, por tanto, <strong>Do–Sol–Mi</strong>: exactamente las notas de la tríada mayor. Por eso Piston dedica un apéndice de su tratado a las bases acústicas de la escala y al temperamento igual: la consonancia de la tríada mayor tiene una raíz física en la coincidencia de parciales.</p>"
        },
        {
          "type": "example",
          "n": "1",
          "title": "Los seis primeros armónicos de un Do fundamental",
          "staff": {
            "clef": "treble",
            "events": [
              {
                "n": [
                  "C4"
                ],
                "l": "1.º",
                "s": "Do"
              },
              {
                "n": [
                  "C5"
                ],
                "l": "2.º",
                "s": "Do"
              },
              {
                "n": [
                  "G5"
                ],
                "l": "3.º",
                "s": "Sol"
              },
              {
                "n": [
                  "C6"
                ],
                "l": "4.º",
                "s": "Do"
              },
              {
                "n": [
                  "E6"
                ],
                "l": "5.º",
                "s": "Mi"
              },
              {
                "n": [
                  "G6"
                ],
                "l": "6.º",
                "s": "Sol"
              }
            ]
          },
          "caption": "<b>De la fundamental a la tercera mayor.</b> Escucha cómo las notas se van acercando entre sí a medida que sube el número de armónico. La séptima natural (7.º armónico, un Si♭ desafinado) ya anuncia la tensión de la séptima de dominante."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Lo que la acústica explica y lo que no",
          "html": "<p>La serie armónica explica la estabilidad de octavas, quintas y terceras mayores, pero <strong>no basta para justificar la armonía tonal</strong>. Que la dominante exija resolver en la tónica, que el modo menor pueda tener dominante mayor o que acordes muy disonantes sean bellos son hechos musicales e históricos. La consonancia es a la vez física y cultural.</p>"
        },
        {
          "type": "text",
          "h": "Temperamento igual: doce semitonos para poder modular",
          "html": "<p>Si afináramos cada quinta exactamente pura (3:2) y cada tercera mayor pura (5:4), al dar la vuelta al círculo de quintas las octavas no coincidirían: es el llamado <em>problema de la coma</em>. El <strong>temperamento igual</strong> lo resuelve repartiendo la octava en doce semitonos iguales, de modo que cada semitono multiplica la frecuencia por 2<sup>1/12</sup> (≈ 1,05946).</p><ul><li>Ganancia: todas las tonalidades suenan igual de afinadas y se puede modular a cualquiera sin reafinar.</li><li>Coste: salvo la octava, ningún intervalo es acústicamente puro; la quinta queda algo estrecha y la tercera mayor bastante más ancha que en la serie armónica.</li><li>Consecuencia para la armonía: <strong>Do♯ y Re♭ son el mismo sonido</strong> (enarmonía), pero la ortografía sigue siendo distinta porque su función tonal también lo es.</li></ul>"
        },
        {
          "type": "text",
          "h": "El marco del curso: el sistema tonal",
          "html": "<p>La armonía que estudian Lárez, Astor y Piston es la del <strong>sistema tonal mayor-menor</strong>, vigente en la música occidental culta aproximadamente entre 1600 y 1900. Violeta Lárez resume sus rasgos en tres:</p><ol><li>Construcción de acordes por <strong>superposición de terceras</strong> (tríadas, tétradas, péntadas).</li><li><strong>Funcionalidad</strong> de los acordes: cada uno cumple un papel (tónica, subdominante, dominante) según su relación con un centro.</li><li>Dependencia de todos los acordes respecto de un <strong>centro tonal constante: la tónica</strong>, construida sobre el primer grado de la escala.</li></ol><p>El siglo XX rompe con este marco: la última parte del curso estudia cómo se organiza la música cuando la tónica deja de ser el centro.</p>"
        },
        {
          "type": "widget",
          "widget": "explorador",
          "props": {
            "root": 0,
            "kind": "scale:mayor"
          },
          "title": "Escucha y observa: escala mayor de Do"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Piston, cap. 1:</strong> la música como arte de sonidos precisos; intervalos medidos por escalas; <em>Apéndice 1</em>: bases acústicas de la escala, serie armónica y temperamento igual. <strong>Armonía I, cap. 1:</strong> definición de armonía y rasgos del sistema tonal.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Frecuencias de la octava y la quinta",
          "prompt": "Sabiendo que La4 = 440 Hz, calcula la frecuencia de La5, La3 y del Mi5 temperado (quinta justa por encima de La4, es decir, 7 semitonos). Comprueba que el cociente Mi5/La4 se parece a 3/2.",
          "hint": "Cada semitono multiplica por 2<sup>1/12</sup>. Para 7 semitonos: 440 × 2<sup>7/12</sup>.",
          "solution": "<p>La5 = 880 Hz (el doble); La3 = 220 Hz (la mitad). Mi5 = 440 × 2<sup>7/12</sup> ≈ 440 × 1,4983 = <strong>659,26 Hz</strong>. El cociente es 1,4983 frente a 1,5 exacto de la quinta pura: la quinta temperada es apenas 2 cents más estrecha.</p>"
        },
        {
          "title": "Reconocer armónicos",
          "prompt": "¿Cuáles son los tres armónicos que generan la octava, la quinta justa y la tercera mayor sobre la fundamental? Escribe sus relaciones de frecuencia con la fundamental.",
          "hint": "Mira la tabla de la serie armónica.",
          "solution": "<p>Octava: 2.º armónico, relación <strong>2:1</strong>. Quinta justa: 3.º armónico, relación <strong>3:1</strong> con la fundamental (o 3:2 respecto de la octava). Tercera mayor: 5.º armónico, relación <strong>5:1</strong> (5:4 respecto de la doble octava).</p>"
        },
        {
          "title": "Enarmonía con función",
          "prompt": "En Do mayor, ¿por qué está mal escribir un acorde de dominante de Re menor con Re♭ en lugar de Do♯? Relaciónalo con la enarmonía.",
          "hint": "Piensa qué función cumple la nota dentro del acorde y hacia dónde resuelve.",
          "solution": "<p>La dominante de Re menor es La mayor (La–Do♯–Mi). El Do♯ es la <strong>sensible</strong> de Re menor y debe ascender por semitono a Re. Un Re♭ descendería por tendencia natural hacia Do; además, La–Re♭–Mi no se lee como tríada por terceras. Aunque suenan igual, no son equivalentes en el sistema tonal.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué intervalo aporta el tercer armónico respecto de la fundamental?",
          "options": [
            "La octava",
            "La quinta justa",
            "La tercera mayor",
            "La séptima menor"
          ],
          "answer": 1,
          "explain": "El 3.º armónico vibra tres veces más rápido que la fundamental: su relación 3:1 produce la quinta justa (y su octava, 3:2)."
        },
        {
          "q": "¿Cuál es la consecuencia principal del temperamento igual?",
          "options": [
            "Que las terceras mayores quedan acústicamente puras",
            "Que se puede tocar en cualquier tonalidad sin reafinar",
            "Que desaparecen los semitonos",
            "Que la octava deja de ser consonante"
          ],
          "answer": 1,
          "explain": "Al repartir la octava en doce semitonos iguales todas las tonalidades quedan igualmente afinadas; a cambio, los intervalos no son puros salvo la octava."
        },
        {
          "q": "Según Violeta Lárez, ¿cuál de estos NO es un rasgo del sistema tonal?",
          "options": [
            "Construcción de acordes por superposición de terceras",
            "Funcionalidad de los acordes",
            "Igualdad jerárquica de las doce clases de altura",
            "Dependencia de todos los acordes respecto de la tónica"
          ],
          "answer": 2,
          "explain": "La igualdad de las doce alturas es propia del atonalismo y del dodecafonismo. En el sistema tonal los acordes se jerarquizan en funciones alrededor de la tónica."
        }
      ],
      "takeaways": [
        "La <strong>serie armónica</strong> (2:1, 3:1, 5:1) hace consonantes la octava, la quinta y la tercera mayor, y sugiere la tríada mayor.",
        "El <strong>temperamento igual</strong> divide la octava en doce semitonos iguales y permite modular a cualquier tonalidad.",
        "La <strong>enarmonía</strong> iguala el sonido (Do♯ = Re♭), pero la función tonal distingue su escritura y su resolución.",
        "El sistema tonal se apoya en tres pilares: acordes por terceras, funciones (T, S, D) y un centro tonal."
      ]
    },
    {
      "id": "m0l2",
      "title": "Escalas y tonalidad: el mapa de los siete grados",
      "subtitle": "Escala mayor, menores y cromática; grados, modo y centro tonal. La escala es el mapa; la tonalidad, el territorio.",
      "minutes": 26,
      "level": 1,
      "sources": [
        "Piston, caps. 1 y 5",
        "Armonía I, cap. 1"
      ],
      "objectives": [
        "Construir escalas mayores y menores (natural, armónica y melódica) a partir de la distribución de tonos y semitonos.",
        "Nombrar los siete grados de la escala y su función.",
        "Distinguir tonalidad de modo, y relativa de homónima.",
        "Reconocer por qué la armonía inicial usa la escala mayor natural y la menor armónica."
      ],
      "intro": "Una escala es mucho más que una lista de notas: es un mapa de tensiones. Cada grado ocupa una posición y tiende a moverse hacia otro (la sensible hacia la tónica, la séptima de la subdominante hacia la dominante, etc.). Entender esa jerarquía es la mitad de la armonía; la otra mitad es saber cómo suenan juntas las notas de ese mapa.",
      "sections": [
        {
          "type": "text",
          "h": "Tono, semitono y las tres escalas básicas",
          "html": "<p>La <strong>escala mayor natural</strong> ordena siete sonidos con la fórmula <strong>T–T–s–T–T–T–s</strong> (tono–tono–semitono–tono–tono–tono–semitono). Empezando en Do y usando solo teclas blancas: Do–Re–Mi–Fa–Sol–La–Si–Do. El semitono se sitúa entre el III–IV y el VII–I grado.</p><p>La <strong>escala menor natural</strong> (eólica) usa la fórmula <strong>T–s–T–T–s–T–T</strong>: La–Si–Do–Re–Mi–Fa–Sol–La. Tiene tres notas distintas respecto de la mayor homónima: III, VI y VII. En armonía tonal clásica se prefiere la <strong>escala menor armónica</strong>, que eleva el VII grado a sensible (Sol♯ en La menor): <strong>T–s–T–T–s–3s–s</strong>. Así se obtiene una dominante mayor (Mi–Sol♯–Si) capaz de resolver con fuerza en la tónica.</p><p>La <strong>escala menor melódica</strong> eleva también el VI grado al ascender (La–Si–Do–Re–Mi–Fa♯–Sol♯–La) y a menudo se canta descendiendo como la natural. Lárez adopta esta forma ascendente con el nombre de <em>escala menor dórica</em> (cap. 10 de Armonía I); conviene no confundirla con el modo dórico medieval, que tiene 6ª mayor y 7ª menor.</p>"
        },
        {
          "type": "example",
          "n": "2",
          "title": "Do mayor frente a La menor armónica",
          "staff": {
            "clef": "treble",
            "events": [
              {
                "n": [
                  "C4"
                ],
                "l": "I",
                "s": "Do"
              },
              {
                "n": [
                  "D4"
                ],
                "l": "II",
                "s": "Re"
              },
              {
                "n": [
                  "E4"
                ],
                "l": "III",
                "s": "Mi"
              },
              {
                "n": [
                  "F4"
                ],
                "l": "IV",
                "s": "Fa"
              },
              {
                "n": [
                  "G4"
                ],
                "l": "V",
                "s": "Sol"
              },
              {
                "n": [
                  "A4"
                ],
                "l": "VI",
                "s": "La"
              },
              {
                "n": [
                  "B4"
                ],
                "l": "VII",
                "s": "Si"
              },
              {
                "n": [
                  "C5"
                ],
                "l": "I",
                "s": "Do"
              }
            ]
          },
          "caption": "<b>Do mayor.</b> Semitonos entre III–IV (Mi–Fa) y VII–I (Si–Do). La sensible (Si) está a un semitono de la tónica (Do)."
        },
        {
          "type": "example",
          "n": "3",
          "title": "La menor armónica: la sensible que falta en la menor natural",
          "staff": {
            "clef": "treble",
            "events": [
              {
                "n": [
                  "A4"
                ],
                "l": "I",
                "s": "La"
              },
              {
                "n": [
                  "B4"
                ],
                "l": "II",
                "s": "Si"
              },
              {
                "n": [
                  "C5"
                ],
                "l": "III",
                "s": "Do"
              },
              {
                "n": [
                  "D5"
                ],
                "l": "IV",
                "s": "Re"
              },
              {
                "n": [
                  "E5"
                ],
                "l": "V",
                "s": "Mi"
              },
              {
                "n": [
                  "F5"
                ],
                "l": "VI",
                "s": "Fa"
              },
              {
                "n": [
                  "G#5"
                ],
                "l": "VII♯",
                "s": "Sol♯"
              },
              {
                "n": [
                  "A5"
                ],
                "l": "I",
                "s": "La"
              }
            ],
            "aria": "Escala de La menor armónica"
          },
          "caption": "<b>La menor armónica.</b> El Sol♯ es la sensible: atrae hacia La. Entre Fa y Sol♯ aparece una <em>segunda aumentada</em> (3 semitonos) que habrá que tratar con cuidado al melodizar."
        },
        {
          "type": "text",
          "h": "Los grados y sus nombres",
          "html": "<p>Cada nota de la escala recibe un nombre según su posición. Aprenderlos te permitirá leer los análisis sin vacilar:</p><table class=\"tbl\" style=\"margin:10px 0\"><thead><tr><th>Grado</th><th>Nombre</th><th>Papel</th></tr></thead><tbody><tr><td>I</td><td>Tónica</td><td>Centro de reposo; da nombre a la tonalidad.</td></tr><tr><td>II</td><td>Supertónica</td><td>Vecina de la tónica; base del II grado (sustituto de la subdominante).</td></tr><tr><td>III</td><td>Mediante (modal)</td><td>Define el modo (mayor o menor); tercera de la tónica.</td></tr><tr><td>IV</td><td>Subdominante</td><td>Quinta descendente de la tónica; prepara la dominante.</td></tr><tr><td>V</td><td>Dominante</td><td>Quinta ascendente de la tónica; contiene la sensible.</td></tr><tr><td>VI</td><td>Submediante (modal)</td><td>Tercera de la subdominante; relativa menor en modo mayor.</td></tr><tr><td>VII</td><td>Sensible / Supratónica</td><td>A un semitono de la tónica (sensible) o a un tono (supratónica en menor natural).</td></tr></tbody></table>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Tonalidad no es lo mismo que modo",
          "html": "<p>El <strong>modo</strong> es la organización de tonos y semitonos (mayor o menor). La <strong>tonalidad</strong> es el centro tonal concreto: Do mayor y La menor son tonalidades distintas, aunque compartan las mismas notas. Dos tonalidades con las mismas notas y distinto centro son <strong>relativas</strong> (Do mayor / La menor); dos tonalidades con el mismo centro y distinto modo son <strong>homónimas</strong> (Do mayor / Do menor).</p>"
        },
        {
          "type": "text",
          "h": "Escala cromática y alteraciones",
          "html": "<p>La <strong>escala cromática</strong> reúne los doce semitonos de la octava. Las alteraciones (<strong>♯</strong> sube un semitono, <strong>♭</strong> lo baja, <strong>♮</strong> anula) permiten escribir cualquier escala desde cualquier tónica. Una regla práctica: cada escala diatónica usa <strong>una letra distinta por grado</strong> (Do–Re–Mi–Fa–Sol–La–Si), con los sostenidos o bemoles necesarios. Por eso Fa♯ mayor se escribe con Fa♯, Sol♯, La♯… y no como Sol♭, La♭, Si♭… aunque suenen igual.</p>"
        },
        {
          "type": "widget",
          "widget": "explorador",
          "props": {
            "root": 0,
            "kind": "scale:menorArmonica"
          },
          "title": "Cambia la escala y la tónica: escucha y compara"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Piston, cap. 1:</strong> escalas diatónicas, mayor y menores (natural, armónica, melódica), cromática. <strong>Piston, cap. 5:</strong> tonalidad y modalidad. <strong>Armonía I, cap. 1:</strong> el curso inicial se limita a la escala mayor natural y a la menor armónica porque esta última proporciona la sensible necesaria para una dominante mayor en modo menor. <strong>Armonía I, cap. 10:</strong> mayor armónica, menor dórica y menor eólica.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Construir Mi mayor y Si♭ menor armónica",
          "prompt": "Escribe las dos escalas con su armadura y todas sus alteraciones. Señala los semitonos entre grados consecutivos.",
          "hint": "Mi mayor tiene 4 sostenidos (Fa♯, Do♯, Sol♯, Re♯). Si♭ menor tiene 5 bemoles (Si♭, Mi♭, La♭, Re♭, Sol♭) y, como armónica, eleva el VII grado: La natural.",
          "solution": "<p><strong>Mi mayor:</strong> Mi–Fa♯–Sol♯–La–Si–Do♯–Re♯–Mi. Pasos: Mi–Fa♯ (T), Fa♯–Sol♯ (T), <strong>Sol♯–La (s)</strong>, La–Si (T), Si–Do♯ (T), Do♯–Re♯ (T), <strong>Re♯–Mi (s)</strong>. Los semitonos están entre III–IV y VII–I.</p><p><strong>Si♭ menor armónica:</strong> Si♭–Do–Re♭–Mi♭–Fa–Sol♭–La♮–Si♭. Semitonos: Do–Re♭ y La♮–Si♭; entre Sol♭ y La♮ hay segunda aumentada (3 semitonos).</p>"
        },
        {
          "title": "Relativas y homónimas",
          "prompt": "Indica la relativa menor de Mi♭ mayor y la homónima menor de La mayor. ¿Qué armadura comparte cada pareja?",
          "hint": "La relativa menor está una tercera menor descendente por debajo de la tónica mayor.",
          "solution": "<p>Relativa menor de Mi♭ mayor: <strong>Do menor</strong> (3 bemoles: Si♭, Mi♭, La♭). Homónima menor de La mayor: <strong>La menor</strong> (sin alteraciones; La mayor tiene 3 sostenidos, Fa♯, Do♯, Sol♯: las armaduras de dos tonalidades homónimas difieren en tres alteraciones).</p>"
        },
        {
          "title": "Sensible o supratónica",
          "prompt": "En La menor natural, Si es supratónica; en La menor armónica, ¿qué es? ¿Y en Sol mayor?",
          "hint": "Sensible = a un semitono de la tónica.",
          "solution": "<p>En La menor armónica, Si sigue siendo <strong>supratónica</strong> (está a un tono de La; la sensible es Sol♯). En Sol mayor, el VII grado es Fa♯, que está a un semitono de Sol: es la <strong>sensible</strong>.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué fórmula de tonos y semitonos corresponde a la escala menor armónica?",
          "options": [
            "T–T–s–T–T–T–s",
            "T–s–T–T–s–T–T",
            "T–s–T–T–s–3s–s",
            "T–T–s–T–s–3s–s"
          ],
          "answer": 2,
          "explain": "La menor armónica es igual a la menor natural salvo el VII grado elevado: entre VI y VII queda una segunda aumentada (3 semitonos) y entre VII y I, un semitono."
        },
        {
          "q": "Do mayor y La menor son tonalidades…",
          "options": [
            "Homónimas",
            "Relativas",
            "Enarmónicas",
            "Modales"
          ],
          "answer": 1,
          "explain": "Comparten la misma armadura (ninguna alteración) pero tienen distinta tónica: son relativas. Homónimas serían Do mayor y Do menor."
        },
        {
          "q": "¿Por qué Lárez adopta la escala menor armónica como punto de partida en modo menor?",
          "options": [
            "Porque no tiene alteraciones",
            "Porque su VII grado elevado genera una dominante mayor con sensible",
            "Porque evita la segunda aumentada",
            "Porque sus tríadas son todas menores"
          ],
          "answer": 1,
          "explain": "La sensible (VII♯) convierte el acorde de V grado en mayor y le da la atracción hacia la tónica propia de la función dominante."
        }
      ],
      "takeaways": [
        "La escala mayor es <strong>T–T–s–T–T–T–s</strong>; la menor natural, <strong>T–s–T–T–s–T–T</strong>; la menor armónica eleva el VII grado.",
        "Los grados <strong>I, IV y V</strong> son las funciones principales; <strong>III, VI y VII</strong> definen el modo.",
        "La <strong>menor armónica</strong> es la base del modo menor tonal porque proporciona la sensible y una dominante mayor.",
        "Relativas comparten armadura; homónimas comparten tónica y cambian el modo."
      ]
    },
    {
      "id": "m0l3",
      "title": "Intervalos: la distancia que crea tensión",
      "subtitle": "Número, calidad, inversión y carácter de los intervalos, con el tritono como eje de la tensión tonal.",
      "minutes": 28,
      "level": 1,
      "sources": [
        "Piston, cap. 1",
        "Contrapunto para Hoy, Parte I, cap. II (consonancias)"
      ],
      "objectives": [
        "Identificar cualquier intervalo por su número y su calidad.",
        "Calcular intervalos por encima y por debajo de una nota, respetando la ortografía.",
        "Invertir intervalos y reconocer sus equivalentes enarmónicos.",
        "Clasificar intervalos como consonancias perfectas, imperfectas o disonancias, y explicar el tritono."
      ],
      "intro": "Si la escala es el mapa, los intervalos son las distancias entre sus puntos. Toda la armonía puede describirse en términos interválicos: una tríada es dos terceras superpuestas, un acorde de dominante debe su tensión a un tritono, una sexta aumentada es una disonancia que se abre en octava. Piston comienza su tratado precisamente aquí.",
      "sections": [
        {
          "type": "text",
          "h": "Número y calidad",
          "html": "<p>Para nombrar un intervalo se cuentan primero las <strong>letras</strong> que abarca, contando las dos notas: Do–Mi son tres letras (Do, Re, Mi) → es una <strong>tercera</strong>. Después se mira cuántos semitonos hay para determinar su <strong>calidad</strong>. Una segunda, tercera, sexta o séptima puede ser mayor, menor, aumentada o disminuida; una cuarta, quinta u octava son justas, aumentadas o disminuidas.</p><table class=\"tbl\" style=\"margin:10px 0\"><thead><tr><th>Semitonos</th><th>Nombre</th><th>Ejemplo desde Do</th><th>Carácter tonal</th></tr></thead><tbody><tr><td>0</td><td>Unísono justo</td><td>Do–Do</td><td>Consonancia perfecta</td></tr><tr><td>1</td><td>2ª menor</td><td>Do–Re♭</td><td>Disonancia</td></tr><tr><td>2</td><td>2ª mayor</td><td>Do–Re</td><td>Disonancia</td></tr><tr><td>3</td><td>3ª menor / 2ª aumentada</td><td>Do–Mi♭ / Do–Re♯</td><td>Consonancia imperfecta / disonancia</td></tr><tr><td>4</td><td>3ª mayor</td><td>Do–Mi</td><td>Consonancia imperfecta</td></tr><tr><td>5</td><td>4ª justa</td><td>Do–Fa</td><td>Consonancia perfecta</td></tr><tr><td>6</td><td>Tritono: 4ª aumentada / 5ª disminuida</td><td>Do–Fa♯ / Do–Sol♭</td><td>Disonancia</td></tr><tr><td>7</td><td>5ª justa</td><td>Do–Sol</td><td>Consonancia perfecta</td></tr><tr><td>8</td><td>6ª menor</td><td>Do–La♭</td><td>Consonancia imperfecta</td></tr><tr><td>9</td><td>6ª mayor</td><td>Do–La</td><td>Consonancia imperfecta</td></tr><tr><td>10</td><td>7ª menor</td><td>Do–Si♭</td><td>Disonancia</td></tr><tr><td>11</td><td>7ª mayor</td><td>Do–Si</td><td>Disonancia</td></tr><tr><td>12</td><td>8ª justa</td><td>Do–Do</td><td>Consonancia perfecta</td></tr></tbody></table>"
        },
        {
          "type": "note",
          "tone": "ojo",
          "title": "La ortografía importa",
          "html": "<p>Do–Re♯ y Do–Mi♭ suenan igual (3 semitonos) pero <strong>no son el mismo intervalo</strong>: el primero es una segunda aumentada y el segundo una tercera menor. Para escribir bien un intervalo, primero se fija la letra (el número) y luego la alteración. En una escala menor armónica, por ejemplo, Fa–Sol♯ es una segunda aumentada, no una tercera menor.</p>"
        },
        {
          "type": "text",
          "h": "Inversión y enarmonía",
          "html": "<p>Invertir un intervalo es trasladar la nota grave una octava hacia arriba (o la aguda, hacia abajo). El número se convierte en su complemento a 9 (2ª→7ª, 3ª→6ª, 4ª→5ª, 8ª→1ª) y la calidad cambia así: <strong>mayor ⇄ menor</strong>, <strong>aumentado ⇄ disminuido</strong>, <strong>justo ⇄ justo</strong>. La cuarta aumentada y la quinta disminuida son enarmónicas y, además, inversas entre sí: ambas son el tritono.</p><p>Algunos ejemplos: Do–Mi (3ª mayor) se invierte en Mi–Do (6ª menor); Do–Fa (4ª justa) en Fa–Do (5ª justa); Do–Si♭ (7ª menor) en Si♭–Do (2ª mayor).</p>"
        },
        {
          "type": "example",
          "n": "4",
          "title": "Tres intervalos desde Do: consonancia, tensión y séptima",
          "staff": {
            "clef": "treble",
            "events": [
              {
                "n": [
                  "C4",
                  "E4"
                ],
                "l": "3ª mayor",
                "s": "4 semitonos"
              },
              {
                "n": [
                  "C4",
                  "F#4"
                ],
                "l": "4ª aumentada",
                "s": "tritono"
              },
              {
                "n": [
                  "C4",
                  "Bb4"
                ],
                "l": "7ª menor",
                "s": "10 semitonos"
              }
            ]
          },
          "caption": "<b>Do–Mi</b> es una consonancia imperfecta y estable. <b>Do–Fa♯</b> es el tritono: inestable, simétrico, pide resolver. <b>Do–Si♭</b> es una disonancia que desciende con facilidad hacia La (como la séptima de Do7 hacia Mi en Fa mayor)."
        },
        {
          "type": "text",
          "h": "El tritono: tres tonos que lo cambian todo",
          "html": "<p>El tritono abarca exactamente tres tonos (6 semitonos) y divide la octava en dos mitades iguales. Por eso se oye igual al invertirse y genera ambigüedad: Do–Fa♯ puede ser una cuarta aumentada que resuelve «hacia fuera» en Sol–Sol (6ª mayor → 8ª) o una quinta disminuida que resuelve «hacia dentro» en Mi–Mi♭. En el acorde de séptima de dominante (Sol–Si–Re–Fa) el tritono está entre Si y Fa: la sensible sube a Do y la séptima baja a Mi. Todo el impulso de la cadencia perfecta nace de ese intervalo.</p>"
        },
        {
          "type": "widget",
          "widget": "intervalos",
          "props": {
            "base": "C4",
            "interval": "3M"
          },
          "title": "Laboratorio de intervalos: mide, invierte y escucha"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Piston, cap. 1:</strong> intervalos medidos por escalas, armónicos y melódicos, número y calidad. <strong>Contrapunto para Hoy, Parte I, cap. II:</strong> Astor define la consonancia como el intervalo armónico que no requiere preparación ni resolución, y reserva para las consonancias perfectas (5ª, 8ª, unísono) e imperfectas (3ª, 6ª) un trato diferenciado.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Inversiones",
          "prompt": "Invierte los siguientes intervalos y escribe su nombre: (a) Re–Fa♯; (b) Mi♭–Si♮; (c) Sol–Do♯; (d) Fa–Re♭.",
          "hint": "Número complementario a 9; mayor⇄menor, aumentado⇄disminuido, justo⇄justo.",
          "solution": "<p>(a) Re–Fa♯ es 3ª mayor → <strong>Fa♯–Re</strong>: 6ª menor. (b) Mi♭–Si♮ es 5ª aumentada (8 semitonos: Mi♭–Si♭ sería justa; Si natural la amplía) → <strong>Si–Mi♭</strong>: 4ª disminuida. (c) Sol–Do♯ es 4ª aumentada → <strong>Do♯–Sol</strong>: 5ª disminuida. (d) Fa–Re♭ es 6ª menor → <strong>Re♭–Fa</strong>: 3ª mayor.</p>"
        },
        {
          "title": "Construir hacia abajo",
          "prompt": "Escribe la nota que queda una 6ª menor por debajo de La4 y una 3ª mayor por debajo de Fa4. Indica el número de semitonos.",
          "hint": "Cuenta las letras descendiendo: desde La, una 6ª menor baja hasta Do.",
          "solution": "<p>6ª menor por debajo de La4: <strong>Do♯4</strong> (Do♯–La = 8 semitonos; una 6ª menor). 3ª mayor por debajo de Fa4: <strong>Re♭4</strong>.</p>"
        },
        {
          "title": "Consonancia en estilo modal",
          "prompt": "Según Astor, ¿cuáles de estos intervalos se usan como consonancias en el modelo 1:1 y cuáles no? 3ª menor, 4ª justa, 4ª aumentada, 5ª justa, 6ª mayor, 8ª justa. Justifica.",
          "hint": "La 4ª justa es disonante cuando suena contra el bajo.",
          "solution": "<p>Consonantes: <strong>3ª menor, 5ª justa, 6ª mayor, 8ª justa</strong>. La <strong>4ª aumentada</strong> es disonante (tritono). La <strong>4ª justa</strong> no se considera consonancia armónica a dos voces cuando suena con el bajo: en el contrapunto de especies solo se admite como intervalo consonante la 4ª cuando es parte de un acorde de 6/4 (en tres o más voces), no como intervalo armónico aislado.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Cómo se llama el intervalo Do–Re♯?",
          "options": [
            "3ª menor",
            "2ª aumentada",
            "3ª mayor",
            "2ª menor"
          ],
          "answer": 1,
          "explain": "Do–Re son dos letras consecutivas: es una segunda. Do–Re♯ tiene 3 semitonos, uno más que la 2ª mayor (Do–Re, 2 semitonos): es una 2ª aumentada. Suena igual que una 3ª menor, pero su ortografía es distinta."
        },
        {
          "q": "La inversión de una 6ª mayor es…",
          "options": [
            "Una 3ª mayor",
            "Una 3ª menor",
            "Una 6ª menor",
            "Una 2ª mayor"
          ],
          "answer": 1,
          "explain": "Complemento a 9: 9 − 6 = 3. La calidad se invierte: mayor → menor. Por eso Do–La (6ª mayor) se invierte en La–Do (3ª menor)."
        },
        {
          "q": "¿Entre qué dos notas del acorde Sol–Si–Re–Fa se forma el tritono responsable de su tensión?",
          "options": [
            "Sol y Re",
            "Si y Fa",
            "Sol y Fa",
            "Re y Fa"
          ],
          "answer": 1,
          "explain": "Si–Fa es una quinta disminuida (4ª aumentada invertida): 6 semitonos. La sensible (Si) sube a Do y la séptima (Fa) baja a Mi al resolver en Do mayor."
        }
      ],
      "takeaways": [
        "El nombre de un intervalo combina un <strong>número</strong> (letras que abarca) y una <strong>calidad</strong> (semitonos).",
        "Invertir un intervalo suma 9 en el número e intercambia mayor/menor y aumentado/disminuido.",
        "El <strong>tritono</strong> (4ª aumentada = 5ª disminuida) es la disonancia simétrica que motoriza la cadencia.",
        "En el contrapunto modal son consonancias la 3ª, la 6ª, la 5ª y la 8ª; la 4ª no se usa como consonancia armónica a dos voces."
      ]
    },
    {
      "id": "m0l4",
      "title": "Tríadas y cifrados: cómo nombrar los acordes",
      "subtitle": "Cuatro cualidades de tríada, sus inversiones y tres maneras de escribir un mismo acorde: americana, funcional y bajo cifrado.",
      "minutes": 30,
      "level": 1,
      "sources": [
        "Armonía I, caps. 2 y 6",
        "Piston, caps. 2 y 6"
      ],
      "objectives": [
        "Construir tríadas mayores, menores, disminuidas y aumentadas sobre cualquier nota.",
        "Distinguir estado fundamental, primera y segunda inversión por la nota del bajo.",
        "Leer y escribir el cifrado americano, el cifrado funcional de Lárez y el bajo cifrado.",
        "Reconocer auditivamente las cuatro cualidades de tríada."
      ],
      "intro": "La tríada es el acorde más sencillo y el ladrillo de toda la armonía tonal. Se forma superponiendo dos terceras: una fundamental, una tercera y una quinta. Según cómo sean esas terceras, obtenemos cuatro cualidades. Y según cuál de las tres notas quede en el bajo, tres estados distintos. Dominar esto es imprescindible para leer cualquier análisis.",
      "sections": [
        {
          "type": "text",
          "h": "Construcción por terceras: las cuatro cualidades",
          "html": "<p>Una <strong>tríada</strong> consta de tres sonidos de distinto nombre: fundamental (1), tercera (3) y quinta (5). Las terceras pueden ser mayores (4 semitonos) o menores (3 semitonos), y la quinta resulta de sumarlas:</p><table class=\"tbl\" style=\"margin:10px 0\"><thead><tr><th>Cualidad</th><th>Fórmula</th><th>Semitonos (F–3ª–5ª)</th><th>Ejemplo desde Do</th><th>Carácter</th></tr></thead><tbody><tr><td>Mayor</td><td>3ª M + 3ª m</td><td>4 + 7</td><td>Do–Mi–Sol</td><td>Estable, luminosa; tónica mayor y dominante</td></tr><tr><td>Menor</td><td>3ª m + 3ª M</td><td>3 + 7</td><td>Do–Mi♭–Sol</td><td>Estable, oscura; tónica menor y subdominante</td></tr><tr><td>Disminuida</td><td>3ª m + 3ª m</td><td>3 + 6</td><td>Do–Mi♭–Sol♭</td><td>Inestable; VII grado y II grado de la menor armónica</td></tr><tr><td>Aumentada</td><td>3ª M + 3ª M</td><td>4 + 8</td><td>Do–Mi–Sol♯</td><td>Tensa, ambigua; III grado en menor armónica</td></tr></tbody></table>"
        },
        {
          "type": "example",
          "n": "5",
          "title": "Las cuatro tríadas sobre Do",
          "staff": {
            "clef": "treble",
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4"
                ],
                "l": "Mayor",
                "s": "Do–Mi–Sol"
              },
              {
                "n": [
                  "C4",
                  "Eb4",
                  "G4"
                ],
                "l": "Menor",
                "s": "Do–Mi♭–Sol"
              },
              {
                "n": [
                  "C4",
                  "Eb4",
                  "Gb4"
                ],
                "l": "Disminuida",
                "s": "Do–Mi♭–Sol♭"
              },
              {
                "n": [
                  "C4",
                  "E4",
                  "G#4"
                ],
                "l": "Aumentada",
                "s": "Do–Mi–Sol♯"
              }
            ]
          },
          "caption": "<b>Escucha la diferencia.</b> La mayor y la menor difieren solo en la tercera (Mi / Mi♭). La disminuida estrecha la quinta (Sol♭), la aumentada la ensancha (Sol♯)."
        },
        {
          "type": "text",
          "h": "Estado fundamental e inversiones",
          "html": "<p>La <strong>fundamental</strong> es la nota que da nombre al acorde y organiza su significado, esté o no en el bajo. Si la fundamental está en el bajo, el acorde está en <strong>estado fundamental</strong>; si en el bajo está la tercera, en <strong>primera inversión</strong> (acorde de <em>sexta</em>, 6); si está la quinta, en <strong>segunda inversión</strong> (acorde de <em>cuarta y sexta</em>, 6/4).</p><p>Como decía Schoenberg y recuerda Lárez, el significado estructural del acorde depende de su fundamental: colocar la tercera o la quinta en el bajo aporta sobre todo variedad melódica a esa «segunda melodía» que es el bajo.</p>"
        },
        {
          "type": "example",
          "n": "6",
          "title": "Do mayor: fundamental y sus dos inversiones",
          "staff": {
            "clef": "treble",
            "events": [
              {
                "n": [
                  "C4",
                  "E4",
                  "G4"
                ],
                "l": "T",
                "s": "5/3 · Do"
              },
              {
                "n": [
                  "E4",
                  "G4",
                  "C5"
                ],
                "l": "T6",
                "s": "6 · Mi en el bajo"
              },
              {
                "n": [
                  "G4",
                  "C5",
                  "E5"
                ],
                "l": "T 6/4",
                "s": "6/4 · Sol en el bajo"
              }
            ]
          },
          "caption": "<b>Mismo acorde, tres sonoridades.</b> La fundamental sigue siendo Do, pero cada inversión cambia la nota del bajo y el peso del acorde: el 6/4 es inestable y necesita preparación y resolución."
        },
        {
          "type": "text",
          "h": "Tres cifrados para el mismo acorde",
          "html": "<p>A lo largo del curso verás tres sistemas. No compiten: cada uno responde a una pregunta distinta.</p><div class=\"table-wrap\"><table class=\"tbl\"><thead><tr><th>Acorde (en Do mayor)</th><th>Americano: ¿qué notas?</th><th>Funcional (Lárez): ¿qué función?</th><th>Bajo cifrado: ¿qué intervalos sobre el bajo?</th></tr></thead><tbody><tr><td>Do mayor, fundamental</td><td><code>C</code></td><td><span class=\"fn\">T</span></td><td><code>5/3</code> (se abrevia 3)</td></tr><tr><td>Do mayor, 1.ª inv.</td><td><code>C/E</code></td><td><span class=\"fn\">T</span> con 3 en el bajo</td><td><code>6</code> o <code>6/3</code></td></tr><tr><td>Do mayor, 2.ª inv.</td><td><code>C/G</code></td><td><span class=\"fn\">T</span> en 6/4</td><td><code>6/4</code></td></tr><tr><td>Re menor, fundamental</td><td><code>Dm</code></td><td><span class=\"fn\">SII</span> (substituto de S)</td><td><code>5/3</code></td></tr><tr><td>Sol séptima, 1.ª inv.</td><td><code>G7/B</code></td><td><span class=\"fn\">D7</span> en 6/5</td><td><code>6/5</code></td></tr><tr><td>Sol séptima, 3.ª inv.</td><td><code>G7/F</code></td><td><span class=\"fn\">D7</span> en 2</td><td><code>2</code> (o 4/2)</td></tr></tbody></table></div><p>El <strong>cifrado americano</strong> nace de la práctica del jazz: letra de la fundamental y sufijos (<code>m</code>, <code>dim</code>, <code>aug</code>, <code>7</code>, <code>maj7</code>…). El <strong>cifrado funcional</strong> de Lárez, que usaremos en armonía, indica la función (mayúscula o minúscula) y el grado; el <strong>bajo cifrado</strong>, típico del barroco, describe los intervalos sobre el bajo. En los tres casos la nota del bajo y el contexto determinan la lectura.</p>"
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Cómo saber si una tríada está bien escrita",
          "html": "<p>Comprueba siempre tres cosas: (1) las notas se superponen por terceras de letras distintas (Do–Mi–Sol, no Do–Fa♭–Sol); (2) las alteraciones producen exactamente la calidad buscada; (3) si te dan el nombre del acorde, la nota del bajo coincide con el estado indicado.</p>"
        },
        {
          "type": "widget",
          "widget": "constructor",
          "props": {
            "root": 0,
            "quality": "maj",
            "inversion": 0
          },
          "title": "Constructor de acordes: cambia la calidad y el estado"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Armonía I, cap. 2:</strong> definición de tríada, tríadas armónicas y funciones; <strong>cap. 6:</strong> primera y segunda inversión, cifrados 6 y 6/4. <strong>Piston, cap. 2:</strong> las tríadas y sus cualidades; <strong>cap. 6:</strong> la primera inversión y el bajo cifrado.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Construir las cuatro cualidades",
          "prompt": "Escribe las cuatro tríadas sobre Re4 (mayor, menor, disminuida y aumentada) con sus notas y su cifrado americano.",
          "hint": "Mayor: 4 y 7 semitonos sobre la fundamental; menor: 3 y 7; disminuida: 3 y 6; aumentada: 4 y 8.",
          "solution": "<p><strong>Re mayor:</strong> Re–Fa♯–La (<code>D</code>). <strong>Re menor:</strong> Re–Fa–La (<code>Dm</code>). <strong>Re disminuida:</strong> Re–Fa–La♭ (<code>Ddim</code> o <code>D°</code>). <strong>Re aumentada:</strong> Re–Fa♯–La♯ (<code>Daug</code> o <code>D+</code>).</p>"
        },
        {
          "title": "Identificar inversiones y funciones",
          "prompt": "En Do mayor, escribe las notas de estos acordes y di su estado: (a) Sol–Si–Re; (b) La–Do–Fa; (c) Si–Re–Sol; (d) Fa–La–Do. ¿Con qué función funcional se asocia cada uno?",
          "hint": "El bajo indica el estado; la fundamental se busca por terceras.",
          "solution": "<p>(a) Sol–Si–Re: Sol mayor, fundamental, <span class=\"fn\">D</span>. (b) La–Do–Fa: Fa mayor con La en el bajo (3ª), <strong>1.ª inversión</strong> de Fa (Fa–La–Do): <span class=\"fn\">S</span> en 6. (c) Si–Re–Sol: Sol mayor con Si en el bajo (3ª), <strong>1.ª inversión</strong> de Sol: <span class=\"fn\">D</span> en 6. (d) Fa–La–Do: Fa mayor, fundamental: <span class=\"fn\">S</span>.</p>"
        },
        {
          "title": "Del cifrado americano al funcional",
          "prompt": "En La menor armónica, ¿qué acordes son <code>Am</code>, <code>Dm</code>, <code>E</code> y <code>G#dim</code>? ¿Qué función cumple cada uno?",
          "hint": "La menor armónica: La–Si–Do–Re–Mi–Fa–Sol♯.",
          "solution": "<p><code>Am</code> = La–Do–Mi: <span class=\"fn\">t</span> (tónica menor). <code>Dm</code> = Re–Fa–La: <span class=\"fn\">s</span> (subdominante menor, IV grado). <code>E</code> = Mi–Sol♯–Si: <span class=\"fn\">D</span> (dominante mayor, V grado con sensible). <code>G#dim</code> = Sol♯–Si–Re: <span class=\"fn\">DVII</span> o dominante sin fundamental; tercera duplicada en primera inversión.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Qué tríada se forma superponiendo una 3ª menor y luego una 3ª mayor?",
          "options": [
            "Mayor (Do–Mi–Sol)",
            "Menor (Do–Mi♭–Sol)",
            "Disminuida (Do–Mi♭–Sol♭)",
            "Aumentada (Do–Mi–Sol♯)"
          ],
          "answer": 1,
          "explain": "3ª menor (3 semitonos) + 3ª mayor sobre la anterior completan una quinta justa (7 semitonos): es la tríada menor."
        },
        {
          "q": "El acorde Mi–Sol–Do es…",
          "options": [
            "Do mayor en estado fundamental",
            "Do mayor en primera inversión",
            "Do mayor en segunda inversión",
            "Mi menor"
          ],
          "answer": 1,
          "explain": "Sus notas se ordenan por terceras como Do–Mi–Sol. Como el bajo es Mi (la tercera), se trata de la primera inversión de Do mayor, cifrada 6 (o T6)."
        },
        {
          "q": "En el bajo cifrado, ¿qué indica el cifrado 6/4?",
          "options": [
            "Un acorde con sexta y cuarta añadidas a la fundamental",
            "La segunda inversión de una tríada: sobre el bajo hay una cuarta y una sexta",
            "Un acorde en primera inversión",
            "Un acorde de séptima en tercera inversión"
          ],
          "answer": 1,
          "explain": "El bajo cifrado describe intervalos sobre la nota grave. Si sobre el bajo hay una 4ª y una 6ª, la tríada tiene la quinta en el bajo: segunda inversión (por ejemplo Sol–Do–Mi = Do en 6/4)."
        }
      ],
      "takeaways": [
        "Las cuatro tríadas se distinguen por sus terceras: <strong>M (4+3), m (3+4), d (3+3), A (4+4)</strong> semitonos.",
        "El <strong>estado</strong> depende de la nota del bajo: fundamental (5/3), 1.ª inversión (6), 2.ª inversión (6/4).",
        "El cifrado <strong>americano</strong> nombra notas, el <strong>funcional</strong> nombra funciones y el <strong>bajo cifrado</strong> nombra intervalos sobre el bajo.",
        "La fundamental no cambia aunque cambie el bajo: el 6/4 sigue siendo la misma tríada."
      ]
    },
    {
      "id": "m0l5",
      "title": "Ritmo, compás y métrica: el esqueleto temporal",
      "subtitle": "Pulso, acento, compás simple y compuesto, figuras y silencios, síncopa, contratiempo, anacrusa y polirritmia.",
      "minutes": 28,
      "level": 1,
      "sources": [
        "Piston, Armonía (capítulos sobre ritmo y métrica)",
        "Lárez, Armonía I (lectura rítmica y figuras)",
        "Rimsky-Korsakov, Tratado práctico de armonía (ritmo y compás)"
      ],
      "objectives": [
        "Distinguir pulso, acento, tempo y compás.",
        "Reconocer compases simples y compuestos y sus fórmulas más usuales.",
        "Leer figuras, silencios, puntillos, ligaduras y tresillos.",
        "Identificar síncopa, contratiempo, anacrusa y hemiola en un ejemplo."
      ],
      "intro": "La armonía vive en el tiempo. Antes de enlazar acordes hay que entender cómo se organiza el pulso, cómo se agrupa en compases y cómo las figuras y los silencios crean movimiento. Esta lección añade el esqueleto rítmico que necesitan todas las siguientes.",
      "sections": [
        {
          "type": "text",
          "h": "Pulso, acento y compás",
          "html": "<p>El <strong>pulso</strong> es la pulsación regular que percibimos al escuchar música; el <strong>acento</strong> es la mayor intensidad que destaca algunos pulsos sobre otros. Cuando los acentos se repiten con regularidad aparece el <strong>compás</strong>: una unidad de tiempo dividida en tiempos fuertes y débiles.</p><ul><li><strong>Compás binario</strong>: dos tiempos (2/4, 2/2). Ejemplo típico: marcha.</li><li><strong>Compás ternario</strong>: tres tiempos (3/4, 3/8). Ejemplo típico: vals, sarabanda.</li><li><strong>Compás cuaternario</strong>: cuatro tiempos (4/4, 2/2). Es el más habitual en la música clásica y popular.</li><li><strong>Compases compuestos</strong>: cada tiempo se subdivide en tres (6/8, 9/8, 12/8). Por ejemplo, 6/8 tiene dos tiempos de negra con puntillo.</li></ul><p>El <strong>tempo</strong> indica la velocidad (Largo, Adagio, Andante, Moderato, Allegro, Presto; también en negras por minuto). La <strong>anacrusa</strong> es el comienzo en tiempo débil antes del primer compás completo.</p>"
        },
        {
          "type": "text",
          "h": "Figuras, silencios y puntillos",
          "html": "<p>Las figuras indican la duración de los sonidos. Tomando la negra como unidad (1 tiempo en 4/4):</p><ul><li><strong>Redonda</strong> = 4 negras; <strong>blanca</strong> = 2; <strong>negra</strong> = 1; <strong>corchea</strong> = 0,5; <strong>semicorchea</strong> = 0,25; <strong>fusa</strong> = 0,125.</li><li>El <strong>puntillo</strong> añade la mitad del valor: blanca con puntillo = 3 negras; negra con puntillo = 1,5; corchea con puntillo = 0,75.</li><li>La <strong>ligadura</strong> une dos notas del mismo sonido: sus duraciones se suman y la segunda no se ataca.</li><li>El <strong>tresillo</strong> divide un valor en tres partes iguales (tres corcheas en el tiempo de dos).</li><li>Los <strong>silencios</strong> tienen la misma duración que la figura correspondiente y son parte esencial de la frase musical.</li></ul>"
        },
        {
          "type": "text",
          "h": "Síncopa, contratiempo y polirritmia",
          "html": "<p><strong>Síncopa</strong>: un sonido que comienza en tiempo débil y se prolonga sobre el tiempo fuerte (por ejemplo, una corchea ligada a una negra que atraviesa el pulso). <strong>Contratiempo</strong>: acento o ataque en la parte débil del tiempo, después del pulso. <strong>Hemiola</strong>: superposición de dos agrupaciones ternarias (3/4) con tres binarias (6/8) o viceversa.</p><p>La <strong>polirritmia</strong> combina subdivisiones distintas simultáneas, como 3 contra 2 (<strong>3:2</strong>): tres notas iguales en el tiempo de dos. En la música venezolana y latinoamericana la relación 3:2 y los desplazamientos entre 3/4 y 6/8 son constantes (joropo, merengue, gaita, son, huapango).</p>"
        },
        {
          "type": "table",
          "head": [
            "Compás",
            "Subdivisión",
            "Tiempo característico",
            "Ejemplos y carácter"
          ],
          "rows": [
            [
              "<strong>2/4</strong>",
              "Binaria: 2 tiempos de negra",
              "Fuerte–débil",
              "Marcha, habanera, pasodoble"
            ],
            [
              "<strong>3/4</strong>",
              "Binaria: 3 tiempos de negra",
              "Fuerte–débil–débil",
              "Vals, minueto, sarabanda, joropo"
            ],
            [
              "<strong>4/4</strong>",
              "Binaria: 4 tiempos de negra",
              "Fuerte–débil–medio–débil",
              "Música común, balada, himno"
            ],
            [
              "<strong>6/8</strong>",
              "Ternaria: 2 tiempos de negra con puntillo",
              "Fuerte–débil (subdividido en 3)",
              "Gaita, huapango, chacarera, siciliana"
            ],
            [
              "<strong>12/8</strong>",
              "Ternaria: 4 tiempos de negra con puntillo",
              "Como 4/4 pero ternario",
              "Balada lenta, blues lento, barcarola"
            ],
            [
              "<strong>5/8 o 7/8</strong>",
              "Mixta: grupos de 2+3 o 2+2+3",
              "Acentos irregulares",
              "Música folclórica, Balkanes, jazz moderno"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Célula rítmica en 4/4 con acento desplazado",
          "staff": {
            "clef": "treble",
            "time": [
              4,
              4
            ],
            "key": 0,
            "barLabels": [
              "1"
            ],
            "events": [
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
                  "C5"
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
                  "C5"
                ],
                "d": 1
              }
            ]
          },
          "caption": "Un compás de 4/4 con una figura sincopada: las corcheas entre los tiempos 2 y 3 desplazan el acento natural del compás. Sirve para practicar la lectura rítmica y para acompañar melodías de joropo, merengue o jazz. Observa que la altura se mantiene: lo que cambia es el ritmo."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "El ritmo también es forma",
          "html": "<p>Muchos motivos se reconocen por su <strong>ritmo</strong> aunque cambien las alturas. Un mismo intervalo con distinto ritmo produce otro carácter. Por eso, al componer o analizar, separa siempre los tres planos: <strong>alturas, duraciones y acentos</strong>.</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Piston, Armonía:</strong> ritmo, métrica y estructura rítmica de la frase. <strong>Lárez, Armonía I:</strong> lectura de figuras y compases. <strong>Rimsky-Korsakov:</strong> el ritmo armónico y melódico en la práctica. <strong>Kühn:</strong> el movimiento como elemento de la forma.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Clasifica los compases",
          "prompt": "Indica cuántos tiempos tiene cada compás y si es simple o compuesto: 2/4, 3/4, 4/4, 6/8, 9/8.",
          "hint": "En los simples el numerador indica tiempos; en los compuestos el numerador se divide entre 3 (6/8 = 2 tiempos; 9/8 = 3 tiempos).",
          "solution": "<p><strong>2/4</strong>: 2 tiempos, simple. <strong>3/4</strong>: 3 tiempos, simple. <strong>4/4</strong>: 4 tiempos, simple. <strong>6/8</strong>: 2 tiempos compuestos (cada uno con puntillo). <strong>9/8</strong>: 3 tiempos compuestos.</p>"
        },
        {
          "title": "Completa el compás",
          "prompt": "Escribe en tu cuaderno una fórmula rítmica en 4/4 que sume exactamente 4 negras e incluya al menos una síncopa o contratiempo.",
          "hint": "Suma duraciones: negra = 1; corchea = 0,5; blanca = 2. Puedes usar dos corcheas ligadas o una corchea en parte débil seguida de una nota más larga.",
          "solution": "<p>Una solución posible: <strong>negra – corchea – corchea – corchea – corchea – negra</strong> (1 + 0,5 + 0,5 + 0,5 + 0,5 + 1 = 4). El grupo de corcheas desplaza el acento del tercer tiempo y crea síncopa. Otra opción: silencio de corchea + corchea + negra + corchea + corchea + blanca (0,5 + 0,5 + 1 + 0,5 + 0,5 + 2 = 4), con ataque a contratiempo.</p>"
        },
        {
          "title": "Escucha el compás",
          "prompt": "Un vals, una marcha y una gaita zuliana: ¿qué compás asocias a cada uno y por qué?",
          "hint": "Vals: 3/4; marcha: 2/4 o 4/4; gaita: 6/8 (o 12/8) con subdivisión ternaria.",
          "solution": "<p><strong>Vals</strong>: 3/4, con tres tiempos y acento en el primero. <strong>Marcha</strong>: 2/4 o 4/4, con pulso regular y acentos binarios. <strong>Gaita</strong>: 6/8 (a menudo con sensación de 12/8), dos tiempos con subdivisión ternaria por compás; su acompañamiento de furro y tambora insiste en la subdivisión ternaria.</p>"
        }
      ],
      "quiz": [
        {
          "q": "¿Cuántos tiempos tiene un compás de 6/8?",
          "options": [
            "6 tiempos simples",
            "2 tiempos compuestos",
            "3 tiempos simples",
            "4 tiempos compuestos"
          ],
          "answer": 1,
          "explain": "En 6/8 hay dos tiempos compuestos, cada uno con una negra con puntillo (subdividida en tres corcheas)."
        },
        {
          "q": "La síncopa se produce cuando…",
          "options": [
            "un sonido empieza en tiempo fuerte y se prolonga",
            "un sonido empieza en tiempo débil o parte débil y se prolonga sobre el fuerte",
            "hay dos notas iguales seguidas",
            "el silencio ocupa todo el compás"
          ],
          "answer": 1,
          "explain": "La síncopa desplaza el acento natural: comienza en una posición débil y se prolonga hacia la fuerte."
        },
        {
          "q": "La relación 3:2 significa…",
          "options": [
            "tres notas en el tiempo de dos",
            "dos notas en el tiempo de tres",
            "tres compases de dos tiempos",
            "un intervalo de quinta"
          ],
          "answer": 0,
          "explain": "3:2 es una polirritmia: tres subdivisiones iguales en el espacio de dos."
        }
      ],
      "takeaways": [
        "Pulso, acento y compás organizan el tiempo musical.",
        "Compases simples: binarios, ternarios o cuaternarios; compuestos: los tiempos se subdividen en tres.",
        "El puntillo, la ligadura y el tresillo modifican las duraciones; los silencios son parte del ritmo.",
        "La síncopa, el contratiempo y la hemiola desplazan los acentos naturales.",
        "La relación 3:2 y los desplazamientos 3/4–6/8 son esenciales en la música venezolana y latinoamericana."
      ]
    },
    {
      "id": "m0l6",
      "title": "Lectura, enarmonía y oído: reconocer intervalos y acordes",
      "subtitle": "Claves de sol y fa, armaduras, enarmonía, ortografía, intervalos y reconocimiento auditivo de tríadas y séptimas.",
      "minutes": 28,
      "level": 1,
      "sources": [
        "Piston, Armonía (capítulos sobre intervalos, escalas y acordes)",
        "Lárez, Armonía I (caps. 1–2 y 6)",
        "Kühn, Tratado de la forma musical (armonía implícita)"
      ],
      "objectives": [
        "Leer notas en clave de sol y de fa, incluidas las líneas adicionales.",
        "Relacionar armaduras, círculo de quintas y tonalidades relativas.",
        "Explicar la enarmonía y escribir correctamente intervalos y acordes según el contexto tonal.",
        "Reconocer de oído y de vista intervalos, tríadas y acordes de séptima."
      ],
      "intro": "Saber leer y reconocer es tan importante como saber construir. Esta lección convierte las nociones de la lección 4 en herramientas de lectura y audición: claves, armaduras, enarmonía, inversión de intervalos y reconocimiento de acordes. Los ejemplos se escriben en gran pentagrama (clave de sol y clave de fa) para leer ambas manos a la vez.",
      "sections": [
        {
          "type": "text",
          "h": "Claves, pentagrama y armaduras",
          "html": "<p>El pentagrama tiene cinco líneas y cuatro espacios. La <strong>clave</strong> fija el nombre de las líneas: en clave de <strong>sol</strong>, la segunda línea desde abajo es Sol4; en clave de <strong>fa</strong>, la segunda línea desde arriba es Fa3. Las notas fuera del pentagrama usan <strong>líneas adicionales</strong> (por ejemplo, Do central en clave de sol es una línea adicional inferior; en clave de fa, una línea adicional superior).</p><p>La <strong>armadura</strong> (sostenidos o bemoles al comienzo del pentagrama) indica las notas alteradas de la tonalidad. El <strong>círculo de quintas</strong> ordena las tonalidades: cada paso ascendente añade un sostenido (o quita un bemol); cada paso descendente añade un bemol. Cada tonalidad mayor tiene una <strong>relativa menor</strong> que comparte armadura (Do mayor / La menor; Sol mayor / Mi menor; Fa mayor / Re menor…).</p>"
        },
        {
          "type": "text",
          "h": "Enarmonía y ortografía",
          "html": "<p>Dos notas <strong>enarmónicas</strong> suenan igual pero se escriben distinto: Fa♯ = Sol♭, Do♯ = Re♭, Mi♯ = Fa. La elección no es arbitraria: depende de la <strong>función tonal</strong> y de la dirección del movimiento. En Re mayor escribimos Fa♯ (sensible que asciende a Sol); en La♭ mayor, Sol♭ (cuarta que desciende a Fa).</p><p>La <strong>inversión de un intervalo</strong> completa la octava: 2ª↔7ª, 3ª↔6ª, 4ª↔5ª; los intervalos mayores se vuelven menores, los menores mayores, y los justos permanecen justos. El tritono (4ª aumentada = 5ª disminuida) sigue siendo tritono. Invertir ayuda a reconocer intervalos amplios cantando su complemento.</p>"
        },
        {
          "type": "text",
          "h": "Reconocer intervalos y acordes",
          "html": "<p>Un intervalo se define por su <strong>cantidad</strong> (segunda, tercera…) y su <strong>calidad</strong> (mayor, menor, justo, aumentado, disminuido). El oído reconoce primero la distancia y luego la calidad: una 2ª menor (1 semitono) es más tensa que una 3ª mayor (4 semitonos).</p><p>Las <strong>tríadas</strong> se clasifican por sus terceras: mayor (M3 + m3), menor (m3 + M3), disminuida (m3 + m3), aumentada (M3 + M3). Los <strong>acordes de séptima</strong> añaden una cuarta nota (séptima mayor, menor, disminuida). Para reconocerlos de oído: canta la nota fundamental y escucha la 3ª (mayor/menor), la 5ª (justa/disminuida/aumentada) y la 7ª (mayor/menor).</p>"
        },
        {
          "type": "table",
          "head": [
            "Intervalo",
            "Semitonos",
            "Inversión",
            "Ejemplo desde Do"
          ],
          "rows": [
            [
              "<strong>2ª menor</strong>",
              "1",
              "7ª mayor",
              "Do–Re♭"
            ],
            [
              "<strong>2ª mayor</strong>",
              "2",
              "7ª menor",
              "Do–Re"
            ],
            [
              "<strong>3ª menor</strong>",
              "3",
              "6ª mayor",
              "Do–Mi♭"
            ],
            [
              "<strong>3ª mayor</strong>",
              "4",
              "6ª menor",
              "Do–Mi"
            ],
            [
              "<strong>4ª justa</strong>",
              "5",
              "5ª justa",
              "Do–Fa"
            ],
            [
              "<strong>4ª aumentada / 5ª disminuida</strong>",
              "6",
              "5ª disminuida / 4ª aumentada",
              "Do–Fa♯ / Do–Sol♭"
            ],
            [
              "<strong>5ª justa</strong>",
              "7",
              "4ª justa",
              "Do–Sol"
            ],
            [
              "<strong>6ª menor / 6ª mayor</strong>",
              "8 / 9",
              "3ª mayor / 3ª menor",
              "Do–La♭ / Do–La"
            ],
            [
              "<strong>7ª menor / 7ª mayor</strong>",
              "10 / 11",
              "2ª mayor / 2ª menor",
              "Do–Si♭ / Do–Si"
            ]
          ]
        },
        {
          "type": "example",
          "n": "1",
          "title": "Leer en gran pentagrama: Do mayor, La menor, Fa mayor y Sol7",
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
                "l": "Do mayor",
                "s": "Do3–Sol3–Mi4–Do5"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "La menor",
                "s": "La2–Mi3–Do4–La4"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Fa mayor",
                "s": "Fa3–La3–Do4–Fa4"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Sol7",
                "s": "Sol2–Si3–Re4–Fa4"
              }
            ]
          },
          "caption": "Lectura en gran pentagrama: las notas inferiores a Do central se leen en clave de fa (segunda línea desde arriba = Fa3) y las superiores en clave de sol (segunda línea desde abajo = Sol4). Observa la calidad de cada acorde: Do mayor (M), La menor (m), Fa mayor (M), Sol7 (séptima de dominante)."
        },
        {
          "type": "note",
          "tone": "clave",
          "title": "Ortografía con sentido",
          "html": "<p>Escribir Fa♯ en lugar de Sol♭ puede cambiar el análisis que se desprende de la partitura. Pregunta siempre: <strong>¿hacia dónde va la nota?</strong> Si asciende a Sol, es Fa♯ (sensible); si desciende a Fa, es Sol♭ (cuarta descendente).</p>"
        },
        {
          "type": "note",
          "tone": "fuente",
          "title": "En las fuentes",
          "html": "<p><strong>Lárez, Armonía I, caps. 1–2 y 6:</strong> escalas, intervalos, tríadas y cifrado. <strong>Piston, Armonía:</strong> escritura correcta de intervalos y acordes. <strong>Kühn:</strong> la armonía implícita en la melodía y su reconocimiento auditivo.</p>"
        }
      ],
      "exercises": [
        {
          "title": "Enarmonía y función",
          "prompt": "Escribe la nota enarmónicamente correcta según el contexto: (a) la sensible que asciende a Sol en Re mayor; (b) la cuarta que desciende a Fa en La♭ mayor; (c) la séptima de Do7 que baja a Mi en Do mayor.",
          "hint": "(a) Fa♯; (b) Sol♭; (c) Si♭.",
          "solution": "<p>(a) La sensible de Sol mayor/Re mayor es <strong>Fa♯</strong> (asciende a Sol). (b) La cuarta de La♭ es <strong>Sol♭</strong> (desciende a Fa). (c) La séptima de Do7 es <strong>Si♭</strong> (desciende a Mi).</p>"
        },
        {
          "title": "Invierte intervalos",
          "prompt": "Invierte: (a) 3ª mayor; (b) 6ª menor; (c) 4ª aumentada; (d) 7ª menor.",
          "hint": "Al invertir, la suma de números es 9; mayor↔menor; justo↔justo; aumentado↔disminuido.",
          "solution": "<p>(a) 3ª mayor → <strong>6ª menor</strong>. (b) 6ª menor → <strong>3ª mayor</strong>. (c) 4ª aumentada → <strong>5ª disminuida</strong>. (d) 7ª menor → <strong>2ª mayor</strong>.</p>"
        },
        {
          "title": "Lee e identifica en el pentagrama",
          "prompt": "En el gran pentagrama aparecen cuatro acordes. Escribe las notas que suenan (de grave a agudo) y la calidad de cada acorde.",
          "hint": "El bajo en clave de fa y las voces superiores en clave de sol; identifica tercera y quinta para la calidad.",
          "solution": "<p><strong>1.</strong> Do3–Sol3–Mi4–Do5: Do mayor. <strong>2.</strong> La2–Mi3–Do4–La4: La menor. <strong>3.</strong> Fa3–La3–Do4–Fa4: Fa mayor. <strong>4.</strong> Sol2–Si3–Re4–Fa4: Sol7 (dominante).</p>",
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
                "l": "1"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "2"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "3"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "4"
              }
            ]
          },
          "givenLabel": "Cuatro acordes para leer",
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
                "l": "Do mayor",
                "s": "M"
              },
              {
                "n": [
                  "A2",
                  "E3",
                  "C4",
                  "A4"
                ],
                "l": "La menor",
                "s": "m"
              },
              {
                "n": [
                  "F3",
                  "A3",
                  "C4",
                  "F4"
                ],
                "l": "Fa mayor",
                "s": "M"
              },
              {
                "n": [
                  "G2",
                  "B3",
                  "D4",
                  "F4"
                ],
                "l": "Sol7",
                "s": "V7"
              }
            ]
          },
          "solutionLabel": "Lectura y calidad de los acordes"
        }
      ],
      "quiz": [
        {
          "q": "La clave de fa fija como referencia la nota…",
          "options": [
            "Fa3 en la segunda línea desde arriba",
            "Sol4 en la segunda línea desde abajo",
            "Do4 en la línea central",
            "La3 en la primera línea"
          ],
          "answer": 0,
          "explain": "En clave de fa, la segunda línea desde arriba es Fa3."
        },
        {
          "q": "La inversión de una 6ª mayor es…",
          "options": [
            "una 3ª mayor",
            "una 3ª menor",
            "una 6ª menor",
            "una 2ª mayor"
          ],
          "answer": 1,
          "explain": "La inversión de una 6ª mayor es una 3ª menor (6+3=9; mayor↔menor)."
        },
        {
          "q": "Do♯ y Re♭ son…",
          "options": [
            "dos notas distintas en altura",
            "enarmónicas: suenan igual en temperamento igual",
            "un intervalo de segunda mayor",
            "la misma nota escrita correctamente en cualquier contexto"
          ],
          "answer": 1,
          "explain": "Son enarmónicas: misma altura en el temperamento igual, pero se escriben según su función tonal."
        }
      ],
      "takeaways": [
        "Las claves de sol y fa sitúan las notas en el pentagrama; las líneas adicionales amplían el registro.",
        "La armadura y el círculo de quintas relacionan tonalidades y relativas menores.",
        "La enarmonía exige elegir la ortografía según la función y la dirección de la nota.",
        "Los intervalos se reconocen por cantidad y calidad; su inversión completa la octava.",
        "Tríadas y séptimas se clasifican por sus terceras y se reconocen de oído por sus intervalos."
      ]
    }
  ]
}
  );
})();
