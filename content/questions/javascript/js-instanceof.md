---
id: js-instanceof
title: instanceof 和 typeof 有什么区别？
category: JavaScript
hot: true
difficulty: easy
tags:
  - typeof
  - instanceof
question: 请说明 typeof 和 instanceof 分别适合判断什么，以及常见误判。
answerFocus: typeof 适合判断原始类型和 function；instanceof 沿原型链判断对象是不是某个构造函数的实例。null、数组和跨窗口对象都容易让人踩坑。
followUps:
  - question: 为什么 typeof null 是 object？
    answer: 这是历史遗留。判断 null 应直接写 value === null。
  - question: 如何更稳妥地判断数组？
    answer: 用 Array.isArray。instanceof Array 在跨 iframe 时可能失败，因为两边的 Array 不是同一个构造函数。
---

`typeof` 返回类型字符串，适合区分 `string`、`number`、`boolean`、`undefined`、`symbol`、`bigint` 和 `function`。它对对象很粗，数组、日期、`null` 都会得到 `object`。

`instanceof` 检查右边构造函数的 `prototype` 是否出现在左边对象的原型链上，适合判断类实例。

常见坑：

- `typeof null === 'object'`
- `typeof [] === 'object'`，数组要用 `Array.isArray`
- 原始值装箱前后结果不同，比如 `typeof 'a'` 是 string，但 `new String('a')` 是 object

面试时先说清两者分工，再补这几个误判。
