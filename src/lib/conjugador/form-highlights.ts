import type { Language, VerbEntry } from './shared'

export type FormPart = { text: string; kind?: 'ending' | 'change' }

type Highlighter = (table: string, row: string, form: string) => FormPart[]
type WordHighlighter = (word: string) => FormPart[]

const plain = (text: string): FormPart[] => [{ text }]
const ending = (text: string): FormPart => ({ text, kind: 'ending' })
const change = (text: string): FormPart => ({ text, kind: 'change' })

function compareStem(base: string, stem: string): FormPart[] {
  if (base === stem) return plain(stem)
  let start = 0
  let end = 0
  while (start < stem.length && stem[start] === base[start]) start++
  while (end < Math.min(base.length, stem.length) - start && stem.at(-1 - end) === base.at(-1 - end)) end++
  return [
    { text: stem.slice(0, start) },
    change(stem.slice(start, stem.length - end)),
    { text: stem.slice(stem.length - end) },
  ]
}

function highlightWord(form: string, token: RegExpMatchArray | undefined, highlight: WordHighlighter): FormPart[] {
  if (token?.index === undefined) return plain(form)
  const parts = highlight(token[0])
  if (!parts.some((part) => part.kind && part.text)) return plain(form)
  return [
    { text: form.slice(0, token.index) },
    ...parts,
    { text: form.slice(token.index + token[0].length) },
  ].filter((part) => part.text)
}

function english(lemma: string): Highlighter {
  const [base, ...particles] = lemma.split(' ')
  const particleTail = particles.length ? ' ' + particles.join(' ') : ''
  return (table, _, form) => {
    if (table === 'Formas' || !form.endsWith(particleTail)) return plain(form)
    const tokens = [...form.matchAll(/\S+/g)]
    return highlightWord(form, tokens.at(-1 - particles.length), (word) => {
      if (word === base) return plain(word)
      for (const suffix of ['es', 's', 'ed', 'd', 'ing']) {
        if (word === base + suffix) return [...plain(base), ending(suffix)]
        if (!word.endsWith(suffix)) continue
        const stem = word.slice(0, -suffix.length)
        if (/[bcdfghjklmnpqrstvwxyz]y$/.test(base) && (suffix === 'es' || suffix === 'ed') && stem === base.slice(0, -1) + 'i') {
          return [...plain(base.slice(0, -1)), change('i'), ending(suffix)]
        }
        if (suffix === 'ing' && base.endsWith('ie') && stem === base.slice(0, -2) + 'y') {
          return [...plain(base.slice(0, -2)), change('y'), ending(suffix)]
        }
        if (suffix === 'ing' && base.endsWith('e') && stem === base.slice(0, -1)) {
          return [...plain(stem), ending(suffix)]
        }
        const last = base.at(-1) ?? ''
        if ((suffix === 'ing' || suffix === 'ed') && /[bcdfghjklmnpqrstvwxyz]/.test(last)
          && (stem === base + last || (last === 'c' && stem === base + 'k'))) {
          return [...plain(base), change(stem.slice(base.length)), ending(suffix)]
        }
      }
      const visibleBase = base.endsWith('e') && base.at(-2) === word.at(-1) ? base.slice(0, -1) : base
      return compareStem(visibleBase, word)
    })
  }
}

const germanSubjects = ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie']
const germanPresent = ['e', 'st', 't', 'en', 't', 'en']
const germanWeakPast = ['te', 'test', 'te', 'ten', 'tet', 'ten']
const germanSubjunctive = ['e', 'est', 'e', 'en', 'et', 'en']
const germanComposites = new Set(['Perfekt', 'Plusquamperfekt', 'Futur II', 'Konjunktiv I · Perfekt', 'Konjunktiv II · Vergangenheit'])

function german(entry: VerbEntry): Highlighter {
  const infinitive = entry.lemma.replace(/^sich /, '')
  const tables = entry.groups.flatMap((group) => group.tables)
  const firstSingular = (title: string) =>
    tables.find((table) => table.title === title)?.rows.find((row) => row.label === 'ich')?.forms[0]
  const firstPresentWords = firstSingular('Präsens')?.split(' ') ?? []
  const lastPresentWord = firstPresentWords.at(-1) ?? ''
  const prefix = firstPresentWords.length > 1 && infinitive.startsWith(lastPresentWord) ? lastPresentWord : ''
  const verb = infinitive.slice(prefix.length)
  const stem = verb.replace(/(?:en|n)$/, '')

  function weakForm(word: string, suffix: string): FormPart[] | undefined {
    if (word === stem + suffix) return [...plain(stem), ending(suffix)]
    if (/^[st]/.test(suffix) && word === stem + 'e' + suffix) return [...plain(stem), change('e'), ending(suffix)]
  }

  const firstPast = firstSingular('Präteritum')?.split(' ')[0]
  const strongPast = firstPast && !weakForm(firstPast, 'te') ? firstPast : ''
  const strongPastEndings = ['', 'st', '', 'en', 't', 'en']

  function participle(word: string): FormPart[] {
    if (!word.startsWith(prefix)) return plain(word)
    const core = word.slice(prefix.length)
    const ge = !stem.startsWith('ge') && core.startsWith('ge') ? 'ge' : ''
    const inflected = core.slice(ge.length)
    const regular = weakForm(inflected, 't')
    if (regular) return [...plain(prefix), change(ge), ...regular]
    if (ge && inflected.endsWith('en') && inflected.length > 2) {
      return [...plain(prefix), change(ge), ...compareStem(stem, inflected.slice(0, -2)), ending('en')]
    }
    return plain(word)
  }

  return (table, row, form) => {
    const tokens = [...form.matchAll(/\S+/g)]
    if (germanComposites.has(table) || row === 'Partizip II') {
      return highlightWord(form, tokens.at(table === 'Futur II' ? -2 : -1), participle)
    }
    const person = germanSubjects.indexOf(row)
    if (table === 'Imperativ' && (person === 1 || person === 4)) {
      return highlightWord(form, tokens[0], (word) => weakForm(word, person === 1 ? 'e' : 't') ?? plain(word))
    }
    if (person < 0 || !['Präsens', 'Präteritum', 'Konjunktiv I', 'Konjunktiv II'].includes(table)) return plain(form)
    return highlightWord(form, tokens[0], (word) => {
      const suffix = table === 'Präsens' ? germanPresent[person]
        : table === 'Konjunktiv I' ? germanSubjunctive[person] : germanWeakPast[person]
      const exact = weakForm(word, suffix)
      if (exact) return exact
      if (table === 'Präteritum' && strongPast) {
        const pastSuffix = strongPastEndings[person]
        if (word === strongPast + pastSuffix) return [...compareStem(stem, strongPast), ending(pastSuffix)]
      }
      if (table !== 'Präsens') return plain(word)
      if (verb === 'sein' || verb === 'haben' || verb === 'werden') return [change(word)]
      const presentSuffix = person === 1 && /[sßxz]$/.test(stem) ? 't' : suffix
      if (presentSuffix !== suffix && word === stem + presentSuffix) return [...plain(stem), ending(presentSuffix)]
      if ((person === 1 || person === 2 || person === 4)
        && word.endsWith(presentSuffix) && word.length >= stem.length + presentSuffix.length) {
        return [...compareStem(stem, word.slice(0, -presentSuffix.length)), ending(presentSuffix)]
      }
      return compareStem(stem, word)
    })
  }
}

const japaneseEndings: Record<string, string[]> = {
  'Forma llana · No pasado negativo': ['ない'],
  'Forma llana · Pasado': ['た', 'だ'],
  'Forma llana · Pasado negativo': ['なかった'],
  'Forma cortés en ます · No pasado': ['ます'],
  'Forma cortés en ます · No pasado negativo': ['ません'],
  'Forma cortés en ます · Pasado': ['ました'],
  'Forma cortés en ます · Pasado negativo': ['ませんでした'],
  'Forma て y aspecto · Forma て': ['て', 'で'],
  'Forma て y aspecto · Forma て negativa': ['ないで', 'なくて'],
  'Órdenes, pedidos y voluntad · Deseo con たい': ['たい'],
  'Condicionales · Con ば': ['ば'],
  'Condicionales · Con たら': ['たら', 'だら'],
}

function japanese(lemma: string): Highlighter {
  const base = lemma.slice(0, -1)
  return (table, row, form) => {
    const suffix = japaneseEndings[table + ' · ' + row]?.find((item) => form.endsWith(item))
    if (!suffix || form.length === suffix.length) return plain(form)
    const stem = form.slice(0, -suffix.length)
    // Verbs ending in する can also have a noun prefix before the changing stem.
    if (lemma.endsWith('する') && stem === lemma.slice(0, -2) + 'し') {
      return [...plain(lemma.slice(0, -2)), change('し'), ending(suffix)].filter((part) => part.text)
    }
    return [...compareStem(base, stem), ending(suffix)].filter((part) => part.text)
  }
}

function korean(lemma: string): Highlighter {
  const words = lemma.split(' ')
  const stem = words.at(-1)?.replace(/다$/, '') ?? ''
  return (_, row, form) => {
    if (!stem || form === lemma || row === 'Forma de diccionario') return plain(form)
    const token = [...form.matchAll(/[가-힣]+/g)][words.length - 1]
    return highlightWord(form, token, (word) => {
      if (word.startsWith(stem) && word.length > stem.length) {
        return [...plain(stem), ending(word.slice(stem.length))]
      }
      // A changed Hangul syllable stays intact so its letters still render together.
      const suffix = /(?:습니까|습니다|었어요|았어요|어요|아요|니까|니다|세요|요)$/.exec(word)?.[0]
      if (!suffix || word.length - suffix.length !== stem.length) return plain(word)
      return [...compareStem(stem, word.slice(0, -suffix.length)), ending(suffix)]
    })
  }
}

const infinitiveSuffixes = {
  frances: /(?:er|oir|ir|re)$/,
  portugues: /(?:ar|er|ir|or|ôr)$/,
  italiano: /(?:are|ere|ire)$/,
  ruso: /(?:ть|ти|чь)(?:ся|сь)?$/,
}

function unchangedStem(language: keyof typeof infinitiveSuffixes, lemma: string): Highlighter {
  const infinitive = lemma.replace(/^(?:se |s[’'](?:en )?)/, '').replace(/-se$/, '').replace(/r(?:si|sene)$/, 're')
  const stem = infinitive.replace(infinitiveSuffixes[language], '')
  return (table, row, form) => {
    if (stem.length < 2 || stem === infinitive || form === lemma || row === 'Infinitivo') return plain(form)
    const tokens = [...form.matchAll(/[\p{L}\p{M}]+/gu)]
    const token = table === 'Condicional con бы' && tokens.at(-1)?.[0] === 'бы' ? tokens.at(-2)
      : /^(?:Impératif présent|Imperativo)/.test(table) && /\p{L}-\p{L}/u.test(form)
        ? tokens.find((item) => form[item.index + item[0].length] === '-') : tokens.at(-1)
    const futureStem = language === 'frances' && /^(?:Futur simple|Conditionnel présent)$/.test(table) ? infinitive.replace(/re$/, 'r')
      : language === 'portugues' && /^Futuro do (?:presente|pretérito)$/.test(table) ? infinitive : stem
    return highlightWord(form, token, (word) => {
      if (word === infinitive) return plain(word)
      const clitic = language === 'ruso' && /(?:ся|сь)$/.test(lemma) ? /(?:ся|сь)$/.exec(word)?.[0] ?? '' : ''
      const inflected = word.slice(0, word.length - clitic.length)
      let root = futureStem
      let special = ''
      if (language === 'frances' && root.endsWith('g') && inflected.startsWith(root + 'e') && /[ao]/.test(inflected[root.length + 1] ?? '')) {
        special = 'e'
      }
      if (language === 'frances' && root.endsWith('c') && inflected.startsWith(root.slice(0, -1) + 'ç')) {
        root = root.slice(0, -1)
        special = 'ç'
      }
      if (language === 'italiano' && infinitive.endsWith('ire') && inflected.startsWith(root + 'isc')
        && /^[aeio](?:no)?$/.test(inflected.slice(root.length + 3))) {
        special = 'isc'
      }
      const suffix = inflected.slice(root.length + special.length)
      if (!inflected.startsWith(root + special) || suffix.length > 6) return plain(word)
      return [...plain(root), change(special), ending(suffix), ...plain(clitic)]
    })
  }
}

export function createFormHighlighter(language: Language, entry: VerbEntry): Highlighter {
  switch (language) {
    case 'ingles': return english(entry.lemma)
    case 'aleman': return german(entry)
    case 'japones': return japanese(entry.lemma)
    case 'coreano': return korean(entry.lemma)
    default: return unchangedStem(language, entry.lemma)
  }
}
