import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({
  resolve(specifier, context, nextResolve) {
    const resolved = specifier.startsWith('@/')
      ? new URL('../src/' + specifier.slice(2), import.meta.url).href
      : specifier
    try {
      return nextResolve(resolved, context)
    } catch (error) {
      if (error.code === 'ERR_UNSUPPORTED_DIR_IMPORT') return nextResolve(resolved + '/index.ts', context)
      if (error.code === 'ERR_MODULE_NOT_FOUND' && /^(?:\.\.?\/|file:)/.test(resolved) && !resolved.endsWith('.ts'))
        return nextResolve(resolved + '.ts', context)
      throw error
    }
  },
})

const { getVerb } = await import('../src/lib/conjugador/catalog.ts')
const { verbSlug } = await import('../src/lib/conjugador/shared.ts')
const { lessonParadigms } = await import('../src/data/grammar/verb-lesson-paradigms.ts')
const { verbLessonSlugs } = await import('../src/data/grammar/verb-lesson-topics.ts')
const { grammarRegistry } = await import('../src/data/grammar/registry.ts')
const { getTenseLessonGroup } = await import('../src/data/grammar/tense-lessons.ts')
const { getFrenchVerbStudy } = await import('../src/data/grammar/frances/verb-study.ts')
const { getGermanVerbStudy } = await import('../src/data/grammar/aleman/verb-study.ts')

const output = new URL('../src/data/grammar/verb-lesson-tables.json', import.meta.url)
const entries = new Map()
const generated = {}
const scope = {}
const routes = []

function getEntry(language, verb) {
  const key = language + '/' + verb
  if (!entries.has(key)) {
    const entry = getVerb(language, verbSlug(verb))
    assert.equal(entry?.lemma, verb, key)
    entries.set(key, entry)
  }
  return entries.get(key)
}

function getRows(entry, tense) {
  return entry.groups.flatMap(({ tables }) => tables)
    .find(({ title }) => title === tense)?.rows ?? []
}

function makeTable(language, spec, slug) {
  const { tense, verbs, rows: selected, endings = [], notes, highlight, transform, variantRows, caption = tense } = spec
  const models = verbs.map((verb) => getEntry(language, verb))
  const paradigms = models.map((entry) => {
    const rows = getRows(entry, tense)
    assert(rows.length, [language, slug, entry.lemma, tense].join('/'))
    return new Map(rows.map(({ label, forms }) => [label, forms]))
  })
  let labels = selected ?? [...new Set(paradigms.flatMap((table) => [...table.keys()]))]
  if (language === 'portugues') labels = labels.filter((label) => label !== 'vós')
  if (language === 'coreano' && !selected && slug !== 'nopimmal-hwache-b2') {
    labels = labels.filter((label) => label.startsWith('Cortés') || label.startsWith('Formal cortés'))
  }
  const firstColumn = ['japones', 'coreano'].includes(language) || selected ? 'Forma' : 'Sujeto'
  const headers = [language === 'ruso' && labels.includes('Masculino') ? 'Género y número' : firstColumn, ...verbs]
  const special = {}
  let body = labels.map((label) => {
    const forms = paradigms.map((table) => {
      const choices = table.get(label)
      return choices?.join(' / ') ?? '—'
    })
    assert(forms.some((form) => form !== '—'), [language, slug, tense, label].join('/'))
    return [label, ...forms]
  })
  if (variantRows) {
    assert.equal(labels.length, 1, 'Variant rows require a single form')
    const variants = paradigms.map((table) => table.get(labels[0]))
    assert(variants.every((forms) => forms?.length === variantRows.length), language + '/' + slug + ' variant count')
    body = variantRows.map((label, index) => [label, ...variants.map((forms) => forms[index])])
  }
  if (transform) {
    body = body.map(([subject]) => {
      const auxiliary = transform === 'did' ? 'did' : subject === 'he / she / it' ? 'does' : 'do'
      const exampleSubject = subject === 'he / she / it' ? 'she' : subject === 'you (plural)' ? 'you' : subject
      return [subject, ...verbs.map((verb) => slug.endsWith('questions')
        ? auxiliary[0].toUpperCase() + auxiliary.slice(1) + ' ' + exampleSubject + ' ' + verb + '?'
        : auxiliary + ' not ' + verb)]
    })
  }
  if (highlight) {
    for (const [index, verb] of verbs.entries()) {
      special[verb] = body.filter((row) => row[index + 1] !== '—' && row[index + 1] !== verb).map(([subject]) => subject)
    }
  }

  return {
    caption: transform ? (slug.endsWith('questions') ? 'Preguntas con el auxiliar' : 'Negación con do o does') : caption,
    rows: [headers, ...body],
    endings: [],
    ...(endings.length ? {
      columnEndings: Object.fromEntries(verbs.map((verb, index) => [
        verb, body.map((row) => [...endings].sort((a, b) => b.length - a.length)
          .find((ending) => row[index + 1] !== verb && row[index + 1].endsWith(ending)) ?? ''),
      ])),
    } : {}),
    ...(firstColumn === 'Forma' || headers[0] === 'Género y número' ? { rowLanguage: 'es' } : {}),
    columnNotes: notes ?? models.map(({ gloss }) => gloss ?? ''),
    ...(highlight ? { highlightedSubjects: special } : {}),
  }
}

for (const [language, levels] of Object.entries(grammarRegistry)) {
  const topics = Object.entries(levels).flatMap(([level, lessons]) => lessons.map((lesson) => ({ ...lesson, route: '/practica/' + language + '/' + level + '/gramatica/' + lesson.slug })))
  const slugs = verbLessonSlugs[language]
  const existing = new Set(topics.filter((topic) =>
    (language === 'frances' && (getFrenchVerbStudy(topic) || topic.seo.some(({ tables }) => tables?.some((table) => table.kind === 'conjugation'))))
    || (language === 'aleman' && getGermanVerbStudy(topic)),
  ).map(({ slug }) => slug))
  for (const slug of slugs) {
    assert(topics.some((topic) => topic.slug === slug), language + '/' + slug)
    assert(!existing.has(slug), 'A specialized table already covers ' + language + '/' + slug)
  }
  for (const topic of topics) {
    if (slugs.has(topic.slug)) {
      assert(topic.guide.table.length > 1, language + '/' + topic.slug + ' needs a reference table')
    }
    if (getTenseLessonGroup(language, topic.slug) >= 0) {
      assert(slugs.has(topic.slug) || existing.has(topic.slug), 'Missing tense lesson ' + language + '/' + topic.slug)
    }
  }
  const modeled = new Set()
  for (const { slugs: lessons, tables, explanation } of lessonParadigms[language] ?? []) {
    const keys = lessons.split(' ')
    const key = keys[0]
    const packed = { explanation, tables: tables.map((spec) => makeTable(language, spec, key)) }
    generated[language + '/' + key] = packed
    for (const slug of keys) {
      assert(slugs.has(slug) && !modeled.has(slug), language + '/' + slug + ' has an invalid or duplicate paradigm')
      modeled.add(slug)
      // Only the auxiliary tables with full-sentence forms differ by variant.
      if (slug !== key && tables.some(({ transform }) => transform)) {
        generated[language + '/' + slug] = { explanation, tables: tables.map((spec) => makeTable(language, spec, slug)) }
      }
    }
  }
  for (const { slug, route } of topics) {
    if (slugs.has(slug)) routes.push({ route, language, layout: modeled.has(slug) ? 'paradigms' : 'context' })
  }
  scope[language] = {
    new: topics.filter(({ slug }) => slugs.has(slug)).length,
    paradigms: topics.filter(({ slug }) => modeled.has(slug)).length,
    existing: topics.filter(({ slug }) => existing.has(slug)).length,
  }
}

const source = '{\n' + Object.entries(generated).map(([key, { explanation, tables }]) =>
  '  ' + JSON.stringify(key) + ': {\n    "explanation": ' + JSON.stringify(explanation)
    + ',\n    "tables": [\n' + tables.map((table) => '      ' + JSON.stringify(table)).join(',\n') + '\n    ]\n  }',
).join(',\n') + '\n}\n'
if (process.argv.includes('--check')) {
  assert.equal(readFileSync(output, 'utf8'), source, 'Regenerate the lesson tables from the conjugator')
} else {
  writeFileSync(output, source)
}
if (process.argv.includes('--routes')) console.log(JSON.stringify(routes))
else console.table(scope)
