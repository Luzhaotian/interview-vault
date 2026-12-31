---
id: js-prototype
title: 原型和原型链是什么？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 原型
  - 继承
question: 请解释 prototype、__proto__ 和原型链，以及它们如何实现继承。
answerFocus: 每个函数都有 prototype，每个对象都通过原型指向另一个对象。读取属性时会沿着原型链向上查找。
followUps:
  - question: class 和原型继承是什么关系？
    answer: class 是原型继承的语法糖。实例方法仍放在 prototype 上，extends 也是在搭原型链。
  - question: Object.create(null) 有什么特点？
    answer: 它创建的对象没有原型，也就没有 toString、hasOwnProperty 这些默认方法。适合做纯字典，避免原型链上的键干扰。
---

可以分三层说：

- `prototype` 是函数的属性，用来给实例提供共享方法和属性
- 实例对象通过内部原型连接到构造函数的 `prototype`
- 查找属性时，先看自身，没有就沿着原型链向上，直到 `null`

```js
function Person(name) {
  this.name = name
}
Person.prototype.say = function () {
  return this.name
}

const p = new Person('Ada')
p.say() // 来自 Person.prototype
```

ES6 的 `class` 本质仍是原型继承的语法糖。`Object.create(null)` 创建的对象没有原型，适合做纯字典，避免原型上的属性干扰。
