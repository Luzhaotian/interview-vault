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
  - question: 闭包会造成内存泄漏吗？
    answer: 闭包本身不是泄漏，长期持有不再需要的大对象才会让内存居高不下。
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
      followUps: [
        {
          question: '闭包会造成内存泄漏吗？',
          answer: '闭包本身不是泄漏，长期持有不再需要的大对象才会让内存居高不下。',
        },
      ],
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

  it('rejects follow-ups without answers', () => {
    const invalid = sample.replace(
      '    answer: 闭包本身不是泄漏，长期持有不再需要的大对象才会让内存居高不下。\n',
      '',
    )
    expect(() => parseQuestionMarkdown(invalid)).toThrow(/follow-up/)
  })

  it('parses multiline follow-up answers', () => {
    const multiline = sample.replace(
      '    answer: 闭包本身不是泄漏，长期持有不再需要的大对象才会让内存居高不下。',
      `    answer: 闭包本身不是泄漏。
      如果内部函数一直被引用，它抓住的外部变量也无法回收。
      长期挂着大对象，内存才会降不下来。`,
    )

    expect(parseQuestionMarkdown(multiline).followUps[0]?.answer).toBe(
      '闭包本身不是泄漏。 如果内部函数一直被引用，它抓住的外部变量也无法回收。 长期挂着大对象，内存才会降不下来。',
    )
  })

  it('parses follow-up answers that start on the next indented line', () => {
    const multiline = sample.replace(
      '    answer: 闭包本身不是泄漏，长期持有不再需要的大对象才会让内存居高不下。',
      `    answer:
      闭包本身不是泄漏。
      如果内部函数一直被引用，它抓住的外部变量也无法回收。`,
    )

    expect(parseQuestionMarkdown(multiline).followUps[0]?.answer).toBe(
      '闭包本身不是泄漏。 如果内部函数一直被引用，它抓住的外部变量也无法回收。',
    )
  })
})
