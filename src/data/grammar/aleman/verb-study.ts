import type { GrammarConjugationTable, GrammarTopic } from '../types'
import type { VerbExample, VerbLessonTable, VerbPlate, VerbStudy } from '../verb-study-types'
import { presentTdmn, verbCorrelation, verbMatrixPlates } from './verb-matrix'
import { plusquamperfekt } from './plusquamperfekt'

const persons = ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie']
const presentEndings = ['e', 'st', 't', 'en', 't', 'en']
const dentalEndings = ['e', 'est', 'et', 'en', 'et', 'en']
const weakPast = ['te', 'test', 'te', 'ten', 'tet', 'ten']
const pastEndings = ['', 'st', '', 'en', 't', 'en']
const modalPastEndings = ['e', 'est', 'e', 'en', 'et', 'en']
const build = (stem: string, endings: string[]) => endings.map((ending) => stem + ending)
type Column = [name: string, forms: string[]]

function paradigm(
  caption: string,
  columns: Column[],
  options: { anchor?: string; intro?: string; endings?: string[]; columnEndings?: Record<string, string[]>; notes?: string[]; subjects?: string[]; highlight?: string[]; focus?: Array<[string, string[]]> } = {},
): GrammarConjugationTable {
  const subjects = options.subjects ?? persons
  return {
    caption,
    anchor: options.anchor,
    intro: options.intro,
    kind: 'conjugation',
    columnNotes: options.notes,
    endings: options.endings ?? [],
    columnEndings: options.columnEndings,
    highlightedSubjects: options.focus ? Object.fromEntries(options.focus)
      : options.highlight ? Object.fromEntries(options.highlight.map((name) => [name, subjects])) : undefined,
    rows: [
      ['Sujeto', ...columns.map(([name]) => name)],
      ...subjects.map((subject, index) => [subject, ...columns.map(([, forms]) => forms[index])]),
    ],
  }
}

const haben = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben']
const sein = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind']
const werden = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden']
const hatten = build('hatt', modalPastEndings)
const waren = ['war', 'warst', 'war', 'waren', 'wart', 'waren']
const wurden = build('wurd', modalPastEndings)
const haetten = build('hätt', modalPastEndings)
const waeren = build('wär', modalPastEndings)
const wuerden = build('würd', modalPastEndings)

export const pastPerfectAuxiliaries = paradigm('Conjugación de hatte y war', [
  ['haben', hatten], ['sein', waren],
], {
  anchor: 'tabla-hatte-war',
  notes: ['Präteritum · hatte', 'Präteritum · war'],
  intro: 'Cruza el sujeto con el auxiliar que usa el verbo y añade el Partizip II.',
})

const presentAux = paradigm('Haben, sein y werden', [
  ['haben', haben], ['sein', sein], ['werden', werden],
], { intro: 'Como verbos principales tienen significado propio. Como auxiliares construyen tiempos y estructuras.' })

const syllableEndings = ['e', 't', 't', 'en', 't', 'en']
const shortPresentEndings = ['e', 'st', 't', 'n', 't', 'n']
const regularPresent = [
  paradigm('Regla 1 · terminaciones básicas', [
    ['machen', build('mach', presentEndings)],
    ['spielen', build('spiel', presentEndings)],
    ['trinken', build('trink', presentEndings)],
  ], { anchor: 'regla-prasens-1', endings: presentEndings,
    intro: 'Trinken sigue la regla general en Präsens. Compara su Präteritum y su Partizip II en la tabla de los tres sistemas.' }),
  paradigm('Regla 2 · TDMN y la e de apoyo', [
    ...presentTdmn.withSupport.map(({ infinitive, stem }): Column => [infinitive, build(stem, dentalEndings)]),
  ], { anchor: 'regla-prasens-2', endings: dentalEndings, notes: presentTdmn.withSupport.map(({ ending }) => ending),
    intro: 'Con raíces en -t o -d, o en ciertas combinaciones de consonante + m / n, añade e en du, er / sie / es e ihr. Consulta abajo las seis excepciones.' }),
  paradigm('TDMN · seis excepciones', [
    ...presentTdmn.exceptions.map(({ infinitive, stem }): Column => [infinitive, build(stem, presentEndings)]),
  ], { endings: presentEndings, notes: presentTdmn.exceptions.map(({ ending }) => ending),
    intro: 'Estas seis terminaciones de raíz llevan las terminaciones generales. Filmen y lernen también se conjugan sin e de apoyo, tras -lm y -rn.' }),
  paradigm('Regla 3 · silbantes', [
    ['reisen', build('reis', syllableEndings)], ['heißen', build('heiß', syllableEndings)],
    ['tanzen', build('tanz', syllableEndings)], ['mixen', build('mix', syllableEndings)],
  ], { anchor: 'regla-prasens-3', endings: syllableEndings, notes: ['-s', '-ß', '-z', '-x'],
    intro: 'Tras una raíz con sonido silbante, du toma -t.' }),
  paradigm('Regla 7 · infinitivos cortos en -ern y -eln', [
    ['ändern', build('änder', shortPresentEndings)],
    ['wandern', build('wander', shortPresentEndings)],
    ['sammeln', ['sammle', 'sammelst', 'sammelt', 'sammeln', 'sammelt', 'sammeln']],
  ], { anchor: 'regla-prasens-7', endings: shortPresentEndings, notes: ['-ern', '-ern', '-eln'],
    intro: 'Wir y sie / Sie tienen -n. En -eln es habitual que desaparezca la e de la raíz en ich, como en ich sammle.' }),
]

const vowelChangePersons = ['du', 'er / sie / es']
const strongPresent = [
  paradigm('Regla 4 · cambio e → i', [
    ['geben', ['gebe', 'gibst', 'gibt', 'geben', 'gebt', 'geben']],
    ['nehmen', ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen']],
    ['essen', ['esse', 'isst', 'isst', 'essen', 'esst', 'essen']],
    ['sprechen', ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen']],
  ], { anchor: 'regla-prasens-4', endings: presentEndings, columnEndings: { essen: syllableEndings },
    focus: ['geben', 'nehmen', 'essen', 'sprechen'].map((verb) => [verb, vowelChangePersons]),
    intro: 'La raíz cambia en du y er / sie / es. En du isst se aplica además la regla de las silbantes.' }),
  paradigm('Regla 5 · cambio e → ie', [
    ['sehen', ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen']],
    ['lesen', ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen']],
    ['empfehlen', ['empfehle', 'empfiehlst', 'empfiehlt', 'empfehlen', 'empfehlt', 'empfehlen']],
  ], { anchor: 'regla-prasens-5', endings: presentEndings, columnEndings: { lesen: syllableEndings },
    focus: ['sehen', 'lesen', 'empfehlen'].map((verb) => [verb, vowelChangePersons]),
    intro: 'El cambio e → ie se ve en du y er / sie / es.' }),
  paradigm('Regla 6 · cambios a → ä, au → äu y o → ö', [
    ['fahren', ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren']],
    ['schlafen', ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen']],
    ['laufen', ['laufe', 'läufst', 'läuft', 'laufen', 'lauft', 'laufen']],
    ['stoßen', ['stoße', 'stößt', 'stößt', 'stoßen', 'stoßt', 'stoßen']],
  ], { anchor: 'regla-prasens-6', endings: presentEndings, columnEndings: { stoßen: syllableEndings },
    focus: ['fahren', 'schlafen', 'laufen', 'stoßen'].map((verb) => [verb, vowelChangePersons]),
    intro: 'Las formas con cambio son du y er / sie / es. El caso o → ö aparece en stoßen y sus derivados.' }),
  paradigm('Cuando coinciden un cambio de raíz y la regla TDMN', [
    ['halten', ['halte', 'hältst', 'hält', 'halten', 'haltet', 'halten']],
    ['laden', ['lade', 'lädst', 'lädt', 'laden', 'ladet', 'laden']],
  ], { endings: ['e', 'st', '', 'en', 'et', 'en'], columnEndings: { laden: ['e', 'st', 't', 'en', 'et', 'en'] },
    focus: [['halten', vowelChangePersons], ['laden', vowelChangePersons]],
    intro: 'Compara du hältst y er hält con ihr haltet. En laden sucede algo parecido: du lädst, er lädt, ihr ladet.' }),
]

const modalNames = ['dürfen', 'können', 'mögen', 'müssen', 'sollen', 'wollen']
const modalPresent = paradigm('Los seis verbos modales en presente', [
  ['dürfen', ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen']],
  ['können', ['kann', 'kannst', 'kann', 'können', 'könnt', 'können']],
  ['mögen', ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen']],
  ['müssen', ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen']],
  ['sollen', ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen']],
  ['wollen', ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen']],
], { intro: 'Ich y er / sie / es comparten forma. En la oración principal, el modal se conjuga y el infinitivo suele cerrar la frase.' })
const modalPast = paradigm('Los seis verbos modales en Präteritum', modalNames.map((name, index) => [
  name, build(['durft', 'konnt', 'mocht', 'musst', 'sollt', 'wollt'][index], modalPastEndings),
]), { endings: modalPastEndings, intro: 'Fíjate en durfte, konnte, mochte y musste. Compáralos con las formas del presente.' })
const moechten = paradigm('Möchten · petición o deseo cortés', [['möchten', build('möcht', modalPastEndings)]], {
  intro: 'Es una forma de Konjunktiv II de mögen, de uso frecuente para pedir algo.',
})

const dentalPast = weakPast.map((ending) => 'e' + ending)
const praeteritum = [
  paradigm('Regla 1 · débiles con -te', [
    ['machen', build('mach', weakPast)], ['lernen', build('lern', weakPast)], ['ändern', build('änder', weakPast)],
  ], { anchor: 'regla-praeteritum-1', endings: weakPast, intro: 'Conserva la raíz del infinitivo y añade las terminaciones débiles.' }),
  paradigm('Regla 2 · débiles con -ete', [
    ['arbeiten', build('arbeit', dentalPast)], ['reden', build('red', dentalPast)], ['atmen', build('atm', dentalPast)],
  ], { anchor: 'regla-praeteritum-2', endings: dentalPast, intro: 'La e de apoyo se coloca antes de todas las terminaciones de la regla 1.' }),
  paradigm('Regla 3 · fuertes con raíz propia', [
    ['essen', ['aß', 'aßest', 'aß', 'aßen', 'aßt', 'aßen']],
    ['gehen', build('ging', pastEndings)],
    ['finden', ['fand', 'fandest', 'fand', 'fanden', 'fandet', 'fanden']],
    ['schreiben', build('schrieb', pastEndings)],
  ], { anchor: 'regla-praeteritum-3', endings: pastEndings, notes: ['aß-', 'ging-', 'fand-', 'schrieb-'],
    columnEndings: { essen: ['', 'est', '', 'en', 't', 'en'], finden: ['', 'est', '', 'en', 'et', 'en'] },
    highlight: ['essen', 'gehen', 'finden', 'schreiben'],
    intro: 'Cambia la raíz. Ich y er / sie / es usan la raíz sola. Fandest y fandet llevan e de apoyo y siguen siendo formas fuertes.' }),
  paradigm('Regla 4 · mixtos con raíz nueva y -te', [
    ['denken', build('dach', weakPast)], ['bringen', build('brach', weakPast)],
    ['rennen', build('rann', weakPast)], ['kennen', build('kann', weakPast)],
  ], { anchor: 'regla-praeteritum-4', endings: weakPast, notes: ['dach-', 'brach-', 'rann-', 'kann-'],
    highlight: ['denken', 'bringen', 'rennen', 'kennen'],
    intro: 'Combina el cambio de raíz con las terminaciones débiles de la regla 1.' }),
  paradigm('Auxiliares en Präteritum', [['haben', hatten], ['sein', waren], ['werden', wurden]]),
]
const imperative = paradigm('Imperativo · modelos regulares e irregulares', [
  ['machen', ['mach!', 'macht!', 'machen Sie!']], ['warten', ['warte!', 'wartet!', 'warten Sie!']],
  ['lesen', ['lies!', 'lest!', 'lesen Sie!']], ['sein', ['sei!', 'seid!', 'seien Sie!']],
], { subjects: ['du', 'ihr', 'Sie'], intro: 'Du e ihr indican a quién te diriges. En la forma cortés, di el verbo seguido de Sie.' })
const reflexive = paradigm('El pronombre reflexivo por persona', [
  ['Akkusativ', ['mich', 'dich', 'sich', 'uns', 'euch', 'sich']],
  ['Dativ', ['mir', 'dir', 'sich', 'uns', 'euch', 'sich']],
  ['sich beeilen', ['beeile mich', 'beeilst dich', 'beeilt sich', 'beeilen uns', 'beeilt euch', 'beeilen sich']],
], { intro: 'Ich beeile mich. Ich wasche mir die Hände. En el segundo ejemplo, die Hände es el objeto directo.' })

const choice: VerbLessonTable = {
  caption: 'Haben o sein · decide según el uso del verbo',
  rows: [
    ['Cuándo', 'Auxiliar', 'Ejemplo'],
    ['La mayoría de los verbos, incluidos muchos de actividad', 'haben', 'Wir haben lange gearbeitet.'],
    ['Verbo usado con objeto directo', 'haben', 'Sie hat das Buch gelesen.'],
    ['Verbos reflexivos', 'haben', 'Er hat sich beeilt.'],
    ['Desplazamiento del sujeto hacia otro lugar', 'sein', 'Wir sind nach Berlin gefahren.'],
    ['Cambio de estado del sujeto', 'sein', 'Das Kind ist eingeschlafen.'],
    ['sein, bleiben y werden', 'sein', 'Sie ist zu Hause geblieben.'],
  ],
}
const auxContrast: VerbLessonTable = {
  caption: 'El uso puede cambiar el auxiliar',
  rows: [
    ['Construcción', 'Ejemplo', 'Pista'],
    ['fahren · se desplaza el sujeto', 'Er ist in die Garage gefahren.', 'El sujeto llega a otro lugar.'],
    ['fahren · objeto directo', 'Er hat den Wagen in die Garage gefahren.', 'Den Wagen es el objeto directo.'],
    ['sitzen, stehen y liegen · variación regional', 'Er hat gesessen. / Er ist gesessen.', 'Se oye sein sobre todo en el sur del ámbito germanohablante.'],
  ],
}
const auxiliary = (
  caption: string,
  withHaben: string[],
  withSein: string[],
): GrammarConjugationTable => paradigm(caption, [
  ['haben', withHaben], ['sein', withSein],
  ['machen', withHaben.map((form) => form + ' gemacht')],
  ['gehen', withSein.map((form) => form + ' gegangen')],
], { intro: 'Las dos últimas columnas muestran la combinación con Partizip II.' })

const weakParticiples: VerbLessonTable = {
  caption: 'Participio regular · verbos débiles',
  rows: [
    ['Infinitivo', 'Partizip II', 'Auxiliar', 'Ejemplo'],
    ['machen', 'gemacht', 'haben', 'Ich habe das gemacht.'],
    ['arbeiten', 'gearbeitet', 'haben', 'Wir haben gearbeitet.'],
    ['einkaufen', 'eingekauft', 'haben', 'Sie hat eingekauft.'],
    ['besuchen', 'besucht', 'haben', 'Wir haben Oma besucht.'],
    ['studieren', 'studiert', 'haben', 'Er hat in Köln studiert.'],
    ['reisen', 'gereist', 'sein', 'Wir sind nach Österreich gereist.'],
    ['passieren', 'passiert', 'sein', 'Was ist passiert?'],
  ],
}
const strongParticiples: VerbLessonTable = {
  caption: 'Participio irregular · verbos fuertes',
  rows: [
    ['Infinitivo', 'Partizip II', 'Auxiliar', 'Ejemplo'],
    ['sehen', 'gesehen', 'haben', 'Ich habe den Film gesehen.'],
    ['schreiben', 'geschrieben', 'haben', 'Sie hat einen Brief geschrieben.'],
    ['trinken', 'getrunken', 'haben', 'Wir haben Wasser getrunken.'],
    ['verstehen', 'verstanden', 'haben', 'Ich habe dich verstanden.'],
    ['gehen', 'gegangen', 'sein', 'Sie ist nach Hause gegangen.'],
    ['kommen', 'gekommen', 'sein', 'Er ist gestern gekommen.'],
    ['aufstehen', 'aufgestanden', 'sein', 'Ich bin früh aufgestanden.'],
    ['bleiben', 'geblieben', 'sein', 'Wir sind länger geblieben.'],
    ['werden', 'geworden', 'sein', 'Es ist kalt geworden.'],
    ['sein', 'gewesen', 'sein', 'Ich bin dort gewesen.'],
  ],
}
const mixedParticiples: VerbLessonTable = {
  caption: 'Participio irregular · verbos mixtos',
  rows: [
    ['Infinitivo', 'Partizip II', 'Qué cambia', 'Ejemplo'],
    ['bringen', 'gebracht', 'bring- → brach-', 'Sie hat Brot gebracht.'],
    ['denken', 'gedacht', 'denk- → dach-', 'Ich habe an dich gedacht.'],
    ['kennen', 'gekannt', 'kenn- → kann-', 'Wir haben ihn gekannt.'],
    ['wissen', 'gewusst', 'wiss- → wuss-', 'Ich habe das gewusst.'],
  ],
}
const perfectChoice: VerbPlate = {
  title: 'Perfekt · cuándo elegir haben o sein',
  kind: 'choice',
  examples: [
    ['Haben', 'Wir haben lange gearbeitet.', 'Es el auxiliar de la mayoría de los verbos. Úsalo también con objetos directos y verbos reflexivos.'],
    ['Sein', 'Wir sind nach Hause gegangen.', 'Para un desplazamiento del sujeto o un cambio de estado, como ist eingeschlafen.'],
    ['Sein, bleiben y werden', 'Sie ist zu Hause geblieben.', 'También se dice ist gewesen e ist geworden.'],
  ],
  note: 'Er ist nach Berlin gefahren. · Er hat den Wagen in die Garage gefahren.',
}
const perfectBuild: VerbPlate = {
  title: 'Construye el Perfekt',
  kind: 'sequence', connector: '+',
  examples: [
    ['Sujeto', 'Wir', 'El sujeto determina la forma del auxiliar.'],
    ['Auxiliar conjugado', 'haben', 'En la oración principal declarativa va en segunda posición.'],
    ['Partizip II', 'gearbeitet', 'Cierra la oración simple.'],
  ],
  note: 'Wir haben gestern gearbeitet. · En la subordinada se dice weil wir gestern gearbeitet haben.',
}
const participles: VerbPlate = {
  title: 'Cómo se forma el Partizip II',
  kind: 'choice',
  examples: [
    ['Regular · -t o -et', 'machen → gemacht', 'Tras raíces como arbeit-, usa -et. Arbeiten → gearbeitet.'],
    ['Fuerte · -en', 'schreiben → geschrieben', 'A menudo cambia la vocal de la raíz.'],
    ['Mixto · cambio y -t', 'bringen → gebracht', 'La raíz cambia y la forma termina en -t.'],
  ],
  note: 'einkaufen → eingekauft  ·  besuchen → besucht  ·  studieren → studiert',
}

const brackets: VerbLessonTable = {
  caption: 'La posición del verbo en la oración',
  rows: [
    ['Tipo de frase', 'Modelo', 'Qué observar'],
    ['Principal', 'Wir haben gestern gearbeitet.', 'El auxiliar conjugado va en segunda posición.'],
    ['Pregunta de sí o no', 'Habt ihr gestern gearbeitet?', 'El auxiliar abre la pregunta.'],
    ['Subordinada con weil', '…, weil wir gestern gearbeitet haben.', 'El auxiliar cierra esta subordinada.'],
    ['Perfekt con modal e infinitivo', 'Ich habe gestern arbeiten müssen.', 'Dos infinitivos. El modal ocupa el último lugar en esta principal.'],
  ],
}

const pastTimeline: VerbPlate = {
  title: 'Plusquamperfekt · un hecho anterior a otro',
  kind: 'timeline',
  examples: [
    ['Primero', 'Sie hatte schon gegessen.', 'Hatte + Partizip II sitúa lo que ya se había completado.'],
    ['Después', 'Ihr Freund kam nach Hause.', 'La llegada sirve como referencia posterior en el pasado.'],
  ],
  note: 'Als ihr Freund nach Hause kam, hatte sie schon gegessen.',
}
const future: VerbLessonTable = {
  caption: 'Werden en Futur I y Futur II',
  rows: [
    ['Tiempo', 'Construcción', 'Ejemplo'],
    ['Futur I', 'werden + infinitivo', 'Ich werde morgen arbeiten.'],
    ['Futur II con haben', 'werden + Partizip II + haben', 'Sie wird den Text bis morgen gelesen haben.'],
    ['Futur II con sein', 'werden + Partizip II + sein', 'Er wird bis acht Uhr angekommen sein.'],
    ['Futur II de suposición', 'werden + Partizip II + haben o sein', 'Sie wird den Zug verpasst haben.'],
  ],
}
const futureForms = paradigm('Werden en presente · Futur I', [
  ['werden', werden], ['lernen', werden.map((form) => form + ' lernen')],
  ['gehen', werden.map((form) => form + ' gehen')],
])
const conditionalForms = paradigm('Konjunktiv II · formas frecuentes', [
  ['haben', haetten], ['sein', waeren], ['werden', wuerden],
  ['können', build('könnt', modalPastEndings)], ['müssen', build('müsst', modalPastEndings)],
])
const reportedForms = paradigm('Konjunktiv I · auxiliares del discurso indirecto', [
  ['haben', ['habe', 'habest', 'habe', 'haben', 'habet', 'haben']],
  ['sein', ['sei', 'seiest', 'sei', 'seien', 'seiet', 'seien']],
  ['werden', ['werde', 'werdest', 'werde', 'werden', 'werdet', 'werden']],
], { intro: 'Dijo que ya había llegado. Er sagte, er sei bereits angekommen.' })

const passive: VerbLessonTable = {
  caption: 'La pasiva y sus auxiliares',
  rows: [
    ['Construcción', 'Auxiliar', 'Ejemplo'],
    ['Pasiva de proceso · presente', 'werden', 'Die Tür wird geöffnet.'],
    ['Pasiva de proceso · Präteritum', 'wurde', 'Die Tür wurde geöffnet.'],
    ['Pasiva de proceso · Perfekt', 'sein + Partizip II + worden', 'Die Tür ist geöffnet worden.'],
    ['Pasiva de proceso · con modal', 'Modal + Partizip II + werden', 'Die Tür muss geöffnet werden.'],
    ['Pasiva de estado', 'sein + Partizip II', 'Die Tür ist geöffnet.'],
  ],
}
const passivePlate: VerbPlate = {
  title: 'Pasiva de proceso y pasiva de estado',
  kind: 'choice', examples: [
    ['Proceso', 'Die Tür wird geöffnet.', 'Alguien está abriendo la puerta. Werden + Partizip II.'],
    ['Proceso completado', 'Die Tür ist geöffnet worden.', 'Alguien abrió la puerta. El Perfekt pasivo usa worden.'],
    ['Estado', 'Die Tür ist geöffnet.', 'La puerta está abierta. Sein + Partizip II.'],
  ],
}
const separable: VerbLessonTable = {
  caption: 'Prefijo separable en tres tiempos',
  rows: [
    ['Tiempo o estructura', 'Ejemplo', 'Dónde va el prefijo'],
    ['Presente', 'Ich stehe um sieben Uhr auf.', 'Al final de la principal.'],
    ['Präteritum', 'Ich stand um sieben Uhr auf.', 'Al final de la principal.'],
    ['Perfekt', 'Ich bin um sieben Uhr aufgestanden.', 'Auf + ge + standen.'],
    ['Infinitivo con zu', 'Ich versuche, früh aufzustehen.', 'Auf + zu + stehen.'],
  ],
}

const directCategories = new Set([
  'Verben', 'Verbos', 'Verb', 'Modus', 'Zeit und Aspekt', 'Genus Verbi',
  'Modus und Haltung', 'Modus und Redewiedergabe', 'Modus und Perspektive',
  'Modalität und Evidenz', 'Diathese und Perspektive', 'Diathese und Verantwortlichkeit',
])
const relatedTopics = new Set([
  'imperativ', 'verneinung', 'w-fragen', 'personalpronomen',
  'partizip-als-adjektiv-a2', 'konjunktionen-a2', 'relativsaetze-a2',
  'indirekte-rede-b1', 'nebensatze-b1', 'partizip-als-adjektiv-b1', 'passiv-b1', 'relativsatze-b1',
  'infinitivsaetze-zu-b2', 'um-ohne-anstatt-zu-b2', 'partizipialkonstruktionen-b2', 'relativsaetze-erweitert-b2',
  'nominalisierung-b2', 'verben-praepositionen-da-wo-b2', 'temporalsaetze-b2', 'konditional-final-b2',
  'wortstellung-mittelfeld-b2', 'negation-skopus-b2', 'erweiterte-attribute-b2',
  'infinitivgruppen-perfekt-passiv-c1', 'infinitivgruppen-bezug-c1', 'partizipialgruppen-c1',
  'nominalstil-verbalisierung-c1', 'attributsaetze-konkurrenz-c1', 'korrelate-es-da-c1',
  'konditionale-beziehungen-c1', 'temporale-feinbeziehungen-c1', 'nachfeld-ausklammerung-c1', 'negation-skopus-c1',
  'verbklammer-mehrfachinfinitiv-c1', 'satzklammer-reparatur-c1',
  'nominalisierung-agentivitaet-c2', 'partizipialverdichtung-grenzen-c2', 'mehrfache-subordination-c2',
  'irreale-konsekutivsaetze-c2', 'alternative-bedingungen-c2', 'markierte-wortstellung-c2',
  'idiomatische-valenz-c2', 'wissenschaftliches-hedging-c2', 'verwaltung-recht-konditionen-c2',
])

function examples(topic: GrammarTopic): VerbExample[] {
  if (topic.visual.mode.startsWith('deutsch-fortgeschritten-')) {
    return topic.guide.table.slice(1, 4).map(([label, construction, expression]) => [label, expression, construction])
  }
  return topic.visual.scene.slice(0, 3).map(([expression, meaning], index) => [
    ['Modelo', 'En contexto', 'Otra forma'][index], expression, meaning,
  ])
}
function reference(topic: GrammarTopic): VerbLessonTable {
  return topic.visual.mode.startsWith('deutsch-fortgeschritten-')
    ? { caption: 'Construcciones y ejemplos', rows: topic.guide.table.slice(0, 5) }
    : { caption: 'Modelos en contexto', rows: [['Alemán', 'Uso o significado'], ...topic.visual.scene.slice(0, 5)] }
}

const specificTables: Record<string, VerbLessonTable[]> = {
  'verb-haben': [presentAux],
  'verb-sein': [presentAux],
  'prasens-regelmaessig': regularPresent,
  'prasens-unregelmaessig': strongPresent,
  'modalverben': [modalPresent, moechten, brackets],
  'imperativ': [imperative],
  'imperativ-b1': [imperative],
  'trennbare-verben': [separable],
  'trennbare-verben-praeteritum-a2': [separable, ...praeteritum],
  'praeteritum-basic-a2': praeteritum,
  'prateritum-starke-verben-b1': [...praeteritum.slice(2), ...praeteritum.slice(0, 2)],
  'modalverben-praeteritum-a2': [modalPast, modalPresent],
  'modalverben-prateritum-b1': [modalPast, brackets],
  'futur-i-a2': [futureForms, future],
  'futur-vermutung-b2': [future, futureForms],
  'konjunktiv-ii-wurden-a2': [conditionalForms],
  'konjunktiv-ii-b1': [conditionalForms],
  'konjunktiv-ii-distanz-hoeflichkeit-c1': [conditionalForms],
  'konjunktiv-ii-vergangenheit-b2': [auxiliary('Konjunktiv II del pasado · hätte o wäre', haetten, waeren)],
  'kontrafaktische-netze-c2': [conditionalForms, auxiliary('Konjunktiv II del pasado · hätte o wäre', haetten, waeren)],
  'indirekte-rede-konjunktiv-i-b2': [reportedForms],
  'konjunktiv-i-indirekte-rede-c1': [reportedForms],
  'konjunktiv-redewiedergabe-register-c2': [reportedForms, conditionalForms],
  'reflexivverben-a2': [reflexive],
  'reflexive-verben-b1': [reflexive],
  'mediale-konstruktionen-c2': [reflexive],
  'infinitivgruppen-perfekt-passiv-c1': [{
    caption: 'Infinitivos compuestos y pasivos',
    rows: [['Forma', 'Construcción', 'Modelo'],
      ['Infinitivo perfecto con haben', 'Partizip II + zu haben', 'Er behauptet, gearbeitet zu haben.'],
      ['Infinitivo perfecto con sein', 'Partizip II + zu sein', 'Sie sagt, angekommen zu sein.'],
      ['Infinitivo pasivo', 'Partizip II + zu werden', 'Er hofft, eingeladen zu werden.'],
      ['Infinitivo perfecto pasivo', 'Partizip II + worden zu sein', 'Sie erinnert sich, eingeladen worden zu sein.']],
  }],
}
const links = [
  { level: 'a2', slug: 'perfekt-haben-a2', title: 'Perfekt con haben' },
  { level: 'a2', slug: 'perfekt-sein-a2', title: 'Perfekt con sein' },
  { level: 'b1', slug: 'perfekt-haben-sein-b1', title: 'Haben o sein en contexto' },
  { level: 'b2', slug: 'erzaehlzeiten-b2', title: 'Perfekt, Präteritum y Plusquamperfekt' },
]

export function getGermanVerbStudy(topic: GrammarTopic): VerbStudy | null {
  const slug = topic.slug
  if (!directCategories.has(topic.category) && !relatedTopics.has(slug)) return null
  const own: VerbPlate = { title: topic.shortTitle, kind: 'choice', examples: examples(topic) }

  if (/^perfekt-(haben|sein)/.test(slug)) {
    return {
      plates: slug === 'perfekt-haben-a2'
        ? [perfectBuild, perfectChoice, participles, ...verbMatrixPlates.participle]
        : [perfectChoice, perfectBuild, participles, ...verbMatrixPlates.participle],
      tables: [choice, auxiliary('Auxiliares del Perfekt en presente', haben, sein),
        weakParticiples, strongParticiples, mixedParticiples, auxContrast, brackets, verbCorrelation],
      links: links.filter((link) => link.slug !== slug),
    }
  }
  if (slug === plusquamperfekt.slug) {
    return { plates: [pastTimeline, own], tables: [reference(topic)], links: links.filter((link) => link.slug !== slug) }
  }
  if (/^tempusverschiebung/.test(slug)) {
    return {
      plates: [pastTimeline, own],
      tables: [auxiliary('Plusquamperfekt · hatte o war + Partizip II', hatten, waren),
        { caption: 'Tres tiempos en el relato', rows: [
          ['Tiempo', 'Ejemplo', 'Función'],
          ['Perfekt', 'Ich habe den Film gesehen.', 'Hecho pasado relatado en conversación.'],
          ['Präteritum', 'Ich sah den Film.', 'Hecho narrado en pasado.'],
          ['Plusquamperfekt', 'Ich hatte den Film schon gesehen.', 'Hecho anterior a otro punto del pasado.'],
        ] },
        reference(topic)],
      links: links.filter((link) => link.slug !== slug),
    }
  }
  if (/^passiv|^zustandspassiv|^bekommen-passiv|^agens-/.test(slug)) {
    return { plates: [passivePlate, own], tables: [passive, reference(topic)] }
  }
  if (/^verbklammer|^satzklammer|^wortstellung|^nebensatze/.test(slug)) {
    return { plates: [own], tables: [brackets, reference(topic)] }
  }
  if (slug === 'prasens-regelmaessig' || slug === 'prasens-unregelmaessig') {
    const regular = slug === 'prasens-regelmaessig'
    const [regularPlate, strongPlate] = verbMatrixPlates.present
    return {
      plates: regular ? [regularPlate, strongPlate, own] : [strongPlate, regularPlate, own],
      tables: [...specificTables[slug], verbCorrelation],
      links: regular
        ? [{ level: 'a1', slug: 'prasens-unregelmaessig', title: 'Ver reglas 4, 5 y 6 del Präsens' }]
        : [{ level: 'a1', slug: 'prasens-regelmaessig', title: 'Ver reglas 1, 2, 3 y 7 del Präsens' }],
    }
  }
  if (slug === 'praeteritum-basic-a2' || slug === 'prateritum-starke-verben-b1' || slug === 'trennbare-verben-praeteritum-a2') {
    const [matrixPlate] = verbMatrixPlates.past
    return { plates: [matrixPlate, own], tables: [...specificTables[slug], verbCorrelation, reference(topic)] }
  }

  return { plates: [own], tables: [...(specificTables[slug] ?? []), reference(topic)] }
}
