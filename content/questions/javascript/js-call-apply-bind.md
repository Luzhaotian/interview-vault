---
id: js-call-apply-bind
title: call、apply、bind 有什么区别？
category: JavaScript
hot: true
difficulty: medium
tags:
  - this
  - call
  - bind
question: 请说明 call、apply、bind 分别做什么，参数形式有何不同，以及各自适合什么场景。
answerFocus: 三者都能指定函数的 this。call 和 apply 会立刻执行，区别是参数列表还是数组。bind 返回一个绑定了 this 和可选预设参数的新函数，稍后再调用。
followUps:
  - question: bind 之后还能再用 call 改 this 吗？
    answer: 不能改掉 bind 已经固定的 this。call 或 apply 仍可传参，但 this 会保持 bind 时的那个值。
  - question: 箭头函数为什么用 call 改不了 this？
    answer: 箭头函数没有自己的 this，它捕获定义时外层的 this。call、apply、bind 都改变不了这个词法绑定。
---

这三个方法都用来指定函数的 `this`，差别在调用时机和参数写法：

- `fn.call(ctx, a, b)`：立刻执行，参数逐个传入
- `fn.apply(ctx, [a, b])`：立刻执行，参数放在数组里
- `fn.bind(ctx, a)`：不执行，返回新函数；之后调用时 `this` 固定为 `ctx`，预设参数会排在前面

常见场景：

- 借用数组方法：`Array.prototype.slice.call(arguments)`
- 把对象方法当回调时用 `bind` 固定 `this`
- 需要延后执行、又要带上部分参数时用 `bind`

已经 `bind` 过的函数，再 `call` 通常改不了 `this`。箭头函数没有自己的 `this`，`call` / `apply` / `bind` 改不了它的指向。
