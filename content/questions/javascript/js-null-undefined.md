---
id: js-null-undefined
title: null 和 undefined 有什么区别？
category: JavaScript
difficulty: easy
tags:
  - null
  - undefined
  - 基础
question: 请说明 null 和 undefined 的语义、常见出现场景、类型判断，以及和 JSON、相等比较一起用时要注意什么。
answerFocus: undefined 表示还没有给出值，常见于未赋值变量、缺失属性、无 return 的函数。null 表示这里明确没有对象，通常是开发者主动放的空值。typeof null 是 'object'，这是历史 bug。JSON.stringify 会丢掉对象里的 undefined，数组里的 undefined 会变成 null。需要同时判断两者时用 value == null。
followUps:
  - question: 函数没写 return，返回值是什么？
    answer: 返回 undefined。只写 return 不带值，结果也是 undefined。
  - question: JSON 里能直接表示 undefined 吗？
    answer: 不能。对象里的 undefined 字段会被忽略，数组中的 undefined 会变成 null。接口约定空值时更常用 null。
  - question: 为什么 typeof null 是 object？
    answer: 早期实现里值用类型标签区分，null 的标签和对象一样，这是保留下来的语言 bug。判断 null 应直接用 value === null。
---

可以这样记：

- `undefined`：系统或变量还没给出值
- `null`：开发者主动表示“这里没有对象”

常见得到 `undefined` 的情况：声明未赋值、对象没有这个属性、函数无返回、解构默认值没生效前。接口里“这个字段明确为空”更常用 `null`。

判断时注意：

```js
typeof undefined // 'undefined'
typeof null // 'object'
null === undefined // false
null == undefined // true
value == null // 只匹配 null 和 undefined
```

不要用 `==` 把它们和 `0`、`''`、`false` 混在一起。`Number(null)` 是 `0`，`Number(undefined)` 是 `NaN`，这也是旧代码里容易算错的地方。

项目约定建议写清楚：可选字段缺失用 `undefined` 或不传，明确清空用 `null`，避免两种空值在同一接口里混用。
