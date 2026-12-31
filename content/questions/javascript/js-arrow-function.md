---
id: js-arrow-function
title: 箭头函数和普通函数有什么区别？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 箭头函数
  - this
question: 请说明箭头函数和普通函数在 this、arguments、构造调用上的差别。
answerFocus: 箭头函数没有自己的 this、arguments 和 prototype，也不能当构造函数。它的 this 来自定义时的外层作用域。
followUps:
  - question: 箭头函数适合写对象方法吗？
    answer: 通常不适合。对象方法往往需要 this 指向调用它的对象，箭头函数会拿到外层 this，容易变成 undefined 或 window。
  - question: 为什么箭头函数不能 new？
    answer: 它没有 [[Construct]]，也没有 prototype。强行 new 会直接报错。
---

箭头函数是更短的函数写法，但语义和普通函数不同。

- `this`：箭头函数捕获定义时的外层 `this`，`call`、`apply`、`bind` 都改不了
- `arguments`：箭头函数没有自己的 `arguments`，需要时用剩余参数
- 构造调用：不能 `new`，也没有 `prototype`

适合回调、数组方法和需要保留外层 `this` 的场景。需要动态 `this` 的对象方法、构造函数，继续用普通函数。
