import type { getGermanVerbMatrixGuide } from '@/data/grammar/aleman/verb-matrix-guide'
import { verbDecisionFlows, type VerbDecision } from '@/data/grammar/aleman/verb-matrix'
import styles from './GermanVerbGuide.module.css'

type Stage = keyof typeof verbDecisionFlows
type Guide = NonNullable<ReturnType<typeof getGermanVerbMatrixGuide>>

const diagramTitles: Record<Stage, string> = {
  present: 'Diagrama de flujo del Präsens',
  past: 'Diagrama de flujo del Präteritum',
  participle: 'Diagrama de flujo del Partizip II',
}

const auxiliaryDecision: VerbDecision = {
  prompt: '¿El verbo lleva un objeto directo o se usa con un pronombre reflexivo?',
  choices: [
    { label: 'Sí', next: {
      code: 'haben',
      rule: { title: 'Usa haben', example: 'Sie hat das Buch gelesen.', detail: 'Das Buch es el objeto directo.' },
    } },
    { label: 'Sin objeto directo ni reflexivo', next: {
      prompt: '¿El sujeto se desplaza, cambia de estado, o el verbo es sein, bleiben o werden?',
      choices: [
        { label: 'Sí', next: {
          code: 'sein',
          rule: { title: 'Usa sein', example: 'Er ist nach Hause gegangen.', detail: 'También se dice Das Kind ist eingeschlafen.' },
        } },
        { label: 'La mayoría de los demás casos', next: {
          code: 'haben',
          rule: { title: 'Usa haben', example: 'Wir haben lange gearbeitet.', detail: 'Aprende también casos como Es ist passiert.' },
        } },
      ],
    } },
  ],
}

export default function GermanVerbGuide({ guide, stage }: { guide: Guide; stage: Stage }) {
  return (
    <>
      <section id="explicacion-verbal" className={styles.reading} aria-labelledby="explicacion-verbal-titulo">
        <h2 id="explicacion-verbal-titulo">{guide.heading}</h2>
        <p className={styles.summary}>{guide.summary}</p>
        <div className={styles.answers}>
          {guide.answers.map(({ question, answer, example, translation }) => (
            <section key={question} className={styles.answer}>
              <h3>{question}</h3>
              <p>{answer}</p>
              <div className={styles.example}>
                <b lang="de">{example}</b>
                <span>{translation}</span>
              </div>
            </section>
          ))}
        </div>
        <p className={styles.sources}>Referencia gramatical{' '}
          {guide.sources.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </p>
      </section>

      <FlowDiagram
        id="diagrama-verbal"
        title={diagramTitles[stage]}
        start={verbDecisionFlows[stage].start}
        caption={stage === 'participle'
          ? 'Elige primero la familia del verbo. Después sigue la rama que indica la posición de ge-.'
          : 'Sigue las líneas desde la primera pregunta hasta la regla y el ejemplo.'}
        stage={stage}
      />

      {stage === 'participle' && (
        <FlowDiagram
          id="diagrama-auxiliar"
          title="Diagrama de flujo de haben o sein"
          start={auxiliaryDecision}
          caption="Esta decisión depende del sentido del verbo en la oración. El código del participio se mantiene."
          stage="auxiliary"
        />
      )}
    </>
  )
}

function FlowDiagram({ id, title, caption, start, stage }: {
  id: string
  title: string
  caption: string
  start: VerbDecision
  stage: Stage | 'auxiliary'
}) {
  return (
    <figure id={id} className={styles.diagram} data-stage={stage} aria-labelledby={id + '-titulo'}>
      <figcaption>
        <strong id={id + '-titulo'}>{title}</strong>
        <span>{caption}</span>
      </figcaption>
      <div className={styles.tree}>
        <p className={styles.root}>{start.prompt}</p>
        <ul role="list" className={styles.trunks}>
          {start.choices.map((choice) => <Branch key={choice.label} choice={choice} stage={stage} />)}
        </ul>
      </div>
    </figure>
  )
}

function Branch({ choice: { label, next }, stage }: {
  choice: VerbDecision['choices'][number]
  stage: Stage | 'auxiliary'
}) {
  const isDecision = 'choices' in next
  return (
    <li>
      <div className={isDecision ? styles.decision : styles.outcome}>
        <span className={styles.condition}>{label}</span>
        {isDecision ? (
          <p className={styles.prompt}>{next.prompt}</p>
        ) : (
          <>
            <div className={styles.rule}>
              <b data-code={next.code}>{stage === 'present' || stage === 'past' ? 'Regla ' : ''}{next.code}</b>
              {stage !== 'participle' && stage !== 'auxiliary' && <span>{next.rule.title}</span>}
            </div>
            <p lang="de" className={styles.form}>{next.rule.example}</p>
            {stage === 'participle' && next.participle && (
              <span className={styles.infinitive} lang="de">{next.participle.infinitive}</span>
            )}
            {stage === 'auxiliary' && <p className={styles.infinitive}>{next.rule.detail}</p>}
          </>
        )}
      </div>
      {isDecision && (
        <ul role="list" className={styles.branches}>
          {next.choices.map((choice) => <Branch key={choice.label} choice={choice} stage={stage} />)}
        </ul>
      )}
    </li>
  )
}
