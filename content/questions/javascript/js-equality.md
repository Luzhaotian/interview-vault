---
id: js-equality
title: == 和 === 有什么区别？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 相等
  - 类型转换
question: 请说明 == 和 === 的比较规则，举出常见隐式转换陷阱，并说明 Object.is 和 SameValueZero 用在哪里。
answerFocus: === 先要求类型相同，再比较值，NaN 不等于自身，+0 等于 -0。== 会先做类型转换再比较，规则多且容易踩坑，比如 [] == false、'' == 0。项目里默认用 ===。Object.is 能区分 NaN 和正负零。Set、Map 的键比较接近 SameValueZero，认为 NaN 等于 NaN。
followUps:
  - question: [] == ![] 为什么是 true？
    answer: ![] 先变成 false，再变成 0。[] == 0 时，空数组会先 ToPrimitive 成空字符串，再转成 0，所以最后是 0 == 0。这是 == 转换规则叠在一起的结果，不是业务上真的相等。
  - question: null == undefined 为什么是 true？
    answer: 规范规定这两个值用 == 比较时相等，并且它们不会再和其它值走这套宽松相等。null == 0 是 false。同时判断两者时可以用 value == null。
  - question: 什么时候必须用 Object.is？
    answer: 需要区分 NaN，或区分 +0 和 -0 时。比如实现 SameValue 语义、某些数学计算和底层比较。日常业务相等判断仍优先 ===。
---

`===` 的规则相对清楚：类型不同直接 false；类型相同再比值。例外是 `NaN !== NaN`，以及 `+0 === -0`。

`==` 会转换类型，常见规则包括：

- `null == undefined` 为 true
- 数字和字符串比较时，字符串转数字
- 布尔值先转成数字，所以 `true == 1`，`false == 0`
- 对象和原始值比较时，对象先 `ToPrimitive`

```js
'' == 0 // true
'0' == 0 // true
false == '0' // true
[] == false // true
[] == ![] // true
null == 0 // false
```

这些结果很难靠直觉记住，所以业务代码默认 `===`。唯一常见例外是 `value == null`，用来同时排除 `null` 和 `undefined`。

三种相等：

- `===`：严格相等
- `Object.is`：SameValue，`Object.is(NaN, NaN)` 为 true，`Object.is(+0, -0)` 为 false
- SameValueZero：类似 Object.is，但认为 +0 等于 -0；`Set`、`Map`、`includes` 用这套

面试时不要陷入背完整转换表，重点是：知道 `==` 会转换、能解释一两个经典坑、项目里为什么坚持 `===`。
