import { allForms, availableGroups, formsAt, nonfinite, personTable, readLexicon } from './morphology'
import type { VerbEntry } from './shared'

const subjects = [['eu'], ['tu'], ['ele', 'ela', 'você', 'a gente'], ['nós'], ['vós'], ['eles', 'elas', 'vocês']]
const commands = [[], ['tu'], ['você'], ['nós'], ['vós'], ['vocês']]
const pronouns = ['me', 'te', 'se', 'nos', 'vos', 'se']
const reflexives: Record<string, string> = {
  'levantar-se': 'levantarse', 'lavar-se': 'lavarse', 'sentir-se': 'sentirse',
  'chamar-se': 'llamarse', 'lembrar-se': 'acordarse', 'arrepender-se': 'arrepentirse',
  'divertir-se': 'divertirse', 'queixar-se': 'quejarse', 'vestir-se': 'vestirse',
}
const glosses: Record<string, string> = {
  falar: 'hablar', pôr: 'poner', ser: 'ser', estar: 'estar', ir: 'ir', ter: 'tener / haber',
  fazer: 'hacer', comer: 'comer', chegar: 'llegar', dizer: 'decir', vir: 'venir',
  trazer: 'traer', querer: 'querer', saber: 'saber', beber: 'beber', aprender: 'aprender',
  vender: 'vender', partir: 'partir', poder: 'poder',
}
export const portuguesePreferred = [...Object.keys(glosses), ...Object.keys(reflexives)]

function base(lemma: string) {
  return Object.hasOwn(reflexives, lemma) ? lemma.slice(0, -3) : lemma
}

export function portugueseLemmas() {
  const { paradigms } = readLexicon('portugues')
  return [...new Set([...portuguesePreferred, ...Object.keys(paradigms)])].filter((lemma) => paradigms[base(lemma)])
}

export const portugueseGloss = (lemma: string) => reflexives[lemma] ?? glosses[lemma]
function brazilianPast(form: string) {
  return form.replace(/ámos$/, 'amos')
}

function attachPronoun(form: string, person: number) {
  return (person === 3 ? form.replace(/s$/, '') : form) + '-' + pronouns[person]
}

export function portugueseSearchForms(lemma: string) {
  const inf = base(lemma)
  const paradigm = readLexicon('portugues').paradigms[inf]
  const tuImperative = inf === 'ter' ? ['tem'] : []
  const attached = inf !== lemma ? ['infPersonal', 'imp'].flatMap((key) => subjects.flatMap((_, person) =>
    formsAt(paradigm, key, person).map((form) => attachPronoun(form, person)))) : []
  return [...allForms(paradigm), ...formsAt(paradigm, 'past', 3).map(brazilianPast), ...tuImperative, ...attached]
}

export function portugueseEntry(lemma: string): VerbEntry {
  const { paradigms } = readLexicon('portugues')
  const inf = base(lemma)
  const reflexive = inf !== lemma
  const paradigm = paradigms[inf]
  const pronoun = (i: number) => reflexive ? pronouns[i] + ' ' : ''
  const finiteSubjects = inf === 'chover' ? [[], [], [], [], [], ['eles', 'elas']] : subjects
  const supportsPerson = (i: number) => inf !== 'chover' || i === 2 || i === 5
  const compound = (title: string, aux: string, key: string, forms: string[], note?: string) =>
    personTable(title, finiteSubjects, (i) => supportsPerson(i) ? formsAt(paradigms[aux], key, i).flatMap((auxiliary) =>
      forms.map((form) => auxiliary + ' ' + pronoun(i) + form)) : [], note)
  const table = (title: string, key: string, note?: string, conjunction?: string) => {
    const result = personTable(title, finiteSubjects, (i) => supportsPerson(i) ? formsAt(paradigm, key, i)
      .map((form) => pronoun(i) + (key === 'past' && i === 3 ? brazilianPast(form) : form)) : [], note)
    if (conjunction) {
      for (const row of result.rows) {
        const forms = [...row.forms, ...(row.searchForms ?? [])]
        row.searchForms?.push(...forms.map((form) => conjunction + ' ' + form))
      }
    }
    return result
  }
  const participle = formsAt(paradigm, 'partPast')
  const gerund = formsAt(paradigm, 'gerund')
  const imperative = (negative: boolean) => personTable(
    negative ? 'Imperativo negativo' : 'Imperativo afirmativo',
    commands,
    (i) => inf === 'chover' ? [] : (!negative && inf === 'ter' && i === 1 ? ['tem']
      : formsAt(paradigm, negative ? 'impNeg' : 'imp', i)).map((form) => {
      if (negative) return 'não ' + pronoun(i) + form.replace(/^não /, '')
      if (!reflexive) return form
      return attachPronoun(form, i)
    }),
  )
  const groups = availableGroups([
    { title: 'Indicativo', tables: [
      table('Presente', 'present'), table('Pretérito perfeito', 'past'),
      table('Pretérito imperfeito', 'imperfect'), table('Pretérito mais-que-perfeito simples', 'pluperfect', 'Forma de uso principalmente escrito.'),
      table('Futuro do presente', 'future'), table('Futuro do pretérito', 'cond'),
      compound('Futuro com ir', 'ir', 'present', [inf], 'Forma habitual para hablar de planes en el portugués de Brasil.'),
      compound('Estar + gerúndio', 'estar', 'present', gerund),
    ] },
    { title: 'Subjuntivo', tables: [
      table('Presente do subjuntivo', 'subPresent', undefined, 'que'),
      table('Imperfeito do subjuntivo', 'subPast', undefined, 'se'),
      table('Futuro do subjuntivo', 'subFuture', undefined, 'quando'),
    ] },
    { title: 'Tiempos compuestos', tables: [
      compound('Pretérito perfeito composto', 'ter', 'present', participle, 'Suele indicar una acción habitual o repetida que continúa en el presente.'),
      compound('Pretérito mais-que-perfeito composto', 'ter', 'imperfect', participle),
      compound('Futuro do presente composto', 'ter', 'future', participle),
      compound('Futuro do pretérito composto', 'ter', 'cond', participle),
      compound('Perfeito do subjuntivo', 'ter', 'subPresent', participle),
      compound('Mais-que-perfeito do subjuntivo', 'ter', 'subPast', participle),
      compound('Futuro composto do subjuntivo', 'ter', 'subFuture', participle),
    ] },
    { title: 'Imperativo', tables: [imperative(false), imperative(true)] },
    { title: 'Otras formas', tables: [
      nonfinite('Infinitivo, gerúndio e particípio', [
        ['Infinitivo', [lemma]], ['Gerúndio', gerund.map((form) => reflexive ? form + '-se' : form)],
        ['Particípio', [0, 2, 1, 3].flatMap((i) => formsAt(paradigm, 'partPast', i))],
      ]),
      personTable('Infinitivo pessoal', finiteSubjects, (i) => supportsPerson(i)
        ? formsAt(paradigm, 'infPersonal', i).map((form) => reflexive ? attachPronoun(form, i) : form) : []),
    ] },
  ])
  return { lemma, gloss: portugueseGloss(lemma), groups,
    note: 'En el portugués de Brasil, você y vocês usan formas de tercera persona. Vós se muestra como referencia.' }
}
