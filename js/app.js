/* ==========================================================================
   Ruta Armónica · Aplicación principal
   Router por hash, vistas, progreso (localStorage), evaluaciones y buscador.
   ========================================================================== */
(function () {
  "use strict";
  const T = window.Theory, S = window.Sound, esc = T.esc;
  const MODULES = window.COURSE_MODULES || [];
  const GLOSARIO = window.GLOSARIO || [];
  const main = document.getElementById("main");
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ------------------------------------------------------------------ */
  /*  Índices                                                            */
  /* ------------------------------------------------------------------ */
  const ALL_LESSONS = [], LESSON_INDEX = {};
  MODULES.forEach((m, mi) => {
    m.index = mi;
    m.lessons.forEach((l, li) => {
      l.moduleId = m.id; l.module = m; l.num = li + 1; l.globalIndex = ALL_LESSONS.length;
      ALL_LESSONS.push(l); LESSON_INDEX[l.id] = l;
    });
  });
  const TOTAL_MINUTES = ALL_LESSONS.reduce((a, l) => a + (l.minutes || 25), 0);

  const TOOLS = [
    { id: "explorador", name: "Explorador de escalas y acordes", icon: "𝄞", desc: "Escucha y visualiza escalas, modos y acordes en el teclado y en el pentagrama.", w: "explorador", props: {} },
    { id: "constructor", name: "Constructor de acordes", icon: "♬", desc: "Forma cualquier acorde, cambia su estado (inversión) y observa qué nota queda en el bajo.", w: "constructor", props: {} },
    { id: "intervalos", name: "Laboratorio de intervalos", icon: "↔", desc: "Mide, escucha y compara intervalos: semitonos, carácter, inversión y tritono.", w: "intervalos", props: {} },
    { id: "circulo", name: "Círculo de quintas", icon: "◯", desc: "Explora las 12 tonalidades mayores, su relativa menor, su armadura y sus siete acordes diatónicos.", w: "circulo", props: {} },
    { id: "progresiones", name: "Progresiones funcionales", icon: "→", desc: "Escucha cadencias y giros característicos en modo mayor y menor, con su análisis funcional.", w: "progresiones", props: {} },
    { id: "entrenamiento", name: "Entrenador auditivo", icon: "♪", desc: "Reconoce de oído intervalos, cualidades de acordes y tipos de cadencia.", w: "entrenamiento", props: {} },
    { id: "especies", name: "Laboratorio de especies (1:1)", icon: "Ⅱ", desc: "Construye un contrapunto nota contra nota sobre un cantus firmus en modo dórico, míralo en el pentagrama rítmico y recibe correcciones automáticas.", w: "especies", props: {} },
    { id: "matriz", name: "Matriz dodecafónica", icon: "▦", desc: "Genera la matriz completa de formas P, I, R y RI de una serie de doce sonidos y escúchalas.", w: "matriz", props: {} },
    { id: "conjuntos", name: "Calculadora de conjuntos", icon: "∴", desc: "Obtén orden normal, forma prima y vector interválico de cualquier conjunto de clases de altura.", w: "conjuntos", props: {} },
    { id: "formas", name: "Explorador de formas musicales", icon: "▤", desc: "Compara esquemas formales (primario, binario, ternario, rondó, variaciones, fuga y sonata) y escúchalos con sus secciones iluminadas.", w: "formas", props: {} },
    { id: "orquesta", name: "Explorador de la orquesta", icon: "𝄢", desc: "Recorre las familias de la orquesta, la extensión y la transposición de cada instrumento y escucha su registro.", w: "orquesta", props: {} },
    { id: "contrapunto", name: "Taller de contrapunto (especies)", icon: "♯", desc: "Construye líneas de 1.ª, 2.ª y 3.ª especie sobre un cantus firmus en modo dórico, escúchalas y recibe correcciones automáticas.", w: "contrapunto", props: {} },
    { id: "fuga", name: "Práctica de fuga", icon: "§", desc: "Ocho preguntas al azar sobre sujeto, respuesta, contrasujeto, exposición, divertimentos, estrechos y pedal para dominar la fuga.", w: "fuga", props: {} },
    { id: "generos", name: "Práctica de géneros venezolanos y latinoamericanos", icon: "♫", desc: "Pon a prueba joropos, gaitas, carnaval, música no bailada y especies de América Latina con preguntas al azar.", w: "generos", props: {} },
    { id: "jazz", name: "Práctica de armonía del jazz", icon: "♭", desc: "Ocho preguntas al azar sobre funciones, tensiones, dominantes secundarias, SubV, intercambio modal, blues, voicings y resoluciones en el jazz.", w: "jazz", props: {} }
  ];

  const FUENTES = [
    {
      id: "armonia1", cls: "", kind: "Serie Teoría · 001", title: "Armonía I", author: "Violeta Lárez",
      meta: "UNEARTE · Caracas · 2010 · 106 pp. (PDF)", file: "Armonia-I.pdf",
      desc: "Curso inicial de armonía funcional tonal. Parte de la información preliminar (escalas, tríadas, funciones) y avanza hasta la séptima de dominante, sus inversiones y resoluciones, la dominante séptima sin fundamental y la desviación modulativa. Su rasgo distintivo es el uso de un cifrado funcional propio (T, S, D con mayúsculas y minúsculas según la modalidad) y una gran cantidad de ejercicios para escribir y tocar al piano.",
      note: "Aporta los cimientos metodológicos de los módulos 0 a 3: tríadas, enlace de acordes, inversiones, cadencias, notas extrañas, escalas variantes, D7 y desviación modulativa.",
      chapters: "16 capítulos", link: "#/ruta"
    },
    {
      id: "armonia2", cls: "v2", kind: "Serie Teoría · 002", title: "Armonía II", author: "Violeta Lárez",
      meta: "UNEARTE · Caracas · 2010 · 232 pp. (PDF)", file: "Armonia-II.pdf",
      desc: "Continuación del curso. Aborda las tríadas secundarias (II, III, VI y VII) en modo mayor y menor y su papel como sustitutos funcionales de T, S y D; las secuencias no modulantes y modulantes; las dominantes y subdominantes secundarias; las modificaciones cromáticas (napolitano, VI y III rebajados); los acordes de novena de dominante, la dominante novena sin fundamental, las tríadas con sexta añadida y los acordes de séptima y novena sobre todos los grados.",
      note: "Es la fuente principal de los módulos 4 y 5: tonalidad ensanchada, acordes extendidos y sus cifrados funcionales (SII, TVI, DIII, DVII, sII♭, D/9…).",
      chapters: "13 capítulos", link: "#/ruta"
    },
    {
      id: "contrapunto", cls: "v3", kind: "Serie Teoría · Contrapunto", title: "Contrapunto para Hoy", author: "Miguel Astor",
      meta: "UNEARTE · Caracas · 2013 · 458 pp. (PDF)", file: "Contrapunto-para-Hoy.pdf",
      desc: "Tratado completo de contrapunto en tres partes. La Parte I (modal) estudia la polifonía del siglo XVI tomando como modelo a Tomás Luis de Victoria: modos, reglas melódicas, consonancias 1:1, disonancias melódicas 2:1 y 4:1, retardos, estilo polifónico, contrapunto libre, imitado y composición de motete. La Parte II (tonal) toma a Bach como modelo: coral a cuatro voces, minueto, imitación a dos voces, contrapunto libre instrumental y escritura fugada. La Parte III (postonal) recorre Stravinski y Shostakóvich, el atonalismo y la teoría de conjuntos, el dodecafonismo, Bartók, Hindemith y Messiaen. Incluye una amplia antología de partituras.",
      note: "Es la columna vertebral de los módulos de contrapunto (8, 10, 11 y 13). Su método es inductivo: las reglas se derivan del examen de las obras y se admite la excepción cuando una necesidad musical la justifica.",
      chapters: "3 partes · 24 capítulos + antología", link: "#/ruta"
    },
    {
      id: "piston", cls: "v4", kind: "Armonía tonal", title: "Armonía", author: "Walter Piston",
      meta: "Edición en español · 263 pp. escaneadas (PDF) · Incluye apéndices", file: "armonc3ada-walter-piston.pdf",
      desc: "Manual de referencia de la armonía tonal en la práctica común. Sus 32 capítulos cubren desde los materiales de la música (escalas e intervalos) hasta el cromatismo extendido: conducción de voces, modo menor, bajo cifrado, melodía, notas extrañas, 6/4, cadencias, ritmo armónico, modulación, dominantes secundarias, resoluciones irregulares, textura, secuencia, séptima disminuida, acordes de novena, sexta napolitana, sextas aumentadas y otros acordes cromáticos; los capítulos 29 a 32 evalúan la práctica común y sus ampliaciones en el siglo XX.",
      note: "Aporta el marco conceptual y la terminología de análisis (grados romanos, textura, ritmo armónico, función de la frase, sextas aumentadas, acordes alterados) que complementa el cifrado funcional de Lárez. El PDF es un escaneo sin capa de texto: el índice se consultó directamente de las páginas escaneadas.",
      chapters: "32 capítulos · 2 partes", link: "#/ruta"
    },
    {
      id: "manual", cls: "v5", kind: "Contrapunto severo · Especies", title: "Manual de contrapunto severo", author: "Rafael Fernández de Larrinoa",
      meta: "2010 · 31 pp. (PDF) · Edición digital del autor", file: "manual-de-contrapunto-severo.pdf",
      desc: "Manual breve y preciso de contrapunto severo organizado según las cinco especies clásicas de Fux (redondas, blancas, negras, síncopas y contrapunto florido), con la polifonía vocal de Palestrina como estilo de referencia. Estudia las consonancias y disonancias (incluidas las condicionales), el registro y la distancia entre voces, las octavas y quintas paralelas, sucesivas e intermitentes, los cruzamientos, los saltos y su compensación, los saltos compuestos, la varietas, los modos naturales y transportados, la música ficta, las reglas de inicio y final, los criterios positivos de realización (movimiento contrario, clímax, gran salto), cada una de las cinco especies, la nota de paso, el floreo, la cambiata, los saltos en negras, los retardos 7–6, 4–3 y 2–3, las series de síncopas, las fórmulas rítmicas del contrapunto florido, las marchas de negras, el contrapunto libre e imitativo y las fórmulas cadenciales.",
      note: "Es la fuente del Módulo 9 («Taller de contrapunto severo»). Su enfoque complementa el Módulo 8 (Astor): frente a los modelos 1:1, 2:1, 4:1 y retardos, el Manual mantiene la organización en cinco especies y el estilo de Palestrina, y aporta una teoría muy detallada de las octavas y quintas intermitentes, los saltos compuestos y el contrapunto florido. El PDF no tiene capa de texto útil (su texto extraído está mal codificado): el contenido se transcribió mediante reconocimiento óptico de caracteres (OCR) de las páginas escaneadas.",
      chapters: "Introducción + 5 especies + contrapunto libre (pp. 1–31)", link: "#/ruta"
    },
    {
      id: "rimsky", cls: "v6", kind: "Armonía práctica · Escuela rusa", title: "Tratado práctico de armonía", author: "Nikolái Rimsky-Korsakov",
      meta: "Nueva edición corregida por Maximilian Steinberg · Trad. de Jacobo y Miguel Ficher · Ricordi · 152 pp. escaneadas (PDF)", file: "Tratado Practico de Armonia.pdf",
      desc: "Tratado clásico de la escuela rusa, organizado en cinco capítulos: nociones preliminares (movimiento de las voces, duplicación, disposición cerrada y abierta, posición melódica, enlace armónico y melódico, relaciones prohibidas); armonización con acordes de una misma tonalidad (enlaces de las tríadas principales, cadencias, semicadencia y frase, cuarta y sexta de paso, grados II, III, VI y VII, sucesiones y cadencias frigias, séptimas, novenas y corales); modulación (tonalidades vecinas, diatónica, desarrollada, inmediata y cromática, falsas relaciones, fórmulas para tonos lejanos y pedal); figuración melódica (notas de paso, auxiliares, retardos y su empleo en corales); y acordes alterados (falsas séptimas, napolitano, quinta rebajada, quinta aumentada, sextas aumentadas, enarmonía, modulaciones improvisas y sucesiones de engaño), con problemas, variaciones y preludios modulantes.",
      note: "Es la fuente del Módulo 6 («Armonía práctica»). Complementa los módulos 1 a 5 con la escuela práctica rusa: su manera de ordenar los enlaces, las sucesiones frigias, las cadenas de séptimas, las fórmulas de modulación y la figuración melódica. El PDF es un escaneo sin capa de texto: el contenido se trabajó mediante reconocimiento óptico (OCR) de las páginas.",
      chapters: "5 capítulos · problemas y apéndices", link: "#/ruta"
    },
    {
      id: "formas", cls: "v7", kind: "Formas musicales · Análisis", title: "Curso de formas musicales", author: "Joaquín Zamacois",
      meta: "Editorial Labor · Barcelona · 1959 · 47 pp. escaneadas (PDF)", file: "curso-de-formas-musicales-joaquin-zamacois.pdf",
      desc: "Curso de análisis formal del Conservatorio Superior Municipal de Música de Barcelona. Estudia la forma musical y sus elementos (tema, motivo y diseño; la frase y el ictus; estructuras binarias y ternarias; procesos tonal y modulante; simetría y asimetría; los pequeños tipos primario, binario y ternario); la fuga completa (sujeto, respuesta real y tonal, contrasujeto, entradas, episodios, estrechos, cadencias, plan formal, fuga escolástica, tipo francés, doble fuga y formas afines); la sonata clásica y sus tiempos (tiempo vivo inicial, tiempo lento, minué y scherzo, rondó y rondó-sonata, sonata posclásica y cíclica); el cuarteto, la sinfonía y el concierto; la obertura y el preludio; el poema sinfónico, el ballet y las ilustraciones musicales; y la música profana y dramática (cantata, oratorio, ópera y concertantes).",
      note: "Es la fuente de los Módulos 15 y 16. Aporta el vocabulario y los esquemas del análisis formal y completa el estudio de la frase del Módulo 2 y del contrapunto imitado de los módulos 10 y 11. El escaneo disponible comprende los capítulos I, II y V–VIII (los capítulos III, variación, y IV, suite, solo figuran en el índice; el nuevo escaneo completo de la carpeta «nuevo» está dañado, con páginas en blanco). El PDF es un escaneo sin capa de texto: el contenido se trabajó mediante OCR.",
      chapters: "Cap. I–II y V–VIII · apéndices", link: "#/ruta"
    },
    {
      id: "orquestacion", cls: "v8", kind: "Orquestación · Instrumentación", title: "Orquestación", author: "Walter Piston",
      meta: "Trad. de Ramón Barce, Llorenç Barber y Alicia Perris · Real Musical, Madrid · 488 pp. escaneadas (PDF)", file: "orquestacion-walter-piston-pdf.pdf",
      desc: "Tratado de orquestación en tres partes. La primera estudia los instrumentos de la orquesta y sus técnicas: cuerdas (violín, viola, violonchelo, contrabajo), maderas (flauta, oboe, clarinete, fagot y sus auxiliares), metales (trompa, trompeta, trombón, tuba), percusión, arpa e instrumentos de teclado. La segunda analiza la orquestación a través de siete tipos de textura (unísono orquestal; melodía con acompañamiento; melodía secundaria; escritura a varias voces; textura contrapuntística; acordes; textura compleja). La tercera propone problemas prácticos: orquestación de una melodía, fondo y acompañamiento, orquestación de acordes, voz principal y contrapunto.",
      note: "Es la fuente del Módulo 18. Aporta el conocimiento de los instrumentos, sus extensiones, transposiciones y recursos, y un método para analizar y practicar la orquestación. El prólogo de Ramón Barce sitúa la obra y recomienda escuchar música en vivo. El PDF es un escaneo sin capa de texto: el contenido se trabajó mediante OCR.",
      chapters: "3 partes · 29 capítulos", link: "#/ruta"
    },
    {
      id: "chopin", cls: "v12", kind: "Armonía · Análisis (en inglés)", title: "Harmony in Chopin", author: "David Damschroder",
      meta: "Cambridge University Press · 2012 · 313 pp. (PDF en inglés)", file: "pdf-harmony-in-chopinpdf_compress.pdf",
      desc: "Estudio de la armonía de Chopin en dos partes. La primera (caps. 1–3) expone el método y analiza las cuarenta y tres mazurcas publicadas por Chopin: los pilares de tónica (tonic pillars), las líneas de tercera, las trayectorias tonales entre pilares y los pilares irregulares como alternativas a la cadencia perfecta. La segunda (caps. 4–10) analiza obras maestras —el Estudio op. 10 n.º 12, el Nocturno op. 27 n.º 1, los Preludios op. 28 n.º 9, 4 y 22, el Preludio op. 45, la Balada op. 52 y la Barcarola op. 60— en diálogo con otros analistas (Phipps, Salzer, Lerdahl, Hood, Eigeldinger, Smith, Laufer, Rink). Combina el cifrado por grados con la conducción de voces schenkeriana e introduce conceptos como las colisiones y las armonías que emulan funciones.",
      note: "Es la fuente principal del Módulo 7 («Armonía tardorromántica y análisis en Chopin»). El PDF tiene capa de texto y está en inglés; los conceptos se han explicado en español. Complementa los módulos de armonía cromática y extendida y el análisis formal.",
      chapters: "2 partes · 10 capítulos", link: "#/ruta"
    },
    {
      id: "motte", cls: "v13", kind: "Armonía · Historia", title: "Armonía", author: "Diether de la Motte",
      meta: "Trad. de Luis Romano Haces · Idea Books, Barcelona, 1998 · 155 pp. escaneadas (PDF)", file: "pdf-armonia-diether-de-la-motte_compress.pdf",
      desc: "Recorrido histórico por la armonía a través de los compositores y de sus épocas: Lasso, Palestrina, Lechner y Cavalieri (hacia 1600); Bach, Händel, Vivaldi y Telemann; Haydn, Mozart y Beethoven; Schubert, Schumann, la ópera italiana, Wagner, Liszt y Debussy; y de Schönberg a la actualidad (Skriabin, Webern, Hindemith, Messiaen). No es un tratado de reglas atemporales: muestra cómo la práctica musical determina la teoría, con ejemplos analizados de cada época y un glosario de términos alemanes.",
      note: "Es la fuente del Módulo 7 («Armonía tardorromántica y análisis en Chopin»), junto con Damschroder. Aporta la correspondencia de tercera, las series de séptimas de libre función, la liberación de la tónica, las cadencias en espacio atónico, el acorde de Tristán, la tonalidad como recuerdo de Liszt y el slendro y los tonos enteros de Debussy. El PDF es un escaneo sin capa de texto: el contenido se trabajó mediante OCR.",
      chapters: "Recorrido histórico · de 1600 a la actualidad", link: "#/ruta"
    },
    {
      id: "kuhn", cls: "v9", kind: "Forma musical · Teoría e historia", title: "Tratado de la forma musical", author: "Clemens Kühn",
      meta: "Idea Books · edición española · 266 pp. escaneadas (PDF)", file: "pdf-kuhn-c-tratado-de-la-forma-musical-pdf_compress.pdf",
      desc: "Tratado que entiende la forma musical como proceso y no como esquema vacío. Organizado en capítulos temáticos: conformación y coherencia (repetición, variante, diversidad, contraste); movimiento (gregoriano, Ockeghem y Josquin, Monteverdi, Vivaldi y Bach con la Fortspinnung); equilibrio (organum, danza, período y frase, mezclas, forma Lied, agrupamiento); lógica (elaboración motívico-temática de Haydn y Beethoven, variación progresiva de Brahms a Schoenberg, construcción y expresividad en Lutosławski, Boulez y Ligeti); la herencia de lo vocal (sinfonía, sonata, concierto, ricercar, canzona, toccata); la reexposición (suite, aria da capo, concierto, rondó); la idea de lo cíclico (Lied y ciclo, misa, sinfonía y sonata, variación, suite); y los condicionantes de la libertad.",
      note: "Es la fuente principal del Módulo 14 («La forma musical: principios y análisis») y del capítulo de variación y suite del Módulo 16. El PDF tiene capa de texto. Aporta una visión histórica y conceptual que complementa el enfoque esquemático de Zamacois.",
      chapters: "10 capítulos (A–J)", link: "#/ruta"
    },
    {
      id: "plallacer", cls: "v10", kind: "Forma musical · Guía didáctica", title: "Guía analítica de formas musicales para estudiantes", author: "Francisco Llacer Pla",
      meta: "Conservatorio Superior de Música de Valencia · 158 pp. escaneadas (PDF)", file: "pdf-div-class-2qs3tf-truncatedtext-module-wrapper-fg1km9p-classtruncatedtext-module-lineclamped-85ulhh-style-max-lines5pla-llacer-guia-analitica-de-formas-musicales-p-div_compress.pdf",
      desc: "Guía práctica nacida de las clases de Formas Musicales del Conservatorio de Valencia. Procede por lecciones: definición de forma, células o motivos, semifrase, frase y período (formaciones binarias y ternarias, terminaciones masculinas y femeninas), cadencias y modulación, cantus popular y renacentista, cancionero, madrigal, fuga, canto gregoriano y misa, suite (allemande, courante, zarabanda, giga), rondó, minué y scherzo, variación, sonata, lied, formas menores románticas, sonata moderna, sinfonía, cuarteto y concierto, preludio, fantasía y poema sinfónico, ópera, oratorio, cantata y pasión, y música contemporánea (atonalismo, dodecafonismo, serialismo, música concreta, electrónica, aleatoria, abierta y nuevas grafías). Propone para cada lección el análisis de una obra, su audición y lectura simultánea y la escritura de un monódico breve.",
      note: "Complementa el Módulo 14 («La forma musical: principios y análisis») con un método de trabajo práctico para el aula. El PDF es un escaneo sin capa de texto: el contenido se trabajó mediante OCR.",
      chapters: "Lecciones 1–… y bibliografía", link: "#/ruta"
    },
    {
      id: "gedalge", cls: "v11", kind: "Contrapunto · Fuga", title: "Tratado de Fuga", author: "André Gedalge",
      meta: "Trad. de Alexandre Schnieper y Mercedes Zavala · Madrid, 1989 · 385 pp. escaneadas (PDF)", file: "pdf-tratado-de-fuga_compress.pdf",
      desc: "Tratado clásico de la fuga (1904) en catorce capítulos: definiciones y partes esenciales; el sujeto (ritmo, melodía, extensión, modalidad, tonalidad, cabeza del sujeto); la respuesta real y tonal, mutaciones, papel tonal de los grados y cuadros de respuestas; el contrasujeto (cualidades, mutación, entradas, retardos, construcción); la exposición; la contraexposición; el divertimento (temas, plan armónico y melódico, imitaciones, cánones, contrario, retrógrado, aumentación y disminución); los estrechos (canónicos, inversos, incompletos, libres y transformados); el pedal (de dominante, de tónica, doble, ornamentado); las modulaciones de la fuga; la construcción del estrecho; la composición musical de la fuga; el nuevo sujeto y las modificaciones del sujeto y la respuesta; y el orden y disposición del trabajo, con modelos de fugas completas y sujetos para tratar.",
      note: "Es la fuente del Módulo 12 («Taller de fuga: el método de Gedalge»), complementario del estudio de la fuga de Zamacois (Módulo 15). El PDF combina páginas con capa de texto y páginas escaneadas: se trabajó con extracción de texto y OCR.",
      chapters: "14 capítulos + sujetos de fuga", link: "#/ruta"
    },
    {
      id: "sch_fund", cls: "v15", kind: "Composición · Forma", title: "Fundamentos de la composición musical", author: "Arnold Schoenberg",
      meta: "Edición española · 131 pp. escaneadas (PDF)", file: "Schoenberg_Arnold_Fundamentos_de_la_composicion_musical.pdf",
      desc: "Obra póstoma de Schoenberg sobre la construcción de temas y formas. Estudia el fragmento fraseológico, el motivo (intervalos, ritmo y armonía implícita), el desarrollo a través de la variación, el enlace de los motivos, la construcción de temas simples (comienzo y terminación de la frase, el período y la oración: antecedente, consecuente, continuación), el acompañamiento, la transición, el tema con variaciones y las grandes formas.",
      note: "Aporta el marco conceptual del Módulo 14 («La forma musical: principios y análisis»), en especial el motivo, el fragmento fraseológico, la oración y el período. El PDF es un escaneo sin capa de texto: el contenido se trabajó mediante OCR.",
      chapters: "Partes I–III", link: "#/ruta"
    },
    {
      id: "sch_armonia", cls: "v14", kind: "Armonía · Cromatismo", title: "Tratado de armonía", author: "Arnold Schoenberg",
      meta: "Edición española · 266 pp. escaneadas (PDF)", file: "Schoenberg_Arnold_Tratado_de_armonia.pdf",
      desc: "El célebre Harmonielehre (1911) de Schoenberg: teoría de la armonía tonal desde el bajo cifrado y los acordes hasta el cromatismo, la modulación y la tonalidad suspendida; incluye la discusión de los acordes no funcionales, la conducción de voces y los fundamentos del pensamiento armónico que llevaron a la música atonal.",
      note: "Es la fuente del Tratado de armonía que se integra en el Módulo 7 (lección 6: tonalidad suspendida, acordes por cuartas y melodía de timbres) y en el Módulo 13 (lección 7: Schoenberg, tonalidad suspendida y emancipación de la disonancia). Aporta la escala cromática como fundamento de la tonalidad, los acordes errantes, las cuartas, los tonos enteros y los acordes de seis y más sonidos. El PDF es un escaneo sin capa de texto: el contenido se trabajó mediante OCR.",
      chapters: "Tratado completo", link: "#/ruta"
    },
    {
      id: "manifestaciones", cls: "v16", kind: "Música venezolana · Etnografía", title: "Manifestaciones profanas (Panorama de tradiciones musicales venezolanas)", author: "Katrin Lengwinat (ed.) · Sofía Barreto y otros",
      meta: "UNEARTE / Fundación Celarg · colección Francisco Curt Lange · 164 pp. (PDF con texto)", file: "manifestaciones_profanas.pdf",
      desc: "Panorama de las tradiciones musicales venezolanas profanas. Organiza las manifestaciones según su función: música utilitaria (cantos de trabajo, arrullos, cantos chamánicos, diversiones orientales, juegos infantiles); música para reforzar normas sociales (velorios de angelito, cantos para bendecir la comida); y música placentera bailada y no bailada (joropo llanero, oriental, central y guayanés; merengue y guasa; bambuco; gaita de furro; tambor veleño; La Llora; El Mono de Caicara; baile yonna; La Hamaca; Entierro de la Sardina; La Burriquita; parrandas; malagueña; danza zuliana; serenata). Cada estudio describe contexto, instrumentos, estructura y significado cultural.",
      note: "Es la fuente principal del Módulo 19 («Música venezolana y latinoamericana»). El PDF tiene capa de texto.",
      chapters: "Estudios por función y región", link: "#/ruta"
    },
    {
      id: "ensayos", cls: "v17", kind: "Música venezolana · Ensayos", title: "Ensayos sobre música venezolana", author: "Alirio Díaz",
      meta: "Monte Ávila Editores · 1980 / ed. ampliada 2023 · 324 pp. (PDF con texto)", file: "Ensayos-sobre-musica-venezolana.pdf",
      desc: "Diecinueve ensayos y apéndices del guitarrista caroreño Alirio Díaz sobre la música venezolana: pesquisa histórica sobre «El diablo suelto» (Heraclio Fernández); «Maricela» de Sebastián Díaz Peña; Adolfo Ernst, primer estudioso de los cantos populares; la música tradicional en Peonía; instrumentos nacionales; bandolín y bandola; la serenata caroreña; Antonio Lauro; Pedro Montesinos; Laudelino Mejías; vestigios artísticos de los siglos XVI y XVII (antigua cadencia, el cinco, temples del cuatro, discante, arpa, bandolas); Ramón de la Plaza; valses del pueblo venezolano; aguinaldos y otras melodías (armonizaciones de Vicente Emilio Sojo); y apéndices sobre el diablo suelto, orfeones estudiantiles, cantos carcelarios y melodías caroreñas.",
      note: "Es la fuente del Módulo 19 («Música venezolana y latinoamericana»), junto con Manifestaciones profanas y Gómez y Rodríguez. El PDF tiene capa de texto.",
      chapters: "19 capítulos + apéndices", link: "#/ruta"
    },
    {
      id: "gomez", cls: "v18", kind: "Música latinoamericana · Panorama", title: "Música latinoamericana y caribeña", author: "Zoila Gómez García y Victoria Eli Rodríguez",
      meta: "Editorial Pueblo y Educación · 1995 · 224 pp. escaneadas (PDF)", file: "pdf-div-class-2qs3tf-truncatedtext-module-wrapper-fg1km9p-classtruncatedtext-module-lineclamped-85ulhh-style-max-lines5gomez-y-rodriguez-musica-latinoamericana-y-caribena-1-p-div_compress.pdf",
      desc: "Panorama de la música latinoamericana y caribeña «desde el Río Bravo hasta la Patagonia». Estudia las culturas musicales autóctonas (Mesoamérica: olmecas, mayas, aztecas, escuelas y instrumentos; área andina: chavín, mochica, nazca, tiahuanaco, inca; antaras y otros instrumentos), la música colonial (catedrales, maestros de capilla, mestizaje, cofradías afrodescendientes), las especies y complejos genéricos con fichas descriptivas (país, uso, metro y ritmo, timbre, carácter, coreografía, estructura, contexto) —contradanza, son, guaracha, bolero, sanjuanito, bailecito, pericón, cueca, chacarera, zamba, tango, milonga, samba, choro, etc.— y la música de los siglos XIX y XX con sus principales autores.",
      note: "Es la fuente de las lecciones sobre México, Centroamérica, el Caribe y Sudamérica del Módulo 19. El PDF es un escaneo sin capa de texto: el contenido se trabajó mediante OCR.",
      chapters: "Culturas autóctonas · colonia · especies · siglos XIX–XX", link: "#/ruta"
    },
    {
      id: "caplin", cls: "v19", kind: "Forma clásica · Teoría de las funciones formales", title: "Classical Form: A Theory of Formal Functions for the Instrumental Music of Haydn, Mozart, and Beethoven", author: "William E. Caplin",
      meta: "Oxford University Press · 1998 · 320 pp. (PDF con capa de texto)", file: "pdf-musical-forms_compress.pdf",
      desc: "Teoría de las funciones formales aplicada a la música instrumental de Haydn, Mozart y Beethoven. Distingue función formal y estructura de agrupación; estudia las progresiones armónicas fundamentales (prolongación, progresión, progresión cadencial, cadencias y ritmo armónico); la frase sentencial (presentación y continuación), el período (antecedente y consecuente), los cuatro temas híbridos y los temas compuestos; el pequeño ternario y el pequeño binario; las técnicas de aflojamiento, el tema subordinado, la transición y la sección de cierre; el desarrollo (pre-core, core, retransición), la recapitulación y la coda; y las formas de movimiento completo: sonata, movimiento lento, ternario amplio, sonata sin desarrollo, variaciones, minueto/trío, rondó y concierto. Incluye más de doscientos ejemplos anotados de obras clásicas y un glosario de términos.",
      note: "Es la fuente principal del Módulo 17 («La forma clásica: teoría de las funciones formales») y nutre el Módulo 21 («Composición y arreglo musical»). El PDF es un escaneo con capa de texto y se estudió directamente; los ejemplos de la aplicación son esquemas didácticos propios.",
      chapters: "4 partes · 17 capítulos + glosario", link: "#/ruta"
    },
    {
      id: "berklee", cls: "v20", kind: "Armonía del jazz · Método Berklee", title: "The Berklee Book of Jazz Harmony", author: "Joe Mulholland y Tom Hojnacki",
      meta: "Berklee Press · 2013 · 260 pp. escaneadas (PDF)", file: "pdf-341184319-the-berklee-book-of-jazz-harmony_compress.pdf",
      desc: "Método de armonía del jazz de Berklee College of Music. Estudia la armonía mayor (funciones, séptimas, ciclos de fundamentales, ritmo armónico y tensiones); las escalas de acorde y las notas a evitar; las dominantes secundarias, extendidas y la progresión II–V; las dominantes sustitutas por tritono (SubV); la armonía menor con su escala compuesta; el intercambio modal; el blues y las rhythm changes; el acorde de séptima disminuida; la modulación; la armonía modal; las progresiones de estructura constante; los voicings (3, 4 y 5 voces, 4-way close, policordios, híbridos y cuartales); y las resoluciones engañosas y los dominantes sin función dominante. Incluye ejemplos de estándares y grabaciones del método.",
      note: "Es la fuente principal del Módulo 20 («Armonía del jazz: el método de Berklee») y nutre el Módulo 21 («Composición y arreglo musical»). El PDF es un escaneo sin capa de texto: su contenido se trabajó mediante OCR y se reorganizó didácticamente.",
      chapters: "11 capítulos + apéndices A–B", link: "#/ruta"
    },
    {
      id: "alchourron", cls: "v21", kind: "Composición y arreglo · Música popular", title: "Composición y arreglos de música popular", author: "Rodolfo Alchourrón",
      meta: "Ricordi Americana · 1991 · 106 pp. (edición consultada en línea; PDF local dañado)", file: "pdf-composicion-y-arreglos-de-musica-popular-rodolfo-alchourron_compress.pdf",
      desc: "Tratado de composición y arreglo de música popular en 29 lecciones y tres partes. El Curso básico trabaja armonía (sonido, intervalos armónicos, acordes, cifrado, centros y funciones tonales, seis tipos de acordes, agrupamientos, modulación, escalas y escalas-acordes), melodía (análisis melódico, dentro/fuera de la armonía, movimiento melódico, desarrollo motívico y elaboración melódica) y contrapunto. La Composición estudia la forma, la letra, la música para letra, la letra para melodía, la música para una letra y los detalles finales. Los Arreglos recorren la escritura a dos, tres, cuatro y cinco partes (bloque, cerrada, semiabierta, abierta, armonía tradicional), la rearmonización, la instrumentación (saxos, metales, maderas, cuerdas, sección rítmica, otros instrumentos), la orquestación (formaciones, cuerdas, doblajes, fusión de timbres, melodía con contracanto, voces), el arreglo múltiple o popurrí, el procedimiento de escritura y el trabajo posterior: copias, ensayo, grabación y mezcla.",
      note: "Es la fuente principal del Módulo 22 («Composición y arreglo de música popular: el método de Alchourrón») y complementa el Módulo 21. El PDF local de la carpeta «nuevo» está corrupto/truncado; el contenido se trabajó a partir de la edición de 106 páginas publicada en Scribd (enlace aportado por el usuario), resumida y reorganizada didácticamente.",
      chapters: "3 partes · 29 lecciones + apéndice", link: "#/ruta"
    }
  ];

  /* ------------------------------------------------------------------ */
  /*  Iconos                                                             */
  /* ------------------------------------------------------------------ */
  const svg = (paths, extra) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra || ""}>${paths}</svg>`;
  const ICON = {
    home: svg('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>'),
    route: svg('<path d="M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M8 15h6a4 4 0 0 0 4-4V9"/><path d="M6 19v-4"/>'),
    tools: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>'),
    glossary: svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>'),
    exam: svg('<circle cx="12" cy="8" r="6"/><path d="M8.2 13.2 7 22l5-3 5 3-1.2-8.8"/>'),
    sources: svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 7h8M8 11h6"/>'),
    notes: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
    play: svg('<path d="M7 4v16l13-8Z" fill="currentColor" stroke="none"/>'),
    check: svg('<path d="m4 12.5 5 5L20 6.5"/>'),
    arrowRight: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    arrowLeft: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    target: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>'),
    spark: svg('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'),
    layers: svg('<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>'),
    print: svg('<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: svg('<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8Z"/>'),
    head: svg('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2ZM20 14a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2Z"/><path d="M18 16v1a3 3 0 0 1-3 3h-3"/>'),
    trash: svg('<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>')
  };

  /* ------------------------------------------------------------------ */
  /*  Almacén de progreso                                                */
  /* ------------------------------------------------------------------ */
  const Store = {
    key: "ruta-armonica-v1", data: null,
    defaults() { return { completed: {}, quiz: {}, exercises: {}, notes: {}, theme: "light", last: null, examBest: null }; },
    load() {
      try { const raw = localStorage.getItem(this.key); this.data = raw ? Object.assign(this.defaults(), JSON.parse(raw)) : this.defaults(); }
      catch (e) { this.data = this.defaults(); }
      if (!this.data.completed) this.data.completed = {};
      if (!this.data.quiz) this.data.quiz = {};
      if (!this.data.exercises) this.data.exercises = {};
      if (!this.data.notes) this.data.notes = {};
      return this.data;
    },
    save() { try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) {} },
    isDone(id) { return !!this.data.completed[id]; },
    setDone(id, val) { if (val) this.data.completed[id] = new Date().toISOString(); else delete this.data.completed[id]; this.save(); },
    quizScore(id) { return this.data.quiz[id] || null; }
  };
  Store.load();

  function overall() {
    const done = ALL_LESSONS.filter(l => Store.isDone(l.id)).length;
    return { done, total: ALL_LESSONS.length, pct: ALL_LESSONS.length ? Math.round(done / ALL_LESSONS.length * 100) : 0 };
  }
  function moduleStats(m) {
    const done = m.lessons.filter(l => Store.isDone(l.id)).length;
    return { done, total: m.lessons.length, pct: m.lessons.length ? Math.round(done / m.lessons.length * 100) : 0 };
  }
  function quizAvg() {
    const vals = Object.values(Store.data.quiz);
    if (!vals.length) return null;
    return Math.round(vals.reduce((a, q) => a + q.best / q.total, 0) / vals.length * 100);
  }
  function nextLesson() {
    return ALL_LESSONS.find(l => !Store.isDone(l.id)) || null;
  }

  /* ------------------------------------------------------------------ */
  /*  Utilidades de UI                                                   */
  /* ------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }
  window.showToast = showToast;

  function applyTheme() {
    const dark = Store.data.theme === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    const b = document.getElementById("theme-btn");
    if (b) b.innerHTML = dark ? ICON.sun : ICON.moon;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#101216" : "#ffffff");
  }
  function toggleTheme() {
    Store.data.theme = Store.data.theme === "dark" ? "light" : "dark"; Store.save(); applyTheme();
  }
  function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("scrim").classList.remove("show");
    document.getElementById("menu-btn").setAttribute("aria-expanded", "false");
  }
  function openSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("scrim").classList.add("show");
    document.getElementById("menu-btn").setAttribute("aria-expanded", "true");
  }

  function sidebarHTML(activeView, activeLessonId) {
    const items = [
      ["inicio", "Inicio", "home", "#/inicio"],
      ["ruta", "Ruta de aprendizaje", "route", "#/ruta"],
      ["herramientas", "Herramientas", "tools", "#/herramientas"],
      ["glosario", "Glosario", "glossary", "#/glosario"],
      ["examen", "Examen final", "exam", "#/examen"],
      ["cuaderno", "Mi cuaderno", "notes", "#/cuaderno"],
      ["fuentes", "Fuentes y bibliografía", "sources", "#/fuentes"]
    ];
    let nav = items.map(([id, label, ic, href]) => `<a class="side-link ${activeView === id ? "active" : ""}" href="${href}" data-nav>${ICON[ic]}<span>${label}</span></a>`).join("");
    document.getElementById("side-nav").innerHTML = nav;
    let mods = "";
    MODULES.forEach(m => {
      const st = moduleStats(m);
      const activeMod = activeLessonId && LESSON_INDEX[activeLessonId] && LESSON_INDEX[activeLessonId].moduleId === m.id;
      mods += `<details class="side-mod" style="--mc:${m.color}" ${activeMod ? "open" : ""}>
        <summary><span class="side-mod-num">${String(m.number).padStart(2, "0")}</span><span class="side-mod-title">${esc(m.title)}</span><span class="side-mod-count">${st.done}/${st.total}</span></summary>
        <div class="side-mod-prog"><i style="width:${st.pct}%"></i></div>
        <div class="side-lessons">${m.lessons.map(l => `<a class="side-lesson ${Store.isDone(l.id) ? "done" : ""} ${l.id === activeLessonId ? "active" : ""}" href="#/leccion/${l.id}" data-nav><span class="dot">✓</span><span>${esc(l.title)}</span></a>`).join("")}</div>
      </details>`;
    });
    document.getElementById("side-modules").innerHTML = mods;
    const o = overall();
    document.getElementById("topbar-progress").innerHTML = `<span>${o.pct}%</span><div class="bar"><i style="width:${o.pct}%"></i></div>`;
  }

  function refreshChrome(activeView, activeLessonId) {
    sidebarHTML(activeView, activeLessonId);
  }

  /* ------------------------------------------------------------------ */
  /*  Render de secciones de lección                                     */
  /* ------------------------------------------------------------------ */
  function staffBlock(spec, label) {
    if (!spec) return "";
    return `<div class="staff-block"><div class="staff-label"><span>${label || "Pentagrama"}</span><button class="btn-play" type="button">${ICON.play}<span>Escuchar</span></button></div><div class="ex-score" data-staff="${esc(JSON.stringify(spec))}"></div></div>`;
  }

  const WIDGET_META = {
    explorador: { icon: "𝄞", tag: "Escucha y explora" },
    constructor: { icon: "♬", tag: "Construye y escucha" },
    intervalos: { icon: "↔", tag: "Mide y escucha" },
    progresiones: { icon: "→", tag: "Escucha y analiza" },
    circulo: { icon: "◯", tag: "Explora tonalidades" },
    entrenamiento: { icon: "♪", tag: "Entrena el oído" },
    especies: { icon: "Ⅱ", tag: "Laboratorio de contrapunto" },
    matriz: { icon: "▦", tag: "Laboratorio serial" },
    conjuntos: { icon: "∴", tag: "Calculadora" },
    formas: { icon: "▤", tag: "Esquemas y escucha" },
    orquesta: { icon: "♩", tag: "Instrumentos y familias" },
    contrapunto: { icon: "♯", tag: "Taller de especies" },
    fuga: { icon: "§", tag: "Práctica de fuga" },
    generos: { icon: "♫", tag: "Géneros y regiones" },
    jazz: { icon: "♭", tag: "Armonía del jazz" }
  };
  const NOTE_META = {
    clave: { title: "Idea clave", icon: "★" }, ojo: { title: "Cuidado con esto", icon: "!" },
    fuente: { title: "De las fuentes", icon: "§" }, tip: { title: "Consejo práctico", icon: "✓" }
  };

  function renderSections(lesson) {
    let html = "", toc = [], n = 0;
    (lesson.sections || []).forEach((s, idx) => {
      const sid = "sec-" + idx;
      let head = "";
      if (s.h) { n++; toc.push({ id: sid, h: s.h }); head = `<h2><span class="h-num">${String(n).padStart(2, "0")}</span>${s.h}</h2>`; }
      let inner = "";
      switch (s.type) {
        case "note": {
          const meta = NOTE_META[s.tone] || NOTE_META.clave;
          inner = `<div class="note ${s.tone || "clave"}"><div class="note-ico">${meta.icon}</div><div><b class="note-title">${s.title || meta.title}</b>${s.html || ""}</div></div>`;
          break;
        }
        case "example": {
          const staffJson = s.staff ? esc(JSON.stringify(s.staff)) : "";
          inner = `<div class="example" data-example>
            <div class="ex-head"><span class="ex-tag">Ejemplo${s.n ? " " + s.n : ""}</span><h4>${s.title || "Ejemplo musical"}</h4>${s.staff ? `<button class="btn-play" type="button">${ICON.play}<span>Escuchar</span></button>` : ""}</div>
            ${s.staff ? `<div class="ex-score" data-staff="${staffJson}"></div>` : ""}
            ${s.caption ? `<div class="ex-caption">${s.caption}</div>` : ""}
          </div>`;
          break;
        }
        case "widget": {
          const meta = WIDGET_META[s.widget] || { icon: "✦", tag: "Interactivo" };
          inner = `<div class="widget" data-widget="${s.widget}" data-props="${esc(JSON.stringify(s.props || {}))}">
            <div class="widget-head"><span class="w-ico">${meta.icon}</span><h4>${s.title || "Laboratorio interactivo"}</h4><span class="w-tag">${meta.tag}</span></div>
            <div class="widget-body"></div>
          </div>`;
          break;
        }
        case "table": {
          inner = `<div class="table-wrap"><table class="tbl"><thead><tr>${(s.head || []).map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${(s.rows || []).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
          if (s.html) inner += s.html;
          break;
        }
        case "list": {
          const tag = s.ordered ? "ol" : "ul";
          inner = `<${tag}>${(s.items || []).map(i => `<li>${i}</li>`).join("")}</${tag}>` + (s.html || "");
          break;
        }
        case "html": inner = s.html || ""; break;
        default: inner = s.html || "";
      }
      html += `<section id="${sid}">${head}${inner}</section>`;
    });
    return { html, toc };
  }

  /* ------------------------------------------------------------------ */
  /*  Vista: Inicio                                                      */
  /* ------------------------------------------------------------------ */
  function viewHome() {
    const o = overall();
    const next = nextLesson();
    const avg = quizAvg();
    const modsDone = MODULES.filter(m => m.lessons.every(l => Store.isDone(l.id))).length;
    const hours = Math.round(TOTAL_MINUTES / 60);
    let cont;
    if (next) {
      const mod = next.module;
      cont = `<div class="continue-card">
        <div>
          <div class="pathline">${o.done === 0 ? "Empieza por aquí" : "Continúa donde lo dejaste"} · Módulo ${mod.number}</div>
          <h2>${esc(next.title)}</h2>
          <p class="muted" style="margin-bottom:0">${esc(next.subtitle || mod.tagline)}</p>
        </div>
        <div class="chips">
          <a class="btn primary" href="#/leccion/${next.id}">${o.done === 0 ? "Comenzar la ruta" : "Continuar lección"} ${ICON.arrowRight}</a>
          <a class="btn ghost" href="#/ruta">Ver toda la ruta</a>
          <span class="chip">${ICON.clock} ${next.minutes || 25} min</span>
        </div>
      </div>`;
    } else {
      cont = `<div class="continue-card"><div><div class="pathline">¡Ruta completada!</div><h2>Has terminado las ${ALL_LESSONS.length} lecciones</h2><p class="muted" style="margin-bottom:0">Es el momento de repasar con el cuaderno, poner a prueba lo aprendido en el examen final y volver a los laboratorios.</p></div><div class="chips"><a class="btn primary" href="#/examen">Ir al examen final ${ICON.arrowRight}</a><a class="btn ghost" href="#/cuaderno">Abrir mi cuaderno</a></div></div>`;
    }

    const modCards = MODULES.filter(m => m.lessons.length).map(m => {
      const st = moduleStats(m);
      const first = m.lessons.find(l => !Store.isDone(l.id)) || m.lessons[0];
      return `<a class="mod-card" style="--mc:${m.color}" href="#/leccion/${first.id}">
        <div class="mod-card-top"><span class="mod-num"><i></i>Módulo ${String(m.number).padStart(2, "0")}</span><span class="chip">${st.total} lecciones</span></div>
        <h3>${esc(m.title)}</h3>
        <p>${esc(m.tagline)}</p>
        <div class="mod-card-foot"><div class="mini-bar"><i style="width:${st.pct}%"></i></div><span>${st.done}/${st.total}</span></div>
      </a>`;
    }).join("");

    const html = `<div class="page">
      <section class="hero">
        <div class="hero-inner">
          <div class="hero-top">
            <div class="eyebrow">Curso universitario interactivo</div>
            <span class="hero-logo"><img src="logo.png" alt="UNEARTE" width="544" height="367"></span>
          </div>
          <h1>Armonía y Contrapunto:<br><em>de la tríada al siglo XX</em></h1>
          <p>Una ruta completa de aprendizaje construida a partir de veintiuna obras de referencia —tratados de armonía, contrapunto, formas musicales, orquestación, jazz, composición y arreglo, música popular y músicas venezolana y latinoamericana— con la teoría esencial, partituras que suenan, laboratorios para experimentar, ejercicios resueltos y evaluaciones.</p>
          <div class="hero-actions">
            <a class="btn primary" href="#/leccion/${(next || ALL_LESSONS[0]).id}">${o.done ? "Continuar la ruta" : "Comenzar la ruta"} ${ICON.arrowRight}</a>
            <a class="btn ghost" href="#/ruta">Explorar el programa</a>
            <a class="btn ghost" href="#/herramientas">Abrir herramientas</a>
          </div>
          <div class="hero-meta">
            <span>${ICON.layers} <b>${MODULES.length}</b> módulos</span>
            <span>${ICON.glossary} <b>${ALL_LESSONS.length}</b> lecciones</span>
            <span>${ICON.clock} <b>≈ ${hours} h</b> de estudio</span>
            <span>${ICON.head} <b>${TOOLS.length}</b> laboratorios interactivos</span>
          </div>
        </div>
      </section>

      <div class="home-grid">
        ${cont}
        <div class="progress-card">
          <div class="ring" style="--p:${o.pct}"><div class="ring-val"><b>${o.pct}%</b><span>Completado</span></div></div>
          <div class="progress-stats">
            <div class="pstat"><b>${o.done}/${o.total}</b><span>Lecciones</span></div>
            <div class="pstat"><b>${modsDone}/${MODULES.length}</b><span>Módulos</span></div>
            <div class="pstat"><b>${avg === null ? "—" : avg + "%"}</b><span>Media en repasos</span></div>
            <div class="pstat"><b>${Store.data.examBest ? Store.data.examBest.pct + "%" : "—"}</b><span>Mejor examen final</span></div>
          </div>
        </div>
      </div>

      <div class="section-head"><div><h2>La ruta de aprendizaje</h2><p>Veintitrés módulos que avanzan desde los materiales de la música hasta el contrapunto, las formas musicales, la armonía tardorromántica, la forma clásica, la música venezolana y latinoamericana, la armonía del jazz, la orquestación, la composición y el arreglo y la composición y el arreglo de música popular: incluyen talleres de contrapunto severo y de fuga, métodos prácticos de armonía y de arreglo, prácticas de géneros y de jazz y exploradores interactivos. Entra en cualquier módulo para ver sus lecciones.</p></div><a class="btn sm ghost" href="#/ruta">Ver programa completo ${ICON.arrowRight}</a></div>
      <div class="mod-grid">${modCards}</div>

      <div class="section-head"><div><h2>Cómo funciona</h2><p>Cada lección está pensada para leerse, escucharse y practicarse.</p></div></div>
      <div class="steps-grid">
        <div class="step-card"><span class="n">1</span><h3>Comprende lo esencial</h3><p>Objetivos claros, teoría seleccionada de los textos y avisos sobre los errores frecuentes. Sin relleno.</p></div>
        <div class="step-card"><span class="n">2</span><h3>Escucha y experimenta</h3><p>Los ejemplos se reproducen con sonido de piano y las partituras se dibujan al instante. Los laboratorios te dejan manipular la teoría.</p></div>
        <div class="step-card"><span class="n">3</span><h3>Resuelve y compruébate</h3><p>Ejercicios prácticos con pistas y soluciones, más un repaso de tres preguntas por lección con retroalimentación inmediata.</p></div>
        <div class="step-card"><span class="n">4</span><h3>Aplica y cierra</h3><p>Cada módulo propone un proyecto práctico. Al final, un examen aleatorio de 20 preguntas y tu cuaderno de apuntes.</p></div>
      </div>

      <div class="section-head"><div><h2>Veintiuna obras, una ruta</h2><p>El programa está trazado sobre veintiuna obras de referencia: los tratados de armonía, contrapunto, formas musicales, orquestación, armonía del jazz, composición y arreglo de música popular y música venezolana y latinoamericana que acompañan a esta aplicación.</p></div><a class="btn sm ghost" href="#/fuentes">Ver fuentes y mapa ${ICON.arrowRight}</a></div>
      <div class="sources-strip">
        ${FUENTES.map(f => `<div class="source-mini"><b>${esc(f.title)}</b><span>${esc(f.author)} · ${esc(f.chapters)}</span></div>`).join("")}
      </div>

      <section class="credit-card" aria-label="Créditos y uso del material">
        <div class="credit-logo"><img src="logo.png" alt="Logo de la UNEARTE" width="544" height="367"></div>
        <div class="credit-body">
          <div class="eyebrow">Créditos y uso libre</div>
          <h2>Hecho por estudiantes, para estudiantes</h2>
          <p class="credit-text">Este documento fue creado por el estudiante del PNF Música <strong>Yoseph Abraham Guevara Schmalbach</strong>, con el fin de ayudar a todos los estudiantes. <strong>Este material pertenece a los estudiantes de la universidad y su distribución es de forma gratuita.</strong></p>
          <div class="credit-meta">
            <span class="chip gold">PNF Música</span>
            <span class="chip accent">UNEARTE</span>
            <span class="chip ok">Distribución gratuita</span>
          </div>
        </div>
      </section>
    </div>`;
    return { title: "Inicio", crumbs: [{ t: "Inicio" }], html, view: "inicio" };
  }

  /* ------------------------------------------------------------------ */
  /*  Vista: Ruta                                                        */
  /* ------------------------------------------------------------------ */
  function viewRuta() {
    const o = overall();
    const mods = MODULES.map(m => {
      const st = moduleStats(m);
      const lessons = m.lessons.map((l, i) => {
        const done = Store.isDone(l.id), q = Store.quizScore(l.id);
        return `<a class="lesson-item ${done ? "done" : ""}" href="#/leccion/${l.id}">
          <span class="li-num">${done ? "✓" : String(i + 1).padStart(2, "0")}</span>
          <span class="li-body"><span class="li-title">${esc(l.title)}</span><span class="li-meta">${l.minutes || 25} min${q ? ` · Repaso: ${q.best}/${q.total}` : ""}</span></span>
          <span class="li-arrow">${ICON.arrowRight}</span>
        </a>`;
      }).join("");
      return `<section class="route-mod" id="mod-${m.id}" style="--mc:${m.color}">
        <div class="route-mod-num"><small>Módulo</small>${String(m.number).padStart(2, "0")}</div>
        <div>
          <h2>${esc(m.title)}</h2>
          <p>${esc(m.description || m.tagline)}</p>
          <div class="route-mod-sources">${(m.sources || []).map(s => `<span class="chip">${esc(s)}</span>`).join("")}<span class="chip ok">${st.done}/${st.total} completadas</span></div>
          ${m.project ? `<div class="route-project">${ICON.target}<div><b>Proyecto de módulo</b>${esc(m.project)}</div></div>` : ""}
          <div class="lesson-list">${lessons}</div>
        </div>
      </section>`;
    }).join("");
    const html = `<div class="page">
      <div class="page-head">
        <div class="eyebrow">Programa del curso</div>
        <h1>Ruta de aprendizaje</h1>
        <p>Un recorrido progresivo en veintitrés módulos: fundamentos, armonía diatónica, frase y cadencia, cromatismo y tonalidad ensanchada, acordes extendidos, armonía práctica según Rimsky-Korsakov, armonía tardorromántica y análisis en Chopin (con Schoenberg), contrapunto modal y tonal, taller de contrapunto severo según el Manual de Fernández de Larrinoa, taller de fuga según Gedalge, música del siglo XX (con el Tratado de armonía de Schoenberg), las formas musicales según Zamacois, Kühn, Schoenberg y Pla Llacer, la forma clásica según Caplin, orquestación según Piston, música venezolana y latinoamericana, armonía del jazz según el método de Berklee, composición y arreglo musical, y composición y arreglo de música popular según Alchourrón. Cada módulo se apoya en capítulos o páginas concretas de tus fuentes y termina con un proyecto práctico.</p>
      </div>
      <div class="route-intro">
        <span class="chip accent lg">${ICON.layers} ${MODULES.length} módulos</span>
        <span class="chip lg">${ICON.glossary} ${ALL_LESSONS.length} lecciones</span>
        <span class="chip lg">${ICON.clock} ≈ ${Math.round(TOTAL_MINUTES / 60)} horas</span>
        <span class="chip ok lg">${ICON.check} ${o.done} completadas (${o.pct}%)</span>
      </div>
      ${mods}
    </div>`;
    return { title: "Ruta de aprendizaje", crumbs: [{ t: "Inicio", href: "#/inicio" }, { t: "Ruta de aprendizaje" }], html, view: "ruta" };
  }

  /* ------------------------------------------------------------------ */
  /*  Vista: Lección                                                     */
  /* ------------------------------------------------------------------ */
  function viewLesson(id) {
    const lesson = LESSON_INDEX[id];
    if (!lesson) return viewNotFound();
    const mod = lesson.module;
    const done = Store.isDone(id);
    Store.data.last = id; Store.save();
    const { html: bodyHtml, toc } = renderSections(lesson);
    const q = Store.quizScore(id);
    const noteObj = Store.data.notes[id];
    const noteText = noteObj && typeof noteObj === "object" ? noteObj.text : (noteObj || "");
    const prev = ALL_LESSONS[lesson.globalIndex - 1], next = ALL_LESSONS[lesson.globalIndex + 1];
    const exDone = Store.data.exercises[id] || {};

    const tocHtml = toc.map((t, i) => `<a href="#${t.id}" data-toc>${esc(t.h)}</a>`).join("")
      + `<a href="#repaso" data-toc>Repaso de la lección</a><a href="#ejercicios" data-toc>Ejercicios prácticos</a>`;

    const exercisesHtml = (lesson.exercises || []).map((ex, i) => `<div class="exercise" data-ex="${i}">
        <div class="exercise-top"><span class="exercise-num">${i + 1}</span><h4>${esc(ex.title || "Ejercicio " + (i + 1))}</h4></div>
        <div class="exercise-prompt">${ex.prompt}</div>
        ${staffBlock(ex.givenStaff, ex.givenLabel || "Pentagrama del ejercicio")}
        <div class="exercise-tools">
          ${ex.hint ? `<button type="button" class="btn xs soft" data-hint="${i}">Ver pista</button>` : ""}
          ${(ex.solution || ex.solutionStaff) ? `<button type="button" class="btn xs primary" data-sol="${i}">Ver solución</button>` : ""}
          <label class="exercise-solved"><input type="checkbox" data-solved="${i}" ${exDone[i] ? "checked" : ""}> Lo resolví</label>
        </div>
        ${ex.hint ? `<div class="exercise-hint" data-hintbox="${i}"><strong>Pista:</strong> ${ex.hint}</div>` : ""}
        ${(ex.solution || ex.solutionStaff) ? `<div class="exercise-sol" data-solbox="${i}"><strong>Solución comentada:</strong> ${ex.solution || ""}${staffBlock(ex.solutionStaff, ex.solutionLabel || "Solución en pentagrama")}</div>` : ""}
      </div>`).join("");

    const quizHtml = (lesson.quiz || []).map((qq, qi) => `<div class="q-item" data-q="${qi}">
        <div class="q-text"><span class="qn">${qi + 1}</span><span>${qq.q}</span></div>
        <div class="q-opts">${qq.options.map((op, oi) => `<button type="button" class="q-opt" data-q="${qi}" data-o="${oi}"><span class="qk">${"ABCD"[oi]}</span><span>${op}</span></button>`).join("")}</div>
        <div class="q-explain" data-qexp="${qi}"><strong>${"ABCD"[qq.answer]}</strong> — ${qq.explain || ""}</div>
      </div>`).join("");

    const html = `<div class="page lesson-page" style="--mc:${mod.color}">
      <header class="lesson-head">
        <div class="chips" style="margin-bottom:8px">
          <a class="chip accent" href="#/ruta" style="text-decoration:none">Módulo ${String(mod.number).padStart(2, "0")} · ${esc(mod.title)}</a>
          <span class="chip">${ICON.clock} ${lesson.minutes || 25} min</span>
          <span class="chip">Lección ${lesson.num} de ${mod.lessons.length}</span>
          ${lesson.level ? `<span class="chip gold">Nivel ${lesson.level}</span>` : ""}
        </div>
        <h1>${esc(lesson.title)}</h1>
        ${lesson.subtitle ? `<p class="subtitle">${lesson.subtitle}</p>` : ""}
        <div class="lesson-meta">
          ${(lesson.sources || []).map(s => `<span class="chip" title="Fuente de esta lección">${ICON.glossary} ${esc(s)}</span>`).join("")}
        </div>
        <div class="lesson-actions">
          <button class="btn sm ${done ? "ok" : "primary"}" data-done-btn="1" type="button">${done ? ICON.check + "<span>Completada · pulsar para desmarcar</span>" : ICON.check + "<span>Marcar como completada</span>"}</button>
          <button class="btn sm soft" type="button" data-print="1">${ICON.print}<span>Imprimir / PDF</span></button>
        </div>
      </header>

      <div class="lesson-grid">
        <div class="lesson-body">
          ${lesson.intro ? `<p class="lead" style="margin-bottom:22px">${lesson.intro}</p>` : ""}
          ${lesson.objectives && lesson.objectives.length ? `<div class="objectives"><h2>Al terminar esta lección podrás…</h2><ul>${lesson.objectives.map(o => `<li>${o}</li>`).join("")}</ul></div>` : ""}
          ${bodyHtml}

          <section id="repaso">
            <h2><span class="h-num">${String(toc.length + 1).padStart(2, "0")}</span>Repaso de la lección</h2>
            <p>Comprueba tu comprensión. Puedes responder las preguntas y corregirlas cuando quieras; la nota se guarda como tu mejor resultado.</p>
            <div class="quiz-box" data-quiz>
              <div class="quiz-head"><h3>${(lesson.quiz || []).length} preguntas de repaso</h3><span class="qmeta">${q ? `Mejor resultado: ${q.best}/${q.total}` : "Aún sin responder"}</span></div>
              ${quizHtml}
              <div class="quiz-foot">
                <button class="btn sm primary" type="button" data-quiz-submit>Comprobar respuestas</button>
                <button class="btn sm ghost" type="button" data-quiz-retry hidden>Reintentar</button>
                <span class="quiz-result" data-quiz-result></span>
              </div>
            </div>
            <div class="w-hint" style="margin-top:8px">Si aciertas al menos 2 de 3, la lección se marca automáticamente como completada.</div>
          </section>

          <section id="ejercicios">
            <h2><span class="h-num">${String(toc.length + 2).padStart(2, "0")}</span>Ejercicios prácticos</h2>
            <p>Lleva la teoría al papel, al piano o a tu instrumento. Intenta resolver cada propuesta antes de mirar la solución.</p>
            <div class="exercise-set">${exercisesHtml}</div>
          </section>

          <div class="takeaways">
            <h3>${ICON.spark} Ideas clave para recordar</h3>
            <ul>${(lesson.takeaways || []).map(t => `<li>${t}</li>`).join("")}</ul>
          </div>

          <div class="notes-panel">
            <h3>${ICON.notes} Mis apuntes de esta lección</h3>
            <p>Se guardan automáticamente en este navegador. Puedes consultarlos después en «Mi cuaderno».</p>
            <textarea data-notes placeholder="Escribe aquí tus dudas, ejemplos propios, resúmenes…" aria-label="Apuntes de la lección">${esc(noteText)}</textarea>
            <div class="w-hint" data-note-status>${noteText ? "Apuntes guardados." : "Sin apuntes todavía."}</div>
          </div>

          <nav class="lesson-nav" aria-label="Lecciones anterior y siguiente">
            ${prev ? `<a href="#/leccion/${prev.id}"><span class="ln-dir">← Lección anterior</span><span class="ln-title">${esc(prev.title)}</span></a>` : `<span></span>`}
            ${next ? `<a class="next" href="#/leccion/${next.id}"><span class="ln-dir">Lección siguiente →</span><span class="ln-title">${esc(next.title)}</span></a>` : `<a class="next" href="#/examen"><span class="ln-dir">Fin de la ruta →</span><span class="ln-title">Ir al examen final</span></a>`}
          </nav>
        </div>

        <aside class="rail" aria-label="Panel de la lección">
          <div class="rail-card">
            <h5>En esta lección</h5>
            <nav class="rail-toc" data-rail-toc>${tocHtml}</nav>
          </div>
          <div class="rail-card">
            <h5>Tu avance</h5>
            <div class="rail-mini-prog" style="margin-bottom:10px"><span>Curso</span><div class="bar"><i style="width:${overall().pct}%"></i></div><span>${overall().pct}%</span></div>
            <div class="rail-actions">
              <button class="btn sm ${done ? "ok" : "primary"}" data-done-btn="1" type="button">${done ? "✓ Completada" : "Marcar como completada"}</button>
              <a class="btn sm soft" href="#repaso" data-scroll="repaso">Ir al repaso</a>
              <a class="btn sm ghost" href="#ejercicios" data-scroll="ejercicios">Ir a los ejercicios</a>
            </div>
          </div>
          <div class="rail-card" style="background:var(--surface-2)">
            <h5>Fuentes de la lección</h5>
            ${(lesson.sources || []).map(s => `<div style="font-size:0.82rem;color:var(--ink-2);margin-bottom:5px;line-height:1.4">${esc(s)}</div>`).join("")}
            <a href="#/fuentes" style="font-size:0.8rem;font-weight:600">Ver mapa de fuentes →</a>
          </div>
        </aside>
      </div>
    </div>`;

    return {
      title: lesson.title,
      crumbs: [{ t: "Inicio", href: "#/inicio" }, { t: "Ruta", href: "#/ruta" }, { t: `Módulo ${mod.number}`, href: "#/ruta" }, { t: lesson.title }],
      html, view: "leccion", lesson
    };
  }

  function wireLesson(lesson) {
    const id = lesson.id;
    const mod = lesson.module;
    // Completada
    function paintDone() {
      const d = Store.isDone(id);
      $$("[data-done-btn]", main).forEach(b => {
        b.classList.toggle("ok", d); b.classList.toggle("primary", !d);
        if (b.closest(".rail")) b.innerHTML = d ? "✓ Completada" : "Marcar como completada";
        else b.innerHTML = d ? ICON.check + "<span>Completada · pulsar para desmarcar</span>" : ICON.check + "<span>Marcar como completada</span>";
      });
      const pill = $(".rail-mini-prog", main);
      if (pill) { const o = overall(); pill.innerHTML = `<span>Curso</span><div class="bar"><i style="width:${o.pct}%"></i></div><span>${o.pct}%</span>`; }
      refreshChrome("leccion", id);
    }
    $$("[data-done-btn]", main).forEach(b => b.addEventListener("click", () => {
      const now = !Store.isDone(id); Store.setDone(id, now);
      paintDone(); showToast(now ? "Lección marcada como completada ✓" : "Lección desmarcada");
    }));

    // Imprimir
    $$("[data-print]", main).forEach(b => b.addEventListener("click", () => window.print()));

    // Ejercicios
    $$("[data-hint]", main).forEach(b => b.addEventListener("click", () => {
      const box = $(`[data-hintbox="${b.dataset.hint}"]`, main); box.classList.toggle("show");
      b.textContent = box.classList.contains("show") ? "Ocultar pista" : "Ver pista";
    }));
    $$("[data-sol]", main).forEach(b => b.addEventListener("click", () => {
      const box = $(`[data-solbox="${b.dataset.sol}"]`, main); box.classList.toggle("show");
      b.textContent = box.classList.contains("show") ? "Ocultar solución" : "Ver solución";
    }));
    $$("[data-solved]", main).forEach(cb => cb.addEventListener("change", () => {
      if (!Store.data.exercises[id]) Store.data.exercises[id] = {};
      if (cb.checked) Store.data.exercises[id][cb.dataset.solved] = true; else delete Store.data.exercises[id][cb.dataset.solved];
      Store.save();
      if (cb.checked) showToast("Ejercicio marcado como resuelto");
    }));

    // Quiz
    const quizBox = $("[data-quiz]", main);
    if (quizBox) {
      const selected = {};
      let locked = false;
      $$(".q-opt", quizBox).forEach(b => b.addEventListener("click", () => {
        if (locked) return;
        const qi = +b.dataset.q, oi = +b.dataset.o;
        selected[qi] = oi;
        $$(`.q-opt[data-q="${qi}"]`, quizBox).forEach(x => x.classList.toggle("selected", x === b));
      }));
      const submitBtn = $("[data-quiz-submit]", quizBox), retryBtn = $("[data-quiz-retry]", quizBox), resultEl = $("[data-quiz-result]", quizBox);
      submitBtn.addEventListener("click", () => {
        if (locked) return;
        const total = lesson.quiz.length;
        if (Object.keys(selected).length < total) { showToast("Responde todas las preguntas antes de comprobar."); return; }
        locked = true;
        let score = 0;
        lesson.quiz.forEach((qq, qi) => {
          const chosen = selected[qi];
          if (chosen === qq.answer) score++;
          $$(`.q-opt[data-q="${qi}"]`, quizBox).forEach(b => {
            b.disabled = true; b.classList.remove("selected");
            const oi = +b.dataset.o;
            if (oi === qq.answer) b.classList.add("correct");
            else if (oi === chosen) b.classList.add("wrong");
          });
          const exp = $(`[data-qexp="${qi}"]`, quizBox); if (exp) exp.classList.add("show");
        });
        const pct = score / total;
        resultEl.textContent = `Resultado: ${score}/${total} (${Math.round(pct * 100)}%)`;
        resultEl.className = "quiz-result " + (pct >= 0.6 ? "ok" : "bad");
        submitBtn.hidden = true; retryBtn.hidden = false;
        const prev = Store.quizScore(id);
        if (!prev || score > prev.best) { Store.data.quiz[id] = { best: score, total, date: new Date().toISOString() }; Store.save(); }
        const meta = $(".quiz-head .qmeta", quizBox); const best = Store.quizScore(id);
        if (meta && best) meta.textContent = `Mejor resultado: ${best.best}/${best.total}`;
        if (pct >= 0.6) {
          if (!Store.isDone(id)) { Store.setDone(id, true); paintDone(); showToast("¡Bien! Lección completada automáticamente ✓"); }
          else { paintDone(); showToast("¡Buen trabajo! Repaso superado ✓"); }
        } else { refreshChrome("leccion", id); showToast("Casi: revisa las explicaciones y vuelve a intentarlo."); }
      });
      retryBtn.addEventListener("click", () => {
        locked = false; Object.keys(selected).forEach(k => delete selected[k]);
        $$(".q-opt", quizBox).forEach(b => { b.disabled = false; b.classList.remove("correct", "wrong", "selected"); });
        $$(".q-explain", quizBox).forEach(e => e.classList.remove("show"));
        submitBtn.hidden = false; retryBtn.hidden = true; resultEl.textContent = ""; resultEl.className = "quiz-result";
        quizBox.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    // Apuntes
    const ta = $("[data-notes]", main), status = $("[data-note-status]", main);
    if (ta) {
      let timer = null;
      ta.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          const val = ta.value;
          if (val.trim()) Store.data.notes[id] = { text: val, date: new Date().toISOString() };
          else delete Store.data.notes[id];
          Store.save();
          if (status) status.textContent = val.trim() ? "Apuntes guardados ✓" : "Sin apuntes todavía.";
        }, 400);
      });
    }

    // TOC scroll-spy
    if (tocObserver) tocObserver.disconnect();
    const links = $$("[data-rail-toc] a", main);
    const targets = links.map(a => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
    if ("IntersectionObserver" in window && targets.length) {
      tocObserver = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
          }
        });
      }, { rootMargin: "-80px 0px -65% 0px", threshold: 0 });
      targets.forEach(t => tocObserver.observe(t));
    }
    links.forEach(a => a.addEventListener("click", e => {
      const t = document.getElementById(a.getAttribute("href").slice(1));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }));
    $$("[data-scroll]", main).forEach(a => a.addEventListener("click", e => {
      const t = document.getElementById(a.dataset.scroll);
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }));
  }
  let tocObserver = null;

  /* ------------------------------------------------------------------ */
  /*  Vista: Herramientas                                                */
  /* ------------------------------------------------------------------ */
  function viewTools() {
    const cards = TOOLS.map(t => `<a class="tool-card" href="#/herramientas/${t.id}">
      <div class="tool-ico">${t.icon}</div><h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p><span class="tc-go">Abrir laboratorio ${ICON.arrowRight}</span>
    </a>`).join("");
    const html = `<div class="page">
      <div class="page-head"><div class="eyebrow">Laboratorios interactivos</div><h1>Herramientas para pensar la música</h1>
      <p>Quince laboratorios para escuchar, construir y comprobar los conceptos del curso. Úsalos durante las lecciones o vuelve a ellos cuando necesites analizar una obra, entrenar el oído, explorar una forma musical, practicar géneros o armonía del jazz o preparar un ejercicio.</p></div>
      <div class="tool-grid">${cards}</div>
      <div class="note fuente" style="margin-top:24px"><div class="note-ico">§</div><div><b class="note-title">Sobre el sonido</b><p>Todas las herramientas generan el sonido en tu propio navegador (síntesis de piano con Web Audio API); no se descarga ningún archivo de audio. Pulsa primero un botón de escucha para activar el audio.</p></div></div>
    </div>`;
    return { title: "Herramientas", crumbs: [{ t: "Inicio", href: "#/inicio" }, { t: "Herramientas" }], html, view: "herramientas" };
  }

  function viewTool(id) {
    const tool = TOOLS.find(t => t.id === id);
    if (!tool) return viewNotFound();
    const html = `<div class="page">
      <div class="page-head" style="margin-bottom:18px">
        <div class="eyebrow"><a href="#/herramientas" style="color:inherit;text-decoration:none">Herramientas</a> · Laboratorio</div>
        <h1>${esc(tool.name)}</h1><p>${esc(tool.desc)}</p>
      </div>
      <div class="tool-shell">
        <div class="widget" data-widget="${tool.w}" data-props="${esc(JSON.stringify(tool.props || {}))}">
          <div class="widget-head"><span class="w-ico">${tool.icon}</span><h4>${esc(tool.name)}</h4><span class="w-tag">Interactivo</span></div>
          <div class="widget-body"></div>
        </div>
      </div>
      <div class="route-intro" style="margin-top:22px"><a class="btn sm soft" href="#/herramientas">${ICON.arrowLeft} Todas las herramientas</a></div>
    </div>`;
    return { title: tool.name, crumbs: [{ t: "Inicio", href: "#/inicio" }, { t: "Herramientas", href: "#/herramientas" }, { t: tool.name }], html, view: "herramientas" };
  }

  /* ------------------------------------------------------------------ */
  /*  Vista: Glosario                                                    */
  /* ------------------------------------------------------------------ */
  let pendingGloss = null;
  function viewGlosario() {
    const cats = T.unique(GLOSARIO.map(g => g.cat));
    const items = GLOSARIO.map(g => `<div class="gloss-item" data-gloss data-cat="${esc(g.cat)}" data-text="${esc((g.t + " " + g.d + " " + g.cat).toLowerCase())}">
      <h3><span>${esc(g.t)}</span><span class="gcat">${esc(g.cat)}</span></h3><p>${g.d}</p></div>`).join("");
    const html = `<div class="page">
      <div class="page-head"><div class="eyebrow">Vocabulario esencial</div><h1>Glosario</h1>
      <p>${GLOSARIO.length} términos de armonía, contrapunto, formas musicales, orquestación, armonía del jazz, composición, arreglo y músicas venezolana y latinoamericana, explicados con la terminología que usarás en las lecciones y en el análisis.</p></div>
      <div class="gloss-tools">
        <input type="search" id="gloss-search" placeholder="Filtrar términos… (por ejemplo: cadencia, retardo, serie)" aria-label="Filtrar glosario">
        <div class="chips" id="gloss-cats"><button class="chip accent" data-cat="">Todos</button>${cats.map(c => `<button class="chip" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      </div>
      <div class="gloss-list" id="gloss-list">${items}<div class="gloss-empty" id="gloss-empty" hidden>No hay términos que coincidan con tu búsqueda.</div></div>
    </div>`;
    return {
      title: "Glosario", crumbs: [{ t: "Inicio", href: "#/inicio" }, { t: "Glosario" }], html, view: "glosario",
      after() {
        const input = $("#gloss-search"), list = $("#gloss-list"), empty = $("#gloss-empty");
        let cat = "";
        const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        function apply() {
          const q = norm(input.value.trim()); let shown = 0;
          $$("[data-gloss]", list).forEach(it => {
            const okText = !q || norm(it.dataset.text).includes(q);
            const okCat = !cat || it.dataset.cat === cat;
            const show = okText && okCat; it.style.display = show ? "" : "none"; if (show) shown++;
          });
          empty.hidden = shown > 0;
        }
        input.addEventListener("input", apply);
        $$("#gloss-cats [data-cat]").forEach(b => b.addEventListener("click", () => {
          cat = b.dataset.cat; $$("#gloss-cats [data-cat]").forEach(x => x.classList.toggle("accent", x === b)); apply();
        }));
        if (pendingGloss) { input.value = pendingGloss; pendingGloss = null; apply(); }
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /*  Vista: Fuentes                                                     */
  /* ------------------------------------------------------------------ */
  function viewFuentes() {
    const books = FUENTES.map(f => `<article class="book-card">
      <div class="book-cover ${f.cls}"><div><div class="bc-kicker">${esc(f.kind)}</div><div class="bc-title">${esc(f.title)}</div></div><div><div class="bc-author">${esc(f.author)}</div><div class="bc-author" style="opacity:.7;font-size:.72rem">Archivo: ${esc(f.file)}</div></div></div>
      <div>
        <h3>${esc(f.title)}</h3>
        <div class="bc-meta">${esc(f.author)} · ${esc(f.meta)}</div>
        <p>${esc(f.desc)}</p>
        <p style="font-size:.9rem"><strong>Cómo se usa en la ruta:</strong> ${esc(f.note)}</p>
        <div class="book-map">${MODULES.filter(m => (m.sourceIds || []).includes(f.id) && m.lessons.length).map(m => `<a href="#/leccion/${m.lessons[0].id}">Módulo ${m.number} · ${esc(m.title)}</a>`).join("")}</div>
      </div>
    </article>`).join("");
    const html = `<div class="page">
      <div class="page-head"><div class="eyebrow">Trazabilidad del curso</div><h1>Fuentes y bibliografía</h1>
      <p>Esta aplicación no sustituye a los libros: es un compañero de estudio que organiza, explica y practica sus contenidos. Aquí tienes qué aporta cada obra y en qué módulos se aprovecha.</p></div>
      <div class="book-grid">${books}</div>

      <div class="section-head"><div><h2>Mapa de contenidos por módulo</h2><p>Correspondencia entre los capítulos de los PDF y las lecciones de la ruta.</p></div></div>
      <div class="table-wrap"><table class="tbl"><thead><tr><th>Módulo</th><th>Temas</th><th>Fuentes principales</th></tr></thead><tbody>
        ${MODULES.map(m => `<tr><td><a href="#/ruta" style="color:inherit">${m.number}. ${esc(m.title)}</a></td><td>${esc(m.tagline)}</td><td>${(m.sources || []).map(s => esc(s)).join("<br>")}</td></tr>`).join("")}
      </tbody></table></div>

      <div class="section-head"><div><h2>Cómo se diseñó la ruta</h2></div></div>
      <div class="steps-grid">
        <div class="step-card"><span class="n">①</span><h3>Secuencia lógica</h3><p>Primero los materiales (escalas, intervalos, tríadas), después la armonía diatónica, la expansión cromática, la armonía práctica y los acordes extendidos; siguen la armonía tardorromántica y el contrapunto modal, tonal y fugado; después la práctica común y su superación en el siglo XX, las formas musicales y la forma clásica, la orquestación, las músicas iberoamericanas, la armonía del jazz, la composición y el arreglo musical, y la composición y el arreglo de música popular según Alchourrón.</p></div>
        <div class="step-card"><span class="n">②</span><h3>Teoría esencial</h3><p>Cada lección selecciona lo más importante para comprender el tema, con las definiciones y los cifrados de las fuentes. Los ejemplos musicales se dibujan y suenan para que puedas relacionar concepto y sonido.</p></div>
        <div class="step-card"><span class="n">③</span><h3>Práctica y evaluación</h3><p>Los ejercicios reproducen el tipo de trabajo de los libros (armonizar, analizar, construir, componer) adaptado al formato interactivo. Los repasos y el examen final comprueban la comprensión conceptual.</p></div>
        <div class="step-card"><span class="n">④</span><h3>Uso universitario</h3><p>La herramienta sirve como guía de estudio autónomo, material de apoyo para asignaturas de Armonía y Contrapunto, preparación de exámenes y portafolio de ejercicios con apuntes incluidos.</p></div>
      </div>

      <div class="note clave" style="margin-top:24px"><div class="note-ico">★</div><div><b class="note-title">Sobre las ediciones</b><p>Armonía I y II (Violeta Lárez) y Contrapunto para Hoy (Miguel Astor) son ediciones de la Universidad Nacional Experimental de las Artes (UNEARTE). Armonía y Orquestación, de Walter Piston, corresponden a ediciones españolas de sus tratados clásicos. El Tratado práctico de armonía de Nikolái Rimsky-Korsakov (edición corregida por Maximilian Steinberg, traducción de Jacobo y Miguel Ficher, Ricordi) y el Curso de formas musicales de Joaquín Zamacois (Editorial Labor, 1959) forman el núcleo clásico de la ruta. Se suman el Tratado de la forma musical de Clemens Kühn (Idea Books), Armonía de Diether de la Motte (Idea Books), Harmony in Chopin de David Damschroder (Cambridge University Press), Fundamentos de la composición musical y Tratado de armonía de Arnold Schoenberg, la Guía analítica de formas musicales para estudiantes de Francisco Llacer Pla, Classical Form: A Theory of Formal Functions for the Instrumental Music of Haydn, Mozart, and Beethoven de William E. Caplin (Oxford University Press), The Berklee Book of Jazz Harmony de Joe Mulholland y Tom Hojnacki (Berklee Press), el Tratado de Fuga de André Gedalge, Manifestaciones profanas (Panorama de tradiciones musicales venezolanas) coordinado por Katrin Lengwinat, los Ensayos sobre música venezolana de Alirio Díaz, Música latinoamericana y caribeña de Zoila Gómez García y Victoria Eli Rodríguez, y Composición y arreglos de música popular de Rodolfo Alchourrón (Ricordi, 1991; edición consultada en Scribd). Los ejemplos musicales de esta aplicación son elaboraciones didácticas propias inspiradas en los conceptos de esas obras; no se reproducen las partituras escaneadas de los libros. La versión publicada en línea no incluye los PDF originales.</p></div></div>
    </div>`;
    return { title: "Fuentes y bibliografía", crumbs: [{ t: "Inicio", href: "#/inicio" }, { t: "Fuentes" }], html, view: "fuentes" };
  }

  /* ------------------------------------------------------------------ */
  /*  Vista: Examen final                                                */
  /* ------------------------------------------------------------------ */
  function viewExamen() {
    const best = Store.data.examBest;
    const html = `<div class="page exam-shell">
      <div class="page-head" style="max-width:none;text-align:center;margin-bottom:22px"><div class="eyebrow" style="justify-content:center">Evaluación integradora</div><h1>Examen final</h1>
      <p>Veinte preguntas elegidas al azar entre todos los repasos del curso. Cada intento es distinto. Al corregir verás la explicación de cada respuesta y se guardará tu mejor nota.</p></div>
      <div id="exam-area">
        <div class="exam-start">
          <div class="big-mark">𝄞</div>
          <h2>¿Listo para poner a prueba la ruta?</h2>
          <p class="muted" style="max-width:520px;margin:0 auto 20px">Sin límite de tiempo. Las preguntas abarcan desde los fundamentos hasta el contrapunto y la música del siglo XX.</p>
          <div class="chips" style="justify-content:center;margin-bottom:22px">
            <span class="chip lg">20 preguntas</span><span class="chip lg">Selección aleatoria</span>
            ${best ? `<span class="chip ok lg">Mejor nota: ${best.pct}% (${best.score}/${best.total})</span>` : `<span class="chip lg">Sin intentos aún</span>`}
          </div>
          <button class="btn primary" id="exam-start" type="button">Comenzar examen ${ICON.arrowRight}</button>
        </div>
      </div>
    </div>`;
    return { title: "Examen final", crumbs: [{ t: "Inicio", href: "#/inicio" }, { t: "Examen final" }], html, view: "examen", after: wireExam };
  }

  function wireExam() {
    const area = document.getElementById("exam-area");
    const startBtn = document.getElementById("exam-start");
    if (!startBtn) return;
    startBtn.addEventListener("click", () => {
      const pool = [];
      ALL_LESSONS.forEach(l => (l.quiz || []).forEach((q, qi) => pool.push({ q, lesson: l, key: l.id + ":" + qi })));
      const picked = T.shuffle(pool).slice(0, Math.min(20, pool.length));
      const exam = picked.map(item => {
        const opts = item.q.options.map((text, i) => ({ text, correct: i === item.q.answer }));
        return { q: item.q.q, opts: T.shuffle(opts), explain: item.q.explain, lesson: item.lesson };
      });
      const answers = {};
      let locked = false;
      let html = `<div class="card card-pad" data-exam-form>
        <div class="quiz-head" style="margin:-8px -8px 14px;border-radius:12px;padding:12px 16px"><h3>Examen final · ${exam.length} preguntas</h3><span class="qmeta">Responde todas y pulsa «Corregir examen»</span></div>
        ${exam.map((e, qi) => `<div class="q-item" data-eq="${qi}">
          <div class="q-text"><span class="qn">${qi + 1}</span><span>${e.q}</span></div>
          <div class="q-opts">${e.opts.map((o, oi) => `<button type="button" class="q-opt" data-eq="${qi}" data-eo="${oi}"><span class="qk">${"ABCD"[oi]}</span><span>${o.text}</span></button>`).join("")}</div>
          <div class="q-explain" data-eexp="${qi}"><strong>Respuesta correcta:</strong> ${e.explain || ""} <em style="color:var(--muted)">— ${esc(e.lesson.module.title)} · ${esc(e.lesson.title)}</em></div>
        </div>`).join("")}
        <div class="quiz-foot" style="margin:14px -8px -8px;border-radius:12px;padding:14px 18px">
          <button class="btn primary" type="button" data-exam-submit>Corregir examen</button>
          <button class="btn ghost" type="button" data-exam-reset hidden>Nuevo intento</button>
          <span class="quiz-result" data-exam-result></span>
        </div>
      </div>
      <div id="exam-summary" style="margin-top:18px"></div>`;
      area.innerHTML = html;
      const form = $("[data-exam-form]", area);
      $$(".q-opt", form).forEach(b => b.addEventListener("click", () => {
        if (locked) return;
        const qi = +b.dataset.eq, oi = +b.dataset.eo; answers[qi] = oi;
        $$(`.q-opt[data-eq="${qi}"]`, form).forEach(x => x.classList.toggle("selected", x === b));
      }));
      const submitBtn = $("[data-exam-submit]", form), resetBtn = $("[data-exam-reset]", form), resultEl = $("[data-exam-result]", form);
      submitBtn.addEventListener("click", () => {
        if (locked) return;
        if (Object.keys(answers).length < exam.length) { showToast(`Te faltan ${exam.length - Object.keys(answers).length} preguntas por responder.`); return; }
        locked = true; let score = 0;
        exam.forEach((e, qi) => {
          const chosen = answers[qi]; const correctIdx = e.opts.findIndex(o => o.correct);
          if (chosen === correctIdx) score++;
          $$(`.q-opt[data-eq="${qi}"]`, form).forEach(b => {
            b.disabled = true; b.classList.remove("selected");
            const oi = +b.dataset.eo;
            if (oi === correctIdx) b.classList.add("correct"); else if (oi === chosen) b.classList.add("wrong");
          });
          $(`[data-eexp="${qi}"]`, form).classList.add("show");
        });
        const pct = Math.round(score / exam.length * 100);
        resultEl.textContent = `Nota: ${score}/${exam.length} (${pct}%)`;
        resultEl.className = "quiz-result " + (pct >= 60 ? "ok" : "bad");
        submitBtn.hidden = true; resetBtn.hidden = false;
        if (!Store.data.examBest || pct > Store.data.examBest.pct) { Store.data.examBest = { score, total: exam.length, pct, date: new Date().toISOString() }; Store.save(); }
        const best = Store.data.examBest;
        const msg = pct >= 85 ? "Dominio sólido de la ruta. ¡Excelente!" : pct >= 70 ? "Buen resultado: repasa los temas fallados y vuelve a intentarlo." : pct >= 50 ? "Vas por buen camino; vuelve a las lecciones de las preguntas falladas." : "Conviene repasar la ruta antes de repetir el examen. ¡No te desanimes!";
        $("#exam-summary", area).innerHTML = `<div class="exam-review-bar"><div class="score-big ${pct >= 60 ? "ok" : "bad"}">${pct}%</div><div style="flex:1;min-width:200px"><strong>${score} de ${exam.length} respuestas correctas</strong><div class="muted" style="font-size:.9rem">${msg} Mejor nota guardada: ${best.pct}%.</div></div><a class="btn sm soft" href="#/ruta">Volver a la ruta</a></div>`;
        $("#exam-summary", area).scrollIntoView({ behavior: "smooth", block: "center" });
        refreshChrome("examen", null);
      });
      resetBtn.addEventListener("click", () => startBtn.click());
      area.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Vista: Cuaderno                                                    */
  /* ------------------------------------------------------------------ */
  function viewCuaderno() {
    const entries = Object.keys(Store.data.notes || {}).map(id => ({ id, lesson: LESSON_INDEX[id], note: Store.data.notes[id] })).filter(e => e.lesson && e.note && (typeof e.note === "string" ? e.note.trim() : (e.note.text || "").trim()));
    entries.sort((a, b) => (new Date(b.note.date || 0)) - (new Date(a.note.date || 0)));
    let body;
    if (!entries.length) {
      body = `<div class="empty-state"><div class="es-ico">✎</div><h3>Tu cuaderno está vacío</h3><p>Cuando escribas apuntes en cualquier lección aparecerán aquí, ordenados por fecha.</p><a class="btn primary" href="#/leccion/${ALL_LESSONS[0].id}">Ir a la primera lección</a></div>`;
    } else {
      body = `<div class="note-grid">${entries.map(e => {
        const date = e.note.date ? new Date(e.note.date).toLocaleDateString("es", { day: "numeric", month: "short", year: "numeric" }) : "";
        return `<div class="note-card" data-note-card="${e.id}"><span class="nc-mod">Módulo ${e.lesson.module.number} · ${esc(e.lesson.module.title)}</span><h3>${esc(e.lesson.title)}</h3><p>${esc(e.note.text || "")}</p><span class="nc-date">${date}</span><div class="chips"><a class="btn xs primary" href="#/leccion/${e.id}">Abrir lección</a><button class="btn xs ghost" type="button" data-del-note="${e.id}">${ICON.trash} Eliminar</button></div></div>`;
      }).join("")}</div>`;
    }
    const html = `<div class="page">
      <div class="page-head"><div class="eyebrow">Tus apuntes</div><h1>Mi cuaderno</h1><p>Aquí se reúnen los apuntes que escribes al final de cada lección. Se almacenan solo en este navegador.</p></div>
      ${body}
    </div>`;
    return {
      title: "Mi cuaderno", crumbs: [{ t: "Inicio", href: "#/inicio" }, { t: "Mi cuaderno" }], html, view: "cuaderno",
      after() {
        $$("[data-del-note]", main).forEach(b => b.addEventListener("click", () => {
          delete Store.data.notes[b.dataset.delNote]; Store.save(); showToast("Nota eliminada"); route(true);
        }));
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /*  Buscador                                                           */
  /* ------------------------------------------------------------------ */
  const SEARCH_INDEX = [];
  function stripHtml(s) { return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function buildSearchIndex() {
    ALL_LESSONS.forEach(l => {
      let text = [l.title, l.subtitle, l.intro, (l.objectives || []).join(" "), (l.takeaways || []).join(" ")].join(" ");
      (l.sections || []).forEach(s => { text += " " + [s.h, s.title, s.html, stripHtml((s.rows || []).map(r => r.join(" ")).join(" ")), (s.items || []).join(" ")].join(" "); });
      (l.exercises || []).forEach(e => { text += " " + stripHtml(e.prompt); });
      SEARCH_INDEX.push({ type: "lesson", title: l.title, sub: `Módulo ${l.module.number} · ${l.module.title}`, href: "#/leccion/" + l.id, text: norm(text) });
    });
    TOOLS.forEach(t => SEARCH_INDEX.push({ type: "tool", title: t.name, sub: "Herramienta interactiva", href: "#/herramientas/" + t.id, text: norm(t.name + " " + t.desc) }));
    GLOSARIO.forEach(g => SEARCH_INDEX.push({ type: "glossary", title: g.t, sub: "Glosario · " + g.cat, href: "#/glosario", gloss: g.t, text: norm(g.t + " " + stripHtml(g.d) + " " + g.cat) }));
  }
  buildSearchIndex();

  let searchActive = 0, searchResults = [];
  function openSearch() {
    const m = document.getElementById("search-modal"); m.hidden = false; document.body.classList.add("no-scroll");
    const input = document.getElementById("search-input"); input.value = ""; input.focus(); runSearch(""); searchActive = 0;
  }
  function closeSearch() {
    document.getElementById("search-modal").hidden = true; document.body.classList.remove("no-scroll");
  }
  function runSearch(q) {
    const box = document.getElementById("search-results");
    q = norm(q.trim());
    if (!q) {
      searchResults = [
        ...ALL_LESSONS.filter(l => l.id === (nextLesson() || {}).id).map(l => ({ type: "lesson", title: l.title, sub: "Sugerencia · continuar la ruta", href: "#/leccion/" + l.id })),
        ...TOOLS.slice(0, 4).map(t => ({ type: "tool", title: t.name, sub: "Herramienta interactiva", href: "#/herramientas/" + t.id }))
      ];
    } else {
      const terms = q.split(/\s+/).filter(Boolean);
      searchResults = SEARCH_INDEX.map(item => {
        let score = 0; const nt = norm(item.title);
        for (const t of terms) {
          if (!item.text.includes(t)) return null;
          if (nt.includes(t)) score += 8; else score += item.text.includes(t) ? 1 : 0;
        }
        if (nt === q) score += 20;
        return { item, score };
      }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 14).map(x => x.item);
    }
    searchActive = 0;
    if (!searchResults.length) { box.innerHTML = `<div class="search-empty">Sin resultados para «${esc(q)}». Prueba con otro término (cadencia, séptima, retardo, atonalismo…).</div>`; return; }
    box.innerHTML = searchResults.map((r, i) => `<a class="search-res ${i === 0 ? "active" : ""}" data-si="${i}" href="${r.href}" ${r.gloss ? `data-gloss-jump="${esc(r.gloss)}"` : ""}>
      <span class="sr-type ${r.type === "glossary" ? "g" : r.type === "tool" ? "t" : ""}">${r.type === "lesson" ? "Lec" : r.type === "tool" ? "Lab" : "Glos"}</span>
      <span><b>${esc(r.title)}</b><span>${esc(r.sub)}</span></span></a>`).join("");
    $$(".search-res", box).forEach(a => a.addEventListener("click", () => {
      if (a.dataset.glossJump) pendingGloss = a.dataset.glossJump;
      closeSearch();
    }));
  }
  function moveSearch(dir) {
    if (!searchResults.length) return;
    searchActive = (searchActive + dir + searchResults.length) % searchResults.length;
    $$(".search-res", document.getElementById("search-results")).forEach((a, i) => a.classList.toggle("active", i === searchActive));
    const a = $$(".search-res", document.getElementById("search-results"))[searchActive];
    if (a) a.scrollIntoView({ block: "nearest" });
  }

  /* ------------------------------------------------------------------ */
  /*  Router                                                             */
  /* ------------------------------------------------------------------ */
  function viewNotFound() {
    return { title: "Página no encontrada", crumbs: [{ t: "Inicio", href: "#/inicio" }, { t: "No encontrada" }],
      html: `<div class="page"><div class="empty-state"><div class="es-ico">𝄽</div><h3>No encontramos esa página</h3><p>Puede que el enlace esté incompleto o que la lección haya cambiado de lugar.</p><a class="btn primary" href="#/inicio">Volver al inicio</a></div></div>`, view: "inicio" };
  }

  let currentView = null;
  function route(silentScroll) {
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
    const raw = location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean).map(p => { try { return decodeURIComponent(p); } catch (e) { return p; } });
    const view = parts[0] || "inicio";
    let res;
    if (view === "inicio" || view === "") res = viewHome();
    else if (view === "ruta") res = viewRuta();
    else if (view === "leccion") res = viewLesson(parts[1]);
    else if (view === "herramientas") res = parts[1] ? viewTool(parts[1]) : viewTools();
    else if (view === "glosario") res = viewGlosario();
    else if (view === "fuentes") res = viewFuentes();
    else if (view === "examen") res = viewExamen();
    else if (view === "cuaderno") res = viewCuaderno();
    else res = viewNotFound();

    currentView = res.view;
    document.title = res.title + " · Ruta Armónica";
    main.innerHTML = res.html;
    document.getElementById("crumbs").innerHTML = (res.crumbs || []).map((c, i, arr) => (i === arr.length - 1) ? `<span class="cur">${esc(c.t)}</span>` : `<a href="${c.href || "#/inicio"}">${esc(c.t)}</a><span class="sep">/</span>`).join("");
    closeSidebar();
    refreshChrome(res.view, res.lesson ? res.lesson.id : null);
    // Hidratar partituras y widgets
    try { window.Staff.hydrate(main); } catch (e) { console.warn(e); }
    try { window.Widgets.mountAll(main); } catch (e) { console.warn(e); }
    if (res.view === "leccion" && res.lesson && !/[?&]r=/.test(location.search)) {
      // el TOC usa desplazamiento suave dentro de la página; evitamos que el hash cambie de ruta
    }
    if (typeof res.after === "function") { try { res.after(); } catch (e) { console.warn(e); } }
    if (res.view === "leccion" && res.lesson) wireLesson(res.lesson);
    // Resaltar enlace de glosario pendiente tras navegar
    if (res.view === "glosario") { /* handled in after */ }
    if (!silentScroll) window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ */
  /*  Eventos globales                                                   */
  /* ------------------------------------------------------------------ */
  document.getElementById("menu-btn").addEventListener("click", () => {
    const sb = document.getElementById("sidebar");
    if (sb.classList.contains("open")) closeSidebar(); else openSidebar();
  });
  document.getElementById("scrim").addEventListener("click", closeSidebar);
  document.getElementById("theme-btn").addEventListener("click", toggleTheme);
  document.getElementById("search-open").addEventListener("click", openSearch);
  document.getElementById("search-modal").addEventListener("click", e => { if (e.target.id === "search-modal") closeSearch(); });
  document.getElementById("search-input").addEventListener("input", e => runSearch(e.target.value));
  document.getElementById("search-input").addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); moveSearch(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveSearch(-1); }
    else if (e.key === "Enter") {
      e.preventDefault();
      const a = $$(".search-res", document.getElementById("search-results"))[searchActive];
      if (a) { if (a.dataset.glossJump) pendingGloss = a.dataset.glossJump; closeSearch(); if (a.getAttribute("href") === location.hash) route(); else location.hash = a.getAttribute("href"); }
    }
  });
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); if (document.getElementById("search-modal").hidden) openSearch(); else closeSearch(); }
    if (e.key === "Escape") { if (!document.getElementById("search-modal").hidden) closeSearch(); closeSidebar(); }
    if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName) && document.getElementById("search-modal").hidden) { e.preventDefault(); openSearch(); }
  });
  // Enlaces internos: cerrar sidebar y controlar same-hash
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href^='#']");
    if (!a) return;
    const href = a.getAttribute("href");
    if (href === location.hash) { e.preventDefault(); route(); return; }
    if (a.hasAttribute("data-nav")) closeSidebar();
  });
  // Al cambiar el hash, cerrar sidebar
  window.addEventListener("hashchange", () => { closeSidebar(); route(); });

  /* ------------------------------------------------------------------ */
  /*  Inicio                                                             */
  /* ------------------------------------------------------------------ */
  applyTheme();
  if (!location.hash) {
    try { history.replaceState(null, "", "#/inicio"); } catch (e) { location.hash = "#/inicio"; }
  }
  route();
})();
