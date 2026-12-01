export interface ClockTime {
  hour: number
  minute: number
}

export interface ClockExample extends ClockTime {
  digital: string
  spoken: string
  meaning: string
  sentence?: string
  pronunciation?: string
  note: string
  hourHint: string
  minuteHint: string
}

export interface ClockConversation {
  title: string
  image: string
  alt: string
  setting: string
  exchanges: Array<{
    time: string
    question: string
    questionEs: string
    questionReading?: string
    answerReading?: string
    answer: string
    answerEs: string
  }>
}

export interface ClockTip {
  cue: string
  example: string
  explanation: string
  comparison?: Array<ClockTime & { digital: string; spoken: string }>
}

export interface ChoiceItem {
  scene: string
  lines: [string, string][]
  clock?: ClockTime
  options: string[]
  answer: string
  explain: string
}

export interface Blank {
  clockLanguage?: string
  options?: string[]
  answer: string
  accepted?: string[]
  explain: string
}

export interface DualItem {
  scene: string
  lines: [string, string][]
  clock?: ClockTime
  blanks: Blank[]
}

export interface WriteItem {
  clockLanguage?: string
  scene: string
  prompt: string
  answer: string
  accepted?: string[]
  explain: string
  clock?: ClockTime
  strict?: boolean
}

export type LevelType = 'choice' | 'dual' | 'guidedText' | 'freeText' | 'write'

interface LevelBase {
  id: string
  title: string
  tag: string
  intro: string
}

export interface ChoiceLevel extends LevelBase {
  type: 'choice'
  items: ChoiceItem[]
}

export interface DualLevel extends LevelBase {
  type: 'dual'
  items: DualItem[]
}

export interface GuidedTextLevel extends LevelBase {
  type: 'guidedText'
  scene: string
  text: string
  blanks: Blank[]
}

export interface FreeTextLevel extends LevelBase {
  type: 'freeText'
  scene: string
  text: string
  blanks: Blank[]
}

export interface WriteLevel extends LevelBase {
  type: 'write'
  items: WriteItem[]
}

export type Level = ChoiceLevel | DualLevel | GuidedTextLevel | FreeTextLevel | WriteLevel

type NamedGrammarTable = { caption: string; rows: string[][] }

export type GrammarConjugationTable = NamedGrammarTable & {
  kind: 'conjugation'
  endings: readonly string[]
  columnEndings?: Partial<Record<string, readonly string[]>>
  anchor?: string
  intro?: string
  columnNotes?: readonly string[]
  highlightedSubjects?: Partial<Record<string, readonly string[]>>
}

export interface GrammarTopic {
  slug: string
  order: string
  color: string
  category: string
  level: string
  title: string
  shortTitle: string
  metaTitle: string
  description: string
  lead: string
  outcomes: string[]
  guide: {
    goal: string
    model: string
    formula: string
    decisions: string[]
    table: [string, string, string][]
    mistakes: string[]
    clockTips?: ClockTip[]
  }
  seo: Array<{
    heading: string
    paragraphs: string[]
    table?: string[][]
    tables?: Array<(NamedGrammarTable & { kind?: never }) | GrammarConjugationTable>
    examples?: string[][]
    clockReading?: boolean
    clockConversations?: ClockConversation[]
  }>
  visual: {
    mode: string
    teacherLens: string
    graphicPrompt: string
    scene: [string, string][]
    clocks?: ClockExample[]
    learnerModes: string[]
    practiceVerbs?: string[]
    reviewFocus?: string[]
  }
  practice: {
    levels: Level[]
  }
}
