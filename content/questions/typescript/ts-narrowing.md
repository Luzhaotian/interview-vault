---
id: ts-narrowing
title: TypeScript 怎么做类型收窄？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 类型收窄
  - 类型守卫
question: 请说明常见的类型收窄方式，以及它们各自适合什么场景。
answerFocus: 收窄是把宽类型缩小成更具体的类型。常用 typeof、instanceof、in、判别联合和自定义类型守卫。
followUps:
  - question: typeof null 为什么是 object？
    answer: 这是 JavaScript 的历史行为。判断 null 应直接写 value === null，不要指望 typeof。
  - question: 自定义守卫的返回值为什么要写成 value is Type？
    answer: 这是类型谓词。函数返回 true 时，编译器会在后续分支把参数收窄成 Type。
---

常见收窄方式：

- `typeof`：区分 string、number、boolean、function 等原始类型
- `instanceof`：判断类实例
- `in`：看对象是否有某个属性
- 可辨识联合：用共同的字面量字段区分分支
- 自定义守卫：`function isUser(value: unknown): value is User`

收窄之后才能安全访问该分支的独有属性和方法。守卫写错时，编译器仍会相信你，运行时却可能出错。
