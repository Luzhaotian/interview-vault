---
id: js-arrow-function
title: 箭头函数和普通函数有什么区别？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 箭头函数
  - this
question: 请从 this、arguments、构造调用、prototype 和方法定义几个方面比较箭头函数和普通函数。
answerFocus: 箭头函数没有自己的 this、arguments、super、new.target，也不能当构造函数，没有 prototype。this 在定义时沿用外层词法环境，call/apply/bind 改不了。对象方法和需要动态 this 的场景应使用普通函数；回调里想保留外层 this 时适合箭头函数。
followUps:
  - question: 箭头函数能当构造函数吗？
    answer: 不能。对箭头函数使用 new 会抛 TypeError。它也没有 prototype，无法作为传统构造函数给实例挂共享方法。
  - question: 对象字面量里的方法为什么不建议写成箭头函数？
    answer: 对象字面量不会创建新的 this。箭头函数会拿到外层 this，通常不是这个对象本身。方法简写或普通函数才能让 obj.fn() 的 this 指向 obj。
  - question: 箭头函数里怎么拿到调用参数？
    answer: 它没有 arguments，要用剩余参数 (...args)。如果确实需要 arguments，只能改回普通函数。
---

箭头函数不是普通函数的简写那么简单，它改掉了函数的几项能力。

| 能力         | 普通函数       | 箭头函数          |
| ------------ | -------------- | ----------------- |
| this         | 由调用方式决定 | 捕获外层词法 this |
| arguments    | 有             | 没有              |
| new          | 可以           | 不可以            |
| prototype    | 有             | 没有              |
| 作为对象方法 | 常用           | 通常不合适        |

```js
const user = {
  name: 'Ada',
  say() {
    const inner = () => this.name
    return inner()
  },
}
user.say() // 'Ada'
```

这里箭头函数没有自己的 `this`，所以能读到 `say` 方法里的 `this`。如果 `say` 本身写成箭头函数，`this` 就不是 `user`。

适合箭头函数的场景：

- 数组方法回调
- 定时器和 Promise 回调里保留外层 this
- 简短的纯函数

不适合的场景：

- 对象方法、DOM 事件里需要 `this` 指向元素
- 构造函数
- 需要 `arguments` 或 `prototype` 的老代码

面试时举一个“回调丢失 this，改成箭头函数后恢复”的例子，再补一句“所以对象方法不要盲目改成箭头函数”，就比较完整。
