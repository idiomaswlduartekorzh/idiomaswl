import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { gunzipSync } from 'node:zlib'
import { englishEntry, englishGloss, englishLemmas, preferredEnglish } from './english'
import { frenchAliases, frenchEntry, frenchGloss, frenchLemmas, preferredFrench } from './french'
import { germanEntry, germanGloss, germanLemmas, germanPreferred } from './german'
import { portugueseEntry, portugueseGloss, portugueseLemmas, portuguesePreferred } from './portuguese'
import { italianEntry, italianGloss, italianLemmas, italianPreferred } from './italian'
import { russianEntry, russianGloss, russianLemmas, russianPreferred } from './russian'
import { japaneseAliases, japaneseEntry, japaneseGloss, japaneseLemmas, japanesePreferred } from './japanese'
import { koreanEntry, koreanGloss, koreanLemmas, koreanPreferred } from './korean'
import { LANGUAGES, normalizeLiteral, normalizeQuery, normalizeSearchTerm, verbSlug } from './shared'
import type { Language, VerbEntry, VerbSuggestion } from './shared'

const sources = {
  ingles: {
    lemmas: englishLemmas, entry: englishEntry, gloss: englishGloss,
    aliases: () => [], preferred: () => preferredEnglish,
  },
  frances: {
    lemmas: frenchLemmas, entry: frenchEntry, gloss: frenchGloss,
    aliases: frenchAliases, preferred: preferredFrench,
  },
  aleman: {
    lemmas: germanLemmas, entry: germanEntry, gloss: germanGloss,
    aliases: () => [], preferred: () => germanPreferred,
  },
  portugues: {
    lemmas: portugueseLemmas, entry: portugueseEntry, gloss: portugueseGloss,
    aliases: () => [], preferred: () => portuguesePreferred,
  },
  italiano: {
    lemmas: italianLemmas, entry: italianEntry, gloss: italianGloss,
    aliases: () => [], preferred: () => italianPreferred,
  },
  ruso: {
    lemmas: russianLemmas, entry: russianEntry, gloss: russianGloss,
    aliases: () => [], preferred: () => russianPreferred,
  },
  japones: {
    lemmas: japaneseLemmas, entry: japaneseEntry, gloss: japaneseGloss,
    aliases: japaneseAliases, preferred: japanesePreferred,
  },
  coreano: {
    lemmas: koreanLemmas, entry: koreanEntry, gloss: koreanGloss,
    aliases: () => [], preferred: () => koreanPreferred,
  },
}

type Catalog = {
  items: VerbSuggestion[]
  bySlug: Map<string, VerbSuggestion>
}
const catalogs: Partial<Record<Language, Catalog>> = {}

function readCatalog(language: Language) {
  const existing = catalogs[language]
  if (existing) return existing
  const source = sources[language]
  const bySlug = new Map<string, VerbSuggestion>()
  const items = source.lemmas().map((lemma) => {
    const base = verbSlug(lemma)
    let slug = base
    for (let suffix = 2; bySlug.has(slug); suffix++) slug = base + '--' + suffix
    const suggestion = { lemma, gloss: source.gloss(lemma), slug }
    bySlug.set(slug, suggestion)
    return suggestion
  })
  return catalogs[language] = { items, bySlug }
}

export const verbCount = (language: Language) => readCatalog(language).items.length

export function getVerb(language: Language, slug: string) {
  const item = readCatalog(language).bySlug.get(slug)
  return item ? sources[language].entry(item.lemma) : undefined
}

type Term = { key: string; item: VerbSuggestion }
type SearchIndex = {
  orderedTerms: Term[]
  direct: Map<string, VerbSuggestion[]>
  forms: string[]
  rank: Map<VerbSuggestion, number>
}
const indexes: Partial<Record<Language, SearchIndex>> = {}

function addMatch(index: Map<string, VerbSuggestion[]>, key: string, item: VerbSuggestion) {
  const found = index.get(key)
  if (found) found.push(item)
  else index.set(key, [item])
}

function searchIndex(language: Language) {
  const existing = indexes[language]
  if (existing) return existing
  const source = sources[language]
  const favorites = new Set<string>(LANGUAGES[language].examples)
  const preferred = new Set(source.preferred())
  const collator = new Intl.Collator(LANGUAGES[language].code)
  const items = readCatalog(language).items.slice().sort((a, b) =>
    Number(favorites.has(b.lemma)) - Number(favorites.has(a.lemma))
    || Number(preferred.has(b.lemma)) - Number(preferred.has(a.lemma))
    || collator.compare(a.lemma, b.lemma),
  )
  const orderedTerms: Term[] = []
  const direct = new Map<string, VerbSuggestion[]>()
  const indexPath = join(process.cwd(), 'src/data/conjugador', language + '-formas.tsv.gz')
  const forms = gunzipSync(readFileSync(indexPath)).toString('utf8').trimEnd().split('\n')
  const rank = new Map(items.map((item, index) => [item, index]))
  for (const item of items) {
    const lemmaTerms = new Set([item.lemma, ...source.aliases(item.lemma)].map((value) => normalizeSearchTerm(language, value)))
    for (const key of lemmaTerms) {
      orderedTerms.push({ key, item })
      addMatch(direct, key, item)
    }
  }
  orderedTerms.sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0)
  return indexes[language] = { orderedTerms, direct, forms, rank }
}

function lowerBound<T>(terms: T[], key: string, keyOf: (term: T) => string) {
  let start = 0
  let end = terms.length
  while (start < end) {
    const mid = Math.floor((start + end) / 2)
    if (keyOf(terms[mid]) < key) start = mid + 1
    else end = mid
  }
  return start
}

function candidateKeys(term: string) {
  const words = term.split(' ')
  const suffixes = words.slice(-3).map((_, index, tail) => tail.slice(index).join(' '))
  // French pronouns and imperative enclitics can be attached with an apostrophe or hyphen.
  return new Set([term, ...suffixes, ...term.split(/[ '\u2019-]+/u)])
}

function formKey(row: string) {
  return row.slice(0, row.indexOf('\t'))
}

function matchingIds(forms: string[], key: string) {
  const position = lowerBound(forms, key, formKey)
  const row = forms[position]
  if (!row || formKey(row) !== key) return []
  return row.slice(key.length + 1).split(',').map(Number)
}

function formMatch(language: Language, entry: VerbEntry, raw: string, term: string) {
  let folded = false
  for (const group of entry.groups) {
    for (const table of group.tables) {
      for (const row of table.rows) {
        for (const form of [...row.forms, ...(row.searchForms ?? [])]) {
          if (normalizeLiteral(form) === raw) return 2
          if (!folded && normalizeSearchTerm(language, form) === term) folded = true
        }
      }
    }
  }
  return folded ? 1 : 0
}

export function searchVerbs(language: Language, rawQuery: string): VerbSuggestion[] {
  const term = normalizeQuery(language, rawQuery)
  if (!term) return []
  const { orderedTerms, direct, forms, rank } = searchIndex(language)
  const byRank = (a: VerbSuggestion, b: VerbSuggestion) => rank.get(a)! - rank.get(b)!
  const raw = normalizeLiteral(rawQuery)
  const directHits = (direct.get(term) ?? []).slice().sort((a, b) =>
    Number(normalizeLiteral(b.lemma) === raw) - Number(normalizeLiteral(a.lemma) === raw)
    || byRank(a, b),
  )
  const seen = new Set(directHits)
  const catalog = readCatalog(language)
  const candidates = new Set([...candidateKeys(term)].flatMap((key) => matchingIds(forms, key)))
  const conjugated = [...candidates].flatMap((id) => {
    const item = catalog.items[id]
    if (!item || seen.has(item)) return []
    const score = formMatch(language, sources[language].entry(item.lemma), raw, term)
    return score ? [{ item, score }] : []
  }).sort((a, b) => b.score - a.score || byRank(a.item, b.item))
  for (const { item } of conjugated) seen.add(item)
  if (seen.size >= 8) return [...seen].slice(0, 8)
  const start = lowerBound(orderedTerms, term, (item) => item.key)
  const end = lowerBound(orderedTerms, term + '\uffff', (item) => item.key)
  const prefixes = orderedTerms.slice(start, end).map(({ item }) => item).sort(byRank)
  for (const item of prefixes) {
    if (seen.size >= 8) break
    seen.add(item)
  }
  return [...seen]
}
