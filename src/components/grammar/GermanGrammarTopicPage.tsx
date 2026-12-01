import TenseEditorialGuide from './TenseEditorialGuide'
import Link from 'next/link'
import type { GrammarTopic } from '@/data/grammar/types'
import type { GermanGrammarLevel } from '@/data/german-grammar-resources'
import { getGermanGrammarResource } from '@/data/german-grammar-resources'
import GermanGrammarLesson from '@/components/grammar/GermanGrammarLesson'
import GermanVerbGuide from '@/components/grammar/GermanVerbGuide'
import GermanPlusquamperfektGuide from '@/components/grammar/GermanPlusquamperfektGuide'
import { plusquamperfekt } from '@/data/grammar/aleman/plusquamperfekt'
import { getVerbMatrixStage } from '@/data/grammar/aleman/verb-matrix'
import { getGermanVerbMatrixGuide } from '@/data/grammar/aleman/verb-matrix-guide'
import ClockLesson from '@/components/grammar/ClockLesson'
import TopicNav from '@/components/grammar/TopicNav'
import { getGermanVerbStudy } from '@/data/grammar/aleman/verb-study'
import { grammarVisualImageObject, grammarVisualPath, grammarVisualUrl, verbStudyPlatePath } from '@/lib/grammar-visual'

export default function GermanGrammarTopicPage({ topic, level }: { topic: GrammarTopic; level: GermanGrammarLevel }) {
  const levelLabel = level.toUpperCase()
  const clocks = level === 'a1' && topic.slug === 'uhrzeit' && topic.guide.clockTips
    ? topic.visual.clocks
    : undefined
  const canonical = `https://www.idiomaswl.com/practica/aleman/${level}/gramatica/${topic.slug}`
  const indexUrl = `https://www.idiomaswl.com/practica/aleman/${level}/gramatica`
  const resource = getGermanGrammarResource(topic, level)
  const verbStudy = getGermanVerbStudy(topic)
  const pastPerfectGuide = topic.slug === plusquamperfekt.slug ? plusquamperfekt : undefined
  const guide = getGermanVerbMatrixGuide(topic.slug)
  const spanishSummary = pastPerfectGuide?.summary ?? guide?.summary
  const matrixStage = getVerbMatrixStage(topic.slug)
  const matrixGuide = guide && matrixStage ? <GermanVerbGuide guide={guide} stage={matrixStage} /> : undefined
  const jsonLd = {
    '@context': 'https://schema.org', '@graph': [
      {
        '@type': 'LearningResource', name: topic.title, description: spanishSummary ?? topic.description, url: canonical,
        educationalLevel: topic.level, inLanguage: spanishSummary ? ['es', 'de'] : 'de', teaches: topic.shortTitle,
        image: verbStudy ? verbStudy.plates.map((_, index) => 'https://www.idiomaswl.com' + verbStudyPlatePath('aleman', level, topic.slug, index)) : grammarVisualUrl('aleman', level, topic.slug),
        learningResourceType: ['Interaktive Lektion', 'Übungsheft', 'Lerninfografik'],
        timeRequired: `PT${resource.studyMinutes}M`, isAccessibleForFree: true,
        hasPart: [
          { '@type': 'MediaObject', name: 'Vollständiger Grammatikkurs', contentUrl: `https://www.idiomaswl.com${resource.pdf}`, encodingFormat: 'application/pdf', inLanguage: 'de' },
          { '@type': 'MediaObject', name: 'Übungsheft', contentUrl: `https://www.idiomaswl.com${resource.exercisesPdf}`, encodingFormat: 'application/pdf', inLanguage: 'de' },
          { '@type': 'MediaObject', name: 'Lösungsschlüssel', contentUrl: `https://www.idiomaswl.com${resource.answerKeyPdf}`, encodingFormat: 'application/pdf', inLanguage: 'de' },
        ],
        provider: { '@type': 'Organization', name: 'Idiomas WeLearn', url: 'https://www.idiomaswl.com' },
      },
      grammarVisualImageObject(topic, 'aleman', level, { contentLanguage: 'de' }),
      ...(verbStudy?.plates.map(({ title }, index) => ({
        '@type': 'ImageObject', name: title,
        contentUrl: 'https://www.idiomaswl.com' + verbStudyPlatePath('aleman', level, topic.slug, index),
        width: 1200, height: 760, encodingFormat: 'image/png', inLanguage: ['es', 'de'],
      })) ?? []),
      { '@type': 'HowTo', name: `${topic.shortTitle} lernen`, description: topic.guide.goal, totalTime: `PT${resource.studyMinutes}M`, step: topic.guide.decisions.map((decision, index) => ({ '@type': 'HowToStep', position: index + 1, name: `Schritt ${index + 1}`, text: decision })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Übungen', item: 'https://www.idiomaswl.com/practica' },
        { '@type': 'ListItem', position: 2, name: 'Deutsch', item: 'https://www.idiomaswl.com/practica/aleman' },
        { '@type': 'ListItem', position: 3, name: levelLabel, item: `https://www.idiomaswl.com/practica/aleman/${level}` },
        { '@type': 'ListItem', position: 4, name: `Grammatik ${levelLabel}`, item: indexUrl },
        { '@type': 'ListItem', position: 5, name: topic.shortTitle, item: canonical },
      ] },
    ],
  }

  const crumbLink = { color: 'var(--muted)', textDecoration: 'none' }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="gram-page" style={{ '--topic-color': topic.color } as React.CSSProperties}>
        <div className="wrap">
          <nav aria-label={clocks ? 'Ruta de navegación' : 'Brotkrümelnavigation'}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1.5rem 0 0', fontSize: '0.82rem', fontFamily: 'var(--mono)', color: 'var(--muted)', flexWrap: 'wrap' }}>
            <Link href="/practica" style={crumbLink}>{clocks ? 'Práctica' : 'Übungen'}</Link><span>/</span>
            <Link href={`/practica/aleman/${level}`} style={crumbLink}>Deutsch {levelLabel}</Link><span>/</span>
            <Link href={indexUrl.replace('https://www.idiomaswl.com', '')} style={crumbLink}>{clocks ? 'Gramática' : 'Grammatik'}</Link><span>/</span>
            <span style={{ color: topic.color, fontWeight: 800 }}>{topic.shortTitle}</span>
          </nav>
          {clocks?.length
            ? <ClockLesson topic={topic} language="aleman" clocks={clocks} resource={resource} visualUrl={grammarVisualPath('aleman', level, topic.slug)} />
            : <GermanGrammarLesson topic={topic} tenseEditorial={<TenseEditorialGuide language="aleman" slug={topic.slug} />} level={level} verbStudy={verbStudy} matrixGuide={matrixGuide}
                pastPerfectGuide={pastPerfectGuide && <GermanPlusquamperfektGuide />} />}
          <TopicNav idioma="aleman" nivel={level} slug={topic.slug}
            indexLabel={`${clocks ? 'Gramática' : 'Grammatik'} ${levelLabel}`} uiLanguage={clocks ? 'es' : 'de'} />
        </div>
      </div>
    </>
  )
}
