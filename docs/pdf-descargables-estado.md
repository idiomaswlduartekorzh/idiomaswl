# PDF descargables — estado

Qué hay publicado, qué lo comprueba y qué queda pendiente. Léelo antes de tocar
`src/lib/pdf/`, `public/fonts/` o cualquier botón de descarga.

## Qué hay

Cinco destrezas descargables en los ocho idiomas, todas sobre la misma plantilla
membretada. La descarga es libre y de un clic: no pide correo.

| Destreza | Generador | Enganchado en |
|---|---|---|
| Gramática (465 temas) | `generateGrammarPdf.ts` | `GrammarTopicClient` |
| Lectura (210 lecturas) | `generateReadingPdf.ts` | `ReadingLesson` |
| Vocabulario | `generateVocabularyPdf.ts` | `VocabularyJourney` (páginas de BLOQUE) |
| Historias | `generateStoryPdf.ts` | `StoryEngine` (pantalla de entrada) |
| Escritura | `generateWritingPdf.ts` | `IntegratedWritingPractice` |
| Los 100 verbos irregulares | `generateVerbsResourcePdf.ts` | dentro de `ingles/a2/gramatica/past-simple-irregular` |

IELTS Listening ya ofrece 40 hojas de estudiante en sus prácticas por set. El
[PR #15](https://github.com/idiomaswlduartekorzh/idiomaswl/pull/15), publicado en producción,
añadió hojas para Goethe A1 (10 sets, por destreza y por Teil) y TOEFL iBT 2026
(20 simulacros completos y 20 prácticas independientes de Listening). Los PDF
nacen del mismo mock que ve el estudiante:
`examWorksheetContent.ts` proyecta solo campos imprimibles y `generateExamWorksheetPdf.ts`
compone el PDF con la plantilla. No imprime claves, soluciones, transcripciones ni guiones de
Listen and Repeat. El audio se abre desde la práctica viva.

La ampliación de la rama de unificación añade botones por destreza en los 40 sets
TOEFL e IELTS, y por Task/Part/Pasaje en las prácticas independientes de IELTS.
Goethe A1–B1 ofrece dos escalas de descarga: cada Teil por separado y toda la
destreza reunida en un solo PDF. Los cuadernillos completos conservan el orden
oficial de los Teile y terminan con un `Antwortbogen` en alemán; Schreiben añade
hojas pautadas y Sprechen un `Notizblatt`. La composición de Goethe Lesen
Teil 1 intercala Text A con sus preguntas antes de Text B; Teil 2 coloca la
lámina de anuncios junto a cada pregunta, y Teil 3 presenta cada aviso como
recuadro. Los gráficos y diagramas de IELTS, incluidos los SVG, se imprimen
junto a sus tareas. La plantilla `brandedDoc.ts` sigue siendo la misma.

Las introducciones de práctica de IELTS (20 sets), Goethe A1 (7), Cambridge B2
First/FCE (10) y TOEFL (20) ofrecen además dos PDF editoriales por set: la
transcripción del audio y las claves con criterios para tareas abiertas. Son 57
pares descargables resueltos desde un registro común, sin enlaces manuales por
página. Las claves se generan desde el mismo catálogo que usa la corrección de
la plataforma y se sirven desde `public/downloads/exam-answer-keys/`.

IELTS 21–40 añade 20 cuadernillos públicos de candidato y 20 paquetes privados
de revisión que reúnen clave y transcripción. Los cuadernillos se sirven desde
`public/downloads/ielts/`; los paquetes de staff nunca viven en `public/` y se
entregan mediante la ruta autenticada de materiales del examen.

`npm run check:exam-worksheets` comprueba los 70 sets, el recorte por Teil y por
destreza completa, la numeración continua de los Antwortbogen Goethe,
los grupos texto/preguntas de Goethe, las láminas públicas, la numeración 1–40
de IELTS Listening y Reading, las 34 preguntas de TOEFL Listening, el orden de
opciones y los canarios de privacidad. Corre en `prebuild`.

## Cómo está montado

- **`brandedDoc.ts`** es la plantilla: píldoras del logo en las esquinas, logo
  arriba a la derecha, copyright y licencia abajo, en TODAS las páginas. El
  membrete se dibuja al final, sobre las páginas ya creadas, porque es la única
  forma de que las que abre `jspdf-autotable` por su cuenta también salgan
  membretadas.
- **`sanitize.ts`** es el único sitio donde se decide qué se puede imprimir. Lo
  comparten el navegador y los guiones de `scripts/` **a propósito**: si el
  recorte de fuentes y el saneado salieran de sitios distintos, discreparían, y
  la discrepancia se ve como un hueco en blanco dentro del PDF de un estudiante.
- **`languages.ts`** dice qué idioma necesita qué alfabeto. Es también donde
  vive el interruptor de qué idiomas ofrecen descarga.
- **`PdfDownloadButton.tsx`** es el único punto por el que pasan todas las
  descargas del sitio. Cuando haya suscripción, el candado va ahí.
- **`ExamPracticeDownloads.tsx`** presenta los dos recursos editoriales ya
  generados de cada set. Sus rutas se obtienen de `transcript-resource.ts` y no
  se construyen desde texto visible ni desde datos de usuario.

## Tipografías

Los PDF en coreano, japonés y ruso llevan la tipografía dentro: Helvetica, la
que trae el formato, solo escribe latino, y esos alfabetos no se pierden, se
corrompen.

No son las Noto completas. La coreana entera son 10 MB y jsPDF no sabe recortar:
mete el archivo entero en cada documento. Nuestro contenido coreano usa 745
caracteres de los 11.000 del hangul, así que se recorta a esos y baja a 208 KB.

- Regenerar: `node scripts/build-pdf-fonts.mjs --src <carpeta>` (lee su cabecera;
  las Noto originales NO se commitean, son 22 MB).
- Vigilar: `npm run check:pdf-fonts`, dentro del prebuild. Para el build si el
  contenido estrena un carácter que el recorte no trae. **No lo silencies**: ese
  carácter saldría en blanco y no se nota hasta que alguien abre el PDF.

El japonés NO se sirve con la fuente coreana aunque esta cubra los dos
alfabetos: daría formas de trazo coreanas en algunos kanji a un estudiante de
japonés. El precio es que la lección de japonés A2 que compara con el coreano
pierde ese ejemplo en el PDF, y el propio PDF lo dice.

## Trampas comprobadas (no son teoría)

- `jspdf-autotable` **no hereda** la fuente del documento. Hay que pasarle
  `font: familia` en `styles` y `headStyles`, o el cuerpo del PDF coreano sale
  bien y sus tablas salen como basura.
- La `œ` francesa y las comillas curvas SÍ caben en CP1252. Filtrar por `> 255`
  escribía mal el francés.
- Media transcripción fonética enseña una pronunciación falsa: si dentro de
  `/…/` hay símbolos AFI, se quita el grupo entero, no los caracteres sueltos.
- Un recuadro (`callout`) más alto que una página se salía del papel y pisaba el
  copyright. Ahora se degrada a título + párrafo, que sí paginan.
- `.map(S)` pasa el índice como segundo argumento de `S`. Si algún día `S` gana
  un segundo parámetro, eso lo activa sin que nadie lo pida.
- `VocabularyJourney` vive en las páginas de bloque, no en el índice del nivel:
  buscar el botón en el índice da cero y parece un fallo que no existe.

## Cuadernos de la hora A1

Cada idioma de `/practica/la-hora` ofrece una guía ilustrada, un cuaderno de seis niveles y sus soluciones. Los 24 PDF se sirven desde `/api/site-materials` con el acceso habitual de los materiales. Las siete series nuevas viven en `private/site-materials/<idioma>-a1/grammar/relojes/`. La serie alemana conserva sus nombres y enlaces.

Para regenerar las siete series, exporta el contenido de la lección con el cargador del repositorio y ejecuta el generador con ReportLab y Pillow instalados. La guía incluye las escenas bilingües y el cuaderno deja los relojes de práctica sin resolver.

```sh
node --experimental-strip-types --loader ./tests/ts-paths-loader.mjs scripts/export-clock-lessons.mjs
python3 scripts/generate-clock-materials.py
```

## Pendiente

- El piloto de Reading B2–C2 añadió caracteres japoneses y coreanos. Los recortes `welearn-ja-{400,700}.ttf` y `welearn-ko-{400,700}.ttf` se regeneraron el 10 de noviembre de 2026 desde Noto Sans oficiales; `check:pdf-fonts` confirmó cobertura. Las fuentes rusas existentes ya cubrían el texto nuevo y se conservaron.

- **Escucha general de idiomas** aún no tiene PDF. Los PDF de IELTS Listening,
  Goethe Hören y TOEFL Listening son hojas de preguntas; el audio está en la web.
- **Vocabulario** solo tiene datos de inglés A1 y A2. El generador ya sirve para
  los ocho idiomas: en cuanto haya catálogo, sale solo.
- La lección `japones/b1/you-ni-naru-b1` compara con el coreano y ese ejemplo no
  se imprime. Se arregla escribiendo el coreano transcrito en letras latinas.

## Primer lote del membrete horizontal

Los PDF nuevos de portugués y la ficha de Celpe-Bras usan el perfil verde y amarillo.
El perfil del primer lote se activa en el Writing Task 1 del IELTS 21, el Read in
Daily Life del TOEFL 1, The Grandfather’s Ledger, la ficha japonesa de は y が,
la ficha de habla de francés A1 y el caso de escritura italiano B2
`foto-evento-citta-errata`. La ficha de Celpe-Bras toma solo la Tarefa 3 del
simulacro 2, un texto y consigna originales. Las fichas de alumno se generan
desde los datos de práctica mediante el control de acceso existente.
El Writing Task 1 se encuentra en `/practica/ielts/writing`. El simulacro
IELTS 21 sigue sujeto a su aprobación de lanzamiento independiente. La ficha
francesa está en la portada de expresión oral A1 y la ficha TOEFL está
disponible desde la pantalla de entrada del simulacro.
La ficha japonesa se abre en Recursos. La guía anterior conserva la misma URL
porque incluye ejercicios distintos de la práctica web.

El cuadernillo público de candidato IELTS 21 conserva su URL, sus 21 páginas
y el contenido de cada una. Los paquetes privados de examen quedan fuera de
este lote. El cuaderno de dictado portugués conserva la URL autenticada,
usa las seis rondas de la lección y se genera sin guardar otro binario.
Las fichas llevan un vínculo a la práctica. El curso completo y el gabarito
de números conservan sus documentos existentes.
