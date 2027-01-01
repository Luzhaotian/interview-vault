export const CATEGORIES = [
  'JavaScript',
  'TypeScript',
  'Vue',
  'React',
  '浏览器与网络',
  '全站工程化',
  'Go',
  'Java',
  'Agent',
  '算法',
  '数据库',
  '真实面试题一',
] as const

export type Category = (typeof CATEGORIES)[number]

const CATEGORY_ALIASES: Record<string, Category> = {
  前端工程化: '全站工程化',
}

export function resolveCategory(value: string | null | undefined): Category | undefined {
  if (!value) return undefined
  if (CATEGORIES.includes(value as Category)) return value as Category
  return CATEGORY_ALIASES[value]
}

export type Difficulty = 'easy' | 'medium' | 'hard'
export type PracticeMark = 'known' | 'unknown'

export type FollowUp = {
  question: string
  answer: string
}

export type Question = {
  id: string
  title: string
  category: Category
  difficulty: Difficulty
  tags: string[]
  hot: boolean
  question: string
  answerFocus: string
  answer: string
  followUps: FollowUp[]
}

export type QuestionFilters = {
  category?: Category | 'all'
  difficulty?: Difficulty | 'all'
  tag?: string
  query?: string
  hot?: boolean
}

export type ProgressState = {
  favorites: string[]
  wrongIds: string[]
  marks: Record<string, PracticeMark>
  practicedIds: string[]
  lastPracticeAt?: string
}

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: '简单',
  medium: '中等',
  hard: '困难',
}
