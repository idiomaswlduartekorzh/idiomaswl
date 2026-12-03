import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { validateReadingExercise } from '../scripts/lib/reading-content-validator.mjs'
import { readingAlternates, readingExerciseLocalePaths, readingExercisePath, readingHubLocalePaths } from '../src/lib/reading/routes.ts'

const fixture = JSON.parse(await readFile(new URL('../src/data/reading/exercises/en-a1-my-morning-at-the-cafe.json', import.meta.url), 'utf8'))
const koreanFixture = JSON.parse(await readFile(new URL('../src/data/reading/exercises/ko-a1-cafe-order.json', import.meta.url), 'utf8'))
const advancedPublished = JSON.parse(await readFile(new URL('../src/data/reading/exercises/en-b2-a-library-of-things.json', import.meta.url), 'utf8'))
const advancedDraft = structuredClone(advancedPublished)
advancedDraft.status = 'draft'
advancedDraft.seo.indexable = false
advancedDraft.review.languageReviewer = 'Pending'
advancedDraft.review.pedagogyReviewer = 'Pending'
advancedDraft.review.reviewedAt = null
advancedDraft.review.copyrightChecked = false
advancedDraft.review.cultureChecked = false
advancedDraft.review.languageDecision = 'pending'
advancedDraft.review.pedagogyDecision = 'pending'
advancedDraft.review.aiUseNote = 'AI-assisted draft pending human review.'
delete advancedDraft.review.reviewNotes
advancedDraft.leveling.independentAssessment.passed = false
advancedDraft.leveling.independentAssessment.assessor = 'Pending independent assessment'
advancedDraft.leveling.independentAssessment.assessedAt = null
advancedDraft.leveling.independentAssessment.notes = 'Draft pending independent level review.'
const batchFiles = (await readdir(new URL('../src/data/reading/exercises/', import.meta.url)))
  .filter((filename) => /^en-(a1|a2|b1)-.*\.json$/.test(filename))
  .sort()
const batchFixtures = await Promise.all(batchFiles.map(async (filename) =>
  JSON.parse(await readFile(new URL(`../src/data/reading/exercises/${filename}`, import.meta.url), 'utf8'))
))

test('the A1 pilot satisfies structural and leveling preflight checks', () => {
  assert.deepEqual(validateReadingExercise(fixture), [])
})

test('the owner-approved advanced reading passes its publication contract', () => {
  assert.equal(advancedPublished.status, 'published')
  assert.deepEqual(validateReadingExercise(advancedPublished), [])
})

test('advanced Reading links and locale metadata use the final English interface', () => {
  const hub = '/en/practice/english/b2/reading'
  const lesson = `${hub}/a-library-of-things`
  assert.equal(readingExercisePath('es', 'en', 'B2', advancedPublished.slug), lesson)
  assert.deepEqual(readingHubLocalePaths(['es', 'en'], 'en', 'B2'), [{ locale: 'en', path: hub }])
  const paths = readingExerciseLocalePaths(advancedPublished)
  assert.deepEqual(paths, [{ locale: 'en', path: lesson }])
  assert.deepEqual(readingAlternates(paths), { en: lesson, 'x-default': lesson })
})

test('beginner Reading still advertises the available tutor interfaces', () => {
  assert.deepEqual(readingHubLocalePaths(['es', 'en'], 'en', 'A1'), [
    { locale: 'es', path: '/practica/ingles/a1/lectura' },
    { locale: 'en', path: '/en/practice/english/a1/reading' },
  ])
  assert.deepEqual(readingHubLocalePaths(['es'], 'ko', 'A1'), [
    { locale: 'es', path: '/practica/coreano/a1/lectura' },
  ])
})

test('publication is blocked while requested human changes await final approval', () => {
  const published = structuredClone(advancedDraft)
  published.status = 'published'
  published.seo.indexable = true
  assert.match(validateReadingExercise(published).join('\n'), /approved language and pedagogy decisions/)
})

test('advanced drafts do not claim reviews or copyright and culture checks that have not happened', () => {
  assert.deepEqual(validateReadingExercise(advancedDraft), [])
  assert.equal(advancedDraft.review.reviewedAt, null)
  assert.equal(advancedDraft.leveling.independentAssessment.assessedAt, null)
  assert.equal(advancedDraft.review.copyrightChecked, false)
  assert.equal(advancedDraft.review.cultureChecked, false)

  const published = structuredClone(advancedDraft)
  published.status = 'published'
  published.seo.indexable = true
  const errors = validateReadingExercise(published).join('\n')
  assert.match(errors, /copyright and culture checks/)
  assert.match(errors, /actual review and assessment dates/)
})

test('punctuation-only answer options are rejected', () => {
  const invalid = structuredClone(advancedDraft)
  invalid.questions[0].options[1].text = ',,, '
  assert.match(validateReadingExercise(invalid).join('\n'), /option must contain a letter or number/)
})

test('publication still requires identified human reviewers after approval', () => {
  const published = structuredClone(advancedDraft)
  published.status = 'published'
  published.seo.indexable = true
  published.review.languageDecision = 'approved'
  published.review.pedagogyDecision = 'approved'
  published.review.languageReviewer = 'Pending human English review'
  assert.match(validateReadingExercise(published).join('\n'), /identified human reviewers/)
})

test('Korean content requires TOPIK and an explicit mapping disclaimer', () => {
  const korean = structuredClone(fixture)
  korean.id = 'ko-a1-test-fixture'
  korean.language = 'ko'
  korean.variant = 'ko-KR'
  delete korean.level.topik
  delete korean.level.mappingDisclaimer
  const errors = validateReadingExercise(korean).join('\n')
  assert.match(errors, /TOPIK/)
})

test('the Korean adapter fixture declares phrase-aware tokenization and readings', () => {
  assert.deepEqual(validateReadingExercise(koreanFixture), [])
  assert.equal(koreanFixture.scriptSupport.tokenizationMode, 'custom')
  assert.ok(koreanFixture.content.vocabulary.some((item) => item.surface.includes(' ')))
  assert.ok(koreanFixture.content.vocabulary.every((item) => item.reading))
})

test('Korean vocabulary must be present in the text and expose optional reading support', () => {
  const invalid = structuredClone(koreanFixture)
  invalid.content.vocabulary[0].surface = '없는 표현'
  delete invalid.content.vocabulary[1].reading
  const errors = validateReadingExercise(invalid).join('\n')
  assert.match(errors, /absent from target text/)
  assert.match(errors, /requires an optional-support reading/)
})

test('ordering answers must reference declared option IDs', () => {
  const invalid = structuredClone(fixture)
  const ordering = invalid.questions.find((question) => question.type === 'ordering')
  ordering.answer = ['unknown', 'reads', 'sandwich']
  assert.match(validateReadingExercise(invalid).join('\n'), /ordering answer/)
})

test('the complete English corpus passes content validation', () => {
  for (const exercise of batchFixtures) {
    assert.deepEqual(validateReadingExercise(exercise), [], exercise.id)
  }
})

test('English has ten published readings at each foundation level', () => {
  for (const level of ['A1', 'A2', 'B1']) {
    assert.equal(batchFixtures.filter((exercise) => exercise.level.cefr === level).length, 10)
  }

  assert.equal(batchFixtures.length, 30)
  assert.equal(new Set(batchFixtures.map((exercise) => exercise.id)).size, 30)
  assert.equal(new Set(batchFixtures.map((exercise) => exercise.slug)).size, 30)
  assert.ok(batchFixtures.every((exercise) => exercise.status === 'published'))
  assert.ok(batchFixtures.every((exercise) => exercise.seo.indexable === true))
  assert.ok(batchFixtures.every((exercise) => exercise.audio !== null))
  assert.ok(batchFixtures.every((exercise) => exercise.questions.length === 5))
  assert.ok(batchFixtures.every((exercise) => exercise.review.languageDecision === 'approved'))
  assert.ok(batchFixtures.every((exercise) => exercise.review.pedagogyDecision === 'approved'))
})

test('the English corpus forms one ordered thirty-episode series', () => {
  const episodes = batchFixtures.map((exercise) => exercise.series?.episode).sort((a, b) => a - b)
  assert.deepEqual(episodes, Array.from({ length: 30 }, (_, index) => index + 1))
  assert.ok(batchFixtures.every((exercise) => exercise.series?.totalEpisodes === 30))
})

test('question progression adds ordering sections as CEFR rises', () => {
  for (const level of ['A1', 'A2', 'B1']) {
    const readings = batchFixtures.filter((exercise) => exercise.level.cefr === level)
    const expectedOrderingSections = level === 'A1' ? 1 : level === 'A2' ? 2 : 3
    assert.ok(readings.every((exercise) => exercise.questions.filter((question) => question.type === 'ordering').length === expectedOrderingSections), level)
  }
})
