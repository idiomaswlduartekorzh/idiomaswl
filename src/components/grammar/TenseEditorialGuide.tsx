import { getTenseEditorial, tenseSources } from '@/data/grammar/tense-editorial'
import { LANGUAGES, type Language } from '@/lib/conjugador/shared'
import styles from './TenseEditorialGuide.module.css'

export default function TenseEditorialGuide({ language, slug }: { language: Language; slug: string }) {
  const content = getTenseEditorial(language, slug)
  if (!content) return null

  const [term, , answer, formation, contrast, example, translation] = content
  const [source, href] = tenseSources[language]
  const lang = language === 'portugues' ? 'pt-BR' : LANGUAGES[language].code

  return (
    <section id="uso-tiempo-verbal" className={styles.guide} lang="es" aria-labelledby="titulo-tiempo-verbal">
      <header className={styles.intro}>
        <h2 id="titulo-tiempo-verbal">{term}</h2>
        <p data-tense-answer>{answer}</p>
      </header>
      <div className={styles.details}>
        <div>
          <h3>Cómo se forma</h3>
          <p>{formation}</p>
        </div>
        <div>
          <h3>Qué conviene distinguir</h3>
          <p>{contrast}</p>
        </div>
      </div>
      <figure className={styles.example}>
        <p lang={lang}>{example}</p>
        <figcaption>{translation}</figcaption>
      </figure>
      <p className={styles.reference}><a href={href}>{source}</a></p>
    </section>
  )
}
