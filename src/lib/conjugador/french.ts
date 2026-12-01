import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { VerbEntry, VerbGroup, VerbRow, VerbTable } from './shared'

type Tense = 'P' | 'I' | 'J' | 'F' | 'S' | 'T' | 'C' | 'Y' | 'W' | 'G' | 'K'
type Paradigm = Partial<Record<Tense, (string | null)[]>>
type Lexicon = { paradigms: Record<string, Paradigm>; preferred: string[] }
let lexicon: Lexicon | undefined

function readFrenchLexicon() {
  lexicon ??= JSON.parse(readFileSync(join(process.cwd(), 'public/conjugador-datos/frances.json'), 'utf8')) as Lexicon
  return lexicon
}
const reflexives: Record<string, string> = {
  'se lever': 'levantarse', 'se coucher': 'acostarse', 'se réveiller': 'despertarse',
  's’habiller': 'vestirse', 'se laver': 'lavarse', 'se préparer': 'prepararse',
  'se concentrer': 'concentrarse', 'se rappeler': 'acordarse', 'se souvenir': 'acordarse',
  's’appeler': 'llamarse', 's’excuser': 'disculparse', 's’inquiéter': 'preocuparse',
  'se tromper': 'equivocarse', 'se détendre': 'relajarse', 'se dépêcher': 'apurarse',
  'se reposer': 'descansar', 's’amuser': 'divertirse', 'se promener': 'pasear',
  's’installer': 'instalarse', 's’asseoir': 'sentarse', 's’en aller': 'irse',
  's’absenter': 'ausentarse', 's’abstenir': 'abstenerse', 's’agenouiller': 'arrodillarse',
  's’apercevoir': 'darse cuenta', 'se baigner': 'bañarse', 'se débrouiller': 'arreglárselas',
  'se douter': 'sospechar', 's’écrouler': 'derrumbarse', 's’émouvoir': 'emocionarse',
  's’enfuir': 'huir', 's’ennuyer': 'aburrirse', 's’enquérir': 'informarse',
  's’ensuivre': 'derivarse', 's’entendre': 'llevarse bien', 's’éprendre': 'enamorarse',
  's’essouffler': 'quedarse sin aliento', 's’évanouir': 'desmayarse', 's’évertuer': 'esforzarse',
  'se hasarder': 'arriesgarse', 'se hâter': 'darse prisa', 's’habituer': 'acostumbrarse',
  's’imaginer': 'imaginarse', 's’informer': 'informarse', 'se méfier': 'desconfiar',
  'se méprendre': 'equivocarse', 'se moquer': 'burlarse', 'se noyer': 'ahogarse',
  's’occuper': 'ocuparse', 'se plaindre': 'quejarse', 'se raviser': 'cambiar de opinión',
  'se recueillir': 'recogerse', 'se réconcilier': 'reconciliarse', 'se réfugier': 'refugiarse',
  'se réjouir': 'alegrarse', 'se renseigner': 'informarse', 'se repentir': 'arrepentirse',
  'se résigner': 'resignarse', 'se servir': 'servirse / utilizar', 'se soigner': 'cuidarse',
  'se soucier': 'preocuparse', 'se taire': 'callarse', 's’agir': 'tratarse',
  's’inscrire': 'inscribirse', 'se rendre': 'dirigirse / entregarse', 'se sentir': 'sentirse',
  'se rencontrer': 'encontrarse', 'se marier': 'casarse',
}
const glosses: Record<string, string> = {
  être: 'ser / estar', avoir: 'tener / haber', aller: 'ir', venir: 'venir', parler: 'hablar',
  manger: 'comer', aimer: 'amar / gustar', jouer: 'jugar / tocar', faire: 'hacer',
  pouvoir: 'poder', dire: 'decir', voir: 'ver', vouloir: 'querer',
  savoir: 'saber', falloir: 'hacer falta', pleuvoir: 'llover', neiger: 'nevar', prendre: 'tomar',
  apprendre: 'aprender', attendre: 'esperar', comprendre: 'entender', asseoir: 'sentar',
  lire: 'leer', mettre: 'poner', boire: 'beber', écrire: 'escribir', travailler: 'trabajar',
  sortir: 'salir / sacar', monter: 'subir', descendre: 'bajar', partir: 'partir / irse',
  rentrer: 'volver / meter', retourner: 'regresar / voltear', naître: 'nacer', mourir: 'morir',
  télétravailler: 'teletrabajar', parfaire: 'perfeccionar', finir: 'terminar', choisir: 'elegir', vendre: 'vender', demander: 'pedir / preguntar',
  chercher: 'buscar', acheter: 'comprar', trouver: 'encontrar', écouter: 'escuchar',
  étudier: 'estudiar', rester: 'quedarse', vivre: 'vivir', dormir: 'dormir', devoir: 'deber',
}

const etre = new Set('advenir aller arriver décéder demeurer devenir intervenir mourir naître partir parvenir provenir rester revenir survenir tomber venir'.split(' '))
const dual = new Set('accourir apparaître convenir descendre éclore entrer monter passer rentrer repasser ressortir retourner sortir'.split(' '))
const derived: Record<string, [prefix: string, stem: string]> = {
  parfaire: ['par', 'faire'],
  télétravailler: ['télé', 'travailler'],
}

const onlyPronominal = new Set('absenter abstenir agenouiller enfuir enquérir ensuivre éprendre évanouir évertuer méfier méprendre repentir souvenir'.split(' '))
const aspiratedH = new Set(
  'habler hacher hachurer haïr haler haleter hameçonner handicaper hanter happer haranguer harasser harceler harnacher harponner hasarder hausser hennir herser heurter hisser hocher honnir hoqueter houblonner houspiller huer hucher hurler hâler hâter héler hérisser'.split(' '),
)
const subjects = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles']
const subjectOptions = [['je'], ['tu'], ['il', 'elle', 'on'], ['nous'], ['vous'], ['ils', 'elles']]
const reflexivePronouns = ['me', 'te', 'se', 'nous', 'vous', 'se']
const elision = /^[aàâeéèêëiîïoôuùûüœh]/iu
const joinClitic = (clitic: string, word: string, allowElision = true) =>
  allowElision && elision.test(word) && ['je', 'me', 'te', 'se', 'que'].includes(clitic)
    ? clitic.slice(0, -1) + '’' + word : clitic + ' ' + word
const literary = 'Forma más habitual en textos literarios.'

export function frenchLemmas() {
  const { preferred, paradigms } = readFrenchLexicon()
  return [...new Set([...preferred, ...Object.keys(reflexives), ...Object.keys(derived), ...Object.keys(paradigms)])]
    .filter((lemma) => !onlyPronominal.has(lemma))
}

export function preferredFrench() {
  return [...readFrenchLexicon().preferred, ...Object.keys(reflexives)]
}

export function frenchGloss(lemma: string) {
  return reflexives[lemma] ?? glosses[lemma]
}

function baseOf(lemma: string) {
  if (lemma === 's’en aller') return 'aller'
  return Object.hasOwn(reflexives, lemma) ? lemma.replace(/^(?:se |s’)/, '') : lemma
}

export function frenchAliases(lemma: string) {
  return lemma === 'asseoir' ? ['assoir'] : lemma === 's’asseoir' ? ['s’assoir'] : []
}

const secondAsseoir: Paradigm = {
  P: ['assieds', 'assieds', 'assied', 'asseyons', 'asseyez', 'asseyent'],
  I: ['asseyais', 'asseyais', 'asseyait', 'asseyions', 'asseyiez', 'asseyaient'],
  F: ['assiérai', 'assiéras', 'assiéra', 'assiérons', 'assiérez', 'assiéront'],
  C: ['assiérais', 'assiérais', 'assiérait', 'assiérions', 'assiériez', 'assiéraient'],
  S: ['asseye', 'asseyes', 'asseye', 'asseyions', 'asseyiez', 'asseyent'],
  Y: [null, 'assieds', null, 'asseyons', 'asseyez'],
  G: ['asseyant'],
}

function paradigmFor(base: string): Paradigm {
  const { paradigms } = readFrenchLexicon()
  const extension = derived[base]
  if (extension) {
    const [prefix, lemma] = extension
    return Object.fromEntries(Object.entries(paradigms[lemma]).map(([tense, forms]) =>
      [tense, forms.map((form) => form && form !== 'NA' ? prefix + form : form)],
    ))
  }
  if (base === 'taire') return { ...paradigms.taire, P: ['tais', 'tais', 'tait', 'taisons', 'taisez', 'taisent'] }
  return paradigms[base]
}

export function frenchSearchForms(lemma: string) {
  const base = baseOf(lemma)
  return [
    ...Object.values(paradigmFor(base)).flat(),
    ...(base === 'asseoir' ? Object.values(secondAsseoir).flat() : []),
    ...(base === 'pouvoir' ? ['peux'] : []),
  ].filter((form): form is string => Boolean(form && form !== 'NA'))
}

export function frenchEntry(lemma: string): VerbEntry {
  const reflexive = Object.hasOwn(reflexives, lemma)
  const enAller = lemma === 's’en aller'
  const base = baseOf(lemma)
  const { paradigms } = readFrenchLexicon()
  const paradigm = paradigmFor(base)
  const impersonal = base === 'falloir' || base === 'neiger' || lemma === 's’agir'
  const elides = (word: string) => !aspiratedH.has(base) || !/^h/iu.test(word)
  const formsAt = (tense: Tense, i: number) => {
    if (impersonal && tense !== 'W' && tense !== 'G' && tense !== 'K' && i !== 2) return []
    const variants = [paradigm[tense]?.[i], base === 'asseoir' ? secondAsseoir[tense]?.[i] : null]
    if (base === 'pouvoir' && tense === 'P' && i === 0) variants.unshift('peux')
    return [...new Set(variants.filter((form): form is string => Boolean(form && form !== 'NA')))]
  }

  function reflexiveForm(word: string, person: number) {
    return reflexive ? joinClitic(reflexivePronouns[person], enAller ? 'en ' + word : word, elides(word)) : word
  }

  function finiteRows(forms: (person: number, subject: string) => string[], subjunctive = false): VerbRow[] {
    return subjects.flatMap((_, person) => {
      const options = (impersonal || base === 'pleuvoir') && person === 2 ? ['il'] : subjectOptions[person]
      const words = new Set<string>()
      const shown = new Set<string>()
      const searchForms = new Set<string>()
      for (const subject of options) {
        for (const word of forms(person, subject)) {
          const inflected = reflexiveForm(word, person)
          const sentence = joinClitic(subject, inflected, elides(inflected))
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
  const indirectReflexive = lemma === 'se rappeler'
  const agreement = auxiliaries.includes('être') && Boolean(pastParticiple)
  const agreementNote = indirectReflexive ? 'El participio concuerda con el complemento directo si va antes del verbo.'
    : 'Con être, ajusta el participio al sujeto. En los pronominales, el contexto puede cambiar la concordancia.'
  const dualNote = 'El auxiliar puede cambiar según el sentido o la construcción.'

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
      const participles = aux === 'avoir' || indirectReflexive ? [pastParticiple] : agreeingParticiples(i, subject)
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
  if (pastParticiple) {
    const pastForms = [...new Set([0, 2, 1, 3].flatMap((i) => formsAt('K', i)))]
    otherRows.push({ label: 'Participio pasado', forms: pastForms })
  }
  if (pastParticiple && !impersonal) {
    otherRows.push(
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

  return {
    lemma, gloss: frenchGloss(lemma), aliases: frenchAliases(lemma),
    note: impersonal ? 'Es impersonal. Se conjuga con il.'
      : base === 'parfaire' ? 'Se usa sobre todo en infinitivo, en presente del indicativo y en tiempos compuestos.'
      : base === 'asseoir' ? 'Las dos series, como assieds y assois, son válidas.'
        : base === 'pleuvoir' ? 'Para hablar del clima se usa il. El plural aparece en usos figurados, como Les compliments pleuvent.'
        : reflexive ? 'El pronombre reflexivo cambia con la persona. Los tiempos compuestos usan être.'
          : undefined,
    groups: groups.map((group) => ({ ...group, tables: group.tables.filter((table) => table.rows.length) }))
      .filter((group) => group.tables.length),
  }
}
