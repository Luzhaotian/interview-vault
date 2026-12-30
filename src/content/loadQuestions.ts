import { parseQuestionMarkdown } from '../lib/parseQuestion'
import type { Question } from './types'

const modules = import.meta.glob('../../content/questions/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

export const questions: Question[] = Object.values(modules)
  .map((raw) => parseQuestionMarkdown(raw))
  .sort((left, right) => left.id.localeCompare(right.id, 'zh-CN'))

export function getQuestionById(id: string): Question | undefined {
  return questions.find((question) => question.id === id)
}
