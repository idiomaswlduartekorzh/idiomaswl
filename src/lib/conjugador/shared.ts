export const LANGUAGES = {
  ingles: {
    name: 'inglés',
    label: 'Inglés',
    code: 'en',
    examples: ['go', 'be', 'work', 'take off'],
    placeholder: 'Ej. go, went o take off',
    study: '/practica/ingles/a2/gramatica/past-simple-irregular',
    studyLabel: 'Practicar los verbos irregulares',
  },
  frances: {
    name: 'francés',
    label: 'Francés',
    code: 'fr',
    examples: ['être', 'aller', 'parler', 's’asseoir'],
    placeholder: 'Ej. être, suis o se lever',
    study: '/practica/frances/a2/gramatica/passe-compose-vs-imparfait',
    studyLabel: 'Practicar los tiempos del pasado',
  },
} as const

export type Language = keyof typeof LANGUAGES

export function isLanguage(value: string | null | undefined): value is Language {
  return value === 'ingles' || value === 'frances'
}

export function normalizeLiteral(value: string) {
  return value.normalize('NFC').toLowerCase().replace(/[‘’ʼ]/g, "'").trim().replace(/\s+/g, ' ')
}

export function normalize(value: string) {
  return normalizeLiteral(value).normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe')
}

export function normalizeQuery(language: Language, value: string) {
  const normalized = normalize(value)
  return language === 'ingles' ? normalized.replace(/^to /, '') : normalized
}

export function verbSlug(lemma: string) {
  return normalize(lemma).replace(/[' ]/g, '-')
}

export function conjugatorPath(language?: Language, verb?: string) {
  return '/conjugador' + (language ? '/' + language : '') + (verb ? '/' + verbSlug(verb) : '')
}

export const MAX_QUERY_LENGTH = 64

export type VerbSuggestion = { lemma: string; gloss?: string; slug: string }
export type VerbRow = { label: string; forms: string[]; searchForms?: string[] }
export type VerbTable = { title: string; rows: VerbRow[]; note?: string }
export type VerbGroup = { title: string; tables: VerbTable[] }
export type VerbEntry = {
  lemma: string
  gloss?: string
  note?: string
  aliases?: string[]
  groups: VerbGroup[]
}
