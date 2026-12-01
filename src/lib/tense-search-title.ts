import { fitTitle, TITLE_MAX } from './seo-snippet'

const languages: Record<string, readonly [string, RegExp]> = {
  aleman: ['alemán', /alem[aá]n/u],
  coreano: ['coreano', /corean[oa]/u],
  frances: ['francés', /franc[eé]s/u],
  ingles: ['inglés', /ingl[eé]s/u],
  italiano: ['italiano', /italian[oa]/u],
  japones: ['japonés', /japon[eé]s|japonesa/u],
  portugues: ['portugués', /portugu[eé]s|brasileñ[oa]/u],
  ruso: ['ruso', /rus[oa]/u],
}

export function tenseSearchTitle(term: string, language: string, level: string) {
  const [label, pattern] = languages[language]
  const grade = ' ' + level.toUpperCase()
  const available = TITLE_MAX - grade.length
  const localized = pattern.test(term.toLowerCase()) ? term : term + ' en ' + label
  return (localized.length <= available ? localized : fitTitle(term, available)) + grade
}
