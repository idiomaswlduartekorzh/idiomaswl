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
  aleman: {
    name: 'alemán',
    label: 'Alemán',
    code: 'de',
    examples: ['aufstehen', 'sein', 'fahren', 'machen'],
    placeholder: 'Ej. aufstehen, aufgestanden o sein',
    study: '/practica/aleman/a2/gramatica/perfekt-sein-a2',
    studyLabel: 'Practicar el Perfekt',
  },
  portugues: {
    name: 'portugués',
    label: 'Portugués',
    code: 'pt-BR',
    examples: ['pôr', 'falar', 'ser', 'levantar-se'],
    placeholder: 'Ej. pôr, pus o levantar-se',
    study: '/practica/portugues/a1/gramatica/verbos-irregulares',
    studyLabel: 'Practicar los verbos irregulares',
  },
  italiano: {
    name: 'italiano',
    label: 'Italiano',
    code: 'it',
    examples: ['andare', 'parlare', 'essere', 'andarsene'],
    placeholder: 'Ej. andare, andato o andarsene',
    study: '/practica/italiano/a2/gramatica/passato-prossimo-essere-a2',
    studyLabel: 'Practicar el passato prossimo',
  },
} as const

export type Language = keyof typeof LANGUAGES

export function isLanguage(value: string | null | undefined): value is Language {
  return typeof value === 'string' && Object.hasOwn(LANGUAGES, value)
}

export function normalizeLiteral(value: string) {
  return value.normalize('NFC').toLowerCase().replace(/[‘’ʼ]/g, "'").trim().replace(/\s+/g, ' ')
}

export function normalize(value: string) {
  return normalizeLiteral(value).normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe')
}

const goingToContractions: Record<string, string> = {
  "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is',
  "it's": 'it is', "we're": 'we are', "they're": 'they are',
}

export function normalizeQuery(language: Language, value: string) {
  const normalized = normalize(value)
  if (language !== 'ingles') return normalized
  return normalized.replace(/^to /, '')
    .replace(/^[a-z]+'[a-z]+(?= going to )/, (subject) => goingToContractions[subject] ?? subject)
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
export type VerbGroup = { title: string; tables: VerbTable[]; note?: string }
export type VerbEntry = {
  lemma: string
  gloss?: string
  note?: string
  aliases?: string[]
  groups: VerbGroup[]
}
