import type { CSSProperties } from 'react'
import Link from 'next/link'
import type { GrammarConjugationTable, GrammarTopic } from '@/data/grammar/types'
import { verbLessonSlugs } from '@/data/grammar/verb-lesson-topics'
import { lessonParadigms } from '@/data/grammar/verb-lesson-paradigms'
import { verbLessonFlows } from '@/data/grammar/verb-lesson-flows'
import generated from '@/data/grammar/verb-lesson-tables.json'
import { conjugatorPath, LANGUAGES, type Language } from '@/lib/conjugador/shared'
import { ConjugationTable, ReferenceTable } from './VerbStudy'
import TenseEditorialGuide from './TenseEditorialGuide'
import styles from './VerbLessonGuide.module.css'

type LessonTable = Omit<GrammarConjugationTable, 'kind'> & { rowLanguage?: string }
const generatedLessons: Record<string, { explanation: string; tables: LessonTable[] }> = generated

function referenceRows({ guide }: GrammarTopic) {
  const [header, ...rows] = guide.table
  const labels = new Set<string>()
  return [header, ...rows.filter(([label, form, example]) => {
    if (!label || !form || !example || labels.has(label)) return false
    labels.add(label)
    return true
  })]
}

export default function VerbLessonGuide({ topic, language }: { topic: GrammarTopic; language: Language }) {
  const { slug, guide } = topic
  if (!verbLessonSlugs[language].has(slug)) return null

  const configuration = lessonParadigms[language]?.find(({ slugs }) => slugs.split(' ').includes(slug))
  const content = generatedLessons[language + '/' + slug]
    ?? (configuration && generatedLessons[language + '/' + configuration.slugs.split(' ')[0]])
  const flow = verbLessonFlows.find(({ slugs }) => slugs.split(' ').includes(slug))
  const lang = LANGUAGES[language].code
  const contextLang = /^(b2|c[12])$/i.test(topic.level) ? lang : undefined
  const rows = referenceRows(topic)
  const context = rows.slice(1, 4)
  const cases = flow?.cases ?? context
  const timeline = flow?.kind === 'timeline'

  function cards() {
    return cases.map(([condition, form, example, translation]) => (
      <li key={condition} className={styles.card}>
        <div className={styles.caseBody}>
          <p lang={flow ? undefined : contextLang} className={styles.condition}>{condition}</p>
          <strong lang={flow ? undefined : lang}>{form}</strong>
          <p lang={lang} className={styles.example}>{example}</p>
          {translation && <p className={styles.translation}>{translation}</p>}
        </div>
      </li>
    ))
  }

  return (<>
    <TenseEditorialGuide language={language} slug={slug} />
    <section id="conjugacion-verbal" className={styles.guide} lang="es" aria-labelledby="conjugacion-verbal-titulo"
      data-verb-lesson={language} data-verb-layout={content ? 'paradigms' : 'context'}>

      <header className={styles.heading}>
        <p className={styles.kicker}>Gramática · {LANGUAGES[language].label}</p>
        <h2 id="conjugacion-verbal-titulo">{content ? 'Tablas de conjugación' : 'Formas verbales en contexto'}</h2>
        <p lang={content ? undefined : contextLang} className={styles.explanation}>{content?.explanation ?? guide.goal}</p>
        {['coreano', 'japones'].includes(language) && (
          <p className={styles.reading}>Lee hacia abajo para comparar formas. El verbo no cambia por persona gramatical.</p>
        )}
      </header>

      {cases.length > 1 && (
        <section className={styles.flow} aria-labelledby="eleccion-forma-verbal">
          <h3 id="eleccion-forma-verbal" className={styles.prompt}>{flow?.prompt ?? 'Compara las formas en contexto'}</h3>
          {timeline ? (
            <ol className={styles.timeline} style={{ '--count': cases.length } as CSSProperties} data-verb-flow="timeline">{cards()}</ol>
          ) : (
            <ul className={flow ? styles.branches : styles.compare} style={{ '--count': cases.length } as CSSProperties}
              data-verb-flow={flow ? 'decision' : 'comparison'}>{cards()}</ul>
          )}
        </section>
      )}

      <div className={styles.tables}>
        {content ? content.tables.map(({ rowLanguage, ...table }) => (
          <ConjugationTable key={table.caption} table={{ ...table, kind: 'conjugation' }} language={language} rowLanguage={rowLanguage} compact />
        )) : (
          <div className={styles.contextTable}>
            <ReferenceTable caption="Tabla de formas y ejemplos" rows={rows.slice(0, 7)} study rowHeaders />
          </div>
        )}
      </div>
      <p className={styles.footer}>
        <Link href={conjugatorPath(language)} prefetch={false}>Consultar otro verbo en el conjugador <span aria-hidden="true">→</span></Link>
      </p>
    </section>
  </>)
}
