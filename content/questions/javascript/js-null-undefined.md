---
id: js-null-undefined
title: null 和 undefined 有什么区别？
category: JavaScript
hot: true
difficulty: easy
tags:
  - null
  - undefined
  - 基础
question: 请说明 null 和 undefined 的含义、常见出现场景，以及使用上要注意什么。
answerFocus: undefined 表示还没有赋值或缺少值。null 表示这里明确没有对象。两者都表示空，但语义不同。比较时优先用严格相等，避免和 0、空字符串混在一起。
followUps:
  - question: 函数没写 return，返回值是什么？
    answer: 返回 undefined。
  - question: JSON 里能直接表示 undefined 吗？
    answer: 不能。JSON.stringify 会忽略对象里的 undefined 字段，数组中的 undefined 会变成 null。
---

可以这样记：

- `undefined`：系统或变量还没给出值
- `null`：开发者主动放一个空值

常见场景：声明未赋值、对象没有这个属性、函数无返回，结果常常是 `undefined`。接口里“这个字段明确为空”更常用 `null`。

不要用 `==` 把它们和别的空值混在一起。需要同时判断时，可以用 `value == null`，它只匹配 `null` 和 `undefined`。
