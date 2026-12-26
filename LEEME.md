# Ruta Armónica · Armonía, Contrapunto, Formas y Músicas

Aplicación web interactiva de nivel universitario para estudiar **armonía, contrapunto, formas musicales, orquestación, música venezolana y música latinoamericana** a partir de dieciocho obras de referencia:

- **Armonía I** y **Armonía II** — Violeta Lárez (UNEARTE)
- **Contrapunto para Hoy** — Miguel Astor (UNEARTE)
- **Armonía** y **Orquestación** — Walter Piston
- **Manual de contrapunto severo** — Rafael Fernández de Larrinoa (2010)
- **Tratado práctico de armonía** — Nikolái Rimsky-Korsakov (ed. Maximilian Steinberg; trad. Jacobo y Miguel Ficher)
- **Curso de formas musicales** — Joaquín Zamacois
- **Tratado de la forma musical** — Clemens Kühn
- **Armonía** — Diether de la Motte (trad. Luis Romano Haces)
- **Harmony in Chopin** — David Damschroder (en inglés)
- **Fundamentos de la composición musical** y **Tratado de armonía** — Arnold Schoenberg
- **Guía analítica de formas musicales para estudiantes** — Francisco Llacer Pla
- **Tratado de Fuga** — André Gedalge (trad. Alexandre Schnieper y Mercedes Zavala)
- **Manifestaciones profanas (Panorama de tradiciones musicales venezolanas)** — Katrin Lengwinat (ed.), colección Francisco Curt Lange, UNEARTE / Fundación Celarg
- **Ensayos sobre música venezolana** — Alirio Díaz (Monte Ávila, 1980 / ed. ampliada 2023)
- **Música latinoamericana y caribeña** — Zoila Gómez García y Victoria Eli Rodríguez (Editorial Pueblo y Educación, 1995)

> **Nota:** la versión publicada en línea no incluye los PDF originales (obras de terceros); la aplicación funciona completa sin ellos.

Es un curso completo y autocontenido: ruta de aprendizaje en **19 módulos y 104 lecciones** (≈ 47 h de estudio), teoría esencial, **102 ejemplos musicales** dibujados y con sonido, **24 laboratorios dentro de las lecciones**, **13 herramientas independientes**, **312 ejercicios prácticos** con pistas y soluciones comentadas, **312 preguntas de repaso**, **glosario de 233 términos**, cuaderno de apuntes y examen final aleatorio.

---

## Cómo abrirla

### En línea

La aplicación está publicada en GitHub Pages: **https://yosh833.github.io/ruta-armonica/**

### En tu equipo

No necesita instalación, internet ni servidor:

1. Haz **doble clic en `index.html`** (o en `iniciar-app.bat`).
2. Se abrirá en tu navegador (Chrome, Edge, Firefox…). El audio se activa con el primer clic en cualquier botón de escucha.

### Alternativa con servidor local (opcional)

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

---

## La ruta de aprendizaje

| Módulo | Título | Lecciones | Fuentes principales |
|---|---|---|---|
| 00 | Fundamentos del lenguaje musical | 4 | Piston, caps. 1–2 y 5 · Armonía I, caps. 1–2 y 6 |
| 01 | Armonía diatónica: la tríada y la conducción de voces | 7 | Armonía I, caps. 2–9 · Piston, caps. 2–3, 6, 8–10, 12 y 18 |
| 02 | Frase, cadencia y melodía | 4 | Armonía I, caps. 4, 7 y 10 · Piston, caps. 7, 9, 11, 13, 19 · Astor, Parte II |
| 03 | Expansión del modo y séptima de dominante | 5 | Armonía I, caps. 10–15 · Piston, caps. 14–17 · Armonía II, cap. 6 |
| 04 | Tríadas secundarias y tonalidad ensanchada | 6 | Armonía II, caps. 1–7 · Piston, caps. 16, 20 y 25–28 |
| 05 | Acordes extendidos | 5 | Armonía II, caps. 8–13 · Piston, caps. 17 y 24 |
| 06 | Armonía práctica: el método de Rimsky-Korsakov | 6 | Rimsky-Korsakov, Tratado práctico de armonía, caps. I–V |
| 07 | Armonía tardorromántica y análisis en Chopin | 5 | De la Motte, Armonía · Damschroder, Harmony in Chopin, caps. 1–10 |
| 08 | Contrapunto modal: el arte de la línea | 6 | Astor, Parte I, caps. I–V |
| 09 | Taller de contrapunto severo: las cinco especies | 8 | Manual de contrapunto severo, pp. 1–31 · en diálogo con Astor, Parte I |
| 10 | Del contrapunto florido al motete | 3 | Astor, Parte I, caps. VI–X |
| 11 | Contrapunto tonal: Bach como modelo | 6 | Astor, Parte II, caps. I–VI · Piston, cap. 13 y Apéndice 2 |
| 12 | Taller de fuga: el método de Gedalge | 4 | Gedalge, Tratado de Fuga, caps. I–XIV · en diálogo con Zamacois, cap. II |
| 13 | Contrapunto y armonía del siglo XX | 6 | Astor, Parte III, caps. I–VI · Piston, caps. 29–32 |
| 14 | La forma musical: principios y análisis | 4 | Kühn, Tratado de la forma musical · Schoenberg, Fundamentos de la composición musical · Llacer Pla, Guía analítica |
| 15 | Las formas musicales I: la forma, la frase y la fuga | 5 | Zamacois, Curso de formas musicales, caps. I–II y apéndices |
| 16 | Las formas musicales II: sonata, sinfonía, géneros, variación y suite | 7 | Zamacois, caps. IV–VIII · Kühn, cap. H (variación, suite y lo cíclico) |
| 17 | Orquestación: la orquesta y sus familias | 7 | Piston, Orquestación, partes I–III |
| 18 | Música venezolana y latinoamericana | 6 | Lengwinat (ed.), Manifestaciones profanas · Alirio Díaz, Ensayos sobre música venezolana · Gómez y Rodríguez, Música latinoamericana y caribeña |

Cada lección incluye: objetivos, introducción, secciones de teoría con lo esencial del tema, ejemplos con partitura y audio, avisos sobre errores frecuentes, referencias a los capítulos o páginas de los libros, un repaso de tres preguntas con corrección automática, dos o tres ejercicios con pista y solución comentada, ideas clave y un espacio de apuntes. Cada módulo propone además un **proyecto práctico**.

### El Módulo 07 (Armonía tardorromántica y análisis en Chopin)

Basado en **Armonía** de Diether de la Motte y **Harmony in Chopin** de David Damschroder:

1. **La armonía como práctica histórica** — De la Motte y la armonía en su historia; cifrado y Schenker; pilares de tónica, Kopfton, líneas de tercera y niveles estructurales.
2. **Pilares regulares, trayectorias tonales y pilares irregulares** — las mazurcas de Chopin: pilares de tónica, trayectorias entre pilares, alternativas a la cadencia perfecta y colisiones.
3. **De Schubert a Schumann** — correspondencia de tercera, transformación cromática nota a nota, series de séptimas de libre función y liberación de la tónica.
4. **Wagner, Liszt y Debussy** — cadencias en espacio atónico y acorde de Tristán; la tonalidad como recuerdo en Liszt; slendro, tonos enteros y texturas en Debussy; de Schönberg a Messiaen.
5. **Chopin: obras maestras y síntesis del método** — cómo Damschroder analiza las grandes obras de Chopin: colisiones, armonías que emulan funciones y el diálogo con otros analistas.

### El Módulo 09 (Taller de contrapunto severo)

Basado en el **Manual de contrapunto severo** de Rafael Fernández de Larrinoa, es un taller completo organizado en cinco especies al estilo de Palestrina:

1. **El sistema de especies y el estilo de Palestrina** — objetivos, especies, consonancias perfectas/imperfectas, disonancias y disonancias condicionales.
2. **Reglas comunes a las cinco especies** — voces y distancias, octavas y quintas paralelas, sucesivas e intermitentes, cruzamientos, unísonos, inicio y final, criterios positivos (movimiento contrario, clímax, gran salto).
3. **La línea melódica** — saltos permitidos, compensación, saltos compuestos, varietas, modos naturales y transportados, música ficta.
4. **Primera especie (redondas)** — contraposición, alternancia de terceras y sextas, cláusula final, comparación con el modelo 1:1 de Astor.
5. **Segunda especie (blancas)** — arsis y thesis, nota de paso, errores típicos, puentes de segundas, cambio de registro.
6. **Tercera especie (negras)** — nota de paso, floreo, cambiata, saltos en negras, marchas de negras.
7. **Cuarta especie (síncopas de redonda)** — retardos 7–6, 4–3 y 2–3, errores comunes, series de síncopas.
8. **Quinta especie (contrapunto florido)** — fórmulas rítmicas, tratamiento de la disonancia, contrapunto libre e imitativo y fórmulas cadenciales.

Los ejemplos y muchos ejercicios de este módulo se muestran en **pentagramas rítmicos**: dos pentagramas alineados (contrapunto y cantus firmus) con compases, claves, armaduras, cifra de compás, redondas, blancas, negras, corcheas unidas por barras, puntillos, silencios y ligaduras de prolongación. El ejercicio y su solución se pueden escuchar con el botón «Escuchar». La lección de tercera especie incluye además el **taller de contrapunto** con validación automática para 1.ª, 2.ª y 3.ª especie.

### El Módulo 12 (Taller de fuga: el método de Gedalge)

Basado en el **Tratado de Fuga** de André Gedalge, complementa el estudio de la fuga de Zamacois:

1. **El sujeto, la respuesta y el contrasujeto** — definiciones y partes de la fuga; condiciones del sujeto; respuesta real y tonal, mutaciones; cualidades y construcción del contrasujeto.
2. **Exposición, contraexposición y divertimentos** — disposición de voces y contrasujetos; la contraexposición; el arte del divertimento: temas, plan armónico y melódico, imitaciones, cánones, contrario, retrógrado, aumentación y disminución.
3. **Estrechos, pedal y modulaciones** — tipos y construcción de los estrechos; pedal de dominante y de tónica; modulaciones de la fuga y construcción del estrecho final.
4. **La composición musical de la fuga y el orden del trabajo** — unidad de estilo y expresión; nuevo sujeto y modificaciones; orden del trabajo; modelos de fugas completas, práctica interactiva y proyecto de composición.

### El Módulo 14 (La forma musical: principios y análisis)

Basado en **Tratado de la forma musical** de Clemens Kühn, **Fundamentos de la composición musical** de Schoenberg y la **Guía analítica de formas musicales para estudiantes** de Francisco Llacer Pla:

1. **Conformación y coherencia** — la forma como proceso; crítica de los esquemas vacíos; repetición, variante, diversidad y contraste; fragmento fraseológico y motivo.
2. **Movimiento y equilibrio** — del gregoriano a Ockeghem, Josquin, Monteverdi, Vivaldi y Bach (Fortspinnung); organum, danza, período y frase, agrupamiento, forma Lied; frase, oración y período según Schoenberg.
3. **Lógica y desarrollo** — elaboración motívico-temática en Haydn y Beethoven; variación progresiva en Brahms, Mahler y Schoenberg; construcción y expresividad en Lutosławski, Boulez y Ligeti.
4. **Reexposición, formas cíclicas y libertad de la forma** — la herencia de lo vocal, las formas instrumentales, el acontecimiento de la reexposición, la idea de lo cíclico y los condicionantes de la libertad formal.

### Los Módulos 15 y 16 (Formas musicales según Zamacois, ampliadas con Kühn)

Basados en el **Curso de formas musicales** de Joaquín Zamacois y el **Tratado de la forma musical** de Kühn:

- **Módulo 15 (La forma, la frase y la fuga)**: la forma musical y sus principios; tema, motivo y diseño; la frase y el ictus; tipos primario, binario y ternario; el período, el proceso tonal y modulante, las reexposiciones y la asimetría; el estudio completo de la fuga: sujeto, respuesta real y tonal, mutaciones, contrasujeto, entradas, episodios, exposición, secciones, estrechos, cadencias, plan formal, fuga escolástica, tipo francés, doble fuga, fugueta, fugado y transformaciones. Incluye la práctica de fuga.
- **Módulo 16 (Sonata, sinfonía, géneros, variación y suite)**: la sonata clásica (tiempo vivo inicial: tema A, puente, tema B, cierre, desarrollo y reexposición; tiempo lento, minué y scherzo, rondó y rondó-sonata, sonata posclásica y cíclica); el cuarteto, la sinfonía y el concierto; la obertura y el preludio; el poema sinfónico, el ballet y las ilustraciones musicales; la cantata, el oratorio, la ópera y los concertantes; y dos lecciones añadidas con Kühn: **la variación y sus procedimientos** (ornamental, decorativa y amplificativa; ostinato, chacona, pasacalle, dobles, variación clásica y progresiva) y **la suite y las formas cíclicas** (suite antigua y moderna, casación, serenata, divertimento, idea de lo cíclico y transformación cíclica).

> **Nota sobre los escaneos de Zamacois:** el Curso de formas musicales disponible comprende los capítulos I, II y V–VIII y los apéndices; los capítulos III (variación) y IV (suite) solo figuran en el índice. El nuevo escaneo de la carpeta `nuevo/` está dañado (solo las dos primeras páginas tienen contenido y el resto está en blanco). Por eso la variación y la suite se desarrollan con el Tratado de la forma musical de Kühn.

### El Módulo 17 (Orquestación según Piston)

Basado en **Orquestación** de Walter Piston:

1. **La orquesta y el arte de orquestar** — los tres aspectos del tratado, método de estudio, las familias de la orquesta, el explorador de instrumentos.
2. **Las cuerdas** — afinación, extensión, disposición, arco y golpes, sur la touche, sul ponticello, col legno, sordinas, armónicos, pizzicato, divisi y dobles cuerdas.
3. **Las maderas** — familias y plantillas, flautín, flauta, flauta en Sol, oboe, corno inglés, clarinetes, clarinete bajo, fagot y contrafagot.
4. **Los metales** — serie armónica y válvulas, trompa, trompeta, trombón y tuba, sordinas, notas obstruidas y equilibrio.
5. **Percusión, arpa y teclados** — timbales, percusión determinada e indeterminada, arpa de pedales, piano, celesta, clave y órgano.
6. **Los tipos de textura (I)** — unísono orquestal (I), melodía con acompañamiento (II), melodía secundaria (III) y escritura a varias voces (IV).
7. **Los tipos de textura (II) y los problemas de orquestación** — textura contrapuntística (V), acordes (VI), textura compleja (VII); orquestar una melodía, fondo y acompañamiento, acordes, voz principal y contrapunto.

### El Módulo 18 (Música venezolana y latinoamericana)

Basado en **Manifestaciones profanas (Panorama de tradiciones musicales venezolanas)**, los **Ensayos sobre música venezolana** de Alirio Díaz y **Música latinoamericana y caribeña** de Gómez García y Eli Rodríguez:

1. **La música tradicional venezolana: funciones y enfoques** — qué es la música tradicional; criterios de definición; música utilitaria, normas sociales y música placentera; el enfoque funcional de *Manifestaciones profanas*; el aporte de Alirio Díaz.
2. **Cantos utilitarios, rituales y devocionales** — cantos de trabajo (ordeño, arreo), arrullos criollos e indígenas (Shichuke enukë yekuana), canto chamánico piaroa, velorios de angelito, cantos para bendecir la comida, diversiones orientales y juegos infantiles.
3. **Joropo, merengue y fiestas: la música placentera bailada** — joropo llanero, oriental, central y guayanés; merengue caraqueño y guasa; bambuco; gaita de furro; tambor veleño; La Llora; El Mono de Caicara; baile yonna; La Hamaca; Entierro de la Sardina; La Burriquita; parrandas; malagueña; danza zuliana; serenata.
4. **Instrumentos, géneros y creadores de la música venezolana** — cuatro, guitarra, bandola y bandolín, arpa llanera, maracas; vals, aguinaldos, serenata caroreña; Heraclio Fernández (*El diablo suelto*), Sebastián Díaz Peña (*Maricela*), Adolfo Ernst, Ramón de la Plaza, Vicente Emilio Sojo, Antonio Lauro, Laudelino Mejías, Pedro Montesinos y Alirio Díaz.
5. **Músicas de México, Centroamérica y el Caribe** — culturas autóctonas (olmecas, mayas, aztecas; escuelas y instrumentos), música colonial y mestizaje, especies y complejos genéricos (son, guaracha, danzón, mambo, chachachá, bolero, merengue, bachata, salsa, reggae, calipso, etc.) y principales autores (Chávez, Revueltas, Moncayo, Roldán, Caturla, Lecuona…).
6. **Músicas de Sudamérica: Andes, Brasil, Río de la Plata y Paraguay** — antaras, quenas y charango; huayno, cueca, chacarera, zamba, cumbia, vallenato; samba, choro y bossa nova (Villa-Lobos, Pixinguinha, Tom Jobim); tango, milonga, candombe y murga (Gardel, Piazzolla, Ginastera, Yupanqui); guarania de José Asunción Flores; síntesis del mestizaje.

---

## Herramientas interactivas

**Dentro de las lecciones** (24 laboratorios): explorador de escalas y acordes, constructor de acordes con inversiones, laboratorio de intervalos, progresiones funcionales, laboratorio de especies 1:1, **taller de contrapunto (1.ª, 2.ª y 3.ª especie)**, **práctica de fuga**, calculadora de conjuntos, matriz dodecafónica, explorador de formas musicales, explorador de la orquesta, etc.

**Herramientas independientes** (menú *Herramientas*, 13):

1. Explorador de escalas y acordes
2. Constructor de acordes
3. Laboratorio de intervalos
4. Círculo de quintas
5. Progresiones funcionales
6. Entrenador auditivo (intervalos, acordes y cadencias)
7. Laboratorio de especies 1:1 sobre cantus firmus dórico (con pentagrama)
8. Matriz dodecafónica (formas P, I, R, RI)
9. Calculadora de conjuntos (orden normal, forma prima, vector interválico)
10. Explorador de formas musicales (esquemas y escucha de las secciones)
11. Explorador de la orquesta (familias, extensiones, transposiciones y audición del registro)
12. **Taller de contrapunto (especies)** — construye líneas de 1.ª, 2.ª y 3.ª especie sobre un cantus firmus dórico en Re, escúchalas y recibe corrección automática (consonancias, paralelas, saltos, notas de paso, modelo y soluciones).
13. **Práctica de fuga** — ocho preguntas aleatorias de un banco de dieciséis sobre sujeto, respuesta, contrasujeto, exposición, contraexposición, divertimentos, estrechos, pedal y modulaciones.

---

## Funcionamiento técnico

- **Sin dependencias externas**: HTML, CSS y JavaScript puro. No hay que instalar nada ni compilar. Funciona abriendo el archivo local (`file://`).
- **Audio**: se sintetiza en tiempo real con la Web Audio API (no se descarga ningún archivo de sonido). Los pentagramas rítmicos respetan las duraciones y los silencios.
- **Partituras**: se dibujan al vuelo en SVG. Hay dos modos:
  - *Modo armónico* (ejemplos de la mayoría de los módulos): notas y acordes en redondas con etiquetas de función, sin figuras rítmicas.
  - *Modo rítmico* (Módulo 09 y ejemplos melódicos de los módulos de contrapunto): uno o dos pentagramas alineados, con cifra de compás, barras de compás, plicas, corcheas con barras de unión o corchetes, puntillos, silencios y ligaduras de prolongación. Admite redondas, blancas, negras, corcheas, negras con puntillo, blancas con puntillo y dobles pentagramas (contrapunto + cantus firmus).
- **Progreso**: se guarda solo en tu navegador (`localStorage`, clave `ruta-armonica-v1`): lecciones completadas, mejores notas de repaso, examen final, ejercicios resueltos y apuntes. No se envía nada a ningún servidor. Para reiniciar el progreso, borra los datos del sitio en tu navegador o ejecuta en la consola: `localStorage.removeItem('ruta-armonica-v1')`.
- **Tema claro/oscuro**, diseño responsive (móvil, tableta, escritorio) y estilos de impresión.
- **Atajos**: `Ctrl + K` o `/` abren el buscador; `Esc` lo cierra.

### Estructura de archivos

```
index.html                 Estructura de la aplicación (carga los 19 módulos en orden)
logo.png                   Logotipo de la UNEARTE (logo principal de la página)
iniciar-app.bat            Abre la app en el navegador (Windows; solo en la carpeta local)
css/styles.css             Estilos (temas claro/oscuro, componentes, portadas, widgets, impresión)
js/core.js                 Teoría musical (notas, intervalos, escalas, acordes) y síntesis de audio
js/staff.js                Renderizador SVG de partituras (modo armónico y modo rítmico)
js/widgets.js              Laboratorios interactivos (incluidos contrapunto y fuga)
js/app.js                  Router, vistas, progreso, buscador, repaso y examen
js/data/glosario.js        233 términos de glosario
js/data/modulo0.js … modulo18.js   Contenido completo de los 19 módulos
LEEME.md                   Este archivo
*.pdf                      Los libros originales (solo en la carpeta local; no se publican en línea)
```

### Cómo editar o ampliar el contenido

Todo el contenido está en `js/data/moduloN.js`. Cada archivo hace `window.COURSE_MODULES.push({...})` con los datos del módulo: `id`, `number`, `title`, `color`, `tagline`, `description`, `sources`, `sourceIds`, `project` y `lessons`. Cada lección tiene `id`, `title`, `subtitle`, `minutes`, `level`, `sources`, `objectives`, `intro`, `sections`, `exercises`, `quiz` y `takeaways`. Los tipos de sección disponibles son `text`, `note` (`clave`, `ojo`, `fuente`, `tip`), `example`, `widget` (`explorador`, `constructor`, `intervalos`, `progresiones`, `circulo`, `entrenamiento`, `especies`, `contrapunto`, `fuga`, `matriz`, `conjuntos`, `formas`, `orquesta`), `table`, `list` y `html`.

- **Ejemplos armónicos**: `staff: { clef, events: [{ n: ['C4','E4','G4'], l: 'T', s: 'I' }] }`.
- **Ejemplos rítmicos**: `staff: { staves: [{ clef: 'treble', events: [...] }, { clef: 'bass', events: [...] }], barLabels: [...] }`, donde cada evento es `{ n: ['A4'], d: 2 }` (`d` = duración en negras: 4 redonda, 2 blanca, 1 negra, 0.5 corchea; `dot: true` añade el puntillo; `rest: true` es silencio; `tie: true` liga con la nota siguiente del mismo sonido).
- **Ejercicios con pentagrama**: un ejercicio puede incluir `givenStaff` (material dado, se muestra bajo el enunciado) y `solutionStaff` (solución modelo, se muestra al pulsar «Ver solución»), además de `givenLabel` y `solutionLabel`.

Tras editar, recarga la página.

---

## Sobre las fuentes y el rigor

- Los PDF de esta carpeta **no se han modificado**. La aplicación resume y reorganiza sus contenidos didácticamente.
- **Armonía I** y **Armonía II** (Violeta Lárez) aportan el cifrado funcional (T, S, D, SII, TVI, DIII, DVII, sII♭, D7, D/9…), el método de enlace de acordes, las notas extrañas, las cadencias, las escalas variantes, las tríadas secundarias, las modificaciones cromáticas y los acordes extendidos (incluido el «acorde chopiniano»).
- **Contrapunto para Hoy** (Miguel Astor) aporta los modos y la música ficta, las reglas melódicas, los modelos 1:1, 2:1, 4:1 y retardos, la mezcla de disonancias, el estilo polifónico, el contrapunto libre, imitado y de motete, el coral, el minueto, la imitación y el contrapunto invertible, la invención a dos voces y la Parte III completa (diatonismo libre, atonalismo, dodecafonismo, Bartók, Hindemith y Messiaen).
- **Manual de contrapunto severo** (Rafael Fernández de Larrinoa, 2010) aporta la organización en cinco especies de Fux con el estilo de Palestrina como referencia. El PDF no tiene una capa de texto utilizable: su contenido se transcribió mediante OCR de las páginas escaneadas y se revisó y reorganizó didácticamente.
- **Armonía** y **Orquestación** (Walter Piston) aportan el marco general, la conducción de voces, el bajo cifrado, las notas extrañas, las cadencias, la modulación, las dominantes secundarias, las sextas aumentadas y la práctica común y su superación; y el conocimiento de los instrumentos, sus técnicas, los siete tipos de textura orquestal y los problemas de orquestación. Los PDF son escaneos sin capa de texto: el contenido se trabajó mediante OCR y consulta directa de las páginas.
- **Tratado práctico de armonía** (Nikolái Rimsky-Korsakov, nueva edición corregida por Maximilian Steinberg, traducción de Jacobo y Miguel Ficher, Ricordi) aporta la escuela práctica rusa: movimiento de las voces, disposición, enlace armónico y melódico, relaciones prohibidas, tríadas principales, cadencias, grados II, III, VI y VII, sucesiones y cadencias frigias, séptimas, novenas, cadenas de séptimas, corales, modulación, figuración melódica y acordes alterados.
- **Curso de formas musicales** (Joaquín Zamacois, Editorial Labor, 1959) aporta la teoría de la forma y sus elementos, las estructuras binarias y ternarias, los procesos tonal y modulante, la asimetría, los pequeños tipos formales, el estudio completo de la fuga, la sonata clásica y sus tiempos, el cuarteto, la sinfonía, el concierto, la obertura y el preludio, el poema sinfónico, el ballet y la música vocal y dramática. El escaneo disponible comprende los capítulos I, II y V–VIII y los apéndices; los capítulos III (variación) y IV (suite) solo figuran en el índice.
- **Tratado de la forma musical** (Clemens Kühn, Idea Books) aporta la forma como proceso, la conformación y coherencia, el movimiento (gregoriano, Ockeghem, Josquin, Monteverdi, Vivaldi, Bach y la Fortspinnung), el equilibrio y la forma Lied, la lógica y elaboración motívico-temática, la variación progresiva, la reexposición, la idea de lo cíclico, la variación y la suite. Es la fuente principal del Módulo 14 y de las lecciones de variación y suite del Módulo 16.
- **Armonía** (Diether de la Motte, Idea Books, trad. Luis Romano Haces) aporta la historia de la armonía a través de compositores y épocas: correspondencia de tercera, series de séptimas de libre función, liberación de la tónica, cadencias en espacio atónico, acorde de Tristán, tonalidad como recuerdo, slendro, tonos enteros y la armonía de Schönberg a Messiaen. Es la fuente principal del Módulo 07 junto con Damschroder.
- **Harmony in Chopin** (David Damschroder, Cambridge University Press, 2012, PDF en inglés) aporta el análisis de las mazurcas y de las grandes obras de Chopin mediante pilares de tónica, líneas de tercera, trayectorias tonales, pilares irregulares, colisiones y armonías que emulan funciones. Los conceptos se explican en español en el Módulo 07.
- **Fundamentos de la composición musical** (Arnold Schoenberg) aporta el fragmento fraseológico, el motivo, la oración y el período, la variación progresiva y la construcción de temas y formas; en la ruta complementa el Módulo 14.
- **Tratado de armonía** (Arnold Schoenberg) complementa el Módulo 07 y el Módulo 13 con la mirada del compositor sobre el cromatismo, la modulación y la disolución de la tonalidad.
- **Guía analítica de formas musicales para estudiantes** (Francisco Llacer Pla, Conservatorio de Valencia) aporta el método didáctico de análisis formal por lecciones; complementa el Módulo 14.
- **Tratado de Fuga** (André Gedalge, trad. Alexandre Schnieper y Mercedes Zavala) aporta el método completo de construcción de la fuga: sujeto, respuesta real y tonal, mutaciones, contrasujeto, exposición, contraexposición, divertimos, estrechos, pedal, modulaciones y orden del trabajo. Es la fuente principal del Módulo 12.
- **Manifestaciones profanas (Panorama de tradiciones musicales venezolanas)** (Katrin Lengwinat, ed.; UNEARTE / Fundación Celarg) aporta la definición funcional de la música tradicional venezolana: música utilitaria, música para reforzar normas sociales y música placentera bailada y no bailada; es la fuente principal del Módulo 18 junto con Díaz y Gómez–Rodríguez.
- **Ensayos sobre música venezolana** (Alirio Díaz, Monte Ávila) aporta la investigación histórica sobre *El diablo suelto*, *Maricela*, los instrumentos (bandolín, bandola, cuatro, arpa), la serenata caroreña, los creadores (Sojo, Lauro, Mejías) y los primeros estudiosos del folclor venezolano.
- **Música latinoamericana y caribeña** (Zoila Gómez García y Victoria Eli Rodríguez, 1995) aporta el panorama continental «desde el Río Bravo hasta la Patagonia»: culturas autóctonas, música colonial y mestizaje, especies y complejos genéricos y principales autores de los siglos XIX y XX.
- Los ejemplos musicales son **elaboraciones didácticas propias** inspiradas en los conceptos de los libros; no reproducen las partituras escaneadas. Las soluciones modelo de los ejercicios de especies son propuestas válidas entre otras posibles.

## Limitaciones conocidas

- El audio es una síntesis de piano básica; puede sonar más artificial que un piano real y algunos acordes densos saturan ligeramente. En el explorador de la orquesta, la audición sirve para situar la altura y la extensión de cada instrumento, no para imitar su timbre real.
- El Laboratorio de especies y el Taller de contrapunto trabajan un único cantus firmus (dórico en Re, 11 notas) y un subconjunto de reglas de las especies 1.ª a 3.ª (consonancias, quintas/octavas consecutivas y directas, saltos, notas de paso, floreos y cambiata). No sustituyen la corrección de un profesor para otros modos o para las especies 4.ª y 5.ª.
- Los pentagramas rítmicos de los ejemplos y ejercicios están pensados para leerse y escucharse; no son un editor de partituras.
- El escaneo disponible del Curso de formas musicales de Zamacois no incluye los capítulos III (variación) y IV (suite); por eso se cubren con el Tratado de la forma musical de Kühn en el Módulo 16. El nuevo escaneo completo de la carpeta `nuevo/` resultó dañado (páginas en blanco).
- El PDF de la carpeta `nuevo/` atribuido a Rodolfo Alchourrón está corrupto/truncado (sin páginas legibles) y no se pudo analizar ni integrar.
- Las extensiones de los instrumentos que muestra el explorador de la orquesta son aproximadas y pueden variar según el modelo del instrumento y la escuela de orquestación.
- El progreso y los apuntes son locales a cada navegador; no se sincronizan entre dispositivos.
- El examen final elige 20 preguntas al azar entre las 312 del curso; cada intento es distinto.

---

## Créditos y uso

Este documento fue creado por el estudiante del PNF Música **Yoseph Abraham Guevara Schmalbach**, con el fin de ayudar a todos los estudiantes. Este material pertenece a los estudiantes de la universidad y su distribución es de forma gratuita.

---

Hecho como herramienta de estudio universitario. ¡Buen camino por la armonía, el contrapunto, las formas y las músicas!
