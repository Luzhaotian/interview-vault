import type { Question } from '../content/types'
import { pickDailyQuestion, shuffleQuestions } from './practice'

const questions: Question[] = [
  {
    id: 'a',
    title: 'A',
    category: '算法',
    difficulty: 'easy',
    tags: [],
    hot: false,
    question: 'A',
    answerFocus: 'A',
    answer: 'A',
    followUps: [],
  },
  {
    id: 'b',
    title: 'B',
    category: '算法',
    difficulty: 'medium',
    tags: [],
    hot: false,
    question: 'B',
    answerFocus: 'B',
    answer: 'B',
    followUps: [],
  },
  {
    id: 'c',
    title: 'C',
    category: '算法',
    difficulty: 'hard',
    tags: [],
    hot: true,
    question: 'C',
    answerFocus: 'C',
    answer: 'C',
    followUps: [],
  },
]

describe('practice helpers', () => {
  it('keeps daily question stable for the same date', () => {
    const first = pickDailyQuestion(questions, '2026-12-30')
    const second = pickDailyQuestion(questions, '2026-12-30')
    expect(first?.id).toBe(second?.id)
  })

  it('shuffles without dropping questions', () => {
    const shuffled = shuffleQuestions(questions, () => 0.3)
    expect(shuffled.map((item) => item.id).sort()).toEqual(['a', 'b', 'c'])
  })
})
