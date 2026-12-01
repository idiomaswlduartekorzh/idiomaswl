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

const { grammarRegistry } = await import('../src/data/grammar/registry.ts')
const { getTenseLessonGroup } = await import('../src/data/grammar/tense-lessons.ts')
const { getTenseEditorial, tenseEditorial, tenseSources } = await import('../src/data/grammar/tense-editorial/index.ts')
const { verbLessonSlugs } = await import('../src/data/grammar/verb-lesson-topics.ts')
const { generateGrammarMetadata } = await import('../src/lib/grammar-metadata.ts')

const rows = []
const titles = new Set()
let themes = 0
for (const [language, levels] of Object.entries(grammarRegistry)) {
  const topics = Object.values(levels).flat()
  const assigned = new Set()
  const entries = tenseEditorial[language]
  assert(entries?.length >= 8, 'Missing editorial coverage for ' + language)
  assert.equal(new URL(tenseSources[language][1]).protocol, 'https:')
  themes += entries.length

  for (const [term, slugs, answer, formation, contrast, example, translation] of entries) {
    assert([term, answer, formation, contrast].every(text => text.trim()), 'Incomplete explanation for ' + term)
    assert(example && translation, 'Missing bilingual example for ' + term)

    for (const slug of slugs.split(' ')) {
      assert(!assigned.has(slug), 'Repeated slug: ' + language + '/' + slug)
      assert(topics.some((topic) => topic.slug === slug), 'Unknown slug: ' + language + '/' + slug)
      assert(language === 'aleman' || language === 'frances' || verbLessonSlugs[language].has(slug), 'Lesson is missing its visual section: ' + language + '/' + slug)
      assigned.add(slug)
    }
  }

  for (const [level, lessons] of Object.entries(levels)) {
    for (const topic of lessons) {
      const { slug } = topic
      const explanation = getTenseEditorial(language, slug)
      const route = '/practica/' + language + '/' + level + '/gramatica/' + slug
      if (getTenseLessonGroup(language, slug) >= 0) assert(explanation, 'Missing explanation: ' + route)
      if (!explanation) continue
      const metadata = generateGrammarMetadata(topic, language, level)
      assert(metadata.title.length <= 60 && metadata.title.length >= 16, 'Title length: ' + route)
      assert(!titles.has(metadata.title), 'Duplicate title: ' + metadata.title)
      assert(metadata.description.length <= 155 && metadata.description.length >= 60, 'Description length: ' + route)
      assert.equal(metadata.alternates.canonical, 'https://www.idiomaswl.com' + route)
      titles.add(metadata.title)
      rows.push({ route, language, term: explanation[0], title: metadata.title, description: metadata.description, answer: explanation[2] })
    }
  }
}

if (process.argv.includes('--routes')) console.log(JSON.stringify(rows))
else console.log(`${rows.length} tense lessons in 8 languages · ${themes} original explanations · coverage, titles and canonicals verified`)
