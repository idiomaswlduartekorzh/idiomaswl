import type { Metadata } from 'next'
import type { GrammarTopic } from '@/data/grammar/types'
import { getTenseEditorial } from '@/data/grammar/tense-editorial'
import { tenseSearchTitle } from '@/lib/tense-search-title'
import { getGermanVerbMatrixGuide } from '@/data/grammar/aleman/verb-matrix-guide'
import { plusquamperfekt } from '@/data/grammar/aleman/plusquamperfekt'
import { grammarVisualAlt, grammarVisualUrl, isGrammarVisualLanguage } from '@/lib/grammar-visual'
import {
  buildGrammarDescription,
  buildGrammarTitle,
  fitDescription,
  fitTitle,
} from '@/lib/seo-snippet'

const IDIOMA_LABELS: Record<string, string> = {
  ingles: 'Inglés',
  aleman: 'Alemán',
  frances: 'Francés',
  italiano: 'Italiano',
  portugues: 'Portugués',
  ruso: 'Ruso',
  japones: 'Japonés',
  coreano: 'Coreano',
}

export function generateGrammarMetadata(
  topic: GrammarTopic,
  idioma: string,
  nivel: string,
  options: { contentLanguage?: 'es' | 'en' | 'fr' | 'de' | 'it' | 'pt' | 'ko' | 'ja' | 'ru' } = {},
): Metadata {
  const english = options.contentLanguage === 'en'
  const french = options.contentLanguage === 'fr'
  const german = options.contentLanguage === 'de'
  const italian = options.contentLanguage === 'it'
  const portuguese = options.contentLanguage === 'pt'
  const korean = options.contentLanguage === 'ko'
  const japanese = options.contentLanguage === 'ja'
  const russian = options.contentLanguage === 'ru'
  const lang = IDIOMA_LABELS[idioma] ?? idioma
  const canonical = `https://www.idiomaswl.com/practica/${idioma}/${nivel}/gramatica/${topic.slug}`
  const visual = grammarVisualUrl(idioma, nivel, topic.slug)
  const visualAlt = english
    ? `Visual guide to ${topic.shortTitle} for English ${nivel.toUpperCase()}: ${topic.guide.formula}`
    : french
    ? `Guide visuel de ${topic.shortTitle} en français ${nivel.toUpperCase()} : ${topic.guide.formula}`
    : german
    ? `Visueller Leitfaden zu ${topic.shortTitle} für Deutsch ${nivel.toUpperCase()}: ${topic.guide.formula}`
    : italian
    ? `Guida visiva a ${topic.shortTitle} per italiano ${nivel.toUpperCase()}: ${topic.guide.formula}`
    : portuguese
    ? `Guia visual de ${topic.shortTitle} para português ${nivel.toUpperCase()}: ${topic.guide.formula}`
    : korean
    ? `한국어 ${nivel.toUpperCase()} ${topic.shortTitle} 시각 자료: ${topic.guide.formula}`
    : japanese
    ? `日本語${nivel.toUpperCase()}「${topic.shortTitle}」の視覚資料：${topic.guide.formula}`
    : russian
    ? `Визуальная карта темы «${topic.shortTitle}» для русского ${nivel.toUpperCase()}: ${topic.guide.formula}`
    : isGrammarVisualLanguage(idioma)
    ? grammarVisualAlt(topic, idioma, nivel)
    : `Explicación visual de ${topic.shortTitle}`

  // El título y la descripción del buscador se derivan; NO son `topic.metaTitle`
  // ni `topic.description` en crudo. `description` se pinta además en el cuerpo
  // del artículo, así que está escrita para leerse en la página: en el resultado
  // de Google salía cortada y regalaba la respuesta. Ver `@/lib/seo-snippet`.
  const germanVerbGuide = idioma === 'aleman' ? getGermanVerbMatrixGuide(topic.slug) : undefined
  const pastPerfectGuide = idioma === 'aleman' && topic.slug === plusquamperfekt.slug ? plusquamperfekt : undefined
  const germanSummary = pastPerfectGuide?.summary ?? germanVerbGuide?.summary
  const editorial = getTenseEditorial(idioma, topic.slug)
  const title = editorial ? tenseSearchTitle(editorial[0], idioma, nivel) : pastPerfectGuide ? fitTitle(pastPerfectGuide.metaTitle) : english || french || german || italian || portuguese || korean || japanese || russian ? fitTitle(topic.metaTitle) : buildGrammarTitle(topic)
  const description = editorial
    ? fitDescription(editorial[2] + ' ' + tenseSearchPractice(nivel))
    : germanSummary
    ? fitDescription(germanSummary)
    : english
    ? fitDescription(`${topic.description} Includes a visual map, progressive practice and three printable PDFs.`)
    : french
    ? fitDescription(`${topic.description} Carte visuelle, pratique progressive et trois PDF à imprimer.`)
    : german
    ? fitDescription(`${topic.description} Mit visueller Karte, progressiven Übungen und drei druckbaren PDFs.`)
    : italian
    ? fitDescription(`${topic.description} Con mappa visiva, pratica progressiva e tre PDF stampabili.`)
    : portuguese
    ? fitDescription(`${topic.description} Com mapa visual, prática progressiva e três PDFs para imprimir.`)
    : korean
    ? fitDescription(`${topic.description} 시각 지도, 단계별 연습, 인쇄용 PDF 3종을 제공합니다.`)
    : japanese
    ? fitDescription(`${topic.description} 視覚マップ、段階別練習、印刷用PDF 3種を収録しています。`)
    : russian
    ? fitDescription(`${topic.description} Визуальная карта, поэтапная практика и три PDF для печати.`)
    : buildGrammarDescription(topic)

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      // En redes no hay corte a 60/155: ahí sí compensa el titular largo.
      title: editorial ? title : pastPerfectGuide?.metaTitle ?? topic.metaTitle,
      description: editorial?.[2] ?? pastPerfectGuide?.summary ?? topic.lead,
      type: 'website',
      locale: editorial || pastPerfectGuide ? 'es_CO' : english ? 'en_US' : french ? 'fr_FR' : german ? 'de_DE' : italian ? 'it_IT' : portuguese ? 'pt_BR' : korean ? 'ko_KR' : japanese ? 'ja_JP' : russian ? 'ru_RU' : 'es_CO',
      url: canonical,
      images: [{ url: visual, width: 1200, height: 630, alt: visualAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: editorial ? title : pastPerfectGuide?.metaTitle ?? topic.metaTitle,
      description: editorial?.[2] ?? pastPerfectGuide?.summary ?? topic.lead,
      images: [{ url: visual, alt: visualAlt }],
    },
    other: {
      'article:section': english ? `English grammar ${nivel.toUpperCase()}` : french ? `Grammaire française ${nivel.toUpperCase()}` : german ? `Deutsche Grammatik ${nivel.toUpperCase()}` : italian ? `Grammatica italiana ${nivel.toUpperCase()}` : portuguese ? `Gramática portuguesa ${nivel.toUpperCase()}` : korean ? `한국어 문법 ${nivel.toUpperCase()}` : japanese ? `日本語文法${nivel.toUpperCase()}` : russian ? `Русская грамматика ${nivel.toUpperCase()}` : `Gramática ${lang} ${nivel.toUpperCase()}`,
    },
  }
}

function tenseSearchPractice(level: string) {
  return 'Guía ' + level.toUpperCase() + ' con ejemplos.'
}

export function generateGrammarIndexMetadata(idioma: string, nivel: string, topicCount?: number, options?: { includeAudio?: boolean }): Metadata {
  const lang = IDIOMA_LABELS[idioma] ?? idioma
  const canonical = `https://www.idiomaswl.com/practica/${idioma}/${nivel}/gramatica`
  const japaneseA1 = idioma === 'japones' && nivel.toLowerCase() === 'a1'
  const englishComplete = idioma === 'ingles' && topicCount
  const frenchComplete = idioma === 'frances' && topicCount && ['b2', 'c1', 'c2'].includes(nivel.toLowerCase())
  const germanComplete = idioma === 'aleman' && topicCount && ['b2', 'c1', 'c2'].includes(nivel.toLowerCase())
  const italianComplete = idioma === 'italiano' && topicCount && ['b2', 'c1', 'c2'].includes(nivel.toLowerCase())
  const portugueseComplete = idioma === 'portugues' && topicCount && ['b2', 'c1', 'c2'].includes(nivel.toLowerCase())
  const koreanComplete = idioma === 'coreano' && topicCount && ['b2', 'c1', 'c2'].includes(nivel.toLowerCase())
  const japaneseComplete = idioma === 'japones' && topicCount && ['b2', 'c1', 'c2'].includes(nivel.toLowerCase())
  const russianComplete = idioma === 'ruso' && topicCount && ['b2', 'c1', 'c2'].includes(nivel.toLowerCase())
  const includeAudio = options?.includeAudio ?? true
  const englishResourceLabel = includeAudio ? 'con audio' : 'con PDF e infografías'
  return {
    // Sin sufijo de marca: Google ya muestra el nombre del sitio aparte, y aquí
    // cada carácter gastado en repetirlo es un carácter que se come el corte.
    title: fitTitle(japaneseA1 ? 'Gramática japonesa A1: 28 temas con audio y ejercicios' : englishComplete ? `Gramática inglesa ${nivel.toUpperCase()}: ${topicCount} temas ${englishResourceLabel}` : frenchComplete ? `Grammaire française ${nivel.toUpperCase()} : ${topicCount} cours avec PDF` : germanComplete ? `Deutsche Grammatik ${nivel.toUpperCase()}: ${topicCount} Lektionen mit PDF` : italianComplete ? `Grammatica italiana ${nivel.toUpperCase()}: ${topicCount} lezioni con PDF` : portugueseComplete ? `Gramática portuguesa ${nivel.toUpperCase()}: ${topicCount} aulas com PDF` : koreanComplete ? `한국어 문법 ${nivel.toUpperCase()}: PDF가 있는 ${topicCount}개 강의` : japaneseComplete ? `日本語文法${nivel.toUpperCase()}：PDF付き${topicCount}レッスン` : russianComplete ? `Русская грамматика ${nivel.toUpperCase()}: ${topicCount} уроков с PDF` : `Gramática de ${lang} ${nivel.toUpperCase()}: todos los temas con ejercicios`),
    description: fitDescription(
      japaneseA1
        ? 'Curso completo de gramática japonesa A1 para hispanohablantes: 28 temas, mapas visuales, audio nativo, práctica progresiva y PDF descargables.'
        : englishComplete
          ? `${topicCount} lecciones de gramática inglesa ${nivel.toUpperCase()} para hispanohablantes ${includeAudio ? 'con audio nativo, ' : 'con infografías, '}PDF descargable y ejercicios corregidos al instante.`
        : frenchComplete
          ? `${topicCount} cours complets de grammaire française ${nivel.toUpperCase()} avec cartes visuelles, exercices progressifs, cours PDF et corrigés.`
        : germanComplete
          ? `${topicCount} vollständige Lektionen zur deutschen Grammatik ${nivel.toUpperCase()} mit visuellen Karten, Übungen, Kurs-PDF und Lösungen.`
        : italianComplete
          ? `${topicCount} lezioni complete di grammatica italiana ${nivel.toUpperCase()} con mappe visive, esercizi, corso PDF e soluzioni.`
        : portugueseComplete
          ? `${topicCount} aulas completas de gramática portuguesa ${nivel.toUpperCase()} com mapas visuais, exercícios, curso em PDF e gabarito.`
        : koreanComplete
          ? `한국어 문법 ${nivel.toUpperCase()} 전체 ${topicCount}개 강의. 시각 지도, 단계별 연습, 강의 PDF, 연습지와 해설을 제공합니다.`
        : japaneseComplete
          ? `日本語文法${nivel.toUpperCase()}の全${topicCount}レッスン。視覚マップ、段階別練習、完全版PDF、問題集、解答解説を収録。`
        : russianComplete
          ? `Все ${topicCount} уроков русской грамматики ${nivel.toUpperCase()}: визуальные карты, поэтапная практика, полный PDF, упражнения и ответы.`
        : `Todos los temas de gramática de ${lang} ${nivel.toUpperCase()}, cada uno con explicación para hispanohablantes y ejercicios corregidos al instante.`
    ),
    alternates: { canonical },
    openGraph: {
      title: frenchComplete ? `Grammaire française ${nivel.toUpperCase()} — ${topicCount} thèmes` : germanComplete ? `Deutsche Grammatik ${nivel.toUpperCase()} — ${topicCount} Themen` : italianComplete ? `Grammatica italiana ${nivel.toUpperCase()} — ${topicCount} argomenti` : portugueseComplete ? `Gramática portuguesa ${nivel.toUpperCase()} — ${topicCount} temas` : koreanComplete ? `한국어 문법 ${nivel.toUpperCase()} — ${topicCount}개 주제` : japaneseComplete ? `日本語文法${nivel.toUpperCase()} — ${topicCount}テーマ` : russianComplete ? `Русская грамматика ${nivel.toUpperCase()} — ${topicCount} тем` : `Gramática ${lang} ${nivel.toUpperCase()} — Temas`,
      description: frenchComplete ? `Maîtrisez la grammaire française ${nivel.toUpperCase()} avec des explications, des cartes visuelles, des exercices et trois PDF par thème.` : germanComplete ? `Beherrschen Sie die deutsche Grammatik ${nivel.toUpperCase()} mit Erklärungen, visuellen Karten, Übungen und drei PDFs pro Thema.` : italianComplete ? `Padroneggia la grammatica italiana ${nivel.toUpperCase()} con spiegazioni, mappe visive, esercizi e tre PDF per argomento.` : portugueseComplete ? `Domine a gramática portuguesa ${nivel.toUpperCase()} com explicações, mapas visuais, exercícios e três PDFs por tema.` : koreanComplete ? `설명, 시각 지도, 단계별 연습, 주제별 PDF 3종으로 한국어 문법 ${nivel.toUpperCase()}를 완성하세요.` : japaneseComplete ? `解説、視覚マップ、段階別練習、テーマ別PDF 3種で日本語文法${nivel.toUpperCase()}を完成させます。` : russianComplete ? `Освойте русскую грамматику ${nivel.toUpperCase()} с объяснениями, визуальными картами, практикой и тремя PDF для каждой темы.` : `Domina la gramática ${lang} ${nivel.toUpperCase()} tema por tema, con explicación y práctica progresiva.`,
      type: 'website',
      locale: frenchComplete ? 'fr_FR' : germanComplete ? 'de_DE' : italianComplete ? 'it_IT' : portugueseComplete ? 'pt_BR' : koreanComplete ? 'ko_KR' : japaneseComplete ? 'ja_JP' : russianComplete ? 'ru_RU' : 'es_CO',
      url: canonical,
    },
  }
}
