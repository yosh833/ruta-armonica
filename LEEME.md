# Ruta Armónica · Armonía, Contrapunto y Música del siglo XX

Aplicación web interactiva de nivel universitario para estudiar **armonía y contrapunto** a partir de cinco obras de referencia:

- **Armonía I** — Violeta Lárez (UNEARTE)
- **Armonía II** — Violeta Lárez (UNEARTE)
- **Contrapunto para Hoy** — Miguel Astor (UNEARTE)
- **Armonía** — Walter Piston
- **Manual de contrapunto severo** — Rafael Fernández de Larrinoa (2010)

> **Nota:** la versión publicada en línea no incluye los PDF originales (obras de terceros); la aplicación funciona completa sin ellos.

Es un curso completo y autocontenido: ruta de aprendizaje en 11 módulos y 60 lecciones, teoría esencial, 76 ejemplos musicales dibujados y con sonido (10 de ellos con pentagramas rítmicos de dos voces), 19 laboratorios interactivos dentro de las lecciones, 9 herramientas independientes, 180 ejercicios prácticos con pistas y soluciones comentadas (con pentagramas de material dado y de solución modelo en el taller de contrapunto severo), 180 preguntas de repaso, glosario de 111 términos, cuaderno de apuntes y examen final aleatorio.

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
| 02 | Frase, cadencia y melodía | 4 | Armonía I, caps. 4, 7 y 10 · Piston, caps. 7, 9, 11, 13 y 19 · Astor, Parte II |
| 03 | Expansión del modo y séptima de dominante | 5 | Armonía I, caps. 10–15 · Piston, caps. 14–17 · Armonía II, cap. 6 |
| 04 | Tríadas secundarias y tonalidad ensanchada | 6 | Armonía II, caps. 1–7 · Piston, caps. 16, 20 y 25–28 |
| 05 | Acordes extendidos | 5 | Armonía II, caps. 8–13 · Piston, caps. 17 y 24 |
| 06 | Contrapunto modal: el arte de la línea | 6 | Astor, Parte I, caps. I–V |
| 07 | Del contrapunto florido al motete | 3 | Astor, Parte I, caps. VI–X |
| 08 | Contrapunto tonal: Bach como modelo | 6 | Astor, Parte II, caps. I–VI · Piston, cap. 13 y Apéndice 2 |
| 09 | Contrapunto y armonía del siglo XX | 6 | Astor, Parte III, caps. I–VI · Piston, caps. 29–32 |
| 10 | Taller de contrapunto severo: las cinco especies | 8 | Manual de contrapunto severo (pp. 1–31) · en diálogo con Astor, Parte I |

Cada lección incluye: objetivos, introducción, secciones de teoría con lo esencial del tema, ejemplos con partitura y audio, avisos sobre errores frecuentes, referencias a los capítulos o páginas de los libros, un repaso de tres preguntas con corrección automática, dos o tres ejercicios con pista y solución comentada, ideas clave y un espacio de apuntes. Cada módulo propone además un **proyecto práctico**.

### El Módulo 10 (Taller de contrapunto severo)

Basado en el **Manual de contrapunto severo** de Rafael Fernández de Larrinoa, es un taller completo organizado en cinco especies al estilo de Palestrina:

1. **El sistema de especies y el estilo de Palestrina** — objetivos, especies, consonancias perfectas/imperfectas, disonancias y disonancias condicionales.
2. **Reglas comunes a las cinco especies** — voces y distancias, octavas y quintas paralelas, sucesivas e intermitentes, cruzamientos, unísonos, inicio y final, criterios positivos (movimiento contrario, clímax, gran salto).
3. **La línea melódica** — saltos permitidos, compensación, saltos compuestos, varietas, modos naturales y transportados, música ficta.
4. **Primera especie (redondas)** — contraposición, alternancia de terceras y sextas, cláusula final, comparación con el modelo 1:1 de Astor.
5. **Segunda especie (blancas)** — arsis y thesis, nota de paso, errores típicos, puentes de segundas, cambio de registro.
6. **Tercera especie (negras)** — nota de paso, floreo, cambiata, saltos en negras.
7. **Cuarta especie (síncopas de redonda)** — retardos 7–6, 4–3 y 2–3, errores comunes, series de síncopas.
8. **Quinta especie (contrapunto florido)** — fórmulas rítmicas, marchas de negras, tratamiento de la disonancia, contrapunto libre e imitativo y fórmulas cadenciales.

Los ejemplos y muchos ejercicios de este módulo se muestran en **pentagramas rítmicos**: dos pentagramas alineados (contrapunto y cantus firmus) con compases, claves, armaduras, cifra de compás, redondas, blancas, negras, corcheas unidas por barras, puntillos, silencios y ligaduras de prolongación. El ejercicio y su solución se pueden escuchar con el botón «Escuchar».

---

## Herramientas interactivas

**Dentro de las lecciones** (19 laboratorios): explorador de escalas y acordes, constructor de acordes con inversiones, laboratorio de intervalos, progresiones funcionales, laboratorio de especies 1:1 (con pentagrama rítmico en vivo, validación de consonancias, quintas y octavas consecutivas, directas y melodía, y solución modelo), calculadora de conjuntos, matriz dodecafónica, etc.

**Herramientas independientes** (menú *Herramientas*):

1. Explorador de escalas y acordes
2. Constructor de acordes
3. Laboratorio de intervalos
4. Círculo de quintas
5. Progresiones funcionales
6. Entrenador auditivo (intervalos, acordes y cadencias)
7. Laboratorio de especies 1:1 sobre cantus firmus dórico (con pentagrama)
8. Matriz dodecafónica (formas P, I, R, RI)
9. Calculadora de conjuntos (orden normal, forma prima, vector interválico)

---

## Funcionamiento técnico

- **Sin dependencias externas**: HTML, CSS y JavaScript puro. No hay que instalar nada ni compilar. Funciona abriendo el archivo local (`file://`).
- **Audio**: se sintetiza en tiempo real con la Web Audio API (no se descarga ningún archivo de sonido). Los pentagramas rítmicos respetan las duraciones y los silencios.
- **Partituras**: se dibujan al vuelo en SVG. Hay dos modos:
  - *Modo armónico* (ejemplos de los módulos 0–9): notas y acordes en redondas con etiquetas de función, sin figuras rítmicas.
  - *Modo rítmico* (módulo 10 y laboratorio de especies): uno o dos pentagramas alineados, con cifra de compás, barras de compás, plicas, corcheas con barras de unión o corchetes, puntillos, silencios (redonda, blanca, negra, corchea) y ligaduras de prolongación. Admite redondas, blancas, negras, corcheas, negras con puntillo, blancas con puntillo y dobles pentagramas (contrapunto + cantus firmus).
- **Progreso**: se guarda solo en tu navegador (`localStorage`, clave `ruta-armonica-v1`): lecciones completadas, mejores notas de repaso, examen final, ejercicios resueltos y apuntes. No se envía nada a ningún servidor. Para reiniciar el progreso, borra los datos del sitio en tu navegador o ejecuta en la consola: `localStorage.removeItem('ruta-armonica-v1')`.
- **Tema claro/oscuro**, diseño responsive (móvil, tableta, escritorio) y estilos de impresión.
- **Atajos**: `Ctrl + K` o `/` abren el buscador; `Esc` lo cierra.

### Estructura de archivos

```
index.html                 Estructura de la aplicación
logo.png                   Logotipo de la UNEARTE (logo principal de la página)
iniciar-app.bat            Abre la app en el navegador (Windows; solo en la carpeta local)
css/styles.css             Estilos (temas claro/oscuro, componentes, impresión)
js/core.js                 Teoría musical (notas, intervalos, escalas, acordes) y síntesis de audio
js/staff.js                Renderizador SVG de partituras (modo armónico y modo rítmico)
js/widgets.js              Laboratorios interactivos
js/app.js                  Router, vistas, progreso, buscador, repaso y examen
js/data/glosario.js        111 términos de glosario
js/data/modulo0.js … modulo10.js   Contenido completo de los 11 módulos
LEEME.md                   Este archivo
*.pdf                      Los cinco libros originales (solo en la carpeta local; no se publican en línea)
```

### Cómo editar o ampliar el contenido

Todo el contenido está en `js/data/moduloN.js`. Cada archivo hace `window.COURSE_MODULES.push({...})` con los datos del módulo: `id`, `number`, `title`, `color`, `tagline`, `description`, `sources`, `sourceIds`, `project` y `lessons`. Cada lección tiene `id`, `title`, `subtitle`, `minutes`, `level`, `sources`, `objectives`, `intro`, `sections`, `exercises`, `quiz` y `takeaways`. Los tipos de sección disponibles son `text`, `note` (`clave`, `ojo`, `fuente`, `tip`), `example`, `widget` (`explorador`, `constructor`, `intervalos`, `progresiones`, `circulo`, `entrenamiento`, `especies`, `matriz`, `conjuntos`), `table`, `list` y `html`.

- **Ejemplos armónicos**: `staff: { clef, events: [{ n: ['C4','E4','G4'], l: 'T', s: 'I' }] }`.
- **Ejemplos rítmicos**: `staff: { staves: [{ clef: 'treble', events: [...] }, { clef: 'bass', events: [...] }], barLabels: [...] }`, donde cada evento es `{ n: ['A4'], d: 2 }` (`d` = duración en negras: 4 redonda, 2 blanca, 1 negra, 0.5 corchea; `dot: true` añade el puntillo; `rest: true` es silencio; `tie: true` liga con la nota siguiente del mismo sonido).
- **Ejercicios con pentagrama**: un ejercicio puede incluir `givenStaff` (material dado, se muestra bajo el enunciado) y `solutionStaff` (solución modelo, se muestra al pulsar «Ver solución»), además de `givenLabel` y `solutionLabel`.

Tras editar, recarga la página.

---

## Sobre las fuentes y el rigor

- Los PDF de esta carpeta **no se han modificado**. La aplicación resume y reorganiza sus contenidos didácticamente.
- **Armonía I** y **Armonía II** (Violeta Lárez) aportan el cifrado funcional (T, S, D, SII, TVI, DIII, DVII, sII♭, D7, D/9…), el método de enlace de acordes, las notas extrañas, las cadencias, las escalas variantes, las tríadas secundarias, las modificaciones cromáticas y los acordes extendidos (incluido el «acorde chopiniano»).
- **Contrapunto para Hoy** (Miguel Astor) aporta los modos y la música ficta, las reglas melódicas, los modelos 1:1, 2:1, 4:1 y retardos, la mezcla de disonancias, el estilo polifónico, el contrapunto libre, imitado y de motete, el coral, el minueto, la imitación y el contrapunto invertible, la invención a dos voces y la Parte III completa (diatonismo libre, atonalismo, dodecafonismo, Bartók, Hindemith y Messiaen).
- **Manual de contrapunto severo** (Rafael Fernández de Larrinoa, 2010) aporta la organización en cinco especies de Fux con el estilo de Palestrina como referencia: reglas comunes, octavas y quintas paralelas/sucesivas/intermitentes, saltos y compensación, saltos compuestos, varietas, modos naturales y transportados, música ficta, reglas de inicio y final, criterios positivos de realización, primera a quinta especie, nota de paso, floreo, cambiata, saltos en negras, retardos 7–6, 4–3 y 2–3, series de síncopas, fórmulas rítmicas del contrapunto florido, marchas de negras, contrapunto libre e imitativo y fórmulas cadenciales. El PDF de este Manual no tiene una capa de texto utilizable (el texto extraído está mal codificado): su contenido se transcribió mediante reconocimiento óptico de caracteres (OCR) de las páginas escaneadas y se revisó y reorganizó didácticamente.
- **Armonía** (Walter Piston) aporta el marco general, las escalas e intervalos, la conducción de voces, el bajo cifrado, las notas extrañas, el 6/4, las cadencias, el ritmo armónico, la textura, la modulación, las dominantes secundarias, las resoluciones irregulares, la secuencia, la sexta napolitana, las sextas aumentadas y los capítulos sobre la práctica común y su superación. El PDF de Piston es un escaneo sin capa de texto: su índice se consultó directamente sobre las páginas escaneadas.
- Los ejemplos musicales son **elaboraciones didácticas propias** inspiradas en los conceptos de los libros; no reproducen las partituras escaneadas. Las soluciones modelo de los ejercicios de especies son propuestas válidas entre otras posibles.

## Limitaciones conocidas

- El audio es una síntesis de piano básica; puede sonar más artificial que un piano real y algunos acordes densos saturan ligeramente.
- El Laboratorio de especies trabaja un único cantus firmus (dórico en Re, 11 notas) y un subconjunto de reglas del modelo 1:1 (consonancias, quintas/octavas consecutivas y directas, melodía cantable). No sustituye la corrección de un profesor para otros modos o especies (2ª a 5ª).
- Los pentagramas rítmicos de los ejemplos y ejercicios están pensados para leerse y escucharse; no son un editor de partituras.
- El progreso y los apuntes son locales a cada navegador; no se sincronizan entre dispositivos.
- El examen final elige 20 preguntas al azar de las 180 del curso; cada intento es distinto.

---

## Créditos y uso

Este documento fue creado por el estudiante del PNF Música **Yoseph Abraham Guevara Schmalbach**, con el fin de ayudar a todos los estudiantes. Este material pertenece a los estudiantes de la universidad y su distribución es de forma gratuita.

---

Hecho como herramienta de estudio universitario. ¡Buen camino por la armonía y el contrapunto!
