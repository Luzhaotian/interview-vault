---
id: js-optional-chaining
title: 可选链和空值合并解决什么问题？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 可选链
  - 空值合并
question: 请说明 ?. 和 ?? 的用途，以及它们和 || 的差别。
answerFocus: 可选链在中间值为 null 或 undefined 时短路返回 undefined。空值合并只在左侧是 null 或 undefined 时取右侧默认值，不会把 0、''、false 当成空。
followUps:
  - question: 为什么默认值不该总是用 ||？
    answer: || 会把 0、空字符串、false 都当成假值。用户合法输入 0 时，会被错误替换成默认值。
  - question: 可选链能用在赋值左边吗？
    answer: 不能。?. 只能出现在读取或调用位置，不能写成 obj?.prop = 1。
---

读取深层属性时，中间某一层可能不存在。以前要写一串 `&&`，现在可以用可选链：

```js
const city = user?.address?.city
```

需要默认值时，优先用 `??`：

```js
const count = input ?? 10
```

`||` 的问题是判断的是真假，不是“有没有值”。`0 ?? 10` 得到 0，而 `0 || 10` 会得到 10。接口字段、表单数字都更适合 `??`。
