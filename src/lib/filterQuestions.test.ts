import type { Question } from '../content/types'
import { filterQuestions } from './filterQuestions'

const questions: Question[] = [
  {
    id: 'js-closure',
    title: '什么是闭包？',
    category: 'JavaScript',
    difficulty: 'easy',
    tags: ['闭包', '作用域'],
    hot: true,
    question: '什么是闭包？',
    answerFocus: '函数记住外部变量',
    answer: '闭包可以访问定义时的作用域。',
    followUps: [
      {
        question: '闭包会造成内存泄漏吗？',
        answer: '长期持有大对象才会让内存居高不下。',
      },
    ],
  },
  {
    id: 'vue-ref',
    title: 'ref 和 reactive 有什么区别？',
    category: 'Vue',
    difficulty: 'medium',
    tags: ['响应式'],
    hot: false,
    question: 'ref 和 reactive 有什么区别？',
    answerFocus: 'ref 适合基本类型',
    answer: 'reactive 只能代理对象。',
    followUps: [],
  },
]

describe('filterQuestions', () => {
  it('filters by category and difficulty', () => {
    expect(
      filterQuestions(questions, { category: 'Vue', difficulty: 'medium' }).map((item) => item.id),
    ).toEqual(['vue-ref'])
  })

  it('searches title, tags, and answer text', () => {
    expect(filterQuestions(questions, { query: '作用域' }).map((item) => item.id)).toEqual([
      'js-closure',
    ])
    expect(filterQuestions(questions, { query: 'reactive' }).map((item) => item.id)).toEqual([
      'vue-ref',
    ])
    expect(filterQuestions(questions, { query: '居高不下' }).map((item) => item.id)).toEqual([
      'js-closure',
    ])
  })

  it('filters high-frequency questions', () => {
    expect(filterQuestions(questions, { hot: true }).map((item) => item.id)).toEqual(['js-closure'])
  })
})
