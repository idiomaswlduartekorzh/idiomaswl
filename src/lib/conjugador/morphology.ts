import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Language, VerbGroup, VerbRow, VerbTable } from './shared'

export type EuropeanLanguage = 'aleman' | 'portugues' | 'italiano'
export type Paradigm = Record<string, (string | string[] | null)[]>
type Lexicon = { paradigms: Record<string, Paradigm>; auxiliaries: Record<string, string> }
const lexicons: Partial<Record<EuropeanLanguage, Lexicon>> = {}

export function readConjugatorData<T>(language: Language): T {
  const path = join(process.cwd(), 'public/conjugador-datos', language + '.json')
  return JSON.parse(readFileSync(path, 'utf8')) as T
}

export function readLexicon(language: EuropeanLanguage) {
  return lexicons[language] ??= readConjugatorData<Lexicon>(language)
}

export function formsAt(paradigm: Paradigm, key: string, person = 0): string[] {
  const form = paradigm[key]?.[person]
  if (!form) return []
  return Array.isArray(form) ? form : [form]
}

export function allForms(paradigm: Paradigm) {
  return Object.values(paradigm).flatMap((forms) =>
    forms.flatMap((form) => form ? Array.isArray(form) ? form : [form] : []),
  )
}

export function personTable(
  title: string, subjects: string[][], getForms: (person: number) => string[], note?: string,
): VerbTable {
  return {
    title, note,
    rows: subjects.flatMap((options, person) => {
      const forms = [...new Set(getForms(person))]
      if (!forms.length) return []
      const label = options.join(' / ') || 'Impersonal'
      return [{ label, forms, searchForms: options.filter(Boolean).flatMap((subject) => forms.map((form) => subject + ' ' + form)) }]
    }),
  }
}

export function nonfinite(title: string, items: [string, string[]][]): VerbTable {
  const rows: VerbRow[] = items.flatMap(([label, forms]) =>
    forms.length ? [{ label, forms: [...new Set(forms)] }] : [],
  )
  return { title, rows }
}

export function availableGroups(groups: VerbGroup[]) {
  return groups.map((group) => ({ ...group, tables: group.tables.filter((table) => table.rows.length) }))
    .filter((group) => group.tables.length)
}
