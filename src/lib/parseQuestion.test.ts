import { parseQuestionMarkdown } from './parseQuestion'

const sample = `---
id: js-closure
title: 什么是闭包？
category: JavaScript
difficulty: easy
tags:
  - 闭包
  - 作用域
question: 什么是闭包？请结合作用域链说明。
answerFocus: 闭包是函数和其词法环境的组合。
followUps:
  - 闭包会造成内存泄漏吗？
---

函数可以记住定义时的变量。
`

describe('parseQuestionMarkdown', () => {
  it('parses frontmatter and markdown answer', () => {
    const question = parseQuestionMarkdown(sample)

    expect(question).toMatchObject({
      id: 'js-closure',
      title: '什么是闭包？',
      category: 'JavaScript',
      difficulty: 'easy',
      tags: ['闭包', '作用域'],
      question: '什么是闭包？请结合作用域链说明。',
      answerFocus: '闭包是函数和其词法环境的组合。',
      followUps: ['闭包会造成内存泄漏吗？'],
      hot: false,
    })
    expect(question.answer).toContain('函数可以记住定义时的变量。')
  })

  it('parses the high-frequency flag', () => {
    const marked = sample.replace('difficulty: easy', 'difficulty: easy\nhot: true')
    expect(parseQuestionMarkdown(marked).hot).toBe(true)
  })

  it('rejects unknown categories', () => {
    const invalid = sample.replace('category: JavaScript', 'category: PHP')
    expect(() => parseQuestionMarkdown(invalid)).toThrow(/category/)
  })
})
