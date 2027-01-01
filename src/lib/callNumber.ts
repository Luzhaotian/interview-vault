import { CATEGORIES, type Category, type Question } from '../content/types'
import { questions } from '../content/loadQuestions'

const categoryOrder = new Map(CATEGORIES.map((category, index) => [category, index]))

const PREFIX: Record<Category, string> = {
  JavaScript: 'JS',
  TypeScript: 'TS',
  Vue: 'VUE',
  React: 'REACT',
  浏览器与网络: 'WEB',
  全站工程化: 'SITE',
  Go: 'GO',
  Java: 'JAVA',
  Agent: 'AG',
  算法: 'ALGO',
  数据库: 'DB',
  真实面试题一: 'R1',
}

export function callNumber(question: Question): string {
  const shelf = questions.filter((item) => item.category === question.category)
  const index = shelf.findIndex((item) => item.id === question.id) + 1
  return `${PREFIX[question.category]}-${String(index).padStart(2, '0')}`
}

export function shelfCode(category: Category): string {
  return PREFIX[category]
}

export function sortByShelf(items: Question[]): Question[] {
  return [...items].sort((left, right) => {
    const categoryDelta =
      (categoryOrder.get(left.category) ?? 0) - (categoryOrder.get(right.category) ?? 0)
    return categoryDelta || left.id.localeCompare(right.id, 'zh-CN')
  })
}
