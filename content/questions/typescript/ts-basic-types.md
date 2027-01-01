---
id: ts-basic-types
title: TypeScript 常用基础类型有哪些？
category: TypeScript
hot: true
difficulty: easy
tags:
  - 类型
  - 基础
question: 请说明 TypeScript 里常见基础类型，以及它们比 JavaScript 多解决了什么问题。
answerFocus: TypeScript 在 JavaScript 之上补了静态类型。string、number、boolean、数组、元组、枚举、any、unknown、void、never 是最常见的基础。类型能在编译期拦住一部分明显错误。
followUps:
  - question: TypeScript 类型运行时还在吗？
    answer: 不在。类型会在编译后擦除，运行时仍是 JavaScript。
  - question: 能推断出来的类型还要手写吗？
    answer: 简单赋值通常可以推断。函数参数、公共接口和复杂返回值更值得写清楚。
---

常见基础类型：

- `string`、`number`、`boolean`
- `string[]` 或 `Array<string>`
- 元组，例如 `[string, number]`
- `void`、`null`、`undefined`
- `any`、`unknown`、`never`

TypeScript 的价值是把一部分错误提前到写代码和编译阶段。它不能替代运行时校验，接口入参进来后仍要检查。
