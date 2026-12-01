// node --no-warnings --experimental-loader ./tests/ts-paths-loader.mjs scripts/build-conjugador-indices.mjs [--check]
// Ejecutar después de editar los catálogos o las formas de búsqueda.
import { readFile, writeFile } from 'node:fs/promises'
import { gzipSync, gunzipSync } from 'node:zlib'
import { englishLemmas, englishSearchForms } from '../src/lib/conjugador/english.ts'
import { frenchLemmas, frenchSearchForms } from '../src/lib/conjugador/french.ts'
import { germanLemmas, germanSearchForms } from '../src/lib/conjugador/german.ts'
import { portugueseLemmas, portugueseSearchForms } from '../src/lib/conjugador/portuguese.ts'
import { italianLemmas, italianSearchForms } from '../src/lib/conjugador/italian.ts'
import { russianLemmas, russianSearchForms } from '../src/lib/conjugador/russian.ts'
import { japaneseLemmas, japaneseSearchForms } from '../src/lib/conjugador/japanese.ts'
import { koreanLemmas, koreanSearchForms } from '../src/lib/conjugador/korean.ts'
import { normalizeSearchTerm } from '../src/lib/conjugador/shared.ts'

for (const [language, lemmas, forms] of [
  ['ingles', englishLemmas(), englishSearchForms],
  ['frances', frenchLemmas(), frenchSearchForms],
  ['aleman', germanLemmas(), germanSearchForms],
  ['portugues', portugueseLemmas(), portugueseSearchForms],
  ['italiano', italianLemmas(), italianSearchForms],
  ['ruso', russianLemmas(), russianSearchForms],
  ['japones', japaneseLemmas(), japaneseSearchForms],
  ['coreano', koreanLemmas(), koreanSearchForms],
]) {
  const index = new Map()
  for (const [id, lemma] of lemmas.entries()) {
    for (const key of new Set([lemma, ...new Set(forms(lemma))].map((value) => normalizeSearchTerm(language, value)))) {
      const matches = index.get(key)
      if (matches) matches.push(id)
      else index.set(key, [id])
    }
  }
  const rows = [...index].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
    .map(([key, ids]) => key + '\t' + ids.join(','))
  const text = Buffer.from(rows.join('\n') + '\n')
  const content = gzipSync(text)
  const output = new URL('../src/data/conjugador/' + language + '-formas.tsv.gz', import.meta.url)
  if (process.argv.includes('--check')) {
    if (!gunzipSync(await readFile(output)).equals(text)) throw new Error('Índice desactualizado: ' + language)
  } else {
    await writeFile(output, content)
  }
  console.log(language + ': ' + lemmas.length + ' verbos, ' + index.size + ' formas indexadas, ' + content.length + ' bytes comprimidos')
}
