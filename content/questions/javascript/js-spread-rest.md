---
id: js-spread-rest
title: 展开运算符和剩余参数是什么？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 展开运算符
  - 剩余参数
  - 基础
question: 请说明 `...` 在展开和收集两种用法里分别做什么，以及浅拷贝时要注意什么。
answerFocus: 展开运算符把数组或对象拆开，剩余参数把多余实参收成数组。用它拷贝对象或数组时只做浅拷贝，嵌套对象仍然共享引用。
followUps:
  - question: `{ ...obj }` 能深拷贝吗？
    answer: 不能。它只复制第一层属性。里面的对象、数组仍指向原来的引用。
  - question: 剩余参数和 arguments 有什么差别？
    answer: 剩余参数是真正的数组，可以调用数组方法。arguments 是类数组，而且箭头函数没有自己的 arguments。
---

`...` 有两种常见方向：

- **展开**：把一组值拆开，例如 `Math.max(...nums)`、`[...list, 4]`、`{ ...user, age: 18 }`
- **收集**：把多余参数收起来，例如 `function sum(...nums)`

拷贝时要记住它是浅拷贝：

```js
const next = { ...user }
next.profile.name = '新名字'
```

如果 `profile` 是对象，原对象里的名字也会一起变。需要独立修改嵌套数据时，要再拷一层，或使用结构化克隆。

面试时把“展开”和“收集”分开讲，再补一句浅拷贝陷阱，答案就比较完整。
