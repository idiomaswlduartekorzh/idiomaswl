import { ImageResponse } from 'next/og'
import { getTopicBySlug } from '@/data/grammar/registry'
import { getFrenchVerbStudy } from '@/data/grammar/frances/verb-study'
import { getGermanVerbStudy } from '@/data/grammar/aleman/verb-study'
import type { VerbStudyLanguage } from '@/data/grammar/verb-study-types'
import { isGrammarVisualLevel } from '@/lib/grammar-visual'
import VerbStudyPoster from '@/components/grammar/VerbStudyPoster'

export type VerbStudyImageParams = { nivel: string; slug: string; lamina: string }

export function renderVerbStudyImage(language: VerbStudyLanguage, { nivel, slug, lamina }: VerbStudyImageParams) {
  if (!isGrammarVisualLevel(nivel) || !/^[1-9]$/.test(lamina)) {
    return new Response('Lámina no encontrada', { status: 404 })
  }

  const topic = getTopicBySlug(language, nivel, slug)
  const getStudy = language === 'aleman' ? getGermanVerbStudy : getFrenchVerbStudy
  const plate = topic && getStudy(topic)?.plates[Number(lamina) - 1]
  if (!plate) return new Response('Lámina no encontrada', { status: 404 })

  return new ImageResponse(<VerbStudyPoster plate={plate} level={nivel} language={language} />, {
    width: 1200,
    height: 760,
    headers: {
      'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      'Content-Disposition': 'inline; filename="welearn-' + language + '-' + nivel + '-' + slug + '-' + lamina + '.png"',
    },
  })
}
