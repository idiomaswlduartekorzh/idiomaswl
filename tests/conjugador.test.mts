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
