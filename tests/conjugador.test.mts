import assert from 'node:assert/strict'
import test from 'node:test'
import { GET } from '../src/app/api/conjugador/route.ts'
import { getVerb, searchVerbs, verbCount } from '../src/lib/conjugador/catalog.ts'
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
