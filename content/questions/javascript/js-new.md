---
id: js-new
title: new 操作符做了什么？
category: JavaScript
difficulty: medium
tags:
  - new
  - 原型
question: 请说明 new 一个构造函数时发生了哪些步骤，以及构造函数显式 return 对象会怎样。
answerFocus: new 会创建新对象、把原型连到构造函数的 prototype、用这个对象作为 this 执行构造函数。如果构造函数返回对象，就用返回值；否则返回新创建的对象。
followUps:
  - question: 不用 new 直接调用构造函数会怎样？
    answer: 普通函数里的 this 会指向全局或 undefined，属性可能挂到错误对象上，严格模式下还可能直接报错。class 构造函数不用 new 调用会抛错。
  - question: class 里的 constructor 和普通构造函数有什么不同？
    answer: class 必须用 new 调用，默认处于严格模式，并且方法和继承走原型链。它是更清晰的语法，不是另一套对象模型。
---

可以把 `new Foo()` 理解成这几步：

1. 创建一个新对象
2. 把它的原型指向 `Foo.prototype`
3. 用这个对象作为 `this` 调用 `Foo`
4. 如果 `Foo` 返回对象，就返回该对象；否则返回新对象

```js
function myNew(Ctor, ...args) {
  const obj = Object.create(Ctor.prototype)
  const result = Ctor.apply(obj, args)
  return result !== null && (typeof result === 'object' || typeof result === 'function')
    ? result
    : obj
}
```

如果构造函数返回的是数字、字符串这类原始值，`new` 仍会忽略它。ES6 class 不能当作普通函数调用，必须配合 `new`。
