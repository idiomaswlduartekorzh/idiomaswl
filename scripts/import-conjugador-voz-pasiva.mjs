// node scripts/import-conjugador-voz-pasiva.mjs <data.verb de Princeton WordNet 3.1>
import { readFile, writeFile } from 'node:fs/promises'

const source = process.argv[2]
if (!source) throw new Error('Indica data.verb de Princeton WordNet 3.1')

const original = await readFile(source, 'utf8')
const lines = original.split(/\r?\n/)
const notice = lines.slice(0, 29).map((line) => line.replace(/^\s*\d+\s/, '').trimEnd()).join('\n')
if (!notice.includes('WordNet 3.1 Copyright 2011 by Princeton University')) {
  throw new Error('Versión o licencia de WordNet no reconocida')
}

// Verb frames containing an explicit direct object, per wninput(5WN).
const withObject = new Set([5, 8, 9, 10, 11, 14, 15, 16, 17, 18, 19, 20, 21, 24, 25, 30, 31])
const transitive = new Set()
for (const line of lines) {
  if (!/^\d{8} /.test(line)) continue
  const fields = line.split('|', 1)[0].trimEnd().split(/\s+/)
  const wordCount = Number.parseInt(fields[3], 16)
  const lemmas = Array.from({ length: wordCount }, (_, i) => fields[4 + i * 2].toLowerCase().replaceAll('_', ' '))
  const pointerStart = 4 + 2 * wordCount
  const frameStart = pointerStart + 1 + 4 * Number(fields[pointerStart])
  const frameCount = Number(fields[frameStart])
  for (let i = 0; i < frameCount; i++) {
    const offset = frameStart + 1 + 3 * i
    if (!withObject.has(Number(fields[offset + 1]))) continue
    const wordIndex = Number.parseInt(fields[offset + 2], 16)
    if (wordIndex === 0) lemmas.forEach((lemma) => transitive.add(lemma))
    else transitive.add(lemmas[wordIndex - 1])
  }
}

const lemmas = [...transitive].filter((lemma) => /^[a-z]+(?:[- ][a-z]+)*$/.test(lemma)).sort()
if (lemmas.length < 4_000) throw new Error('La fuente de transitividad llegó incompleta')

const origin = 'https://wordnetcode.princeton.edu/wn3.1.dict.tar.gz'
await writeFile(new URL('../src/data/conjugador/ingles-transitivos.json', import.meta.url),
  JSON.stringify({ origin, notice, lemmas }) + '\n')
await writeFile(new URL('../public/conjugador-datos/wordnet-fuente.txt', import.meta.url),
  'Princeton WordNet 3.1 · data.verb\n' + origin + '\n\n' +
  'WeLearn extrajo únicamente los lemas con al menos un marco registrado con objeto directo.\n' +
  'https://wordnet.princeton.edu/documentation/wninput5wn\n\n' + notice + '\n')
console.log(lemmas.length + ' lemas con usos transitivos en WordNet.')
