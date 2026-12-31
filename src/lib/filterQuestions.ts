import type { Question, QuestionFilters } from '../content/types'

export function filterQuestions(questions: Question[], filters: QuestionFilters): Question[] {
  const query = filters.query?.trim().toLowerCase() ?? ''

  return questions.filter((question) => {
    if (filters.category && filters.category !== 'all' && question.category !== filters.category) {
      return false
    }
    if (
      filters.difficulty &&
      filters.difficulty !== 'all' &&
      question.difficulty !== filters.difficulty
    ) {
      return false
    }
    if (filters.tag && !question.tags.includes(filters.tag)) {
      return false
    }
    if (filters.hot && !question.hot) {
      return false
    }
    if (!query) {
      return true
    }

    const haystack = [
      question.title,
      question.question,
      question.answerFocus,
      question.answer,
      question.category,
      question.tags.join(' '),
      question.followUps.map((item) => `${item.question} ${item.answer}`).join(' '),
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(query)
  })
}
