export const LANGUAGES = {
  ingles: {
    name: 'inglés',
    label: 'Inglés',
    code: 'en',
    description: 'Consulta verbos regulares, irregulares y phrasal verbs, con be going to y las cláusulas de tiempos simultáneos.',
    examples: ['go', 'be', 'work', 'take off'],
    placeholder: 'Ej. go, went o take off',
    study: '/practica/ingles/a2/gramatica/past-simple-irregular',
    studyLabel: 'Practicar los verbos irregulares',
  },
  frances: {
    name: 'francés',
    label: 'Francés',
    code: 'fr',
    description: 'Busca verbos como être y aller y consulta el passé composé, el subjuntivo y las formas pronominales.',
    examples: ['être', 'aller', 'parler', 's’asseoir'],
    placeholder: 'Ej. être, suis o se lever',
    study: '/practica/frances/a2/gramatica/passe-compose-vs-imparfait',
    studyLabel: 'Practicar los tiempos del pasado',
  },
  aleman: {
    name: 'alemán',
    label: 'Alemán',
    code: 'de',
    description: 'Consulta el Präsens, el Präteritum, el Perfekt y el Konjunktiv. Busca también verbos separables como aufstehen.',
    examples: ['aufstehen', 'sein', 'fahren', 'machen'],
    placeholder: 'Ej. aufstehen, aufgestanden o sein',
    study: '/practica/aleman/a2/gramatica/perfekt-sein-a2',
    studyLabel: 'Practicar el Perfekt',
  },
  portugues: {
    name: 'portugués',
    label: 'Portugués',
    code: 'pt-BR',
    description: 'Conjuga verbos del portugués de Brasil como ser, falar y pôr. Consulta el futuro del subjuntivo y el infinitivo personal.',
    examples: ['pôr', 'falar', 'ser', 'levantar-se'],
    placeholder: 'Ej. pôr, pus o levantar-se',
    study: '/practica/portugues/a1/gramatica/verbos-irregulares',
    studyLabel: 'Practicar los verbos irregulares',
  },
  italiano: {
    name: 'italiano',
    label: 'Italiano',
    code: 'it',
    description: 'Consulta el passato prossimo, el congiuntivo y el condizionale. Busca verbos irregulares como essere y pronominales como andarsene.',
    examples: ['andare', 'parlare', 'essere', 'andarsene'],
    placeholder: 'Ej. andare, andato o andarsene',
    study: '/practica/italiano/a2/gramatica/passato-prossimo-essere-a2',
    studyLabel: 'Practicar el passato prossimo',
  },
  ruso: {
    name: 'ruso',
    label: 'Ruso',
    code: 'ru',
    description: 'Busca en cirílico y consulta los aspectos perfectivo e imperfectivo, el pasado por género y los verbos de movimiento.',
    examples: ['читать', 'прочитать', 'идти', 'быть'],
    placeholder: 'Ej. читаю, прочитал o идти',
    study: '/practica/ruso/a1/gramatica/presente-verbos',
    studyLabel: 'Practicar el presente de los verbos',
  },
  japones: {
    name: 'japonés',
    label: 'Japonés',
    code: 'ja',
    description: 'Busca en kanji, hiragana o katakana y consulta las formas て, ます, potencial y pasiva de los verbos japoneses.',
    examples: ['食べる', '行く', 'する', '来る'],
    placeholder: 'Ej. 食べる, たべました o 行って',
    study: '/practica/japones/a1/gramatica/masu-kei-conjugacion',
    studyLabel: 'Practicar la conjugación en ます',
  },
  coreano: {
    name: 'coreano',
    label: 'Coreano',
    code: 'ko',
    description: 'Busca verbos en hangul y consulta el pasado, los niveles de habla, las terminaciones corteses y los honoríficos.',
    examples: ['가다', '먹다', '하다', '듣다'],
    placeholder: 'Ej. 가다, 먹었어요 o 들어요',
    study: '/practica/coreano/a1/gramatica/haeyo-presente',
    studyLabel: 'Practicar el presente cortés',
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
  return normalizeLiteral(value).normalize('NFD')
    .replace(/(\p{Script=Latin})\p{M}+/gu, '$1').replace(/\u0301/g, '').normalize('NFC')
    .replace(/œ/g, 'oe').replace(/ё/g, 'е')
}

export function normalizeSearchTerm(language: Language, value: string) {
  if (language !== 'japones') return normalize(value)
  // Accept katakana and keyboard halfwidth forms when a reading is stored in hiragana.
  return normalize(value.normalize('NFKC').replace(/[ァ-ヶ]/gu, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60)))
}

const goingToContractions: Record<string, string> = {
  "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is',
  "it's": 'it is', "we're": 'we are', "they're": 'they are',
}

export function normalizeQuery(language: Language, value: string) {
  const normalized = normalizeSearchTerm(language, value)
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

export function minimumQueryLength(language: Language) {
  return language === 'japones' || language === 'coreano' ? 1 : 2
}

export type VerbSuggestion = { lemma: string; gloss?: string; slug: string }
export type VerbRow = { label: string; forms: string[]; searchForms?: string[] }
export type VerbTable = { title: string; rows: VerbRow[]; note?: string }
export type VerbGroup = { title: string; tables: VerbTable[]; note?: string }
export type VerbEntry = {
  lemma: string
  reading?: string
  gloss?: string
  note?: string
  aliases?: string[]
  groups: VerbGroup[]
}
