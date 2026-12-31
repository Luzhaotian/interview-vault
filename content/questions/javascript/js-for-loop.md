---
id: js-for-loop
title: for...in 和 for...of 有什么区别？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 遍历
  - 迭代器
question: 请说明 for...in 和 for...of 分别遍历什么，以及遍历数组时该怎么选。
answerFocus: for...in 遍历可枚举属性名，还会扫到原型链上的键。for...of 遍历可迭代对象的值，适合数组、字符串、Map、Set。
followUps:
  - question: 为什么不建议用 for...in 遍历数组？
    answer: 它拿到的是下标字符串，还可能遍历到额外可枚举属性，顺序也不如按下标或 for...of 直观。
  - question: 普通对象为什么不能直接 for...of？
    answer: 普通对象默认不是可迭代对象。要遍历它的键或值，可用 Object.keys、Object.entries，或先转成数组。
---

两者看起来像，遍历目标不同：

- `for...in`：拿到的是键，适合检查对象有哪些可枚举属性
- `for...of`：拿到的是值，要求对象实现了迭代器

遍历数组、字符串、Map、Set 时用 `for...of`。遍历普通对象时，更常见的是 `Object.keys` 或 `Object.entries`，避免把原型上的键也卷进来。

如果用了 `for...in`，通常还要配合 `Object.hasOwn` 过滤自有属性。
