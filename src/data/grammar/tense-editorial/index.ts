import type { Language } from '@/lib/conjugador/shared'
import type { TenseExplanation } from './types'
import aleman from './aleman'
import coreano from './coreano'
import frances from './frances'
import ingles from './ingles'
import italiano from './italiano'
import japones from './japones'
import portugues from './portugues'
import ruso from './ruso'

export const tenseEditorial: Record<Language, TenseExplanation[]> = {
  aleman, coreano, frances, ingles, italiano, japones, portugues, ruso,
}

export const tenseSources: Record<Language, readonly [string, string]> = {
  aleman: ['IDS grammis · Sistema verbal alemán', 'https://grammis.ids-mannheim.de/systematische-grammatik/232'],
  coreano: ['Instituto Nacional de la Lengua Coreana · Ortografía y terminaciones', 'https://korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0001'],
  frances: ['Éduscol · Terminología gramatical francesa', 'https://eduscol.education.fr/document/1872/download'],
  ingles: ['British Council · Referencia de gramática inglesa', 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference'],
  italiano: ['Treccani · Conjugación verbal italiana', 'https://www.treccani.it/enciclopedia/coniugazione-verbale_(Enciclopedia-dell%27Italiano)/'],
  japones: ['Japan Foundation · Material docente de Marugoto', 'https://marugoto.jpf.go.jp/assets/docs/teacher/resource/starter_c/starter_competences_teachers_notes_JP.pdf'],
  portugues: ['Michaelis · Verbos y tiempos en portugués', 'https://michaelis.uol.com.br/moderno-portugues/nocoes-gramaticais/verbos/'],
  ruso: ['Universidad de Cornell · Aspecto verbal en ruso', 'https://russian.cornell.edu/grammar/html/gr04_d.htm'],
}

const byRoute = new Map<string, TenseExplanation>(
  Object.entries(tenseEditorial).flatMap(([language, entries]) =>
    entries.flatMap((entry) => entry[1].split(' ').map((slug): [string, TenseExplanation] => [language + '/' + slug, entry])),
  ),
)

export function getTenseEditorial(language: string, slug: string) {
  return byRoute.get(language + '/' + slug)
}
