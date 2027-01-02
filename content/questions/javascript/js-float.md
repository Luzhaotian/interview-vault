---
id: js-float
title: 为什么 0.1 + 0.2 不等于 0.3？
category: JavaScript
hot: true
difficulty: easy
tags:
  - Number
  - 精度
question: 请解释 0.1 + 0.2 !== 0.3 的原因，并说明前端里比较小数和处理金额时该怎么做。
answerFocus: JavaScript 的 Number 是 IEEE 754 双精度浮点。0.1 和 0.2 转成二进制后是无限循环，存储时已经有舍入误差，相加结果是 0.30000000000000004。比较小数要用误差范围，金额计算应改用整数分、字符串小数或专门库，不要直接拿浮点结果做相等判断。
followUps:
  - question: 怎么判断两个小数是否足够接近？
    answer: 比较差的绝对值是否小于一个误差，比如 Math.abs(a - b) < Number.EPSILON。金额场景最好先转成整数再比，不要只依赖一个通用 epsilon。
  - question: Number.MAX_SAFE_INTEGER 是什么？
    answer: 它是 2^53 - 1。超过这个范围后，整数也不能保证每个值都能被 Number 精确表示。后端传来的长整型 id 更适合用字符串或 BigInt。
  - question: toFixed 能解决精度问题吗？
    answer: 它只是按指定位数格式化成字符串，内部仍可能有二进制误差，而且不同环境下舍入表现要小心。展示可以用它，计算正确性不能只靠它。
---

`Number` 用 64 位双精度保存：1 位符号、11 位指数、52 位尾数。很多十进制小数写成二进制是无限循环，只能近似存储。

```js
0.1 + 0.2 // 0.30000000000000004
0.1 + 0.2 === 0.3 // false
```

不是加法运算符坏了，而是两个近似值相加后，结果仍然不是精确的 0.3。

工程上常见做法：

```js
function nearlyEqual(a, b, epsilon = Number.EPSILON) {
  return Math.abs(a - b) < epsilon
}

function addMoney(a, b) {
  return (Math.round(a * 100) + Math.round(b * 100)) / 100
}
```

还要注意：

- 超过 `Number.MAX_SAFE_INTEGER` 的整数 id，JSON 里应使用字符串
- `parseInt('08')` 在现代环境按十进制，但仍应写明基数
- `NaN === NaN` 是 false，判断用 `Number.isNaN`
- `Object.is(+0, -0)` 是 false，`+0 === -0` 是 true

面试时讲清“二进制近似存储 + 舍入”，再给出比较和金额处理方案，就够完整。
