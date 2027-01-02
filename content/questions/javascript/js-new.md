---
id: js-new
title: new 操作符做了什么？
category: JavaScript
hot: true
difficulty: medium
tags:
  - new
  - 原型
  - 手写题
question: 请说明 new 一个构造函数时发生了哪些步骤，手写 myNew，并解释构造函数显式 return 时的返回值规则。
answerFocus: new 会创建新对象，把它的原型连到构造函数的 prototype，用这个对象作为 this 执行构造函数。如果构造函数返回对象或函数，就用返回值；如果返回原始值或没有返回，就返回新创建的对象。class 构造函数必须用 new 调用。
followUps:
  - question: 不用 new 直接调用构造函数会怎样？
    answer: 普通函数会按普通调用处理，this 指向全局或 undefined，属性可能挂错地方，严格模式下还可能报错。class 构造函数不用 new 会直接抛 TypeError。
  - question: 为什么 myNew 里要用 Object.create？
    answer: Object.create(Ctor.prototype) 能一次完成“创建对象并接上原型”。然后再用这个对象作为 this 调用构造函数，就接近真正的 new。
  - question: 构造函数 return 一个数字，new 的结果是什么？
    answer: 仍返回新创建的实例。只有返回对象或函数时，才会覆盖默认实例。
---

`new Foo(a, b)` 可以拆成四步：

1. 创建一个新对象
2. 把新对象的原型指向 `Foo.prototype`
3. 用新对象作为 `this` 执行 `Foo(a, b)`
4. 如果 `Foo` 返回对象或函数，就返回该值；否则返回新对象

```js
function myNew(Ctor, ...args) {
  if (typeof Ctor !== 'function') {
    throw new TypeError('Ctor must be a function')
  }

  const obj = Object.create(Ctor.prototype)
  const result = Ctor.apply(obj, args)
  const isObject = result !== null && (typeof result === 'object' || typeof result === 'function')
  return isObject ? result : obj
}

function Person(name) {
  this.name = name
}
Person.prototype.say = function () {
  return this.name
}

const p = myNew(Person, 'Ada')
p.say() // 'Ada'
p instanceof Person // true
```

返回值规则：

```js
function A() {
  return { ok: true }
}
function B() {
  return 1
}
new A() // { ok: true }
new B() // B 的实例
```

`class` 把这套过程收进语法里：必须 `new`，默认严格模式，方法和继承仍走原型链。箭头函数没有 `[[Construct]]`，所以不能 `new`。
