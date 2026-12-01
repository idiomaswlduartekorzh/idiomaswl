import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import passiveData from '../../data/conjugador/ingles-transitivos.json' with { type: 'json' }
import bank from '../../data/conjugador/phrasal-verbs.json' with { type: 'json' }
import { IRREGULAR_VERBS_100 } from '../../data/practica/recursos/verbos-irregulares-100'
import type { VerbEntry, VerbGroup, VerbRow, VerbTable } from './shared'

const irregular = new Map(IRREGULAR_VERBS_100.flatMap((group) => group.verbs.map((verb) => [verb.base, verb] as const)))
const regular = `
accept achieve act add admire admit advise afford agree allow answer appear apply argue arrange arrive ask attach
attack avoid bake balance bathe behave believe belong blame boil book borrow bother bounce breathe brush call cancel
carry cause celebrate change charge chase chat check clean climb close coach collect color combine compare complain complete
connect consider contact continue cook copy correct count cover crash create cry dance decide deliver depend describe
design destroy develop disagree disappear discover discuss divide doubt download dress drop dry earn educate email enjoy
enter escape examine exercise exist expect explain explore face fail fear fight fill finish fix fold follow force
forget forgive fry gather guess handle happen hate help hope hug hunt identify imagine improve include increase invite
iron join joke jump kick kiss knock label land last laugh learn lift like limit link list listen live load lock look
love manage mark match matter measure mention miss mix move name need nod notice obey offer open order own pack paint park
pass pause pay perform phone pick plan plant play please plug point practice prefer prepare present press pretend print
produce promise pronounce protect pull push rain raise reach realize receive recognize record reduce refuse relax remain
remember rent repair repeat replace reply report rescue rest return review risk roll rule rush sail save search seem select
separate serve share shop shout sign smile smoke snow solve sound spell start stay step stop study suggest support surprise
switch talk taste teach test thank tie touch train travel treat trust try turn type understand use visit voice vote wait
walk want warn wash watch water wish wonder work worry wrap yell
`.trim().split(/\s+/)

const phrasals: Record<string, string> = {
  ...bank,
  'break down': 'averiarse / descomponer', 'bring up': 'mencionar / criar',
  'call back': 'devolver la llamada', 'carry on': 'continuar', 'check in': 'registrarse',
  'check out': 'revisar / dejar el alojamiento', 'come back': 'regresar',
  'come in': 'entrar', 'come up with': 'idear', 'find out': 'averiguar',
  'get along': 'llevarse bien', 'get off': 'bajarse', 'get on': 'subirse',
  'get up': 'levantarse', 'give up': 'rendirse / abandonar', 'go ahead': 'seguir adelante',
  'go back': 'volver', 'go on': 'continuar', 'go out': 'salir',
  'grow up': 'crecer', 'hang out': 'pasar el rato', 'hold on': 'esperar',
  'look after': 'cuidar', 'look for': 'buscar', 'look forward to': 'esperar con ilusión',
  'look up': 'buscar información', 'make up': 'inventar / reconciliarse',
  'move on': 'seguir adelante', 'pick up': 'recoger', 'put off': 'posponer',
  'put on': 'ponerse', 'run into': 'encontrarse con', 'run out of': 'quedarse sin',
  'set up': 'configurar / montar', 'sit down': 'sentarse', 'stand up': 'ponerse de pie',
  'take off': 'despegar / quitarse', 'take out': 'sacar', 'turn down': 'rechazar / bajar',
  'turn off': 'apagar', 'turn on': 'encender', 'turn up': 'aparecer / subir',
  'wake up': 'despertarse', 'work out': 'hacer ejercicio / resolver',
}
const modals: Record<string, { gloss: string; note: string; negative: string }> = {
  can: { gloss: 'poder', negative: 'cannot / can’t', note: 'Could puede expresar habilidad en el pasado o posibilidad. Para otros tiempos, usa una construcción como be able to.' },
  could: { gloss: 'podía / podría', negative: 'could not / couldn’t', note: 'Expresa habilidad pasada, posibilidad o peticiones corteses.' },
  may: { gloss: 'poder / puede que', negative: 'may not', note: 'Expresa posibilidad o permiso formal.' },
  might: { gloss: 'podría / puede que', negative: 'might not / mightn’t', note: 'Se usa para hablar de posibilidades.' },
  must: { gloss: 'deber / tener que', negative: 'must not / mustn’t', note: 'Para una obligación pasada, usa had to.' },
  shall: { gloss: 'auxiliar de propuesta o futuro', negative: 'shall not / shan’t', note: 'Es habitual en propuestas con I o we, como Shall we go?' },
  should: { gloss: 'debería', negative: 'should not / shouldn’t', note: 'Se usa para dar consejos o hablar de expectativas.' },
  will: { gloss: 'auxiliar de futuro', negative: 'will not / won’t', note: 'También expresa decisiones en el momento o voluntad.' },
  would: { gloss: 'auxiliar de condicional', negative: 'would not / wouldn’t', note: 'Se usa en condicionales, peticiones corteses y hábitos del pasado.' },
}

const glosses: Record<string, string> = {
  work: 'trabajar', play: 'jugar / tocar', live: 'vivir', study: 'estudiar', talk: 'hablar',
  want: 'querer', need: 'necesitar', like: 'gustar', love: 'amar', help: 'ayudar', look: 'mirar',
  walk: 'caminar', watch: 'ver / mirar', use: 'usar', wait: 'esperar', open: 'abrir',
  close: 'cerrar', start: 'empezar', finish: 'terminar', arrive: 'llegar', call: 'llamar',
  learn: 'aprender', read: 'leer', have: 'tener / haber',
}
type PrincipalParts = [third: string, past: string, participle: string, progressive: string]
const special: Record<string, PrincipalParts> = {
  be: ['is', 'was / were', 'been', 'being'],
  have: ['has', 'had', 'had', 'having'],
  do: ['does', 'did', 'done', 'doing'],
  go: ['goes', 'went', 'gone', 'going'],
  get: ['gets', 'got', 'gotten / got', 'getting'],
  lie: ['lies', 'lay / lied', 'lain / lied', 'lying'],
  die: ['dies', 'died', 'died', 'dying'],
  tie: ['ties', 'tied', 'tied', 'tying'],
  see: ['sees', 'saw', 'seen', 'seeing'],
  say: ['says', 'said', 'said', 'saying'],
  pay: ['pays', 'paid', 'paid', 'paying'],
  fight: ['fights', 'fought', 'fought', 'fighting'],
  quit: ['quits', 'quit', 'quit', 'quitting'],
  spell: ['spells', 'spelled / spelt', 'spelled / spelt', 'spelling'],
  travel: ['travels', 'traveled / travelled', 'traveled / travelled', 'traveling / travelling'],
  cancel: ['cancels', 'canceled / cancelled', 'canceled / cancelled', 'canceling / cancelling'],
  focus: ['focuses', 'focused / focussed', 'focused / focussed', 'focusing / focussing'],
  panic: ['panics', 'panicked', 'panicked', 'panicking'],
  babysit: ['babysits', 'babysat', 'babysat', 'babysitting'],
  'baby-sit': ['baby-sits', 'baby-sat', 'baby-sat', 'baby-sitting'],
  'binge-watch': ['binge-watches', 'binge-watched', 'binge-watched', 'binge-watching'],
  'fact-check': ['fact-checks', 'fact-checked', 'fact-checked', 'fact-checking'],
  doomscroll: ['doomscrolls', 'doomscrolled', 'doomscrolled', 'doomscrolling'],
  google: ['googles', 'googled', 'googled', 'googling'],
  livestream: ['livestreams', 'livestreamed', 'livestreamed', 'livestreaming'],
  podcast: ['podcasts', 'podcast / podcasted', 'podcast / podcasted', 'podcasting'],
  screenshot: ['screenshots', 'screenshotted', 'screenshotted', 'screenshotting'],
  text: ['texts', 'texted', 'texted', 'texting'],
  uninstall: ['uninstalls', 'uninstalled', 'uninstalled', 'uninstalling'],
  upskill: ['upskills', 'upskilled', 'upskilled', 'upskilling'],
}
const doubled = new Set('admit beg chat clap dig drop fit forget get grab hop hug let nod occur plan plug prefer put refer regret rid rob run set shop shut sit skip slip spin step stop submit swim tap trap wrap'.split(' '))

export const preferredEnglish = [...irregular.keys(), ...regular, ...Object.keys(modals), ...Object.keys(glosses)]
let paradigms: Record<string, PrincipalParts> | undefined

function readEnglishParadigms() {
  paradigms ??= (JSON.parse(readFileSync(join(process.cwd(), 'public/conjugador-datos/ingles.json'), 'utf8')) as {
    paradigms: Record<string, PrincipalParts>
  }).paradigms
  return paradigms
}

export function englishLemmas() {
  return [...new Set([
    ...preferredEnglish, ...Object.keys(special), ...Object.keys(phrasals), ...Object.keys(readEnglishParadigms()),
  ])]
}

export function englishGloss(lemma: string) {
  return phrasals[lemma] ?? modals[lemma]?.gloss ?? glosses[lemma] ?? irregular.get(lemma)?.es
}

function inflect(base: string): PrincipalParts {
  const exception = special[base]
  if (exception) return exception
  const known = irregular.get(base)
  const attested = readEnglishParadigms()[base]
  if (attested) return [
    attested[0], known?.past ?? attested[1], known?.participle ?? attested[2], attested[3],
  ]
  const y = /[^aeiou]y$/.test(base)
  const last = doubled.has(base) ? base.slice(-1) : ''
  const third = y ? base.slice(0, -1) + 'ies' : /(?:s|x|z|ch|sh)$/.test(base) ? base + 'es' : base + 's'
  const regularPast = y ? base.slice(0, -1) + 'ied' : base.endsWith('e') ? base + 'd' : base + last + 'ed'
  const continuous = base.replace(/(?<![eoy])e$/, '') + last + 'ing'
  return [third, known?.past ?? regularPast, known?.participle ?? regularPast, continuous]
}

const subjects = ['I', 'you', 'he / she / it', 'we', 'you (plural)', 'they']
const searchableSubjects = [['I'], ['you'], ['he', 'she', 'it'], ['we'], ['you'], ['they']]
const presentBe = ['am', 'are', 'is', 'are', 'are', 'are']
const pastBe = ['was', 'were', 'was', 'were', 'were', 'were']
const split = (value: string) => value.split(' / ')

const transitive = new Set(passiveData.lemmas)
const noPassive = new Set([
  'appear', 'arrive', 'be', 'belong', 'come', 'cost', 'die', 'exist', 'fall', 'go',
  'happen', 'have', 'lack', 'lie', 'remain', 'resemble', 'rise', 'seem', 'sleep', 'suit',
])

function simultaneousForms(lemma: string, ing: string[], participles: string[]): VerbGroup {
  const tables: VerbTable[] = [{
    title: 'Voz activa',
    rows: [
      { label: 'Simple', forms: ing },
      { label: 'Continua · con while', forms: ing.map((form) => 'while ' + form) },
      { label: 'Perfecta', forms: participles.map((form) => 'having ' + form) },
      { label: 'Perfecta continua', forms: ing.map((form) => 'having been ' + form) },
    ],
    note: 'While señala que las acciones coinciden. Con having, la acción suele empezar o terminar antes de la acción principal.',
  }]
  if (transitive.has(lemma) && !noPassive.has(lemma)) {
    tables.push({
      title: 'Voz pasiva',
      rows: [
        { label: 'Simple', forms: participles.map((form) => 'being ' + form) },
        { label: 'Continua · con while', forms: participles.map((form) => 'while being ' + form) },
        { label: 'Perfecta', forms: participles.map((form) => 'having been ' + form) },
        { label: 'Perfecta continua · rara', forms: participles.map((form) => 'having been being ' + form) },
      ],
      note: 'Se aplica cuando el verbo toma un objeto directo. La perfecta continua pasiva es poco usual. Para expresar duración suele ser más natural una oración completa en activa.',
    })
  }
  return {
    title: 'Tiempos simultáneos',
    note: 'Cláusulas de participio. La oración principal sitúa la acción en el tiempo. Si omites el sujeto de la cláusula, debe coincidir con el de la oración principal.',
    tables,
  }
}


export function englishSearchForms(lemma: string) {
  if (modals[lemma]) return split(modals[lemma].negative)
  if (lemma === 'be') return [...presentBe, ...pastBe, 'been', 'being']
  const [base, ...particles] = lemma.split(' ')
  const suffix = particles.length ? ' ' + particles.join(' ') : ''
  return inflect(base).flatMap((form) => split(form).map((variant) => variant + suffix))
}
const personRows = (forms: (person: number) => string[]): VerbRow[] => subjects.map((label, person) => {
  const values = forms(person)
  return { label, forms: values, searchForms: values.flatMap((form) => searchableSubjects[person].map((subject) => subject + ' ' + form)) }
})

export function englishEntry(lemma: string): VerbEntry {
  const modal = modals[lemma]
  if (modal) {
    return {
      lemma, gloss: modal.gloss, note: modal.note,
      groups: [{ title: 'Verbo modal', tables: [{ title: 'Formas', rows: [
        { label: 'Afirmativa', forms: [lemma] }, { label: 'Negativa', forms: split(modal.negative) },
        { label: 'Pregunta · ejemplo', forms: [lemma + ' you help?'] },
      ] }] }],
    }
  }

  const [base, ...particles] = lemma.split(' ')
  const [third, past, participle, progressive] = inflect(base)
  const suffix = particles.length ? ' ' + particles.join(' ') : ''
  const append = (value: string) => split(value).map((form) => form + suffix)
  const baseForm = append(base)
  const pastParticiple = append(participle)
  const ing = append(progressive)
  const table = (title: string, forms: (person: number) => string[]): VerbTable => ({ title, rows: personRows(forms) })
  const withAux = (title: string, forms: string[], aux: (person: number) => string) =>
    table(title, (person) => forms.map((form) => aux(person) + ' ' + form))
  const goingTo = (title: string, be: string[], note: string): VerbTable => ({
    ...withAux(title, baseForm, (person) => be[person] + ' going to'),
    note,
  })

  const tenses: VerbGroup[] = [
    { title: 'Presente', tables: [
      table('Presente simple', (i) => base === 'be' ? [presentBe[i]] : i === 2 ? append(third) : baseForm),
      withAux('Presente continuo', ing, (i) => presentBe[i]),
      withAux('Presente perfecto', pastParticiple, (i) => i === 2 ? 'has' : 'have'),
      withAux('Presente perfecto continuo', ing, (i) => i === 2 ? 'has been' : 'have been'),
    ] },
    { title: 'Pasado', tables: [
      table('Pasado simple', (i) => base === 'be' ? [pastBe[i]] : append(past)),
      withAux('Pasado continuo', ing, (i) => pastBe[i]),
      withAux('Pasado perfecto', pastParticiple, () => 'had'),
      withAux('Pasado perfecto continuo', ing, () => 'had been'),
      goingTo('Futuro desde el pasado con going to', pastBe, 'Para un plan o una expectativa que tenías en el pasado.'),
    ] },
    { title: 'Futuro', tables: [
      withAux('Futuro simple', baseForm, () => 'will'),
      goingTo('Futuro con going to', presentBe, 'Para planes ya decididos y predicciones basadas en evidencia.'),
      withAux('Futuro continuo', ing, () => 'will be'),
      withAux('Futuro perfecto', pastParticiple, () => 'will have'),
      withAux('Futuro perfecto continuo', ing, () => 'will have been'),
    ] },
    { title: 'Condicional', tables: [
      withAux('Condicional simple', baseForm, () => 'would'),
      withAux('Condicional continuo', ing, () => 'would be'),
      withAux('Condicional perfecto', pastParticiple, () => 'would have'),
      withAux('Condicional perfecto continuo', ing, () => 'would have been'),
    ] },
    { title: 'Otras formas', tables: [{ title: 'Formas básicas e imperativo', rows: [
      { label: 'Infinitivo', forms: ['to ' + lemma] }, { label: 'Participio pasado', forms: pastParticiple },
      { label: 'Forma en -ing', forms: ing }, { label: 'Imperativo afirmativo', forms: baseForm },
      { label: 'Imperativo negativo', forms: ['do not ' + lemma, 'don’t ' + lemma] },
    ] }] },
    simultaneousForms(lemma, ing, pastParticiple),
  ]

  const known = irregular.get(base)
  const note = base === 'be' ? 'Las formas continuas de be suelen describir un comportamiento temporal, como You are being kind.'
    : base === 'lie' ? 'Para «estar acostado», el pasado es lay y el participio es lain. Para «mentir», ambas formas son lied.'
      : suffix ? 'La partícula se conserva al conjugar el verbo.' : known?.note
  return { lemma, gloss: englishGloss(lemma), note, groups: tenses }
}
