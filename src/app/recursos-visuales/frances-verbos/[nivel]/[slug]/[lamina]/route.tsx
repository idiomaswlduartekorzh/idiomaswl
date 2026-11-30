import { ImageResponse } from 'next/og'
import { getTopicBySlug } from '@/data/grammar/registry'
import { getFrenchVerbStudy } from '@/data/grammar/frances/verb-study'
import { isGrammarVisualLevel } from '@/lib/grammar-visual'
import FrenchVerbPoster from '@/components/grammar/FrenchVerbPoster'

export const runtime = 'nodejs'

type Params = { nivel: string; slug: string; lamina: string }

export async function GET(_request: Request, { params }: { params: Promise<Params> }) {
  const { nivel, slug, lamina } = await params
  if (!isGrammarVisualLevel(nivel) || !/^[1-9]$/.test(lamina)) {
    return new Response('Lámina no encontrada', { status: 404 })
  }

  const topic = getTopicBySlug('frances', nivel, slug)
  const plate = topic && getFrenchVerbStudy(topic)?.plates[Number(lamina) - 1]
  if (!plate) return new Response('Lámina no encontrada', { status: 404 })

  return new ImageResponse(<FrenchVerbPoster plate={plate} level={nivel} />, {
    width: 1200,
    height: 760,
    headers: {
      'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      'Content-Disposition': 'inline; filename="welearn-frances-' + nivel + '-' + slug + '-' + lamina + '.png"',
    },
  })
}
