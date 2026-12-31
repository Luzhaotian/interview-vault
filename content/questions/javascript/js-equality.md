---
id: js-equality
title: == 和 === 有什么区别？
category: JavaScript
difficulty: easy
tags:
  - 相等
  - 类型转换
question: 请说明 == 和 === 的判断规则，以及为什么项目里通常优先用 ===。
answerFocus: === 要求类型和值都相同；== 会先做类型转换再比较。隐式转换容易写出难排查的结果，所以业务代码优先用 ===，只在明确需要宽松比较时再用 ==。
followUps:
  - question: Object.is 和 === 有什么不同？
    answer: 大多数情况一样。差别在于 Object.is 认为 NaN 等于 NaN，并且能区分 +0 和 -0。
  - question: null == undefined 为什么是 true？
    answer: 这是 == 的特殊规则：null 和 undefined 互相宽松相等，但它们和其他值比较时不会再做这种转换。
---

`===` 是严格相等：类型不同直接为 `false`，类型相同再比值。`NaN === NaN` 为 `false`，`+0 === -0` 为 `true`。

`==` 是宽松相等，常见转换包括：

- 数字和字符串比较时，把字符串转成数字
- 布尔值先转成数字
- `null == undefined` 为 `true`，它们和其它值宽松比较都是 `false`

面试时举一个反例就够：`'' == 0`、`false == '0'` 都是 `true`。这类结果很难靠直觉判断，所以默认用 `===`，需要比较对象内容时再自己写规则或用专门函数。
