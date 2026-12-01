import assert from 'node:assert/strict'
import test from 'node:test'
import { GET } from '../src/app/api/conjugador/route.ts'
import { getVerb, searchVerbs, verbCount } from '../src/lib/conjugador/catalog.ts'
import { createFormHighlighter } from '../src/lib/conjugador/form-highlights.ts'
import { LANGUAGES, normalize, verbSlug } from '../src/lib/conjugador/shared.ts'
import type { Language } from '../src/lib/conjugador/shared.ts'

function forms(language: Language, slug: string, title: string) {
  const entry = getVerb(language, slug)
  assert.ok(entry)
  const table = entry.groups.flatMap((group) => group.tables).find((item) => item.title === title)
  assert.ok(table)
  return table.rows.flatMap((row) => row.forms)
}

test('English lookup preserves an irregular phrasal verb and resolves past forms', () => {
  assert.equal(searchVerbs('ingles', 'went')[0]?.lemma, 'go')
  assert.equal(searchVerbs('ingles', 'to work')[0]?.lemma, 'work')
  assert.equal(searchVerbs('ingles', 'took off')[0]?.lemma, 'take off')
  assert.deepEqual(new Set(forms('ingles', 'take-off', 'Pasado simple')), new Set(['took off']))
  assert.ok(forms('ingles', 'stop', 'Presente continuo').includes('am stopping'))
  assert.ok(forms('ingles', 'get', 'Presente perfecto').includes('has gotten'))
  assert.ok(forms('ingles', 'get', 'Presente perfecto').includes('has got'))
  assert.ok(forms('ingles', 'lie', 'Pasado simple').includes('lay'))
  assert.ok(forms('ingles', 'lie', 'Pasado simple').includes('lied'))
  assert.ok(forms('ingles', 'lie', 'Presente perfecto').includes('has lain'))
  assert.equal(searchVerbs('ingles', 'she has lied')[0]?.lemma, 'lie')
})

test('conjugation colors separate visible endings from changes while preserving the original forms', () => {
  const examples = [
    ['ingles', 'harness', 'Presente simple', 'harnesses', [['es', 'ending']]],
    ['ingles', 'harness', 'Pasado simple', 'harnessed', [['ed', 'ending']]],
    ['ingles', 'harness', 'Presente continuo', 'am harnessing', [['ing', 'ending']]],
    ['ingles', 'harness', 'Voz activa', 'while harnessing', [['ing', 'ending']]],
    ['ingles', 'harness', 'Futuro con going to', 'am going to harness', []],
    ['ingles', 'study', 'Presente simple', 'studies', [['i', 'change'], ['es', 'ending']]],
    ['ingles', 'stop', 'Presente continuo', 'am stopping', [['p', 'change'], ['ing', 'ending']]],
    ['ingles', 'take-off', 'Pasado simple', 'took off', [['oo', 'change']]],
    ['aleman', 'arbeiten', 'Präsens', 'arbeitet', [['e', 'change'], ['t', 'ending']]],
    ['aleman', 'arbeiten', 'Präsens', 'arbeiten', [['en', 'ending']]],
    ['aleman', 'arbeiten', 'Präteritum', 'arbeitete', [['e', 'change'], ['te', 'ending']]],
    ['aleman', 'arbeiten', 'Perfekt', 'habe gearbeitet', [['ge', 'change'], ['e', 'change'], ['t', 'ending']]],
    ['aleman', 'fahren', 'Präsens', 'fährt', [['ä', 'change'], ['t', 'ending']]],
    ['aleman', 'aufstehen', 'Präsens', 'stehe auf', [['e', 'ending']]],
    ['frances', 'manger', 'Présent', 'nous mangeons', [['e', 'change'], ['ons', 'ending']]],
    ['portugues', 'falar', 'Futuro do presente', 'falarei', [['ei', 'ending']]],
    ['italiano', 'finire', 'Presente', 'finisco', [['isc', 'change'], ['o', 'ending']]],
    ['ruso', 'читать', 'Presente', 'читаю', [['ю', 'ending']]],
    ['japones', '行く', 'Forma llana', '行った', [['っ', 'change'], ['た', 'ending']]],
    ['coreano', '먹다', 'Presente', '먹습니다', [['습니다', 'ending']]],
  ] as const

  for (const [language, lemma, title, form, marked] of examples) {
    const entry = getVerb(language, lemma)
    assert.ok(entry, lemma)
    const table = entry.groups.flatMap((group) => group.tables).find((item) => item.title === title)
    const row = table?.rows.find((item) => item.forms.includes(form))
    assert.ok(row, form)
    const parts = createFormHighlighter(language, entry)(title, row.label, form)
    assert.equal(parts.map((part) => part.text).join(''), form)
    assert.deepEqual(parts.filter((part) => part.kind).map((part) => [part.text, part.kind]), marked, form)
  }
})

test('French lookup preserves accents, clitics, agreement and real ambiguity', () => {
  assert.equal(searchVerbs('frances', 'etre')[0]?.lemma, 'être')
  assert.ok(searchVerbs('frances', 'suis').some((result) => result.lemma === 'être'))
  assert.ok(searchVerbs('frances', 'suis').some((result) => result.lemma === 'suivre'))
  assert.equal(searchVerbs('frances', "je m’en vais")[0]?.lemma, 's’en aller')
  assert.ok(forms('frances', 'aller', 'Passé composé').includes('elle est allée'))
  assert.ok(forms('frances', 's-asseoir', 'Présent').includes('je m’assieds'))
  assert.ok(forms('frances', 's-asseoir', 'Présent').includes('je m’assois'))
  assert.ok(forms('frances', 's-en-aller', 'Impératif présent').includes('va-t’en'))
  assert.deepEqual(forms('frances', 'falloir', 'Présent'), ['il faut'])
  assert.ok(forms('frances', 'pleuvoir', 'Présent').includes('il pleut'))
  assert.ok(!searchVerbs('frances', 'elle pleut').some((item) => item.lemma === 'pleuvoir'))
  assert.deepEqual(forms('frances', 'neiger', 'Passé composé'), ['il a neigé'])
  assert.ok(forms('frances', 'se-lever', 'Passé composé').includes('nous nous sommes levées'))
  assert.ok(forms('frances', 'se-rappeler', 'Passé composé').includes('il s’est rappelé'))
  assert.equal(searchVerbs('frances', 'elle s’est rappelé')[0]?.lemma, 'se rappeler')
  assert.equal(searchVerbs('frances', 'elle s’est inscrite')[0]?.lemma, 's’inscrire')
  assert.ok(!getVerb('frances', 'pouvoir')?.groups.some((group) => group.title === 'Imperativo'))
})

test('the API bounds input and returns only suggestions in the selected catalog', async () => {
  const url = (query: string) => new Request('https://example.com/api/conjugador?' + query)
  assert.equal(GET(url('idioma=unknown&q=go')).status, 400)
  assert.equal(GET(url('idioma=ingles&q=' + 'a'.repeat(65))).status, 400)
  const response = GET(url('idioma=ingles&q=zzzzzzz'))
  assert.deepEqual(await response.json(), [])
  assert.equal(response.headers.get('Cache-Control'), 'no-store')
  assert.ok(verbCount('ingles') >= 300)
  assert.ok(verbCount('frances') >= 300)
})

test('the larger English catalog uses attested spellings and the WeLearn phrasal bank', () => {
  assert.ok(verbCount('ingles') > 9_000)
  assert.equal(searchVerbs('ingles', 'outgrown')[0]?.lemma, 'outgrow')
  assert.equal(searchVerbs('ingles', 'rethought')[0]?.lemma, 'rethink')
  assert.equal(searchVerbs('ingles', 'she will have been debugging')[0]?.lemma, 'debug')
  assert.equal(searchVerbs('ingles', 'they had called ahead')[0]?.lemma, 'call ahead')
  assert.ok(forms('ingles', 'withdraw', 'Pasado perfecto').includes('had withdrawn'))
  assert.ok(forms('ingles', 'babysit', 'Pasado simple').includes('babysat'))
})

test('the larger French catalog keeps compound forms and separate URLs for accented lemmas', () => {
  assert.ok(verbCount('frances') > 7_800)
  assert.equal(searchVerbs('frances', 'elles sont intervenues')[0]?.lemma, 'intervenir')
  assert.equal(searchVerbs('frances', 'je me suis abstenue')[0]?.lemma, 's’abstenir')
  assert.equal(searchVerbs('frances', 'télétravaillaient')[0]?.lemma, 'télétravailler')
  assert.ok(forms('frances', 'assujettir', 'Présent').includes('nous assujettissons'))
  assert.ok(forms('frances', 'hurler', 'Présent').includes('je hurle'))
  assert.ok(forms('frances', 'hurler', 'Passé composé').includes('j’ai hurlé'))
  assert.ok(forms('frances', 'se-taire', 'Présent').includes('il se tait'))
  assert.ok(forms('frances', 'parfaire', 'Passé composé').includes('j’ai parfait'))
  assert.equal(getVerb('frances', 'pecher')?.lemma, 'pêcher')
  const [sinning, fishing] = searchVerbs('frances', 'pécher')
  assert.equal(sinning?.lemma, 'pécher')
  assert.equal(fishing?.lemma, 'pêcher')
  assert.notEqual(sinning?.slug, fishing?.slug)
  assert.equal(getVerb('frances', sinning.slug)?.lemma, 'pécher')
  assert.equal(searchVerbs('frances', 'j’ai péché')[0]?.lemma, 'pécher')
})

test('going to uses the correct form of be and preserves phrasal verbs', () => {
  const future = forms('ingles', 'harness', 'Futuro con going to')
  assert.deepEqual(new Set(future), new Set(['am going to harness', 'is going to harness', 'are going to harness']))
  const past = forms('ingles', 'take-off', 'Futuro desde el pasado con going to')
  assert.deepEqual(new Set(past), new Set(['was going to take off', 'were going to take off']))
  assert.equal(searchVerbs('ingles', 'I’m going to harness')[0]?.lemma, 'harness')
  assert.equal(searchVerbs('ingles', 'she was going to take off')[0]?.lemma, 'take off')
  assert.ok(!getVerb('ingles', 'can')?.groups.some((group) => group.title === 'Futuro'))
})

test('simultaneous clauses use the correct participles and gate passive forms', () => {
  const group = getVerb('ingles', 'harness')?.groups.find((item) => item.title === 'Tiempos simultáneos')
  assert.ok(group)
  assert.deepEqual(forms('ingles', 'harness', 'Voz activa'), [
    'harnessing', 'while harnessing', 'having harnessed', 'having been harnessing',
  ])
  assert.deepEqual(forms('ingles', 'write', 'Voz pasiva'), [
    'being written', 'while being written', 'having been written', 'having been being written',
  ])
  assert.ok(forms('ingles', 'go', 'Voz activa').includes('having gone'))
  for (const slug of ['go', 'arrive', 'sleep']) {
    assert.ok(!getVerb('ingles', slug)?.groups.flatMap((g) => g.tables).some((table) => table.title === 'Voz pasiva'))
  }
  assert.equal(searchVerbs('ingles', 'while being harnessed')[0]?.lemma, 'harness')
  assert.equal(searchVerbs('ingles', 'having been writing')[0]?.lemma, 'write')
})

test('German lookup handles separable verbs, reflexives and both Perfekt auxiliaries', () => {
  assert.ok(verbCount('aleman') > 9_500)
  assert.equal(searchVerbs('aleman', 'ich stehe auf')[0]?.lemma, 'aufstehen')
  assert.equal(searchVerbs('aleman', 'ich bin aufgestanden')[0]?.lemma, 'aufstehen')
  assert.equal(searchVerbs('aleman', 'ich freue mich')[0]?.lemma, 'sich freuen')
  assert.ok(forms('aleman', 'haben', 'Präsens').includes('habe'))
  assert.ok(forms('aleman', 'sein', 'Konjunktiv II').includes('wäre'))
  assert.ok(forms('aleman', 'arbeiten', 'Präteritum').includes('arbeiteten'))
  assert.ok(forms('aleman', 'aufstehen', 'Futur II').includes('werde aufgestanden sein'))
  assert.ok(forms('aleman', 'fahren', 'Perfekt').includes('bin gefahren'))
  assert.ok(forms('aleman', 'fahren', 'Perfekt').includes('habe gefahren'))
  assert.ok(!forms('aleman', 'werden', 'Perfekt').includes('bin worden'))
})

test('Brazilian Portuguese supports future subjunctive, commands and attached pronouns', () => {
  assert.ok(verbCount('portugues') >= 4_000)
  assert.equal(searchVerbs('portugues', 'pus')[0]?.lemma, 'pôr')
  assert.equal(searchVerbs('portugues', 'quando eu puser')[0]?.lemma, 'pôr')
  assert.equal(searchVerbs('portugues', 'levantarmo-nos')[0]?.lemma, 'levantar-se')
  assert.ok(forms('portugues', 'falar', 'Pretérito perfeito').includes('falamos'))
  assert.ok(forms('portugues', 'falar', 'Futuro com ir').includes('vou falar'))
  assert.ok(forms('portugues', 'falar', 'Estar + gerúndio').includes('estou falando'))
  assert.ok(forms('portugues', 'ter', 'Imperativo afirmativo').includes('tem'))
  assert.ok(forms('portugues', 'levantar-se', 'Imperativo negativo').includes('não se levante'))
})

test('Italian lookup supports auxiliary selection, agreement and pronominal verbs', () => {
  assert.ok(verbCount('italiano') > 10_000)
  assert.equal(searchVerbs('italiano', 'ho parlato')[0]?.lemma, 'parlare')
  assert.equal(searchVerbs('italiano', 'lei è andata')[0]?.lemma, 'andare')
  assert.equal(searchVerbs('italiano', 'me ne sono andata')[0]?.lemma, 'andarsene')
  assert.equal(searchVerbs('italiano', 'che lei parli')[0]?.lemma, 'parlare')
  assert.ok(forms('italiano', 'andare', 'Passato remoto').includes('andò'))
  assert.ok(forms('italiano', 'essere', 'Congiuntivo trapassato').includes('fossimo stati'))
  assert.ok(forms('italiano', 'lavarsi', 'Passato prossimo').includes('mi sono lavata'))
  assert.ok(forms('italiano', 'finire', 'Passato prossimo').includes('ho finito'))
  assert.ok(forms('italiano', 'finire', 'Passato prossimo').includes('è finita'))
  assert.deepEqual(forms('italiano', 'piovere', 'Passato prossimo').sort(), ['ha piovuto', 'è piovuto'])
})

test('Russian lookup keeps aspect, gender, motion and Cyrillic distinctions', () => {
  assert.ok(verbCount('ruso') > 14_000)
  assert.equal(searchVerbs('ruso', 'я чита́ю')[0]?.lemma, 'читать')
  assert.equal(searchVerbs('ruso', 'буду читать')[0]?.lemma, 'читать')
  assert.equal(searchVerbs('ruso', 'я бы прочитала')[0]?.lemma, 'прочитать')
  assert.equal(searchVerbs('ruso', 'он шел')[0]?.lemma, 'идти')
  assert.equal(searchVerbs('ruso', 'они учатся')[0]?.lemma, 'учиться')
  assert.notEqual(normalize('поет'), normalize('пойет'))
  assert.ok(forms('ruso', 'читать', 'Futuro compuesto').includes('буду читать'))
  assert.ok(forms('ruso', 'прочитать', 'Futuro simple').includes('прочитаю'))
  assert.ok(forms('ruso', 'прочитать', 'Participios').includes('прочитанный'))
  assert.ok(!getVerb('ruso', 'прочитать')?.groups[0].tables.some((table) => table.title === 'Presente'))
  assert.ok(forms('ruso', 'быть', 'Futuro simple').includes('будут'))
})

test('Japanese inflection uses readings, class exceptions and distinct dakuten', () => {
  assert.ok(verbCount('japones') >= 25_000)
  assert.equal(searchVerbs('japones', 'たべました')[0]?.lemma, '食べる')
  assert.equal(searchVerbs('japones', 'ﾀﾍﾞﾏｼﾀ')[0]?.lemma, '食べる')
  assert.equal(searchVerbs('japones', '行って')[0]?.lemma, '行く')
  assert.equal(searchVerbs('japones', 'こなかった')[0]?.lemma, '来る')
  assert.notEqual(normalize('かぐ'), normalize('かく'))
  assert.deepEqual(forms('japones', '来る', 'Forma llana'), ['来る', '来ない', '来た', '来なかった'])
  assert.deepEqual(forms('japones', 'する', 'Forma llana'), ['する', 'しない', 'した', 'しなかった'])
  assert.ok(forms('japones', '泳ぐ', 'Forma て y aspecto').includes('泳いで'))
  assert.ok(forms('japones', '帰る', 'Forma て y aspecto').includes('帰って'))
  assert.ok(forms('japones', '勉強する', 'Forma cortés en ます').includes('勉強しました'))
  assert.ok(forms('japones', 'ある', 'Forma llana').includes('ない'))
  assert.ok(forms('japones', '愛する', 'Formas derivadas').includes('愛せる'))
})

test('Korean lookup respects levels of speech, irregular stems and single syllables', async () => {
  assert.ok(verbCount('coreano') > 2_500)
  assert.equal(searchVerbs('coreano', '먹었어요')[0]?.lemma, '먹다')
  assert.ok(searchVerbs('coreano', '들어요').some((item) => item.lemma === '듣다'))
  assert.equal(searchVerbs('coreano', '갈 거예요')[0]?.lemma, '가다')
  assert.equal(searchVerbs('coreano', '가지 마세요')[0]?.lemma, '가다')
  assert.equal(searchVerbs('coreano', '돼요')[0]?.lemma, '되다')
  const response = GET(new Request('https://example.com/api/conjugador?' + new URLSearchParams({ idioma: 'coreano', q: '와' })))
  assert.equal(response.status, 200)
  assert.ok((await response.json()).some((item: { lemma: string }) => item.lemma === '오다'))
  assert.ok(forms('coreano', '듣다', 'Presente').includes('듣습니다'))
  assert.ok(forms('coreano', '가다', 'Honorífico presente').includes('가세요'))
  assert.ok(forms('coreano', '예쁘다', 'Presente').includes('예뻐요'))
  assert.ok(forms('coreano', '말다', 'Forma de diccionario y formas nominales').includes('맒'))
  assert.ok(!getVerb('coreano', '예쁘다')?.groups.flatMap((group) => group.tables).some((table) => table.title === 'Imperativo'))
})

test('all language examples resolve by their displayed lemma and detail URL', () => {
  for (const language of Object.keys(LANGUAGES) as Language[]) {
    for (const lemma of LANGUAGES[language].examples) {
      assert.equal(searchVerbs(language, lemma)[0]?.lemma, lemma, language)
      assert.equal(getVerb(language, verbSlug(lemma))?.lemma, lemma, language)
    }
  }
})
