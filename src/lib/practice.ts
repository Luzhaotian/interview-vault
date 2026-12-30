import type { Question } from '../content/types'

export function shuffleQuestions(
  questions: Question[],
  random: () => number = Math.random,
): Question[] {
  const next = [...questions]
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[next[index], next[swapIndex]] = [next[swapIndex], next[index]]
  }
  return next
}

export function pickDailyQuestion(questions: Question[], dateKey: string): Question | undefined {
  if (questions.length === 0) return undefined

  let hash = 0
  for (const char of dateKey) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  }

  return questions[hash % questions.length]
}

export function todayKey(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
