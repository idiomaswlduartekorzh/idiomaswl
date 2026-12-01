// node scripts/import-conjugador-ingles.mjs <directorio agid-2016.01.19>
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const source = process.argv[2]
if (!source) throw new Error('Indica el directorio agid-2016.01.19')

const original = await readFile(join(source, 'infl.txt'), 'utf8')
const readme = await readFile(join(source, 'README'), 'utf8')
const copyrightStart = readme.indexOf('The final product is under')
if (!readme.includes('Version 2016.01.19') || copyrightStart < 0) throw new Error('Versión o licencia AGID no reconocida')

function parseForms(column) {
  return [...new Set(column.split(', ').flatMap((candidate) => {
    // Deja fuera las formas dudosas y las variantes marcadas como arcaicas u oscuras.
    const [, form] = /^([a-z]+)(?: [01](?:\.\d+)?)?(?: \{[^}]*\})?$/.exec(candidate) ?? []
    return form ? [form] : []
  }))]
}

const rows = new Map()
for (const line of original.split(/\r?\n/)) {
  const [, lemma, raw] = /^([a-z]+) V: (.+)$/.exec(line) ?? []
  if (!lemma) continue
  const columns = raw.split(' | ').map(parseForms)
  if ((columns.length !== 3 && columns.length !== 4) || columns.some((column) => !column.length)) continue
  const [past, participle, progressive, third] = columns.length === 4
    ? columns : [columns[0], ...columns]
  rows.set(lemma, [third, past, participle, progressive].map((forms) => forms.join(' / ')))
}
if (rows.size < 8_000) throw new Error('La fuente de inglés no alcanzó la cobertura esperada')

const destination = new URL('../public/conjugador-datos/', import.meta.url)
const resource = {
  name: 'Automatically Generated Inflection Database (AGID) 2016.01.19',
  provider: 'https://wordlist.aspell.net/other/',
  change: 'WeLearn seleccionó flexiones verbales con categoría confirmada y variantes de nivel 0 o 1.',
  copyright: 'Copyright 2000-2016 by Kevin Atkinson; véanse también los avisos de Princeton University y J Ross Beresford.',
  notices: readme.slice(copyrightStart).trim(),
}
const entries = [...rows].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
const records = entries.map(([lemma, forms]) => JSON.stringify(lemma) + ':' + JSON.stringify(forms))
await writeFile(
  new URL('ingles.json', destination),
  '{"source":' + JSON.stringify(resource) + ',"paradigms":{\n' + records.join(',\n') + '\n}}\n',
)
await writeFile(
  new URL('agid-fuente.txt', destination),
  resource.name + '\n' + resource.provider + '\n' + resource.change + '\n\n' + resource.copyright + '\n\n' + resource.notices.replace(/[ \t]+$/gm, '') + '\n',
)
console.log(entries.length + ' paradigmas de AGID seleccionados.')

const phrasesUrl = new URL('../public/herramientas/vocabulario/ingles/phrasal-verbs/data/ecosystem.json', import.meta.url)
const bank = JSON.parse(await readFile(phrasesUrl, 'utf8'))
const phrases = new Map()
for (const { term, meaning_es, base_verb } of [...bank.occurrences, ...bank.family_occurrences, ...bank.particle_occurrences]) {
  if (!term.startsWith(base_verb + ' ') || !rows.has(base_verb)) throw new Error('Verbo base de un phrasal verb sin paradigma: ' + term)
  if (!phrases.has(term)) phrases.set(term, meaning_es)
}
const phrasals = [...phrases].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
await writeFile(new URL('../src/data/conjugador/phrasal-verbs.json', import.meta.url),
  '{\n' + phrasals.map(([lemma, gloss]) => '  ' + JSON.stringify(lemma) + ': ' + JSON.stringify(gloss)).join(',\n') + '\n}\n')
console.log(phrasals.length + ' phrasal verbs del banco de WeLearn.')
