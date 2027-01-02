---
id: js-this
title: this 的指向怎么判断？
category: JavaScript
hot: true
difficulty: medium
tags:
  - this
  - 调用方式
  - 箭头函数
question: 请说明普通函数和箭头函数里 this 的判断规则，并解释回调、事件处理和 class 方法里常见的 this 丢失。
answerFocus: 普通函数的 this 由调用方式决定，不由定义位置决定。判断顺序通常是：new 绑定、显式 call/apply/bind、隐式对象调用、默认绑定。箭头函数没有自己的 this，也不会被 new、call 改掉，它捕获定义时外层的 this。回调里丢失 this，是因为方法被取出来后变成了普通调用。
followUps:
  - question: 为什么把 obj.fn 赋给变量再调用，this 就不是 obj 了？
    answer: this 看的是调用那一刻怎么调。obj.fn() 是隐式绑定；把函数取出来变成 fn()，就变成默认绑定。非严格模式指向全局对象，严格模式是 undefined。
  - question: bind 之后还能再改 this 吗？
    answer: 不能改掉第一次 bind 固定的 this。之后再 call、apply 或 bind，参数还能传，this 仍是最初绑定的对象。如果 bind 的是箭头函数，绑定本身无效，this 仍看外层。
  - question: 浏览器事件监听里的 this 是什么？
    answer: 用普通函数作为 DOM0 或 addEventListener 回调时，this 通常指向绑定事件的元素。如果写成箭头函数，this 不再是元素，而是外层作用域的 this。需要元素时用 event.currentTarget 更稳。
---

判断普通函数的 `this`，只看**调用方式**，按优先级从高到低：

1. `new Fn()`：`this` 是新创建的实例
2. `fn.call(ctx)` / `apply` / `bind`：`this` 是显式传入的对象；`null`/`undefined` 在非严格模式会变成全局对象
3. `obj.fn()`：`this` 是点前面的 `obj`
4. 直接 `fn()`：非严格模式是全局对象，严格模式是 `undefined`

```js
const user = {
  name: 'Ada',
  say() {
    return this.name
  },
}

user.say() // 'Ada'
const say = user.say
say() // undefined 或报错，取决于是否严格模式
say.call(user) // 'Ada'
```

箭头函数不走这套规则。它没有自己的 `this`、`arguments`、`prototype`，也不能当构造函数。`this` 在定义时就沿用外层词法环境，所以：

```js
const user = {
  name: 'Ada',
  say: () => this.name,
}
```

对象字面量不会创建新的 `this`，箭头函数会拿到外层的 `this`，通常不是 `user`。需要对象方法时用普通函数或方法简写。

常见丢失场景：

- 把方法当回调传给 `setTimeout`、数组方法、事件系统
- React class 组件把 `this.handleClick` 直接传出去，没有 `bind` 或改成箭头函数
- 解构：`const { say } = user; say()`

处理办法：箭头函数包一层、`bind`、或改成不依赖 `this` 的闭包。面试时先讲规则，再当场改一段丢失 `this` 的代码，比只背四种绑定更有说服力。
