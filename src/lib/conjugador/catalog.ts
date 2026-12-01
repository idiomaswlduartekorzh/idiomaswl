import { englishEntry, englishLemmas } from './english'
import { frenchEntry, frenchLemmas } from './french'
import { LANGUAGES, normalize, normalizeQuery, verbSlug } from './shared'
import type { Language, VerbEntry, VerbSuggestion } from './shared'

const catalogs = {
  ingles: { lemmas: englishLemmas, entry: englishEntry },
  frances: { lemmas: frenchLemmas, entry: frenchEntry },
}
const slugs = {
  ingles: new Map(englishLemmas.map((lemma) => [verbSlug(lemma), lemma])),
  frances: new Map(frenchLemmas.map((lemma) => [verbSlug(lemma), lemma])),
}

export const verbCount = (language: Language) => slugs[language].size

export function getVerb(language: Language, slug: string) {
  const lemma = slugs[language].get(slug)
  return lemma ? catalogs[language].entry(lemma) : undefined
}

type SearchItem = { suggestion: VerbSuggestion; terms: string[] }
const indexes: Partial<Record<Language, {
  items: SearchItem[]
  exact: Map<string, SearchItem[]>
}>> = {}

function termsFor(entry: VerbEntry) {
  return new Set([
    entry.lemma, ...(entry.aliases ?? []),
    ...entry.groups.flatMap((group) => group.tables.flatMap((table) =>
      table.rows.flatMap((row) => [...row.forms, ...(row.searchForms ?? [])]))),
  ].map(normalize))
}

function searchIndex(language: Language) {
  const existing = indexes[language]
  if (existing) return existing
  const catalog = catalogs[language]
  const favorites: readonly string[] = LANGUAGES[language].examples
  // Index only exact conjugated forms. Prefix suggestions use lemmas and spelling aliases.
  const items = catalog.lemmas.map((lemma) => {
    const entry = catalog.entry(lemma)
    const suggestion = { lemma, gloss: entry.gloss, slug: verbSlug(lemma) }
    return { suggestion, terms: [lemma, ...(entry.aliases ?? [])].map(normalize), entry }
  }).sort((a, b) =>
    Number(favorites.includes(b.suggestion.lemma)) - Number(favorites.includes(a.suggestion.lemma))
    || a.suggestion.lemma.localeCompare(b.suggestion.lemma, LANGUAGES[language].code),
  )
  const exact = new Map<string, SearchItem[]>()
  for (const { entry, ...item } of items) {
    for (const term of termsFor(entry)) {
      const matches = exact.get(term)
      if (matches) matches.push(item)
      else exact.set(term, [item])
    }
  }
  const index = { items: items.map(({ suggestion, terms }) => ({ suggestion, terms })), exact }
  indexes[language] = index
  return index
}

export function searchVerbs(language: Language, rawQuery: string): VerbSuggestion[] {
  const term = normalizeQuery(language, rawQuery)
  if (!term) return []
  const { items, exact } = searchIndex(language)
  const direct = (exact.get(term) ?? []).filter((item) => item.terms.includes(term))
  const form = (exact.get(term) ?? []).filter((item) => !item.terms.includes(term))
  const prefix = items.filter((item) => item.terms.some((candidate) => candidate.startsWith(term)))
  return [...new Map([...direct, ...form, ...prefix].map(({ suggestion }) => [suggestion.slug, suggestion])).values()].slice(0, 8)
}
