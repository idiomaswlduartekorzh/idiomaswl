import type { getGermanVerbMatrixGuide } from '@/data/grammar/aleman/verb-matrix-guide'
import { verbDecisionFlows, type VerbDecision } from '@/data/grammar/aleman/verb-matrix'
import { FlowDiagram, ParticipleDiagram } from './GermanVerbDiagrams'
import styles from './GermanVerbGuide.module.css'

type Stage = keyof typeof verbDecisionFlows
type Guide = NonNullable<ReturnType<typeof getGermanVerbMatrixGuide>>

const diagramTitles: Record<Exclude<Stage, 'participle'>, string> = {
  present: 'Diagrama de flujo del Präsens',
  past: 'Diagrama de flujo del Präteritum',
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

      {stage === 'participle' ? <ParticipleDiagram /> : (
        <FlowDiagram id="diagrama-verbal" title={diagramTitles[stage]} start={verbDecisionFlows[stage].start} stage={stage} />
      )}

      {stage === 'participle' && (
        <FlowDiagram
          id="diagrama-auxiliar"
          title="Diagrama de flujo de haben o sein"
          start={auxiliaryDecision}
          stage="auxiliary"
        />
      )}
    </>
  )
}
