import Link from 'next/link'
import { plusquamperfekt } from '@/data/grammar/aleman/plusquamperfekt'
import { pastPerfectAuxiliaries } from '@/data/grammar/aleman/verb-study'
import { AuxiliaryFlowDiagram } from './GermanVerbDiagrams'
import { ConjugationTable, ReferenceTable } from './VerbStudy'
import matrixStyles from './GermanVerbMatrix.module.css'
import styles from './GermanPlusquamperfektGuide.module.css'

const timeline = [
  { label: 'Primero · Plusquamperfekt', example: 'Der Zug war schon abgefahren.', translation: 'El tren ya había salido.' },
  { label: 'Después · Präteritum', example: 'Ich kam an.', translation: 'Llegué.' },
]

const pastComparison = [
  ['Tiempo', 'Ejemplo en alemán', 'Qué comunica'],
  ['Präteritum', 'Ich schrieb den Bericht.', 'Escribí el informe. El hecho hace avanzar un relato en el pasado.'],
  ['Perfekt', 'Ich habe den Bericht geschrieben.', 'Escribí el informe. Es una forma habitual de contar el hecho en conversación.'],
  ['Plusquamperfekt', 'Ich hatte den Bericht geschrieben, bevor die Sitzung begann.', 'Había escrito el informe antes de que empezara la reunión. La reunión sitúa el segundo momento del pasado.'],
]

export default function GermanPlusquamperfektGuide() {
  return (
    <section id="plusquamperfekt" className={`${matrixStyles.matrix} ${styles.guide}`} lang="es" aria-labelledby="plusquamperfekt-titulo">
      <header className={styles.intro}>
        <h2 id="plusquamperfekt-titulo">{plusquamperfekt.heading}</h2>
        <p>{plusquamperfekt.summary}</p>
        <nav className={styles.jumps} aria-label="Guía del Plusquamperfekt">
          <a href="#linea-de-tiempo">Línea de tiempo</a>
          <a href="#tabla-hatte-war">Tabla de hatte y war</a>
          <a href="#auxiliar-plusquamperfekt">Elegir el auxiliar</a>
          <a href="#usos-plusquamperfekt">Usos y ejemplos</a>
        </nav>
      </header>

      <figure id="linea-de-tiempo" className={styles.timeline} aria-labelledby="linea-de-tiempo-titulo">
        <figcaption id="linea-de-tiempo-titulo">Línea de tiempo del Plusquamperfekt</figcaption>
        <ol className={styles.events}>
          {timeline.map(({ label, example, translation }) => (
            <li key={label}>
              <div>
                <strong>{label}</strong>
                <p lang="de">{example}</p>
                <span>{translation}</span>
              </div>
            </li>
          ))}
          <li>
            <div>
              <strong>Ahora</strong>
              <span>Desde aquí cuentas lo que pasó.</span>
            </div>
          </li>
        </ol>
        <div className={styles.model}>
          <p lang="de"><strong>{plusquamperfekt.model}</strong></p>
          <p>{plusquamperfekt.translation}</p>
          <p>En la frase mencionas primero tu llegada. En el tiempo, lo primero fue la salida del tren.</p>
        </div>
      </figure>

      <section className={`${styles.explanation} ${styles.auxiliaries}`} aria-labelledby="formacion-plusquamperfekt">
        <h3 id="formacion-plusquamperfekt">Cómo se forma el Plusquamperfekt</h3>
        <p className={styles.formula}><span>Auxiliar en Präteritum</span> <b aria-hidden="true">+</b> <span>Partizip II</span></p>
        <p>Conjuga el auxiliar según el sujeto. El participio conserva su forma. Compara <i lang="de">ich hatte gelernt</i> con <i lang="de">wir hatten gelernt</i>, o <i lang="de">ich war gegangen</i> con <i lang="de">wir waren gegangen</i>.</p>
        <ConjugationTable table={pastPerfectAuxiliaries} language="aleman" />
      </section>

      <section className={styles.explanation} aria-labelledby="eleccion-auxiliar">
        <h3 id="eleccion-auxiliar">Cuándo usar hatte y cuándo usar war</h3>
        <p>Elige el mismo auxiliar que usarías en Perfekt y pásalo a Präteritum. <i lang="de">Ich habe gelernt</i> pasa a <i lang="de">ich hatte gelernt</i> y <i lang="de">ich bin gegangen</i> pasa a <i lang="de">ich war gegangen</i>. Con <i lang="de">sein</i>, <i lang="de">bleiben</i> y <i lang="de">werden</i> también eliges la columna de <i lang="de">war</i>.</p>
        <AuxiliaryFlowDiagram id="auxiliar-plusquamperfekt" plusquamperfekt />
        <div className={styles.usageExamples}>
          <div>
            <strong>El sujeto se desplaza</strong>
            <p lang="de">Er <b>war</b> nach Hause gefahren.</p>
            <p>Había ido a casa en coche.</p>
          </div>
          <div>
            <strong>El verbo lleva objeto directo</strong>
            <p lang="de">Er <b>hatte</b> den Wagen in die Garage gefahren.</p>
            <p>Había metido el coche en el garaje.</p>
          </div>
        </div>
        <p>Con <i lang="de">fahren</i>, el uso del verbo en la frase decide el auxiliar. En los dos ejemplos el participio es <i lang="de">gefahren</i>.</p>
      </section>

      <section id="usos-plusquamperfekt" className={styles.explanation} aria-labelledby="usos-plusquamperfekt-titulo">
        <h3 id="usos-plusquamperfekt-titulo">Cuándo se usa el pluscuamperfecto en alemán</h3>
        <p>Úsalo para recuperar un hecho anterior cuando ya estás contando algo en el pasado. Ese punto posterior puede aparecer en la misma frase o en una frase anterior. En <i lang="de">Ich stand vor der Tür. Ich hatte meinen Schlüssel zu Hause vergessen.</i> ya estamos ante la puerta cuando se explica lo que pasó antes. En español, «Estaba frente a la puerta. Había olvidado la llave en casa».</p>

        <h4>Plusquamperfekt, Perfekt y Präteritum</h4>
        <p>Las tres formas pueden referirse al mismo hecho. El contexto decide cómo lo presentas. Compara el mismo verbo, <i lang="de">schreiben</i>, en los tres tiempos.</p>
        <ReferenceTable rows={pastComparison} caption="Schreiben en tres tiempos del pasado" study />

        <h4>Dónde van el auxiliar y el participio</h4>
        <p>En una oración principal declarativa, el auxiliar conjugado va en segunda posición y el participio cierra la frase. En una subordinada con <i lang="de">nachdem</i> o <i lang="de">weil</i>, el participio va antes del auxiliar al final.</p>
        <div className={styles.usageExamples}>
          <div>
            <strong>Oración principal</strong>
            <p lang="de">Sie <b>hatte</b> den Schlüssel schon <b>gefunden</b>.</p>
            <p>Ya había encontrado la llave.</p>
          </div>
          <div>
            <strong>Subordinada con nachdem</strong>
            <p lang="de">Nachdem sie den Schlüssel <b>gefunden hatte</b>, öffnete sie die Tür.</p>
            <p>Después de encontrar la llave, abrió la puerta.</p>
          </div>
        </div>
        <p>Para comprobar tu frase, localiza el momento posterior, elige el auxiliar y revisa su posición. En el ejemplo con <i lang="de">nachdem</i>, encontrar la llave ocurrió antes de abrir la puerta.</p>
      </section>

      <aside className={styles.links} aria-label="Lecciones y referencias del Plusquamperfekt">
        <Link href="/practica/aleman/b1/gramatica/perfekt-haben-sein-b1#diagrama-auxiliar">Repasar haben y sein en Perfekt</Link>
        <Link href="/practica/aleman/a2/gramatica/praeteritum-basic-a2#diagrama-verbal">Repasar el Präteritum</Link>
        <a href="https://grammis.ids-mannheim.de/terms/view/192">Referencia del Plusquamperfekt · IDS grammis</a>
      </aside>
    </section>
  )
}
