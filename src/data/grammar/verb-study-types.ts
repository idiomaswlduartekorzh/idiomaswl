import type { GrammarTopic } from './types'

export type VerbExample = readonly [label: string, form: string, explanation: string]

export type VerbPlate = {
  title: string
  kind?: 'sequence' | 'timeline' | 'choice'
  connector?: '+'
  examples: readonly VerbExample[]
  note?: string
}

export type VerbLessonTable = NonNullable<GrammarTopic['seo'][number]['tables']>[number]

export type VerbStudy = {
  plates: VerbPlate[]
  tables: VerbLessonTable[]
  links?: Array<{ level: string; slug: string; title: string }>
}

export type VerbStudyLanguage = 'aleman' | 'frances'
