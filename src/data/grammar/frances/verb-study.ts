import type { GrammarConjugationTable, GrammarTopic } from '../types'

export type FrenchVerbExample = readonly [label: string, form: string, explanation: string]
export type FrenchVerbPlate = {
  title: string
  kind?: 'sequence' | 'timeline' | 'choice'
  connector?: '+'
  examples: readonly FrenchVerbExample[]
  note?: string
}
type LessonTable = NonNullable<GrammarTopic['seo'][number]['tables']>[number]
export type FrenchVerbStudy = {
  plates: FrenchVerbPlate[]
  tables: LessonTable[]
  links?: Array<{ level: string; slug: string; title: string }>
}

const subjects = ['je / j’', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles']
const forms = {
  avoir: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
  être: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
  aller: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
  faire: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
  venir: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
  prendre: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
  pouvoir: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
  vouloir: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
  devoir: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
  savoir: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'],
  boire: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'],
  dire: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
  partir: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'],
  dormir: ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'],
}
const erEndings = ['e', 'es', 'e', 'ons', 'ez', 'ent']
const irEndings = ['is', 'is', 'it', 'issons', 'issez', 'issent']
const futureEndings = ['ai', 'as', 'a', 'ons', 'ez', 'ont']
const conditionalEndings = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']
const subjunctiveEndings = ['e', 'es', 'e', 'ions', 'iez', 'ent']
const conjugate = (stem: string, endings: string[]) => endings.map((ending) => stem + ending)

function paradigm(
  caption: string,
  columns: Array<[string, string[]]>,
  options: { endings?: string[]; notes?: string[]; persons?: string[]; highlight?: string[]; intro?: string } = {},
): GrammarConjugationTable {
  const persons = options.persons ?? subjects
  return {
    kind: 'conjugation',
    caption,
    intro: options.intro,
    columnNotes: options.notes,
    endings: options.endings ?? [],
    highlightedSubjects: options.highlight && Object.fromEntries(options.highlight.map((verb) => [verb, persons])),
    rows: [['Sujeto', ...columns.map(([name]) => name)], ...persons.map((person, i) => [person, ...columns.map(([, values]) => values[i])])],
  }
}

const presentEr = paradigm('Primer grupo · presente', [
  ['parler', conjugate('parl', erEndings)], ['aimer', conjugate('aim', erEndings)], ['jouer', conjugate('jou', erEndings)],
], { endings: erEndings, intro: 'Separa la raíz de las seis terminaciones.' })
const presentIr = paradigm('Segundo grupo · presente', [
  ['finir', conjugate('fin', irEndings)], ['choisir', conjugate('chois', irEndings)], ['réussir', conjugate('réuss', irEndings)],
], { endings: irEndings, intro: 'En plural aparece -iss-. Compáralo con partir y dormir.' })
const presentIrregular = [
  paradigm('Aller, faire, venir y prendre', [['aller', forms.aller], ['faire', forms.faire], ['venir', forms.venir], ['prendre', forms.prendre]]),
  paradigm('Poder, querer, deber y saber', [['pouvoir', forms.pouvoir], ['vouloir', forms.vouloir], ['devoir', forms.devoir], ['savoir', forms.savoir]]),
  paradigm('Otros verbos del tercer grupo', [['dire', forms.dire], ['boire', forms.boire], ['partir', forms.partir], ['dormir', forms.dormir]]),
]
const presentAuxiliaries = paradigm('Être y avoir en presente', [['être', forms.être], ['avoir', forms.avoir]])
const imperative = paradigm('Imperativo · tres personas', [
  ['parler', ['parle', 'parlons', 'parlez']], ['finir', ['finis', 'finissons', 'finissez']],
  ['prendre', ['prends', 'prenons', 'prenez']], ['être', ['sois', 'soyons', 'soyez']],
  ['avoir', ['aie', 'ayons', 'ayez']], ['aller', ['va', 'allons', 'allez']],
], { persons: ['tu', 'nous', 'vous'], intro: 'La cabecera de la fila indica a quién te diriges. En la frase se omite el pronombre.' })

function future(conditional = false) {
  const endings = conditional ? conditionalEndings : futureEndings
  return [
    paradigm(conditional ? 'Condicional · raíz de futuro' : 'Futuro · modelos regulares', [
      ['parler', conjugate('parler', endings)], ['finir', conjugate('finir', endings)], ['vendre', conjugate('vendr', endings)],
    ], { endings, notes: ['parler-', 'finir-', 'vendr-'] }),
    paradigm('Raíces irregulares', [
      ['être', conjugate('ser', endings)], ['avoir', conjugate('aur', endings)], ['aller', conjugate('ir', endings)],
      ['faire', conjugate('fer', endings)], ['venir', conjugate('viendr', endings)], ['pouvoir', conjugate('pourr', endings)],
    ], { endings, notes: ['ser-', 'aur-', 'ir-', 'fer-', 'viendr-', 'pourr-'] }),
  ]
}

const subjunctive = [
  paradigm('Subjuntivo presente · modelos', [
    ['parler', conjugate('parl', subjunctiveEndings)], ['finir', conjugate('finiss', subjunctiveEndings)],
    ['prendre', ['prenne', 'prennes', 'prenne', 'prenions', 'preniez', 'prennent']],
  ], { endings: subjunctiveEndings, intro: 'Combina que con el sujeto y la forma de su fila.' }),
  paradigm('Subjuntivo presente · formas irregulares', [
    ['être', ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient']],
    ['avoir', ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient']],
    ['aller', ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent']],
    ['faire', ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent']],
    ['pouvoir', ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent']],
  ]),
]

const compounds = {
  present: ['presente', forms.avoir, forms.être],
  imperfect: ['imparfait', conjugate('av', conditionalEndings), conjugate('ét', conditionalEndings)],
  future: ['futuro simple', conjugate('aur', futureEndings), conjugate('ser', futureEndings)],
  conditional: ['condicional presente', conjugate('aur', conditionalEndings), conjugate('ser', conditionalEndings)],
  subjunctive: ['subjuntivo presente', ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'], ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient']],
  simplePast: ['passé simple', ['eus', 'eus', 'eut', 'eûmes', 'eûtes', 'eurent'], ['fus', 'fus', 'fut', 'fûmes', 'fûtes', 'furent']],
  subjunctiveImperfect: ['subjuntivo imperfecto', ['eusse', 'eusses', 'eût', 'eussions', 'eussiez', 'eussent'], ['fusse', 'fusses', 'fût', 'fussions', 'fussiez', 'fussent']],
} satisfies Record<string, [string, string[], string[]]>
type CompoundTense = keyof typeof compounds

function auxiliaryTable(tense: CompoundTense): GrammarConjugationTable {
  const [label, avoir, etre] = compounds[tense]
  return paradigm('El auxiliar en ' + label, [
    ['avoir', avoir], ['être', etre], ['lire', avoir.map((form) => form + ' lu')],
    ['partir', etre.map((form, i) => form + (i < 3 ? ' parti(e)' : i === 4 ? ' parti(e)(s)' : ' parti(e)s'))],
  ], { intro: 'Las dos últimas columnas muestran el tiempo compuesto. Con vous, ajusta el participio al número real de personas.' })
}

const regularParticiples: LessonTable = {
  caption: 'Participios por modelo',
  rows: [['Infinitivo', 'Modelo', 'Participio', 'Passé composé'],
    ['parler', '-er → -é', 'parlé', 'J’ai parlé'],
    ['finir', '-ir del segundo grupo → -i', 'fini', 'J’ai fini'],
    ['vendre', 'modelo en -re → -u', 'vendu', 'J’ai vendu']],
}
const irregularParticiples: LessonTable = {
  caption: 'Participios irregulares frecuentes',
  rows: [['Infinitivo', 'Participio', 'Ejemplo'],
    ['faire', 'fait', 'Elle a fait le travail.'], ['prendre', 'pris', 'Tu as pris le train.'],
    ['voir', 'vu', 'Nous avons vu ce film.'], ['boire', 'bu', 'Ils ont bu de l’eau.'],
    ['dire', 'dit', 'Vous avez dit oui.'], ['écrire', 'écrit', 'J’ai écrit une lettre.'],
    ['mettre', 'mis', 'On a mis la table.'], ['avoir', 'eu', 'Il a eu le temps.'],
    ['être', 'été', 'Elle a été surprise.'], ['pouvoir', 'pu', 'Nous avons pu sortir.'],
    ['vouloir', 'voulu', 'Il a voulu partir.'], ['devoir', 'dû', 'Vous avez dû attendre.'],
    ['venir', 'venu', 'Elles sont venues.']],
}
const auxiliaryChoice: LessonTable = {
  caption: 'Cuándo elegir avoir o être',
  rows: [['Situación', 'Auxiliar', 'Modelo'],
    ['La mayoría de los verbos', 'avoir', 'J’ai lu ce livre.'],
    ['Verbos como aller, venir, arriver o partir', 'être', 'Elle est partie.'],
    ['Verbo pronominal', 'être', 'Ils se sont levés.'],
    ['Sortir con complemento directo', 'avoir', 'Elle a sorti le chien.'],
    ['Sortir sin complemento directo', 'être', 'Elle est sortie.']],
}
const agreement: LessonTable = {
  caption: 'Qué controla la concordancia',
  rows: [['Caso', 'Decisión', 'Ejemplo'],
    ['Être con un verbo no pronominal', 'Concuerda con el sujeto', 'Elles sont arrivées.'],
    ['Avoir + complemento directo después', 'Participio sin concordancia', 'J’ai écrit les lettres.'],
    ['Avoir + complemento directo antes', 'Concuerda con el complemento anterior', 'Les lettres que j’ai écrites.'],
    ['Pronominal con se como complemento directo', 'Concuerda con se', 'Elles se sont vues.'],
    ['Pronominal con se como complemento indirecto', 'Revisa si otro complemento directo va antes', 'Elles se sont parlé.']],
}
const chooser: FrenchVerbPlate = {
  title: 'Elige el auxiliar del passé composé',
  kind: 'choice',
  examples: [
    ['Avoir', 'J’ai pris le train.', 'El auxiliar de la mayoría de los verbos.'],
    ['Être', 'Elle est arrivée.', 'Con verbos como aller, venir, arriver y partir.'],
    ['Pronominal', 'Ils se sont levés.', 'Usa être y revisa la concordancia del participio.'],
  ],
  note: 'Elle est sortie. → sin objeto directo  ·  Elle a sorti le chien. → con objeto directo',
}
const perfect: FrenchVerbPlate = {
  title: 'El passé composé y sus traducciones',
  kind: 'choice',
  examples: [
    ['Pretérito indefinido', 'Hier, j’ai mangé tôt.', 'Ayer comí temprano.'],
    ['Pretérito perfecto compuesto', 'Aujourd’hui, j’ai déjà mangé.', 'Hoy ya he comido. En Colombia también se dice hoy ya comí.'],
    ['Acción y contexto', 'Je lisais quand il a appelé.', 'Leía cuando llamó.'],
  ],
  note: 'El passé composé puede corresponder a «he comido» o «comí», según el contexto y la variedad de español.',
}
const participleSteps: FrenchVerbPlate = {
  title: 'Construye el passé composé',
  kind: 'sequence',
  connector: '+',
  examples: [
    ['Sujeto', 'Nous', 'Determina la persona del auxiliar.'],
    ['Auxiliar en presente', 'avons', 'Conjuga avoir o être.'],
    ['Participio pasado', 'pris', 'Prendre → pris. Después viene le train.'],
  ],
  note: 'Nous avons pris le train. En negativo, nous n’avons pas pris le train.',
}
const agreementPlate: FrenchVerbPlate = {
  title: 'Participio pasado · localiza la concordancia',
  kind: 'choice',
  examples: [
    ['Sujeto con être', 'Elles sont arrivées.', 'El participio sigue al sujeto femenino plural.'],
    ['COD delante de avoir', 'Les lettres que j’ai écrites.', 'Écrites concuerda con les lettres.'],
    ['Se como COI', 'Elles se sont parlé.', 'Parler à quelqu’un. Se es indirecto.'],
  ],
}
const pastLinks = [
  { level: 'a2', slug: 'passe-compose-avoir', title: 'Passé composé con avoir' },
  { level: 'a2', slug: 'passe-compose-etre', title: 'Passé composé con être' },
  { level: 'a2', slug: 'accord-participe-passe', title: 'Concordancia del participio' },
  { level: 'a2', slug: 'passe-compose-vs-imparfait', title: 'Passé composé o imparfait' },
]

const fullForms: Record<string, LessonTable[]> = {
  'verbe-etre': [presentAuxiliaries],
  'verbe-avoir': [presentAuxiliaries],
  'present-verbes-er': [presentEr],
  'present-verbes-ir': [presentIr, presentIrregular[2]],
  'verbes-irreguliers': presentIrregular,
  'futur-proche': [paradigm('Aller + infinitivo', [['aller', forms.aller], ['parler', forms.aller.map((form) => form + ' parler')], ['finir', forms.aller.map((form) => form + ' finir')]])],
  'imperatif': [imperative],
  'imperatif-b1': [imperative],
  'futur-simple': future(),
  'futur-simple-b1': future(),
  'conditionnel-present': future(true),
  'conditionnel-present-b1': future(true),
  'subjonctif-present': subjunctive,
  'subjonctif-present-b1': subjunctive,
  'subjonctif-present-b2': subjunctive,
  'subjonctif-imparfait-c2': [paradigm('Subjuntivo imperfecto · francés literario', [
    ['parler', ['parlasse', 'parlasses', 'parlât', 'parlassions', 'parlassiez', 'parlassent']],
    ['finir', ['finisse', 'finisses', 'finît', 'finissions', 'finissiez', 'finissent']],
    ['être', compounds.subjunctiveImperfect[2]], ['avoir', compounds.subjunctiveImperfect[1]],
  ])],
  'passe-simple-imparfait-narration-c1': [paradigm('Passé simple · formas narrativas', [
    ['parler', ['parlai', 'parlas', 'parla', 'parlâmes', 'parlâtes', 'parlèrent']],
    ['finir', ['finis', 'finis', 'finit', 'finîmes', 'finîtes', 'finirent']],
    ['venir', ['vins', 'vins', 'vint', 'vînmes', 'vîntes', 'vinrent']],
    ['être', compounds.simplePast[2]],
  ])],
  'verbes-pronominaux': [paradigm('Se lever · pronombre y verbo', [
    ['pronombre', ['me', 'te', 'se', 'nous', 'vous', 'se']],
    ['se lever', ['me lève', 'te lèves', 'se lève', 'nous levons', 'vous levez', 'se lèvent']],
    ['se laver', ['me lave', 'te laves', 'se lave', 'nous lavons', 'vous lavez', 'se lavent']],
  ])],
  'gerondif': [{ caption: 'De nous al gérondif', rows: [['Nous en presente', 'Participio presente', 'Gérondif'],
    ['nous parlons', 'parlant', 'en parlant'], ['nous finissons', 'finissant', 'en finissant'],
    ['nous prenons', 'prenant', 'en prenant'], ['avoir', 'ayant', 'en ayant'], ['être', 'étant', 'en étant'], ['savoir', 'sachant', 'en sachant']] }],
}
fullForms['gerondif-b1'] = fullForms.gerondif
fullForms['participe-present-b1'] = fullForms.gerondif
fullForms['gerondif-participe-adjectif-b2'] = fullForms.gerondif

const auxiliaryTense: Record<string, CompoundTense> = {
  'plus-que-parfait-b1': 'imperfect',
  'futur-anterieur-b2': 'future',
  'conditionnel-passe-b2': 'conditional',
  'subjonctif-passe-b2': 'subjunctive',
  'subjonctif-passe-relations-temporelles-c1': 'subjunctive',
  'passe-anterieur-c1': 'simplePast',
  'plus-que-parfait-subjonctif-conditionnel-deuxieme-forme-c2': 'subjunctiveImperfect',
}

const infinitivePast: LessonTable = {
  caption: 'Infinitivo pasado · dos auxiliares',
  rows: [['Auxiliar en infinitivo', 'Construcción', 'Ejemplo'], ['avoir', 'avoir lu', 'Après avoir lu, elle a pris des notes.'],
    ['être', 'être parti(e)', 'Elle est rentrée après être partie tôt.'],
    ['être con pronombre', 's’être levé(e)', 'Après s’être levée, elle a préparé le café.']],
}
const contrastPast: LessonTable = {
  caption: 'Un relato en tres planos',
  rows: [['Función', 'Tiempo', 'Ejemplo'],
    ['Lo que ya había ocurrido', 'Plus-que-parfait', 'Elle avait fini son livre.'],
    ['Lo que estaba pasando', 'Imparfait', 'Elle lisait près de la fenêtre.'],
    ['Lo que sucedió', 'Passé composé', 'Le téléphone a sonné.']],
}
const passive: LessonTable = {
  caption: 'Être conserva el tiempo de la frase pasiva',
  rows: [['Tiempo', 'Verbo être', 'Participio en femenino plural'],
    ['Presente', 'sont', 'Les lettres sont envoyées.'],
    ['Imparfait', 'étaient', 'Les lettres étaient envoyées.'],
    ['Passé composé', 'ont été', 'Les lettres ont été envoyées.'],
    ['Plus-que-parfait', 'avaient été', 'Les lettres avaient été envoyées.'],
    ['Futuro simple', 'seront', 'Les lettres seront envoyées.']],
}
const passivePlate: FrenchVerbPlate = {
  title: 'De activa a pasiva', kind: 'sequence', examples: [
    ['Activa', 'Le service envoie les lettres.', 'Identifica el complemento directo.'],
    ['Nuevo sujeto', 'Les lettres', 'Elige la forma de être en el tiempo original.'],
    ['Pasiva', 'Les lettres sont envoyées.', 'Envoyées concuerda con les lettres.'],
  ], note: 'Si importa quién realiza la acción, añade par le service.',
}
const conditionTable: LessonTable = {
  caption: 'El tiempo en la condición y su consecuencia',
  rows: [['Situación', 'Condición', 'Consecuencia', 'Ejemplo'],
    ['Posible', 'si + presente', 'futuro, presente o imperativo', 'Si tu viens, nous dînerons ensemble.'],
    ['Hipótesis actual', 'si + imparfait', 'condicional presente', 'Si j’avais le temps, je lirais davantage.'],
    ['Hipótesis pasada', 'si + plus-que-parfait', 'condicional pasado', 'Si tu avais appelé, je serais venu.'],
    ['Hipótesis mixta', 'si + plus-que-parfait', 'condicional presente', 'Si j’avais pris le train, je serais déjà chez toi.']],
}
const literary: LessonTable = {
  caption: 'Formas simples y compuestas en el relato literario',
  rows: [['Tiempo', 'Papel', 'Ejemplo'],
    ['Imparfait', 'Presenta el fondo', 'Le vent soufflait.'],
    ['Passé simple', 'Presenta un acontecimiento', 'La porte s’ouvrit.'],
    ['Passé antérieur', 'Marca un hecho ya terminado antes de otro', 'Quand elle eut parlé, la porte s’ouvrit.'],
    ['Subjuntivo imperfecto', 'Subordinada simultánea o posterior en estilo literario', 'Il fallait qu’elle parlât.'],
    ['Plus-que-parfait del subjuntivo', 'Subordinada anterior en estilo literario', 'Il doutait qu’elle eût parlé.']],
}
const timelines: Record<string, FrenchVerbPlate> = {
  'plus-que-parfait-b1': {
    title: 'Una acción anterior a otra en el pasado', kind: 'timeline', examples: [
      ['Primero', 'Elle avait fermé la porte.', 'El plus-que-parfait sitúa el cierre antes de la llegada.'],
      ['Después', 'Nous sommes arrivés.', 'La llegada es el punto de referencia en el pasado.'],
    ], note: 'Quand nous sommes arrivés, elle avait déjà fermé la porte.',
  },
  'futur-anterieur-b2': {
    title: 'Dos acciones en el futuro', kind: 'timeline', examples: [
      ['El trabajo queda terminado', 'Nous aurons terminé l’audit.', 'El futur antérieur presenta esta acción como ya completada.'],
      ['Se publica el resultado', 'Nous publierons le rapport.', 'El futuro simple sitúa la acción que viene después.'],
    ], note: 'Quand nous aurons terminé l’audit, nous publierons le rapport.',
  },
  'passe-anterieur-c1': {
    title: 'Orden de los hechos en un relato literario', kind: 'timeline', examples: [
      ['Primero', 'Elle eut fini son récit.', 'El passé antérieur marca el hecho ya terminado.'],
      ['Después', 'La salle applaudit.', 'El passé simple lleva la narración al siguiente hecho.'],
    ], note: 'Quand elle eut fini son récit, la salle applaudit.',
  },
  'narration': {
    title: 'Fondo y acontecimientos del relato', kind: 'timeline', examples: [
      ['Antes de la escena', 'Elle avait fermé la fenêtre.', 'Plus-que-parfait · algo que ya había ocurrido.'],
      ['La escena ya está en curso', 'Elle lisait tranquillement.', 'Imparfait · lo que estaba pasando en ese momento.'],
      ['Llega un acontecimiento', 'Le téléphone a sonné.', 'Passé composé · el hecho que hace avanzar la historia.'],
    ],
  },
}

const directCategories = new Set([
  'Verbes', 'Verbos', 'Modos verbales', 'Condicional', 'Condicionales', 'Temps et aspect', 'Hypothèse et modalité',
  'Modes et point de vue', 'Modes et registre', 'Modes', 'Modalité', 'Formes non personnelles', 'Accords avancés',
  'Voix et agent', 'Voix et responsabilité',
])
// Lessons in other categories whose central construction changes a verb, its mode, agreement, or its complements.
const relatedSlugs = new Set([
  'pronoms-sujet', 'negation-ne-pas', 'questions', 'adverbes-frequence', 'demonstratifs-presentatifs',
  'discours-indirect', 'negation-avancee',
  'pronoms-coi', 'pronoms-y-en', 'discours-indirect-b1', 'negation-avancee-b1', 'nominalisation-b1',
  'accord-participe-passe-b1', 'voix-passive-b1', 'questions-indirectes-b1', 'pronoms-y-en-b1',
  'discours-indirect-passe-b2', 'interrogation-indirecte-b2', 'double-pronominalisation-b2', 'pronoms-y-en-avances-b2',
  'nominalisation-b2', 'but-condition-restriction-b2', 'opposition-concession-b2', 'negation-complexe-b2', 'prepositions-regies-b2',
  'concordance-discours-rapporte-c1', 'propositions-infinitives-controle-sujet-c1', 'propositions-participiales-detachees-c1',
  'gerondif-relations-semantiques-c1', 'nominalisation-style-verbal-c1', 'constructions-detachees-segmentation-c1',
  'concession-paradoxe-c1', 'discours-indirect-libre-c1',
  'infinitif-passe-sujet-implicite-c2', 'participiales-haute-densite-c2', 'enchassement-complexe-c2',
  'nominalisation-metaphore-grammaticale-c2', 'inversion-syntaxique-c2', 'concession-condition-composees-c2', 'portee-negation-c2',
])

function lessonExamples(topic: GrammarTopic): FrenchVerbExample[] {
  if (topic.visual.mode.startsWith('francais-avance-')) {
    return topic.guide.table.slice(1, 4).map(([label, formation, form]) => [label, form, formation])
  }
  return topic.visual.scene.slice(0, 3).map(([form, meaning], index) => [
    ['Modelo', 'En contexto', 'Otra forma'][index], form, meaning,
  ])
}

function diagramType(slug: string): FrenchVerbPlate['kind'] {
  return /^imperatif|^futur-proche/.test(slug) ? undefined : 'choice'
}

function authoredReference(topic: GrammarTopic): LessonTable {
  if (topic.visual.mode.startsWith('francais-avance-')) {
    return { caption: 'Constructores y ejemplos', rows: topic.guide.table.slice(0, 5) }
  }
  const named = topic.seo.find((section) => section.table && section.table.length > 2)
  if (named?.table && !/qué significa|ruta de decisión|arquitectura/i.test(named.heading)) {
    return { caption: 'Cuadro de referencia', rows: named.table.slice(0, 8) }
  }
  return { caption: 'Modelos en contexto', rows: [['Francés', 'Uso o significado'], ...topic.visual.scene.slice(0, 5)] }
}

export function getFrenchVerbStudy(topic: GrammarTopic): FrenchVerbStudy | null {
  const slug = topic.slug
  if (!directCategories.has(topic.category) && !relatedSlugs.has(slug)) return null

  if (slug === 'passe-compose-avoir' || slug === 'passe-compose-etre') {
    return {
      plates: [slug === 'passe-compose-avoir' ? participleSteps : chooser,
        slug === 'passe-compose-avoir' ? chooser : agreementPlate, perfect],
      tables: [auxiliaryChoice, auxiliaryTable('present'), ...(slug === 'passe-compose-avoir'
        ? [regularParticiples, irregularParticiples, agreement] : [agreement, irregularParticiples])],
      links: pastLinks.filter((link) => link.slug !== slug),
    }
  }
  if (slug === 'imparfait') {
    return {
      plates: [{
        title: 'Del presente al imparfait', kind: 'sequence', examples: [
          ['Nous en presente', 'nous finissons', 'Busca la forma de la primera persona plural.'],
          ['Raíz', 'finiss-', 'Quita -ons.'],
          ['Terminación', 'vous finissiez', 'Añade -iez para vous.'],
        ],
        note: 'Être usa ét-  ·  j’étais, nous étions.',
      }, perfect],
      tables: [],
      links: pastLinks,
    }
  }
  if (/^passe-compose-vs-imparfait|^temps-du-recit/.test(slug)) {
    return { plates: [timelines.narration, perfect],
      tables: [contrastPast], links: pastLinks.filter((link) => link.slug !== slug) }
  }
  if (/accord-participe|verbes-pronominaux-accord/.test(slug)) {
    return { plates: [/pronominaux-accord/.test(slug)
      ? { title: 'El pronombre se y la concordancia', kind: 'choice', examples: lessonExamples(topic) }
      : agreementPlate, { title: topic.shortTitle, kind: 'choice', examples: lessonExamples(topic) }],
      tables: [agreement, authoredReference(topic)], links: pastLinks.filter((link) => link.slug !== slug) }
  }
  const plate: FrenchVerbPlate = { title: topic.shortTitle, kind: diagramType(slug), examples: lessonExamples(topic) }
  if (/^voix-passive|^passif-/.test(slug)) {
    return { plates: [passivePlate, plate], tables: [passive, authoredReference(topic)] }
  }
  if (/^si-conditionnel|^hypotheses?-si|^contrefactualite|^systeme-irreel/.test(slug)) {
    return { plates: [plate], tables: [conditionTable, authoredReference(topic)] }
  }
  if (slug === 'systeme-temps-litteraires-c2') {
    return { plates: [plate, timelines['passe-anterieur-c1']], tables: [literary, auxiliaryTable('simplePast'), auxiliaryTable('subjunctiveImperfect')] }
  }
  const tense = auxiliaryTense[slug]
  if (tense) {
    return {
      plates: [timelines[slug] ?? plate, {
        title: 'Forma compuesta · auxiliar y participio', kind: 'sequence',
        examples: [
          ['Elige el auxiliar', 'avoir / être', 'La elección depende del verbo y de su construcción.'],
          ['Conjuga el auxiliar', compounds[tense][0], 'El auxiliar expresa la persona y el tiempo.'],
          ['Añade el participio', 'lu / parti(e)', 'Comprueba la concordancia según la construcción.'],
        ],
      }],
      tables: [auxiliaryTable(tense), authoredReference(topic)], links: pastLinks.slice(0, 3),
    }
  }
  if (/^infinitif-passe/.test(slug)) {
    return { plates: [plate], tables: [infinitivePast, authoredReference(topic)] }
  }
  return { plates: [plate], tables: [...(fullForms[slug] ?? []), authoredReference(topic)] }
}

