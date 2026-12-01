import type { VerbLessonTable, VerbPlate } from '../verb-study-types'

type Stage = 'present' | 'past' | 'participle'
type PresentRule = 1 | 2 | 3 | 4 | 5 | 6 | 7
type PastRule = 1 | 2 | 3 | 4

const routes = [
  { stage: 'present', level: 'a1', slug: 'prasens-regelmaessig', title: 'Präsens' },
  { stage: 'past', level: 'a2', slug: 'praeteritum-basic-a2', title: 'Präteritum' },
  { stage: 'participle', level: 'a2', slug: 'perfekt-haben-a2', title: 'Partizip II' },
] as const

export const verbMatrixRoutes = routes.map(({ stage, level, slug, title }) => ({
  stage, title, href: `/practica/aleman/${level}/gramatica/${slug}#matriz-verbal`,
}))

export function getVerbMatrixStage(slug: string): Stage | undefined {
  const route = routes.find((route) => route.slug === slug)
  if (route) return route.stage
  if (slug === 'prasens-unregelmaessig') return 'present'
  if (slug === 'prateritum-starke-verben-b1' || slug === 'trennbare-verben-praeteritum-a2') return 'past'
  if (slug === 'perfekt-sein-a2' || slug === 'perfekt-haben-sein-b1') return 'participle'
}

type Rule = { title: string; detail: string; example: string; diagramExample?: string }

export const presentTdmn = {
  withSupport: [
    { ending: '-t', infinitive: 'arbeiten', stem: 'arbeit' },
    { ending: '-d', infinitive: 'reden', stem: 'red' },
    { ending: 'consonante + m', infinitive: 'atmen', stem: 'atm' },
    { ending: 'consonante + n', infinitive: 'öffnen', stem: 'öffn' },
  ],
  exceptions: [
    { ending: '-mm', infinitive: 'kämmen', stem: 'kämm' },
    { ending: '-hm', infinitive: 'rahmen', stem: 'rahm' },
    { ending: 'vocal + m', infinitive: 'träumen', stem: 'träum' },
    { ending: '-nn', infinitive: 'rennen', stem: 'renn' },
    { ending: '-hn', infinitive: 'wohnen', stem: 'wohn' },
    { ending: 'vocal + n', infinitive: 'weinen', stem: 'wein' },
  ],
  afterLOrR: [
    { infinitive: 'filmen', stem: 'film' },
    { infinitive: 'lernen', stem: 'lern' },
  ],
}

export const tdmnRule = {
  title: 'TDMN · e de apoyo',
  detail: 'Añade e antes de -st o -t en du, er/sie/es e ihr. Con -m o -n, revisa las excepciones.',
  example: 'du arbeitest · er arbeitet · ihr arbeitet',
  diagramExample: 'arbeiten → du arbeitest',
}

const presentRules = {
  1: { title: 'Terminaciones normales', detail: 'Conserva la raíz y añade la terminación del sujeto. Con du se añade -st.', example: 'ich mache · du machst · er macht', diagramExample: 'machen → du machst' },
  2: tdmnRule,
  3: { title: 'Silbantes', detail: 'Si la raíz acaba en -s, -ß, -z o -x, añade solo -t con du.', example: 'ich tanze · du tanzt · er tanzt', diagramExample: 'tanzen → du tanzt' },
  4: { title: 'Cambia e por i', detail: 'Cambia la vocal con du y er/sie/es. Con una silbante como en essen, du lleva -t.', example: 'ich esse · du isst · er isst', diagramExample: 'essen → du isst' },
  5: { title: 'Cambia e por ie', detail: 'Haz el cambio con du y er/sie/es. El plural conserva la vocal del infinitivo.', example: 'ich sehe · du siehst · er sieht', diagramExample: 'sehen → du siehst' },
  6: { title: 'Cambia a por ä', detail: 'El cambio ocurre con du y er/sie/es. Laufen cambia au por äu y stoßen cambia o por ö.', example: 'du fährst · du läufst · du stößt', diagramExample: 'fahren → du fährst' },
  7: { title: 'Infinitivos en -ern y -eln', detail: 'Con wir y sie/Sie, conserva la -n del infinitivo. En sammeln la e suele caer con ich.', example: 'ich ändere · wir ändern', diagramExample: 'ändern → wir ändern' },
} satisfies Record<PresentRule, Rule>

const pastRules = {
  1: { title: 'Débil · -te', detail: 'Conserva la raíz y añade -te, -test, -te, -ten, -tet, -ten.', example: 'ich machte · du machtest · er machte' },
  2: { title: 'Débil · -ete', detail: 'Conserva la raíz y añade una e de apoyo antes de las terminaciones del grupo 1.', example: 'ich arbeitete · du arbeitetest · er arbeitete' },
  3: { title: 'Fuerte · cambia la raíz', detail: 'Usa la raíz del pasado. Ich y er / sie / es quedan sin terminación.', example: 'ich aß · du aßest · er aß' },
  4: { title: 'Mixto · cambia la raíz y añade -te', detail: 'Usa la raíz del pasado con las terminaciones débiles del grupo 1.', example: 'ich dachte · du dachtest · er dachte' },
} satisfies Record<PastRule, Rule>

const placements = {
  1: { label: 'ge- al inicio', detail: 'Verbo simple. La primera sílaba lleva el acento.' },
  2: { label: 'ge- en medio', detail: 'Inserta ge- después del prefijo separable.' },
  3: { label: 'Sin ge-', detail: 'Prefijo inseparable o sufijo -ieren.' },
} as const

type Placement = keyof typeof placements
type ParticipleForm = { infinitive: string; stem: string; prefix?: string; alternatives?: string }
type Family = {
  label: string
  detail: string
  ending: string
  forms: Partial<Record<Placement, ParticipleForm>>
}

const endingFamilies = {
  1: { label: 'Débil en -t', detail: 'Conserva la raíz y añade -t.', ending: 't', forms: {
    1: { infinitive: 'machen', stem: 'mach' },
    2: { infinitive: 'aufmachen', prefix: 'auf', stem: 'mach' },
    3: { infinitive: 'bemachen', stem: 'bemach', alternatives: 'Bemachen es coloquial. Bezahlen → bezahlt sigue el mismo patrón.' },
  } },
  2: { label: 'Débil en -et', detail: 'La raíz pide e de apoyo antes de -t.', ending: 'et', forms: {
    1: { infinitive: 'arbeiten', stem: 'arbeit' },
    2: { infinitive: 'mitarbeiten', prefix: 'mit', stem: 'arbeit' },
    3: { infinitive: 'beantworten', stem: 'beantwort' },
  } },
  3: { label: 'Sufijo -ieren', detail: 'Conserva la raíz, añade -t y omite ge-, incluso con prefijo separable.', ending: 't', forms: {
    3: { infinitive: 'studieren', stem: 'studier', alternatives: 'Con prefijo separable también queda sin ge-: einstudieren → einstudiert.' },
  } },
  4: { label: 'Fuerte en -en / -n', detail: 'Usa la raíz del participio fuerte, con cambio vocálico en muchos verbos.', ending: 'en', forms: {
    1: { infinitive: 'essen', stem: 'gess' },
    2: { infinitive: 'aufessen', prefix: 'auf', stem: 'gess' },
    3: { infinitive: 'verstehen', stem: 'verstand' },
  } },
  5: { label: 'Mixto en -t', detail: 'Usa la raíz del participio con la terminación débil -t.', ending: 't', forms: {
    1: { infinitive: 'denken', stem: 'dach' },
    2: { infinitive: 'mitbringen', prefix: 'mit', stem: 'brach' },
    3: { infinitive: 'verbringen', stem: 'verbrach' },
  } },
} satisfies Record<number, Family>

type ParticipleResult = {
  code: string
  placement: Placement
  ge: string
  ending: string
  detail: string
} & ParticipleForm

function buildFamily(digit: string, family: Family) {
  const forms = Object.entries(family.forms).map(([value, form]): ParticipleResult => {
    const placement = Number(value) as Placement
    return {
      ...form,
      code: digit + value,
      placement,
      ge: placement === 3 ? '' : 'ge',
      ending: family.ending,
      detail: `${family.detail} ${placements[placement].detail}`,
    }
  })
  return { digit, label: family.label, ending: family.ending, forms }
}

export const participleFamilies = Object.entries(endingFamilies).map(([digit, family]) => buildFamily(digit, family))
export const participlePlacements = Object.values(placements)
export const participleForm = ({ prefix, ge, stem, ending }: ParticipleResult) => (prefix ?? '') + ge + stem + ending

type Result = { code: string; rule: Rule; participle?: ParticipleResult }
export type VerbDecision = { prompt: string; choices: { label: string; next: VerbDecision | Result }[] }

const result = (code: number, rule: Rule): Result => ({ code: String(code), rule })
const present = (rule: PresentRule, example = presentRules[rule].example) => result(rule, { ...presentRules[rule], example })
const past = (rule: PastRule) => result(rule, pastRules[rule])

export const verbDecisionFlows: Record<Stage, { title: string; intro: string; start: VerbDecision }> = {
  present: {
    title: 'Encuentra la regla del Präsens',
    intro: 'Fíjate en la raíz y en las formas de du y er / sie / es. Los modales y los auxiliares más comunes se estudian en sus propias tablas.',
    start: {
      prompt: '¿El verbo cambia la vocal de la raíz en du y er / sie / es?',
      choices: [
        { label: 'Conserva la vocal', next: {
          prompt: 'Compara la raíz y el final del infinitivo.',
          choices: [
            { label: 'Caso general · si no aplica otra regla', next: present(1) },
            { label: 'TDMN · raíz en -t, -d, -m o -n', next: {
              prompt: '¿Hace falta una e antes de -st o -t?',
              choices: [
                { label: 'Sí · -t, -d o grupos como -tm y -fn', next: present(2) },
                { label: 'Excepciones · -mm, -hm, vocal + m, -nn, -hn o vocal + n', next: present(1, 'du kämmst · du wohnst · du weinst') },
                { label: 'Terminación normal después de l o r · filmen, lernen', next: present(1, 'du filmst · du lernst') },
              ],
            } },
            { label: 'Raíz en -s, -ß, -z o -x', next: present(3) },
            { label: 'Infinitivo en -ern o -eln', next: present(7) },
          ],
        } },
        { label: 'Cambia la vocal', next: {
          prompt: 'Compara el infinitivo con la forma de du.',
          choices: [
            { label: 'e → i', next: present(4) },
            { label: 'e → ie', next: present(5) },
            { label: 'a → ä, au → äu u o → ö', next: present(6) },
          ],
        } },
      ],
    },
  },
  past: {
    title: 'Encuentra la regla del Präteritum',
    intro: 'Compara el infinitivo con la forma de ich en pasado. Si la raíz sigue igual, busca -te o -ete. Si cambia, distingue los fuertes de los mixtos.',
    start: {
      prompt: '¿Cambia la raíz en pasado?',
      choices: [
        { label: 'Conserva la raíz · machen → machte', next: {
          prompt: '¿La raíz necesita una e de apoyo antes de -te?',
          choices: [
            { label: 'Con -te basta · mach-te', next: past(1) },
            { label: 'Sí · arbeit-e-te', next: past(2) },
          ],
        } },
        { label: 'Cambia la raíz · essen → aß', next: {
          prompt: '¿Conserva la terminación débil -te?',
          choices: [
            { label: 'En ich queda la raíz · aß', next: past(3) },
            { label: 'Sí · dach-te', next: past(4) },
          ],
        } },
      ],
    },
  },
  participle: {
    title: 'Construye el código del Partizip II',
    intro: 'La primera cifra dice cómo se forma el participio. La segunda indica la posición de ge-.',
    start: {
      prompt: 'Primera cifra · ¿Qué terminación y familia tiene el participio?',
      choices: participleFamilies.map(({ digit, label, forms }) => ({
        label: `${digit} · ${label}`,
        next: {
          prompt: digit === '3' ? 'Segunda cifra · Con el sufijo -ieren, elige sin ge-' : 'Segunda cifra · ¿Dónde va ge-?',
          choices: forms.map((form) => ({
            label: `${form.placement} · ${placements[form.placement].label}`,
            next: {
              code: form.code,
              rule: { title: label, detail: form.detail, example: participleForm(form) },
              participle: form,
            },
          })),
        },
      })),
    },
  },
}

export const verbCorrelation: VerbLessonTable = {
  caption: 'Un mismo verbo en los tres sistemas',
  rows: [
    ['Infinitivo', 'Präsens · ich → du', 'Präteritum · ich', 'Partizip II'],
    ['machen', '1 · mache → machst', '1 · machte', '11 · gemacht'],
    ['aufmachen', '1 · mache auf → machst auf', '1 · machte auf', '12 · aufgemacht'],
    ['arbeiten', '2 · arbeite → arbeitest', '2 · arbeitete', '21 · gearbeitet'],
    ['tanzen', '3 · tanze → tanzt', '1 · tanzte', '11 · getanzt'],
    ['essen', '4 · esse → isst', '3 · aß', '41 · gegessen'],
    ['sehen', '5 · sehe → siehst', '3 · sah', '41 · gesehen'],
    ['fahren', '6 · fahre → fährst', '3 · fuhr', '41 · gefahren'],
    ['ändern', '7 · ändere → änderst', '1 · änderte', '11 · geändert'],
    ['trinken', '1 · trinke → trinkst', '3 · trank', '41 · getrunken'],
    ['denken', '1 · denke → denkst', '4 · dachte', '51 · gedacht'],
    ['rennen', '1 · renne → rennst (excepción TDMN)', '4 · rannte', '51 · gerannt'],
    ['studieren', '1 · studiere → studierst', '1 · studierte', '33 · studiert'],
    ['verstehen', '1 · verstehe → verstehst', '3 · verstand', '43 · verstanden'],
  ],
}

export const verbMatrixPlates = {
  present: [
    { title: 'Präsens · reglas 1, 2, 3 y 7', kind: 'choice', examples: [
      ['1 · Regla general', 'du machst', 'Para una raíz regular, añade la terminación del sujeto.'],
      ['2 · TDMN', 'du arbeitest', 'La e de apoyo aparece en du, er / sie / es e ihr.'],
      ['3 y 7 · Mira el final', 'du tanzt · wir ändern', 'Silbante: du toma -t. En -ern / -eln, wir y sie / Sie conservan -n.'],
    ], note: 'Si cambia la vocal en du y er / sie / es, usa la lámina de las reglas 4, 5 y 6.' },
    { title: 'Präsens · reglas 4, 5 y 6', kind: 'choice', examples: [
      ['4 · e → i', 'esse → isst', 'Ich esse, du isst, er isst. El cambio afecta a du y er / sie / es.'],
      ['5 · e → ie', 'sehe → siehst', 'Ich sehe, du siehst, er sieht.'],
      ['6 · a → ä', 'fahre → fährst', 'Compara también laufen → du läufst y stoßen → du stößt.'],
    ] },
  ],
  past: [
    { title: 'Präteritum · cuatro reglas en dos pasos', kind: 'choice', examples: [
      ['Conserva la raíz', 'machte · arbeitete', '1: añade -te. 2: añade -ete cuando se necesita e de apoyo.'],
      ['Cambia la raíz · fuerte', 'aß · fand', '3: ich y er / sie / es usan la raíz del pasado.'],
      ['Cambia la raíz · mixto', 'dachte · brachte', '4: cambia la raíz y conserva las terminaciones del grupo 1.'],
    ], note: 'Observa la raíz y después la terminación. Compara los verbos con la matriz de los tres sistemas.' },
  ],
  participle: [
    { title: 'Partizip II · dos cifras, dos decisiones', kind: 'sequence', examples: [
      ['Primera cifra · terminación', '1 · débil en -t', '-t agrupa 1, 3 y 5. La familia 2 usa -et y la fuerte 4 usa -en o -n.'],
      ['Segunda cifra · posición de ge-', '2 · después de auf-', 'Elige 1 para ge- al inicio, 2 para ge- en medio o 3 para dejarlo sin ge-.'],
      ['Código y forma', '12 · aufgemacht', 'Primera cifra: cómo termina. Segunda cifra: dónde va ge-.'],
    ], note: 'El código describe el participio. En Perfekt decide también qué auxiliar lleva la oración.' },
  ],
} satisfies Record<Stage, VerbPlate[]>
