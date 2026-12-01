import { allForms, availableGroups, formsAt, nonfinite, readConjugatorData } from './morphology'
import type { Paradigm } from './morphology'
import type { VerbEntry } from './shared'

type KoreanLexicon = { paradigms: Record<string, { forms: Paradigm; verb?: boolean }> }
let korean: KoreanLexicon | undefined
const readKorean = () => korean ??= readConjugatorData<KoreanLexicon>('coreano')
const registers = ['Llano · 해라체', 'Informal · 해체', 'Cortés · 해요체', 'Formal cortés · 하십시오체']
const glosses: Record<string, string> = {
  가다: 'ir', 오다: 'venir', 먹다: 'comer', 마시다: 'beber', 하다: 'hacer', 듣다: 'escuchar',
  쓰다: 'escribir / usar', 읽다: 'leer', 말하다: 'hablar', 보다: 'ver', 자다: 'dormir',
  일하다: 'trabajar', 공부하다: 'estudiar', 배우다: 'aprender', 만나다: 'encontrarse con',
  돕다: 'ayudar', 걷다: 'caminar', 짓다: 'construir / hacer', 알다: 'saber', 모르다: 'no saber',
  있다: 'estar / haber / tener', 없다: 'no haber / no tener', 되다: 'convertirse / funcionar',
  좋아하다: 'gustar', 예쁘다: 'ser bonito', 주다: 'dar', 받다: 'recibir', 싶다: 'querer',
  살다: 'vivir', 만들다: 'crear', 웃다: 'reír', 열다: 'abrir', 닫다: 'cerrar',
  말다: 'dejar / abstenerse', 이다: 'ser (cópula)',
}
export const koreanPreferred = Object.keys(glosses)
export const koreanGloss = (lemma: string) => glosses[lemma]

export function koreanLemmas() {
  const { paradigms } = readKorean()
  return [...new Set([...koreanPreferred, ...Object.keys(paradigms)])].filter((lemma) => paradigms[lemma])
}

function composed(lemma: string) {
  const { forms, verb } = readKorean().paradigms[lemma]
  const stem = lemma.slice(0, -1)
  const future = formsAt(forms, 'adj-FUT').flatMap((form) => ['거야', '거예요', '겁니다'].map((ending) => form + ' ' + ending))
  const negative = lemma === '이다' ? [] : ['지 않아', '지 않아요', '지 않습니다', '지 않았어요'].map((ending) => stem + ending)
  const progressive = verb ? ['고 있어', '고 있어요', '고 있습니다'].map((ending) => stem + ending) : []
  const prohibition = verb ? ['지 마', '지 마세요', '지 마십시오'].map((ending) => stem + ending) : []
  const commands = lemma === '먹다' ? ['먹으세요', '먹으십시오'] : []
  return { future, negative, progressive, prohibition, commands }
}

export function koreanSearchForms(lemma: string) {
  return [...allForms(readKorean().paradigms[lemma].forms), ...Object.values(composed(lemma)).flat()]
}

export function koreanEntry(lemma: string): VerbEntry {
  const { forms, verb } = readKorean().paradigms[lemma]
  const { future, negative, progressive, prohibition, commands } = composed(lemma)
  const table = (title: string, key: string) => nonfinite(title, registers.map((register, person) => [register, formsAt(forms, key, person)]))
  const groups = availableGroups([
    { title: 'Afirmaciones', tables: [
      table('Presente', 'say-PRS'), table('Pasado', 'say-PST'), table('Intención o suposición con 겠', 'say-FUT'),
      nonfinite('Construcciones frecuentes', [
        ['Futuro con 거', future], ['Negación con 지 않다', negative], ['Progresivo con 고 있다', progressive],
      ]),
    ] },
    { title: 'Preguntas y mandatos', tables: [
      table('Pregunta en presente', 'question-PRS'), table('Pregunta en pasado', 'question-PST'),
      table('Imperativo', 'command-PRS'), table('Propuesta', 'invite-PRS'),
      nonfinite('Mandatos de uso frecuente', [['Petición cortés', commands], ['Prohibición con 지 말다', prohibition]]),
    ] },
    { title: 'Honoríficos del sujeto', tables: [
      table('Honorífico presente', 'hon-say-PRS'), table('Honorífico pasado', 'hon-say-PST'),
      table('Honorífico con 겠', 'hon-say-FUT'), table('Pregunta honorífica', 'hon-question-PRS'),
      table('Pregunta honorífica en pasado', 'hon-question-PST'), table('Petición honorífica', 'hon-command-PRS'),
    ] },
    { title: 'Otras formas', tables: [
      nonfinite('Forma de diccionario y formas nominales', [
        ['Forma de diccionario', [lemma]], ['Nominalización', formsAt(forms, 'noun-PRS')],
        ['Nominalización pasada', formsAt(forms, 'noun-PST')],
      ]),
      nonfinite('Modificadores del sustantivo', [
        ['Presente', formsAt(forms, 'adj-PRS')], ['Pasado', formsAt(forms, 'adj-PST')], ['Futuro', formsAt(forms, 'adj-FUT')],
      ]),
      nonfinite('Conectores y subordinación', [
        ['Causa o secuencia', formsAt(forms, 'CAUS')], ['Condición', formsAt(forms, 'COND')],
        ['Obligación', formsAt(forms, 'NEED')], ['Coordinación', formsAt(forms, 'CONJ')],
        ['Propósito', formsAt(forms, 'PURP')], ['Otros conectores', formsAt(forms, 'OTHER')],
      ]),
    ] },
  ])
  const note = lemma === '이다' ? 'Cópula afirmativa. Su equivalente negativo es 아니다.'
    : verb ? 'Las terminaciones cambian con el nivel de habla. Los honoríficos expresan respeto hacia el sujeto.'
    : 'Predicado descriptivo. En coreano estas palabras también se flexionan por tiempo y nivel de habla.'
  return { lemma, gloss: koreanGloss(lemma), note, groups }
}
