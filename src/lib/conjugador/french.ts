import lefff from '../../../public/conjugador-datos/frances.json' with { type: 'json' }
import type { VerbEntry, VerbGroup, VerbRow, VerbTable } from './shared'

type Tense = 'P' | 'I' | 'J' | 'F' | 'S' | 'T' | 'C' | 'Y' | 'W' | 'G' | 'K'
type Paradigm = Partial<Record<Tense, (string | null)[]>>
const paradigms: Record<string, Paradigm> = lefff.paradigms
const reflexives: Record<string, string> = {
  'se lever': 'levantarse', 'se coucher': 'acostarse', 'se réveiller': 'despertarse',
  's’habiller': 'vestirse', 'se laver': 'lavarse', 'se préparer': 'prepararse',
  'se concentrer': 'concentrarse', 'se rappeler': 'acordarse', 'se souvenir': 'acordarse',
  's’appeler': 'llamarse', 's’excuser': 'disculparse', 's’inquiéter': 'preocuparse',
  'se tromper': 'equivocarse', 'se détendre': 'relajarse', 'se dépêcher': 'apurarse',
  'se reposer': 'descansar', 's’amuser': 'divertirse', 'se promener': 'pasear',
  's’installer': 'instalarse', 's’asseoir': 'sentarse', 's’en aller': 'irse',
}
const glosses: Record<string, string> = {
  être: 'ser / estar', avoir: 'tener / haber', aller: 'ir', venir: 'venir', parler: 'hablar',
  manger: 'comer', aimer: 'amar / gustar', jouer: 'jugar / tocar', faire: 'hacer',
  pouvoir: 'poder', dire: 'decir', voir: 'ver', vouloir: 'querer',
  savoir: 'saber', falloir: 'hacer falta', pleuvoir: 'llover', prendre: 'tomar',
  apprendre: 'aprender', attendre: 'esperar', comprendre: 'entender', asseoir: 'sentar',
  lire: 'leer', mettre: 'poner', boire: 'beber', écrire: 'escribir', travailler: 'trabajar',
  sortir: 'salir / sacar', monter: 'subir', descendre: 'bajar', partir: 'partir / irse',
  rentrer: 'volver / meter', retourner: 'regresar / voltear', naître: 'nacer', mourir: 'morir',
  finir: 'terminar', choisir: 'elegir', vendre: 'vender', demander: 'pedir / preguntar',
  chercher: 'buscar', acheter: 'comprar', trouver: 'encontrar', écouter: 'escuchar',
  étudier: 'estudiar', rester: 'quedarse', vivre: 'vivir', dormir: 'dormir', devoir: 'deber',
}

const etre = new Set('aller arriver demeurer devenir mourir naître partir parvenir provenir rester revenir survenir tomber venir'.split(' '))
const dual = new Set('descendre entrer monter passer rentrer retourner sortir'.split(' '))
const subjects = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles']
const subjectOptions = [['je'], ['tu'], ['il', 'elle', 'on'], ['nous'], ['vous'], ['ils', 'elles']]
const reflexivePronouns = ['me', 'te', 'se', 'nous', 'vous', 'se']
const elision = /^[aàâeéèêëiîïoôuùûüœh]/iu
const noElision = /^(?:hais|hait|haï)/iu
const joinClitic = (clitic: string, word: string) =>
  elision.test(word) && !noElision.test(word) && ['je', 'me', 'te', 'se', 'que'].includes(clitic)
    ? clitic.slice(0, -1) + '’' + word : clitic + ' ' + word
const literary = 'Forma más habitual en textos literarios.'

export const frenchLemmas = [...Object.keys(paradigms).filter((lemma) => lemma !== 'souvenir'), ...Object.keys(reflexives)]

const secondAsseoir: Paradigm = {
  P: ['assieds', 'assieds', 'assied', 'asseyons', 'asseyez', 'asseyent'],
  I: ['asseyais', 'asseyais', 'asseyait', 'asseyions', 'asseyiez', 'asseyaient'],
  F: ['assiérai', 'assiéras', 'assiéra', 'assiérons', 'assiérez', 'assiéront'],
  C: ['assiérais', 'assiérais', 'assiérait', 'assiérions', 'assiériez', 'assiéraient'],
  S: ['asseye', 'asseyes', 'asseye', 'asseyions', 'asseyiez', 'asseyent'],
  Y: [null, 'assieds', null, 'asseyons', 'asseyez'],
  G: ['asseyant'],
}

export function frenchEntry(lemma: string): VerbEntry {
  const reflexive = Object.hasOwn(reflexives, lemma)
  const enAller = lemma === 's’en aller'
  const base = enAller ? 'aller' : reflexive ? lemma.replace(/^(?:se |s’)/, '') : lemma
  const paradigm = paradigms[base]
  const formsAt = (tense: Tense, i: number) => {
    const variants = [paradigm[tense]?.[i], base === 'asseoir' ? secondAsseoir[tense]?.[i] : null]
    if (base === 'pouvoir' && tense === 'P' && i === 0) variants.unshift('peux')
    return [...new Set(variants.filter((form): form is string => Boolean(form && form !== 'NA')))]
  }

  function reflexiveForm(word: string, person: number) {
    return reflexive ? joinClitic(reflexivePronouns[person], enAller ? 'en ' + word : word) : word
  }

  function finiteRows(forms: (person: number, subject: string) => string[], subjunctive = false): VerbRow[] {
    return subjects.flatMap((_, person) => {
      const options = base === 'falloir' && person === 2 ? ['il'] : subjectOptions[person]
      const words = new Set<string>()
      const shown = new Set<string>()
      const searchForms = new Set<string>()
      for (const subject of options) {
        for (const word of forms(person, subject)) {
          const inflected = reflexiveForm(word, person)
          const sentence = joinClitic(subject, inflected)
          const full = subjunctive ? joinClitic('que', sentence) : sentence
          searchForms.add(inflected)
          searchForms.add(sentence)
          searchForms.add(full)
          if (!words.has(word)) shown.add(full)
          words.add(word)
        }
      }
      return shown.size ? [{ label: options.join(' / '), forms: [...shown], searchForms: [...searchForms] }] : []
    })
  }

  function simple(title: string, tense: Tense, note?: string): VerbTable {
    return { title, note, rows: finiteRows((i) => formsAt(tense, i), tense === 'S' || tense === 'T') }
  }

  const pastParticiple = formsAt('K', 0)[0]
  const auxiliaries = reflexive || etre.has(base) ? ['être'] : dual.has(base) ? ['être', 'avoir'] : ['avoir']
  const agreement = auxiliaries.includes('être') && Boolean(pastParticiple)
  const agreementNote = 'Con être, ajusta el participio al sujeto. En los pronominales, el contexto puede cambiar la concordancia.'
  const dualNote = 'El auxiliar depende del sentido. Por ejemplo, je suis sorti y j’ai sorti les clés.'

  function agreeingParticiples(person: number, subject: string) {
    const [ms, mp, fs, fp] = Array.from({ length: 4 }, (_, i) => formsAt('K', i)[0] ?? pastParticiple)
    if (person === 2) return subject === 'elle' ? [fs] : [ms]
    if (person === 3) return [mp, fp]
    if (person === 4) return [ms, fs, mp, fp]
    if (person === 5) return subject === 'elles' ? [fp] : [mp]
    return [ms, fs]
  }

  function compoundForms(tense: Tense, i: number, subject: string) {
    if (!pastParticiple || !formsAt(tense === 'Y' ? 'Y' : 'P', i).length) return []
    return auxiliaries.flatMap((aux) => {
      const form = paradigms[aux][tense]?.[i]
      if (!form || form === 'NA') return []
      const participles = aux === 'avoir' ? [pastParticiple] : agreeingParticiples(i, subject)
      return [...new Set(participles)].map((participle) => form + ' ' + participle)
    })
  }

  function compound(title: string, tense: Tense, note?: string): VerbTable {
    return {
      title, note: [dual.has(base) && !reflexive ? dualNote : agreement ? agreementNote : undefined, note].filter(Boolean).join(' ') || undefined,
      rows: finiteRows((i, subject) => compoundForms(tense, i, subject), tense === 'S' || tense === 'T'),
    }
  }

  function imperative(title: string, forms: (person: number) => string[]): VerbTable {
    return {
      title,
      rows: [1, 3, 4].flatMap((i) => {
        const word = forms(i)
        const texts = word.map((form) => {
          if (!reflexive) return form
          if (enAller && i === 1 && form === 'va') return 'va-t’en'
          return form + '-' + (i === 1 ? 'toi' : reflexivePronouns[i]) + (enAller ? '-en' : '')
        })
        return texts.length ? [{ label: subjects[i], forms: texts }] : []
      }),
    }
  }

  const otherRows: VerbRow[] = [{ label: 'Infinitivo', forms: [lemma] }]
  const presentParticiple = formsAt('G', 0).map((form) => reflexiveForm(form, 2))
  if (presentParticiple.length) {
    otherRows.push(
      { label: 'Participio presente', forms: presentParticiple },
      { label: 'Gerundio', forms: presentParticiple.map((form) => 'en ' + form) },
    )
  }
  if (pastParticiple && base !== 'falloir') {
    const pastForms = [...new Set([0, 2, 1, 3].flatMap((i) => formsAt('K', i)))]
    otherRows.push(
      { label: 'Participio pasado', forms: pastForms },
      { label: 'Infinitivo pasado', forms: auxiliaries.map((aux) => reflexiveForm(aux, 2) + ' ' + pastParticiple) },
      { label: 'Participio compuesto', forms: auxiliaries.map((aux) => reflexiveForm(aux === 'être' ? 'étant' : 'ayant', 2) + ' ' + pastParticiple) },
      { label: 'Gerundio pasado', forms: auxiliaries.map((aux) => 'en ' + reflexiveForm(aux === 'être' ? 'étant' : 'ayant', 2) + ' ' + pastParticiple) },
    )
  }

  const groups: VerbGroup[] = [
    { title: 'Indicativo', tables: [
      simple('Présent', 'P'), compound('Passé composé', 'P'), simple('Imparfait', 'I'),
      compound('Plus-que-parfait', 'I'), simple('Futur simple', 'F'), compound('Futur antérieur', 'F'),
      simple('Passé simple', 'J', literary), compound('Passé antérieur', 'J', literary),
    ] },
    { title: 'Subjuntivo', tables: [
      simple('Subjonctif présent', 'S'), compound('Subjonctif passé', 'S'),
      simple('Subjonctif imparfait', 'T', literary), compound('Subjonctif plus-que-parfait', 'T', literary),
    ] },
    { title: 'Condicional', tables: [
      simple('Conditionnel présent', 'C'), compound('Conditionnel passé', 'C'),
    ] },
    { title: 'Imperativo', tables: [
      imperative('Impératif présent', (i) => formsAt('Y', i)),
      ...(!reflexive ? [imperative('Impératif passé', (i) => compoundForms('Y', i, subjectOptions[i][0]))] : []),
    ] },
    { title: 'Otras formas', tables: [{ title: 'Infinitivo, participios y gerundio', rows: otherRows }] },
  ]

  const aliases = base === 'asseoir' ? [reflexive ? 's’assoir' : 'assoir'] : undefined
  return {
    lemma, gloss: reflexives[lemma] ?? glosses[lemma], aliases,
    note: base === 'falloir' ? 'Falloir es impersonal. Se conjuga con il.'
      : base === 'asseoir' ? 'Las dos series, como assieds y assois, son válidas.'
        : base === 'pleuvoir' ? 'Para hablar del clima se usa il. El plural aparece en usos figurados, como Les compliments pleuvent.'
        : reflexive ? 'El pronombre reflexivo cambia con la persona. Los tiempos compuestos usan être.'
          : undefined,
    groups: groups.map((group) => ({ ...group, tables: group.tables.filter((table) => table.rows.length) }))
      .filter((group) => group.tables.length),
  }
}
