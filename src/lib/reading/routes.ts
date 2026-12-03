import type { CefrLevel, ReadingExercise, ReadingLanguage, TutorLocale } from './types'

const LANGUAGE_SLUGS: Record<TutorLocale, Record<ReadingLanguage, string>> = {
  es: { en: 'ingles', fr: 'frances', it: 'italiano', de: 'aleman', ru: 'ruso', ja: 'japones', ko: 'coreano', pt: 'portugues' },
  en: { en: 'english', fr: 'french', it: 'italian', de: 'german', ru: 'russian', ja: 'japanese', ko: 'korean', pt: 'portuguese' },
}

export const LANGUAGE_NAMES: Record<TutorLocale, Record<ReadingLanguage, string>> = {
  es: { en: 'Inglés', fr: 'Francés', it: 'Italiano', de: 'Alemán', ru: 'Ruso', ja: 'Japonés', ko: 'Coreano', pt: 'Portugués brasileño' },
  en: { en: 'English', fr: 'French', it: 'Italian', de: 'German', ru: 'Russian', ja: 'Japanese', ko: 'Korean', pt: 'Brazilian Portuguese' },
}

export function readingHubPath(locale: TutorLocale, language: ReadingLanguage, level: CefrLevel) {
  const routeLocale = isAdvancedReadingLevel(level) ? 'en' : locale
  const languageSlug = LANGUAGE_SLUGS[routeLocale][language]
  const normalizedLevel = level.toLowerCase()
  // La interfaz publicada para B2–C2 vive en /en/practice. Las rutas antiguas
  // de /practica redirigen allí, incluso cuando el alumno navega en español.
  if (routeLocale === 'es') {
    return `/practica/${languageSlug}/${normalizedLevel}/lectura`
  }
  return `/en/practice/${languageSlug}/${normalizedLevel}/reading`
}

function isAdvancedReadingLevel(level: CefrLevel) {
  return level === 'B2' || level === 'C1' || level === 'C2'
}

export function readingExercisePath(locale: TutorLocale, language: ReadingLanguage, level: CefrLevel, slug: string) {
  return `${readingHubPath(locale, language, level)}/${slug}`
}

export function readingExerciseLocalePaths(
  exercise: Pick<ReadingExercise, 'language' | 'level' | 'slug' | 'tutorLocales'>
) {
  return readingHubLocalePaths(exercise.tutorLocales, exercise.language, exercise.level.cefr).map(({ locale, path }) => ({
    locale,
    path: `${path}/${exercise.slug}`,
  }))
}

export function readingHubLocalePaths(
  locales: readonly TutorLocale[],
  language: ReadingLanguage,
  level: CefrLevel
) {
  return [...new Set(locales)]
    .filter((locale) => locale === 'en' || !isAdvancedReadingLevel(level))
    .map((locale) => ({ locale, path: readingHubPath(locale, language, level) }))
}

export function readingAlternates(paths: ReadonlyArray<{ locale: TutorLocale; path: string }>) {
  const languages = Object.fromEntries(paths.map(({ locale, path }) => [locale, path]))
  const xDefault = languages.es ?? languages.en
  return xDefault ? { ...languages, 'x-default': xDefault } : languages
}

export function resolveLanguageSlug(locale: TutorLocale, slug: string): ReadingLanguage | null {
  const entry = Object.entries(LANGUAGE_SLUGS[locale]).find(([, localizedSlug]) => localizedSlug === slug)
  return (entry?.[0] as ReadingLanguage | undefined) ?? null
}

export function languageSlug(locale: TutorLocale, language: ReadingLanguage) {
  return LANGUAGE_SLUGS[locale][language]
}
