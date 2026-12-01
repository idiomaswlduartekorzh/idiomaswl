import { allForms, availableGroups, formsAt, nonfinite, personTable, readLexicon } from './morphology'
import type { Paradigm } from './morphology'
import type { VerbEntry } from './shared'

const subjects = [['ich'], ['du'], ['er', 'sie', 'es'], ['wir'], ['ihr'], ['sie', 'Sie']]
const reflexivePronouns = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich']
const reflexives: Record<string, [string, string]> = {
  'sich freuen': ['freuen', 'alegrarse'], 'sich erinnern': ['erinnern', 'acordarse'],
  'sich beeilen': ['beeilen', 'apurarse'], 'sich anmelden': ['anmelden', 'inscribirse'],
  'sich treffen': ['treffen', 'encontrarse'], 'sich waschen': ['waschen', 'lavarse'],
  'sich setzen': ['setzen', 'sentarse'], 'sich interessieren': ['interessieren', 'interesarse'],
}
const sein: Paradigm = {
  present: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
  past: ['war', 'warst', 'war', 'waren', 'wart', 'waren'],
  subPresent: ['sei', 'seiest', 'sei', 'seien', 'seiet', 'seien'],
  subPast: ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären'],
  imp: [null, 'sei', null, null, 'seid'], partPresent: ['seiend'], partPast: ['gewesen'],
}
const freuen: Paradigm = {
  present: ['freue', 'freust', 'freut', 'freuen', 'freut', 'freuen'],
  past: ['freute', 'freutest', 'freute', 'freuten', 'freutet', 'freuten'],
  subPresent: ['freue', 'freuest', 'freue', 'freuen', 'freuet', 'freuen'],
  subPast: ['freute', 'freutest', 'freute', 'freuten', 'freutet', 'freuten'],
  imp: [null, ['freu', 'freue'], null, null, 'freut'], partPresent: ['freuend'], partPast: ['gefreut'],
}
const glosses: Record<string, string> = {
  sein: 'ser / estar', haben: 'tener / haber', werden: 'volverse / convertirse',
  gehen: 'ir', kommen: 'venir', machen: 'hacer', aufstehen: 'levantarse / ponerse de pie',
  fahren: 'ir en vehículo / conducir', essen: 'comer', sprechen: 'hablar',
  einschlafen: 'quedarse dormido', anfangen: 'empezar', bleiben: 'quedarse', lesen: 'leer',
  arbeiten: 'trabajar', lernen: 'aprender', freuen: 'alegrar',
}
const dual = new Set(['fahren', 'fliegen', 'schwimmen', 'laufen', 'passieren'])
export const germanPreferred = [...Object.keys(glosses), ...Object.keys(reflexives)]

function paradigmFor(lemma: string) {
  const stem = reflexives[lemma]?.[0] ?? lemma
  const { paradigms } = readLexicon('aleman')
  return stem === 'sein' ? sein : paradigms[stem] ?? (stem === 'freuen' ? freuen : undefined)
}

export function germanLemmas() {
  return [...new Set([...germanPreferred, ...Object.keys(readLexicon('aleman').paradigms)])]
    .filter((lemma) => paradigmFor(lemma))
}

export const germanGloss = (lemma: string) => reflexives[lemma]?.[1] ?? glosses[lemma]
export const germanSearchForms = (lemma: string) => allForms(paradigmFor(lemma)!)

export function germanEntry(lemma: string): VerbEntry {
  const { auxiliaries, paradigms } = readLexicon('aleman')
  const paradigm = paradigmFor(lemma)!
  const pronominal = reflexives[lemma]
  const inf = pronominal?.[0] ?? lemma
  const possibleAux = auxiliaries[inf]
  const aux = pronominal || inf === 'freuen' ? ['haben']
    : inf === 'sein' ? ['sein'] : dual.has(inf) ? ['sein', 'haben'] : possibleAux ? [possibleAux] : []
  const pastPart = inf === 'werden' ? ['geworden'] : formsAt(paradigm, 'partPast')
  const pronoun = (i: number) => pronominal ? reflexivePronouns[i] + ' ' : ''
  const table = (title: string, key: string) => personTable(title, subjects, (i) =>
    formsAt(paradigm, key, i).map((form) => pronominal
      ? form.replace(/^\S+/, (word) => word + ' ' + reflexivePronouns[i]) : form),
  )
  const auxForms = (code: string, key: string, i: number) =>
    formsAt(code === 'sein' ? sein : paradigms[code], key, i).filter((form) => form !== "werd'" && form !== 'werd')
  const compound = (title: string, key: string) => personTable(title, subjects, (i) =>
    aux.flatMap((code) => auxForms(code, key, i).flatMap((word) =>
      pastPart.map((part) => word + ' ' + pronoun(i) + part))),
  )
  const future = (title: string, withPast: boolean) => personTable(title, subjects, (i) =>
    auxForms('werden', 'present', i).flatMap((word) => withPast
      ? aux.flatMap((code) => pastPart.map((part) => word + ' ' + pronoun(i) + part + ' ' + code))
      : [word + ' ' + pronoun(i) + inf]),
  )
  const groups = availableGroups([
    { title: 'Indicativo', tables: [
      table('Präsens', 'present'), table('Präteritum', 'past'),
      compound('Perfekt', 'present'), compound('Plusquamperfekt', 'past'),
      future('Futur I', false), future('Futur II', true),
    ] },
    { title: 'Konjunktiv', tables: [
      table('Konjunktiv I', 'subPresent'), compound('Konjunktiv I · Perfekt', 'subPresent'),
      table('Konjunktiv II', 'subPast'),
      compound('Konjunktiv II · Vergangenheit', 'subPast'),
    ] },
    { title: 'Imperativo', tables: [table('Imperativ', 'imp')] },
    { title: 'Otras formas', tables: [nonfinite('Infinitiv und Partizipien', [
      ['Infinitiv', [lemma]], ['Infinitiv mit zu', (inf === 'sein' || inf === 'freuen')
        ? [pronoun(2) + 'zu ' + inf] : formsAt(paradigm, 'infZu').map((form) => pronoun(2) + form)],
      ['Partizip I', formsAt(paradigm, 'partPresent')], ['Partizip II', pastPart],
    ])] },
  ])
  return { lemma, gloss: germanGloss(lemma), groups,
    note: aux.length > 1 ? 'Perfekt puede usar sein o haben según el sentido. Por ejemplo, el desplazamiento suele llevar sein.'
      : inf === 'werden' ? 'Como verbo principal se usa geworden. La voz pasiva usa worden.'
        : aux.length ? 'Auxiliar de Perfekt · ' + aux[0] : 'La fuente documenta las formas simples de este verbo.' }
}
