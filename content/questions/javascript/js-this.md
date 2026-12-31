---
id: js-this
title: this 的指向怎么判断？
category: JavaScript
hot: true
difficulty: easy
tags:
  - this
  - 调用方式
question: 请说明普通函数和箭头函数里 this 的区别，以及常见的改变 this 的方式。
answerFocus: 普通函数的 this 由调用方式决定：直接调用、对象方法、new、call/apply/bind。箭头函数没有自己的 this，会捕获定义时外层的 this。
followUps:
  - question: 为什么回调里经常丢失 this？
    answer: 普通函数的 this 由调用方式决定。方法被当作回调传递后，不再以对象方法的形式调用，this 就不再指向原对象。
  - question: bind 之后还能再改 this 吗？
    answer: 不能。bind 返回的新函数已经固定 this，之后再用 call、apply 或再次 bind，都改不掉第一次绑定的对象。
---

判断普通函数的 `this`，先看它怎么被调用：

- 直接调用：非严格模式是全局对象，严格模式是 `undefined`
- `obj.fn()`：`this` 是 `obj`
- `new Fn()`：`this` 是新创建的实例
- `fn.call(ctx)` / `apply` / `bind`：`this` 是传入的对象

箭头函数不绑定自己的 `this`，会沿用定义时所在作用域的 `this`，所以也不能当构造函数。

面试时可以举一个丢失 `this` 的例子：把对象方法赋给变量再调用，或者把方法当回调传出去。解决办法是箭头函数、`bind`，或改成闭包保存外层变量。
