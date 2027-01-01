---
id: ts-optional
title: 可选属性和可选参数怎么写？
category: TypeScript
hot: true
difficulty: easy
tags:
  - 可选
  - 基础
question: 请说明 TypeScript 里 `?` 用在属性和参数上分别表示什么。
answerFocus: `?` 表示这个属性或参数可以没有。读取可选属性时结果可能是 undefined，使用前要收窄。不要把可选和“值可以是 null”完全混为一谈。
followUps:
  - question: 可选属性写成 name?: string 后，能赋 null 吗？
    answer: 默认不能，除非类型写成 string | null。可选表示可以缺席，不自动等于 null。
  - question: 函数可选参数为什么通常放在后面？
    answer: 因为调用时按位置传参。必填参数放前面，调用方才不容易传错。
---

例子：

- `type User = { name: string; age?: number }` 表示 age 可以不出现
- `function greet(name: string, title?: string)` 表示 title 可以不传

使用可选值时，先判断再访问。开启严格选项后，TypeScript 会提醒你处理 `undefined`。

面试时把“可以没有”和“值是空”分开，能看出你真的写过类型。
