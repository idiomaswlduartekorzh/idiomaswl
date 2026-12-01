import { allForms, availableGroups, formsAt, nonfinite, personTable, readConjugatorData } from './morphology'
import type { Paradigm } from './morphology'
import type { VerbEntry, VerbTable } from './shared'

type RecordEntry = { forms: Paradigm; aspect?: 'p' | 'i' | 'b'; partners?: string[] }
type RussianLexicon = { paradigms: Record<string, RecordEntry> }
let russian: RussianLexicon | undefined
const readRussian = () => russian ??= readConjugatorData<RussianLexicon>('ruso')
const subjects = [['я'], ['ты'], ['он', 'она', 'оно'], ['мы'], ['вы'], ['они']]
const beFuture = ['буду', 'будешь', 'будет', 'будем', 'будете', 'будут']
const pastSubjects = [['я', 'ты', 'он'], ['я', 'ты', 'она'], ['оно'], ['мы', 'вы', 'они']]
const pastLabels = ['Masculino', 'Femenino', 'Neutro', 'Plural']
const glosses: Record<string, string> = {
  быть: 'ser / estar', идти: 'ir a pie', ходить: 'ir a pie habitualmente', пойти: 'ponerse en camino',
  читать: 'leer', прочитать: 'leer por completo', делать: 'hacer', сделать: 'hacer / completar',
  писать: 'escribir', написать: 'escribir / terminar de escribir', говорить: 'hablar', сказать: 'decir',
  есть: 'comer', пить: 'beber', жить: 'vivir', хотеть: 'querer', мочь: 'poder',
  знать: 'saber', понимать: 'entender', понять: 'llegar a entender', видеть: 'ver',
  работать: 'trabajar', учиться: 'estudiar', учить: 'enseñar / aprender',
  давать: 'dar', дать: 'dar', ехать: 'ir en vehículo', любить: 'amar / gustar', взять: 'tomar',
  одеться: 'vestirse', помочь: 'ayudar', открыть: 'abrir', встать: 'levantarse',
}
const nonfiniteOverrides: Record<string, Paradigm> = {
  читать: { partPresent: ['читающий'], partPast: ['читавший'], passPresent: ['читаемый'], gerPresent: ['читая'], gerPast: ['читав'] },
  прочитать: { partPast: ['прочитавший'], passPast: ['прочитанный'], gerPast: ['прочитав'] },
  быть: { partPast: ['бывший'], gerPresent: ['будучи'] },
}
export const russianPreferred = Object.keys(glosses)
export const russianGloss = (lemma: string) => glosses[lemma]

function paradigmFor(lemma: string) {
  const record = readRussian().paradigms[lemma]
  return { ...record.forms, ...nonfiniteOverrides[lemma] }
}

export function russianLemmas() {
  const { paradigms } = readRussian()
  return [...new Set([...russianPreferred, ...Object.keys(paradigms)])].filter((lemma) => paradigms[lemma])
}

export function russianSearchForms(lemma: string) {
  return [...allForms(paradigmFor(lemma)), ...(lemma === 'быть' ? beFuture : [])]
}

export function russianEntry(lemma: string): VerbEntry {
  const record = readRussian().paradigms[lemma]
  const forms = paradigmFor(lemma)
  const hasBe = lemma === 'быть'
  const past = (conditional: boolean): VerbTable => ({
    title: conditional ? 'Condicional con бы' : 'Pasado',
    rows: pastLabels.flatMap((label, person) => {
      const slots = formsAt(forms, 'past', person)
      if (!slots.length) return []
      return [{
        label,
        forms: slots.map((form) => conditional ? form + ' бы' : form),
        searchForms: pastSubjects[person].flatMap((subject) => slots.flatMap((form) => conditional
          ? [subject + ' ' + form + ' бы', subject + ' бы ' + form] : [subject + ' ' + form])),
      }]
    }),
  })
  const groups = availableGroups([
    { title: 'Indicativo', tables: [
      hasBe ? nonfinite('Presente', [['Existencia', ['есть']]])
        : personTable('Presente', subjects, (i) => formsAt(forms, 'present', i)),
      past(false),
      personTable('Futuro simple', subjects, (i) => {
        if (hasBe) return [beFuture[i]]
        const documented = formsAt(forms, 'future', i).filter((form) => !form.includes(' '))
        return documented.length || record.aspect !== 'b' ? documented : formsAt(forms, 'present', i)
      }),
      personTable('Futuro compuesto', subjects, (i) => record.aspect !== 'p' && !hasBe && formsAt(forms, 'present', i).length
        ? [beFuture[i] + ' ' + lemma] : []),
    ] },
    { title: 'Otros modos', tables: [
      past(true), nonfinite('Imperativo', [['ты', formsAt(forms, 'imp')], ['вы', formsAt(forms, 'imp', 1)]]),
    ] },
    { title: 'Formas no personales', tables: [
      nonfinite('Infinitivo y aspecto', [['Infinitivo', [lemma]], ['Pares aspectuales', record.partners ?? []]]),
      nonfinite('Participios', [
        ['Activo presente', formsAt(forms, 'partPresent')], ['Activo pasado', formsAt(forms, 'partPast')],
        ['Pasivo presente', formsAt(forms, 'passPresent')], ['Pasivo pasado', formsAt(forms, 'passPast')],
      ]),
      nonfinite('Gerundios', [['Presente', formsAt(forms, 'gerPresent')], ['Pasado', formsAt(forms, 'gerPast')]]),
    ] },
  ])
  const note = hasBe ? 'En el presente, el ruso suele omitir la cópula. Есть se usa, entre otros casos, para expresar existencia.'
    : record.aspect === 'p' ? 'Aspecto perfectivo. Su forma personal expresa futuro cuando la acción aún no ha ocurrido.'
      : record.aspect === 'i' ? 'Aspecto imperfectivo. El futuro se forma con быть y el infinitivo.'
        : record.aspect === 'b' ? 'Verbo de doble aspecto. El sentido y el contexto determinan si la misma forma expresa presente o futuro.' : undefined
  return { lemma, gloss: russianGloss(lemma), note, groups }
}
