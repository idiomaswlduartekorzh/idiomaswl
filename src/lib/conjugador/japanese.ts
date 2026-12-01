import { availableGroups, readConjugatorData } from './morphology'
import type { VerbEntry, VerbGroup, VerbRow } from './shared'

type JapaneseClass = 'v1' | 'v1-s' | 'v5u' | 'v5u-s' | 'v5k' | 'v5k-s' | 'v5g' | 'v5s' | 'v5t' | 'v5n'
  | 'v5b' | 'v5m' | 'v5r' | 'v5r-i' | 'v5aru' | 'vk' | 'vs-i' | 'vs-s'
type JapaneseLexeme = { classes: Partial<Record<JapaneseClass, string[]>>; common?: boolean }
type JapaneseLexicon = { paradigms: Record<string, JapaneseLexeme> }
let japanese: JapaneseLexicon | undefined
const readJapanese = () => japanese ??= readConjugatorData<JapaneseLexicon>('japones')
const glosses: Record<string, string> = {
  食べる: 'comer', 行く: 'ir', する: 'hacer', 来る: 'venir', 見る: 'ver', 読む: 'leer',
  飲む: 'beber', 書く: 'escribir', 聞く: 'escuchar / preguntar', 話す: 'hablar',
  買う: 'comprar', 待つ: 'esperar', 帰る: 'regresar', 起きる: 'levantarse / ocurrir',
  寝る: 'dormir', 勉強する: 'estudiar', ある: 'haber / existir', いる: 'estar / existir',
  遊ぶ: 'jugar / divertirse', 泳ぐ: 'nadar', 死ぬ: 'morir', 入る: 'entrar',
  くれる: 'darme / darnos', くださる: 'darme / darnos (honorífico)', 働く: 'trabajar',
  走る: 'correr', 会う: 'encontrarse con', 教える: 'enseñar', 分かる: 'entender', 愛する: 'amar',
}
export const japaneseGloss = (lemma: string) => glosses[lemma]
const godan: Record<string, [negative: string, polite: string, conditional: string, volitional: string, te: string]> = {
  う: ['わ', 'い', 'え', 'お', 'って'], く: ['か', 'き', 'け', 'こ', 'いて'], ぐ: ['が', 'ぎ', 'げ', 'ご', 'いで'],
  す: ['さ', 'し', 'せ', 'そ', 'して'], つ: ['た', 'ち', 'て', 'と', 'って'], ぬ: ['な', 'に', 'ね', 'の', 'んで'],
  ぶ: ['ば', 'び', 'べ', 'ぼ', 'んで'], む: ['ま', 'み', 'め', 'も', 'んで'], る: ['ら', 'り', 'れ', 'ろ', 'って'],
}

type Bases = {
  neg: string; i: string; te: string; potential?: string; passive?: string; causative?: string; causativePassive?: string
  imperative?: string[]; volition?: string; condition: string
}

function bases(lemma: string, kind: JapaneseClass): Bases {
  const root = lemma.slice(0, -1)
  if (kind === 'v1' || kind === 'v1-s') return {
    neg: root + 'ない', i: root, te: root + 'て', potential: root + 'られる', passive: root + 'られる',
    causative: root + 'させる', causativePassive: root + 'させられる',
    imperative: kind === 'v1-s' ? [root] : [root + 'ろ', root + 'よ'], volition: root + 'よう', condition: root + 'れば',
  }
  if (kind === 'vs-i') {
    const prefix = lemma.slice(0, -2)
    return {
      neg: prefix + 'しない', i: prefix + 'し', te: prefix + 'して', potential: prefix + 'できる',
      passive: prefix + 'される', causative: prefix + 'させる', causativePassive: prefix + 'させられる',
      imperative: [prefix + 'しろ', prefix + 'せよ'], volition: prefix + 'しよう', condition: prefix + 'すれば',
    }
  }
  if (kind === 'vs-s') {
    const prefix = lemma.slice(0, -2)
    return {
      neg: prefix + 'さない', i: prefix + 'し', te: prefix + 'して', potential: prefix + 'せる',
      passive: prefix + 'される', causative: prefix + 'させる', causativePassive: prefix + 'させられる',
      imperative: [prefix + 'せ', prefix + 'せよ'], volition: prefix + 'そう', condition: prefix + 'すれば',
    }
  }
  if (kind === 'vk') {
    const prefix = lemma.slice(0, -2)
    const glyph = lemma.slice(-2, -1)
    const k = (kana: string) => prefix + (glyph === 'く' ? kana : glyph)
    return {
      neg: k('こ') + 'ない', i: k('き'), te: k('き') + 'て', potential: k('こ') + 'られる',
      passive: k('こ') + 'られる', causative: k('こ') + 'させる', causativePassive: k('こ') + 'させられる',
      imperative: [k('こ') + 'い'], volition: k('こ') + 'よう', condition: lemma.slice(0, -1) + 'れば',
    }
  }
  const [a, i, e, o, te] = godan[lemma.slice(-1)]
  const irregTe = kind === 'v5k-s' ? 'って' : kind === 'v5u-s' ? 'うて' : te
  if (kind === 'v5r-i') return {
    neg: lemma.slice(0, -2) + 'ない', i: root + i, te: root + irregTe, condition: root + e + 'ば',
  }
  return {
    neg: root + a + 'ない', i: root + (kind === 'v5aru' ? 'い' : i), te: root + irregTe,
    potential: root + e + 'る', passive: root + a + 'れる', causative: root + a + 'せる', causativePassive: root + a + 'せられる',
    imperative: [root + (kind === 'v5aru' ? 'い' : e)], volition: root + o + 'う', condition: root + e + 'ば',
  }
}

function inflect(lemma: string, kind: JapaneseClass): Record<string, string[]> {
  const { neg, i, te, potential, passive, causative, causativePassive, imperative, volition, condition } = bases(lemma, kind)
  const negativeStem = neg.slice(0, -1)
  const past = te.slice(0, -1) + (te.endsWith('で') ? 'だ' : 'た')
  return {
    dictionary: [lemma], neg: [neg], past: [past], pastNeg: [negativeStem + 'かった'],
    masu: [i + 'ます'], masuNeg: [i + 'ません'], masuPast: [i + 'ました'], masuPastNeg: [i + 'ませんでした'],
    te: [te], teNeg: [neg + 'で', negativeStem + 'くて'], progressive: imperative ? [te + 'いる', te + 'います'] : [],
    imperative: imperative ?? [], prohibition: imperative ? [lemma + 'な'] : [],
    politeRequest: imperative ? [te + 'ください', neg + 'でください'] : [],
    volitional: volition ? [volition, i + 'ましょう'] : [], conditional: [condition, negativeStem + 'ければ'],
    tara: [past + 'ら', negativeStem + 'かったら'], desire: imperative ? [i + 'たい'] : [],
    potential: potential ? [potential] : [], passive: passive ? [passive] : [],
    causative: causative ? [causative] : [], causativePassive: causativePassive ? [causativePassive] : [],
  }
}

export function japaneseAliases(lemma: string) {
  return [...new Set(Object.values(readJapanese().paradigms[lemma].classes).flat())]
}

export function japanesePreferred() {
  const lexicon = readJapanese().paradigms
  return [...Object.keys(glosses), ...Object.keys(lexicon).filter((key) => lexicon[key].common)]
}

export function japaneseLemmas() {
  return Object.keys(readJapanese().paradigms)
}

export function japaneseSearchForms(lemma: string) {
  const { classes } = readJapanese().paradigms[lemma]
  return Object.entries(classes).flatMap(([kind, spellings]) => [lemma, ...spellings].flatMap((value) =>
    Object.values(inflect(value, kind as JapaneseClass)).flat()))
}

const labels: { title: string; tables: [title: string, rows: [key: string, label: string][]][] }[] = [
  { title: 'Formas llanas y corteses', tables: [
    ['Forma llana', [['dictionary', 'No pasado'], ['neg', 'No pasado negativo'], ['past', 'Pasado'], ['pastNeg', 'Pasado negativo']]],
    ['Forma cortés en ます', [['masu', 'No pasado'], ['masuNeg', 'No pasado negativo'], ['masuPast', 'Pasado'], ['masuPastNeg', 'Pasado negativo']]],
  ] },
  { title: 'Conectores, pedidos y condición', tables: [
    ['Forma て y aspecto', [['te', 'Forma て'], ['teNeg', 'Forma て negativa'], ['progressive', 'Con ている']]],
    ['Órdenes, pedidos y voluntad', [['imperative', 'Imperativo'], ['prohibition', 'Prohibición'], ['politeRequest', 'Petición cortés'], ['volitional', 'Volitiva'], ['desire', 'Deseo con たい']]],
    ['Condicionales', [['conditional', 'Con ば'], ['tara', 'Con たら']]],
  ] },
  { title: 'Potencial, pasiva y causativa', tables: [
    ['Formas derivadas', [['potential', 'Potencial'], ['passive', 'Pasiva'], ['causative', 'Causativa'], ['causativePassive', 'Causativa pasiva']]],
  ] },
]

export function japaneseEntry(lemma: string): VerbEntry {
  const { classes } = readJapanese().paradigms[lemma]
  const classEntries = Object.entries(classes) as [JapaneseClass, string[]][]
  const main = classEntries.map(([kind]) => inflect(lemma, kind))
  const alternatives = classEntries.flatMap(([kind, spellings]) => spellings.map((spelling) => inflect(spelling, kind)))
  const rows = (spec: [key: string, label: string][]): VerbRow[] => spec.flatMap(([key, label]) => {
    const forms = [...new Set(main.flatMap((paradigm) => paradigm[key]))]
    if (!forms.length) return []
    const searchForms = [...new Set(alternatives.flatMap((paradigm) => paradigm[key]))]
    return [{ label, forms, searchForms }]
  })
  const groups: VerbGroup[] = availableGroups(labels.map((group) => ({
    title: group.title, tables: group.tables.map(([title, spec]) => ({ title, rows: rows(spec) })),
  })))
  const reading = japaneseAliases(lemma).find((word) => /^[ぁ-ゖァ-ヺー]+$/u.test(word))
  const patterns = [...new Set(classEntries.map(([kind]) => kind.startsWith('v1') ? 'ichidan' : kind.startsWith('v5') ? 'godan' : 'irregular'))]
  return { lemma, reading, gloss: japaneseGloss(lemma), note: 'Patrón verbal · ' + patterns.join(' / '), groups }
}
