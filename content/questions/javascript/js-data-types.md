---
id: js-data-types
title: JavaScript 有哪些数据类型？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 类型
  - 原始值
  - 引用
question: 请列出 JavaScript 的数据类型，说明原始值和引用值在赋值、比较、传参时的差异，以及常用的类型判断方法。
answerFocus: 原始类型有 Undefined、Null、Boolean、Number、BigInt、String、Symbol。对象、数组、函数属于 Object。原始值按值传递和比较，对象按引用。typeof 能区分大部分原始类型，但 null 会得到 object，数组也是 object。精确判断用 Array.isArray、Object.prototype.toString，或针对原始值直接 typeof。
followUps:
  - question: 为什么 0.1 + 0.2 不等于 0.3，这和类型有什么关系？
    answer: Number 是 IEEE 754 双精度浮点，很多十进制小数无法精确表示。这是 Number 类型的精度问题，不是算错运算符。金额场景要用整数分、字符串或专门的小数库。
  - question: Symbol 和 BigInt 分别解决什么问题？
    answer: Symbol 提供唯一且通常不可枚举的键，避免属性名冲突。BigInt 表示超出 Number 安全整数范围的整数，不能和 Number 直接混算。
  - question: 函数传对象时，改属性和重新赋值参数有什么不同？
    answer: 参数拿到的是引用的副本。改对象属性会影响外部；把参数重新赋成新对象，只改变局部变量，外部引用不变。
---

ES 规范里的类型可以分成两层：

原始类型：

- `undefined`
- `null`
- `boolean`
- `number`
- `bigint`
- `string`
- `symbol`

对象类型：普通对象、数组、函数、日期、正则、Map/Set 等，本质上都是 Object。函数是可调用对象。

```js
typeof 1 // 'number'
typeof 'a' // 'string'
typeof true // 'boolean'
typeof undefined // 'undefined'
typeof 1n // 'bigint'
typeof Symbol('id') // 'symbol'
typeof null // 'object'
typeof [] // 'object'
typeof function () {} // 'function'
```

原始值比较看内容，对象比较看是不是同一个引用：

```js
{ a: 1 } === { a: 1 } // false
const a = { n: 1 }
const b = a
b.n = 2
a.n // 2
```

更稳的类型判断：

```js
Array.isArray([])
Object.prototype.toString.call(null) // '[object Null]'
Object.prototype.toString.call([]) // '[object Array]'
Number.isNaN(NaN) // true，比全局 isNaN 更严格
```

面试时把“有哪些类型、typeof 的坑、原始值 vs 引用、怎么精确判断”四步讲完。浮点精度、Symbol、BigInt 作为追问展开即可。
