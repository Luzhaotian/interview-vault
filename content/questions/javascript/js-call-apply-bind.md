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
  - 手写题
question: 请说明 call、apply、bind 的差异，并手写 call 和 bind 的核心实现。
answerFocus: 三者都能指定普通函数的 this。call 和 apply 立刻执行，差别是参数列表还是类数组。bind 返回新函数，固定 this 和可选预设参数，稍后再调用。手写时要把函数临时挂到上下文对象上再调用，并处理原始值装箱、null/undefined 回退。bind 出来的函数如果被 new，this 应指向新实例。
followUps:
  - question: 箭头函数为什么用 call 改不了 this？
    answer: 箭头函数没有自己的 this，call/apply/bind 传入的 this 会被忽略，仍使用定义时外层的 this。手写 call 时如果目标是箭头函数，也不该指望能改指向。
  - question: bind 之后再用 call，this 听谁的？
    answer: 听第一次 bind 的。绑定函数内部已经把 this 固定住，后续 call 只能继续传参，改不掉绑定对象。
  - question: 为什么以前常用 Array.prototype.slice.call(arguments)？
    answer: arguments 是类数组，没有数组方法。把 slice 的 this 指到 arguments 上，就能得到真正的数组。现在更常用 Array.from 或剩余参数。
---

三个方法的差别：

- `fn.call(ctx, a, b)`：立刻执行，参数逐个传
- `fn.apply(ctx, [a, b])`：立刻执行，参数放数组或类数组
- `fn.bind(ctx, a)`：不执行，返回新函数；预设参数排在后面调用参数前面

手写 `call`：

```js
Function.prototype.myCall = function (context, ...args) {
  if (typeof this !== 'function') {
    throw new TypeError('myCall must be called on a function')
  }

  const ctx = context === null || context === undefined ? globalThis : Object(context)
  const key = Symbol('fn')
  ctx[key] = this
  const result = ctx[key](...args)
  delete ctx[key]
  return result
}
```

核心思路是：`this` 在 `obj.fn()` 这种调用里会指向 `obj`。所以把函数临时挂到目标对象上，再以方法形式调用。用 `Symbol` 避免覆盖已有属性。原始值要先 `Object()` 装箱，否则无法挂属性。

手写 `bind` 还要处理 `new`：

```js
Function.prototype.myBind = function (context, ...preset) {
  const fn = this
  function bound(...args) {
    const isNew = this instanceof bound
    return fn.apply(isNew ? this : context, [...preset, ...args])
  }
  bound.prototype = Object.create(fn.prototype)
  return bound
}
```

如果绑定函数被 `new`，应忽略原来绑定的 `this`，让构造调用生效。这也是面试里区分“会用”和“理解 new 优先级”的点。
