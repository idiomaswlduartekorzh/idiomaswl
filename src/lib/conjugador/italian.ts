import { allForms, availableGroups, formsAt, nonfinite, personTable, readLexicon } from './morphology'
import type { VerbEntry, VerbTable } from './shared'

const subjects = [['io'], ['tu'], ['lui', 'lei'], ['noi'], ['voi'], ['loro']]
const reflexive = ['mi', 'ti', 'si', 'ci', 'vi', 'si']
const reflexiveNe = ['me ne', 'te ne', 'se ne', 'ce ne', 've ne', 'se ne']
const weather = new Set(['piovere', 'nevicare', 'grandinare', 'piovigginare', 'nevischiare'])
const glosses: Record<string, string> = {
  essere: 'ser / estar', avere: 'tener / haber', andare: 'ir', andarsene: 'irse',
  parlare: 'hablar', fare: 'hacer', venire: 'venir', dire: 'decir', leggere: 'leer',
  scrivere: 'escribir', vedere: 'ver', mangiare: 'comer', dormire: 'dormir',
  capire: 'entender', finire: 'terminar', prendere: 'tomar', uscire: 'salir',
  arrivare: 'llegar', rimanere: 'quedarse', lavarsi: 'lavarse', alzarsi: 'levantarse',
  svegliarsi: 'despertarse', volere: 'querer', potere: 'poder', dovere: 'deber', piovere: 'llover',
}
export const italianPreferred = Object.keys(glosses)

function pronouns(lemma: string) {
  if (lemma.endsWith('rsene')) return reflexiveNe
  if (lemma.endsWith('rsi')) return reflexive
}

function agreedParticiples(part: string, plural: boolean) {
  if (!part.endsWith('o')) return [part]
  const stem = part.slice(0, -1)
  return plural ? [stem + 'i', stem + 'e'] : [part, stem + 'a']
}

export function italianLemmas() {
  const { paradigms } = readLexicon('italiano')
  return [...new Set([...italianPreferred, ...Object.keys(paradigms)])].filter((lemma) => paradigms[lemma])
}

export const italianGloss = (lemma: string) => glosses[lemma]

export function italianSearchForms(lemma: string) {
  const { auxiliaries, paradigms } = readLexicon('italiano')
  const paradigm = paradigms[lemma]
  const variants = pronouns(lemma) || auxiliaries[lemma]?.includes('essere')
    ? formsAt(paradigm, 'partPast').flatMap((part) => [...agreedParticiples(part, false), ...agreedParticiples(part, true)]) : []
  return [...allForms(paradigm), ...variants]
}

export function italianEntry(lemma: string): VerbEntry {
  const { auxiliaries, paradigms } = readLexicon('italiano')
  const paradigm = paradigms[lemma]
  const clitics = pronouns(lemma)
  const impersonal = weather.has(lemma)
  const aux = impersonal ? ['avere', 'essere'] : clitics ? ['essere'] : auxiliaries[lemma]?.split(',') ?? []
  const participle = formsAt(paradigm, 'partPast')
  const personChoices = impersonal ? [[], [], [], [], [], []] : subjects
  const supportsPerson = (person: number) => !impersonal || person === 2
  const table = (title: string, key: string) => {
    const result = personTable(title, personChoices, (person) => {
      if (!supportsPerson(person) || (impersonal && key === 'imp')) return []
      const forms = formsAt(paradigm, key, person)
      if (key !== 'imp' || person !== 1 || !forms.length) return forms
      const negative = clitics ? 'non ' + clitics[1] + ' ' + lemma.replace(/rsi$|rsene$/, 're') : 'non ' + lemma
      return [...forms, negative]
    })
    if (key.startsWith('sub')) {
      for (const row of result.rows) {
        row.searchForms?.push(...[...row.forms, ...row.searchForms].map((form) => 'che ' + form))
      }
    }
    return result
  }
  const compound = (title: string, key: string): VerbTable => ({
    title,
    rows: personChoices.flatMap((options, person) => {
      if (!supportsPerson(person) || !formsAt(paradigm, key, person).length) return []
      const forms = new Set<string>()
      const searchForms = new Set<string>()
      const prefix = clitics ? clitics[person] + ' ' : ''
      for (const auxiliary of aux) {
        for (const verb of formsAt(paradigms[auxiliary], key, person)) {
          for (const part of participle) {
            const variants = auxiliary === 'essere' && !impersonal ? agreedParticiples(part, person >= 3) : [part]
            variants.forEach((variant, index) => {
              const form = prefix + verb + ' ' + variant
              forms.add(form)
              const subjectsForForm = variants.length > 1 && person === 2 ? [options[index]].filter(Boolean) : options
              for (const subject of subjectsForForm) {
                const full = subject + ' ' + form
                searchForms.add(full)
                if (key.startsWith('sub')) searchForms.add('che ' + full)
              }
            })
          }
        }
      }
      return forms.size ? [{ label: options.join(' / ') || 'Impersonal', forms: [...forms], searchForms: [...searchForms] }] : []
    }),
  })
  const groups = availableGroups([
    { title: 'Indicativo', tables: [
      table('Presente', 'present'), compound('Passato prossimo', 'present'),
      table('Imperfetto', 'imperfect'), compound('Trapassato prossimo', 'imperfect'),
      table('Passato remoto', 'past'), compound('Trapassato remoto', 'past'),
      table('Futuro semplice', 'future'), compound('Futuro anteriore', 'future'),
    ] },
    { title: 'Congiuntivo', tables: [
      table('Congiuntivo presente', 'subPresent'), compound('Congiuntivo passato', 'subPresent'),
      table('Congiuntivo imperfetto', 'subPast'), compound('Congiuntivo trapassato', 'subPast'),
    ] },
    { title: 'Condizionale', tables: [table('Condizionale presente', 'cond'), compound('Condizionale passato', 'cond')] },
    { title: 'Imperativo', tables: [table('Imperativo presente', 'imp')] },
    { title: 'Otras formas', tables: [nonfinite('Infinito, gerundio e participio', [
      ['Infinito', [lemma]], ['Gerundio presente', formsAt(paradigm, 'gerund')],
      ['Participio presente', formsAt(paradigm, 'partPresent')], ['Participio passato', participle],
    ])] },
  ])
  return { lemma, gloss: italianGloss(lemma), groups,
    note: impersonal ? 'En su uso meteorológico, admite los auxiliares avere y essere.'
      : aux.length > 1 ? 'El auxiliar puede ser avere o essere según el sentido o el uso.'
        : aux.length ? 'Auxiliar de los tiempos compuestos · ' + aux[0] : 'La fuente documenta las formas simples de este verbo.' }
}
