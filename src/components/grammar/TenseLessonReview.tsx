import Link from 'next/link'
import { grammarRegistry } from '@/data/grammar/registry'
import { getTenseLessonGroup } from '@/data/grammar/tense-lessons'
import styles from './TenseLessonReview.module.css'

export default function TenseLessonReview({ language, level, slug }: { language: string; level: string; slug: string }) {
  const group = getTenseLessonGroup(language, slug)
  if (group < 0) return null

  const lessons = grammarRegistry[language]
  const topic = lessons?.[level]?.find((item) => item.slug === slug)
  if (!topic) return null

  const matches = Object.entries(lessons).flatMap(([otherLevel, topics]) =>
    topics.flatMap((item) => {
      const candidate = getTenseLessonGroup(language, item.slug)
      return candidate >= 0 && item.slug !== slug ? [{ item, level: otherLevel, group: candidate }] : []
    }),
  )

  const nextLessons = [
    ...matches.filter((item) => item.group === group).slice(0, 2),
    ...matches.filter((item) => item.group !== group).slice(0, 2),
  ]
  const advanced = /^(b2|c[12])$/.test(level)
  const notes = advanced ? topic.guide.decisions.filter((decision) =>
    !topic.seo.some(({ paragraphs }) => paragraphs.some((paragraph) => paragraph.includes(decision))),
  ) : []

  return (
    <aside lang="es" className={styles.review} aria-label="Repaso del sistema verbal">
      {notes.length > 0 && (
        <section className={styles.detail}>
          <h2>Cómo aplicar la regla en una frase</h2>
          <p lang={lessonLanguages[language]} className={styles.model}>{topic.guide.model}</p>
          <ol>{notes.map((note) => <li key={note}>{note}</li>)}</ol>
          {topic.guide.mistakes.length > 0 && <>
            <h3>Errores que conviene revisar</h3>
            <ul>{topic.guide.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}</ul>
          </>}
        </section>
      )}
      {nextLessons.length > 0 && (
        <nav aria-label="Lecciones para comparar formas verbales" className={styles.lessons}>
          <h2>Compara con otras formas verbales</h2>
          <ul>
            {nextLessons.map(({ item, level }) => (
              <li key={item.slug}>
                <Link href={`/practica/${language}/${level}/gramatica/${item.slug}`}>
                  <span>{item.shortTitle}</span><small>{level.toUpperCase()}</small>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </aside>
  )
}

const lessonLanguages: Record<string, string> = {
  ingles: 'en', frances: 'fr', aleman: 'de', italiano: 'it',
  portugues: 'pt-BR', ruso: 'ru', coreano: 'ko', japones: 'ja',
}
