import VerbLessonGuide from '@/components/grammar/VerbLessonGuide'
import { ClockLessonEntry } from '@/components/grammar/ClockLessonEntry'
import { clockLanguages } from '@/data/clock-lessons/catalog'
import Link from 'next/link'
import type { GrammarTopic } from '@/data/grammar/types'
import { getKoreanGrammarResource, type KoreanGrammarLevel } from '@/data/korean-grammar-preview'
import KoreanGrammarLesson from '@/components/grammar/KoreanGrammarLesson'
import KoreanHangulLesson from '@/components/grammar/KoreanHangulLesson'
import TopicNav from '@/components/grammar/TopicNav'
import GrammarTopicVisual from '@/components/grammar/GrammarTopicVisual'
import { grammarVisualImageObject, grammarVisualUrl } from '@/lib/grammar-visual'

type RelatedWritingExercise = { id: string; sequence: number; title: string; genre: string }

export default function KoreanGrammarTopicPage({ topic, level, relatedWritingExercises }: { topic: GrammarTopic; level: KoreanGrammarLevel; relatedWritingExercises: RelatedWritingExercise[] }) {
  const levelLabel = level.toUpperCase()
  const canonical = `https://www.idiomaswl.com/practica/coreano/${level}/gramatica/${topic.slug}`
  const indexUrl = `https://www.idiomaswl.com/practica/coreano/${level}/gramatica`
  const resource = getKoreanGrammarResource(topic, level)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'LearningResource', name: topic.title, description: topic.description, url: canonical, educationalLevel: topic.level, inLanguage: ['es', 'ko'], teaches: topic.shortTitle, image: grammarVisualUrl('coreano', level, topic.slug), learningResourceType: ['Lección interactiva', 'Guía de gramática', 'Cuaderno de ejercicios', 'Solucionario'], isAccessibleForFree: true, hasPart: [
        { '@type': 'MediaObject', name: 'Guía completa PDF', contentUrl: `https://www.idiomaswl.com${resource.pdf}`, encodingFormat: 'application/pdf', inLanguage: ['es', 'ko'] },
        { '@type': 'MediaObject', name: 'Cuaderno de ejercicios PDF', contentUrl: `https://www.idiomaswl.com${resource.exercisesPdf}`, encodingFormat: 'application/pdf', inLanguage: ['es', 'ko'] },
        { '@type': 'MediaObject', name: 'Respuestas y explicaciones PDF', contentUrl: `https://www.idiomaswl.com${resource.answerKeyPdf}`, encodingFormat: 'application/pdf', inLanguage: ['es', 'ko'] },
      ], provider: { '@type': 'Organization', name: 'Idiomas WeLearn', url: 'https://www.idiomaswl.com' } },
      grammarVisualImageObject(topic, 'coreano', level),
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Práctica', item: 'https://www.idiomaswl.com/practica' },
        { '@type': 'ListItem', position: 2, name: 'Coreano', item: 'https://www.idiomaswl.com/practica/coreano' },
        { '@type': 'ListItem', position: 3, name: levelLabel, item: `https://www.idiomaswl.com/practica/coreano/${level}` },
        { '@type': 'ListItem', position: 4, name: `Gramática ${levelLabel}`, item: indexUrl },
        { '@type': 'ListItem', position: 5, name: topic.shortTitle, item: canonical },
      ] },
      { '@type': 'HowTo', name: `Cómo dominar ${topic.shortTitle} en coreano ${levelLabel}`, description: topic.lead, totalTime: level === 'b1' ? 'PT50M' : level === 'a2' ? 'PT40M' : 'PT35M', step: topic.guide.decisions.map((text, index) => ({ '@type': 'HowToStep', position: index + 1, name: `Decisión ${index + 1}`, text })) },
    ],
  }

  const isHangulLesson = level === 'a1' && topic.slug === 'hangul-basico'

  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><div className="gram-page" style={{ '--topic-color': topic.color } as React.CSSProperties}><div className="wrap"><nav aria-label="breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1.5rem 0 0', fontSize: '0.82rem', fontFamily: 'var(--mono)', color: 'var(--muted)', flexWrap: 'wrap' }}><Link href="/practica" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Práctica</Link><span>/</span><Link href={`/practica/coreano/${level}`} style={{ color: 'var(--muted)', textDecoration: 'none' }}>Coreano {levelLabel}</Link><span>/</span><Link href={indexUrl.replace('https://www.idiomaswl.com', '')} style={{ color: 'var(--muted)', textDecoration: 'none' }}>Gramática</Link><span>/</span><span style={{ color: topic.color, fontWeight: 800 }}>{topic.shortTitle}</span></nav>{level === 'a1' && topic.slug === clockLanguages.coreano.related && <ClockLessonEntry language="coreano" />}{isHangulLesson ? <><KoreanHangulLesson /><GrammarTopicVisual topic={topic} idioma="coreano" nivel={level} /></> : <KoreanGrammarLesson topic={topic} verbGuide={<VerbLessonGuide topic={topic} language="coreano" />} level={level} relatedWritingExercises={relatedWritingExercises} />}<TopicNav idioma="coreano" nivel={level} slug={topic.slug} indexLabel={`Gramática ${levelLabel}`} /></div></div></>
}
