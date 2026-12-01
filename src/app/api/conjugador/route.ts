import { searchVerbs } from '@/lib/conjugador/catalog'
import { isLanguage, MAX_QUERY_LENGTH, minimumQueryLength, normalizeQuery } from '@/lib/conjugador/shared'

export function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const language = searchParams.get('idioma')
  const query = searchParams.get('q') ?? ''
  if (!isLanguage(language) || query.length > MAX_QUERY_LENGTH || !/^[\p{L}\p{M}\s'‘’ʼ・･.-]*$/u.test(query)) {
    return Response.json({ error: 'Consulta no válida.' }, { status: 400 })
  }
  const matches = normalizeQuery(language, query).length >= minimumQueryLength(language) ? searchVerbs(language, query) : []
  return Response.json(matches, {
    headers: { 'Cache-Control': matches.length ? 'public, max-age=300, s-maxage=3600' : 'no-store' },
  })
}
