---
id: js-prototype
title: 原型和原型链是什么？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 原型
  - 原型链
  - 继承
question: 请解释 prototype、[[Prototype]]、__proto__ 和原型链，并说明属性查找、instanceof 和 class 继承分别如何依赖它们。
answerFocus: 函数有 prototype，用来给实例提供共享方法和属性。每个对象内部都有 [[Prototype]]，指向另一个对象或 null。读取属性时先看自身，没有就沿原型链向上找。instanceof 检查构造函数的 prototype 是否出现在实例的原型链上。class 是这套原型模型的语法糖，不是另一套对象系统。
followUps:
  - question: __proto__ 和 prototype 有什么区别？
    answer: prototype 是函数才有的属性，new 出来的实例会把它当成自己的原型。__proto__ 是访问对象内部 [[Prototype]] 的旧写法，现在更推荐 Object.getPrototypeOf 和 Object.setPrototypeOf。实例通常没有 prototype，除非它本身是函数。
  - question: Object.create(null) 有什么特点？
    answer: 它创建的对象原型是 null，没有 toString、hasOwnProperty 这些默认方法。适合做纯字典，避免原型链上的键干扰。判断自身属性时要用 Object.hasOwn 或 Object.prototype.hasOwnProperty.call。
  - question: 为什么实例方法要放在 prototype 上，而不是写在构造函数里？
    answer: 写在构造函数里，每个实例都会复制一份函数。放在 prototype 上，所有实例共享同一份方法，内存更省，也方便统一扩展。
---

先把三个容易混的词分开：

- `Fn.prototype`：函数的显式属性，给实例当原型用
- 对象的 `[[Prototype]]`：对象内部指针，指向它的原型
- `__proto__`：历史上暴露这个内部指针的访问器，新代码优先用 `Object.getPrototypeOf`

```js
function Person(name) {
  this.name = name
}
Person.prototype.say = function () {
  return this.name
}

const p = new Person('Ada')
Object.getPrototypeOf(p) === Person.prototype // true
p.say() // 'Ada'
p.toString() // 来自 Object.prototype
```

属性读取规则：自身没有，就沿原型链向上，直到 `null`。赋值默认写在自身，除非原型上有 setter。`hasOwnProperty` / `Object.hasOwn` 只看自身。

`instanceof` 的本质是：

```js
function myInstanceof(obj, Ctor) {
  let proto = Object.getPrototypeOf(obj)
  while (proto) {
    if (proto === Ctor.prototype) return true
    proto = Object.getPrototypeOf(proto)
  }
  return false
}
```

所以改 `Ctor.prototype`、或对象原型被换掉，结果都会变。原始值直接 `instanceof` 为 false。

`class` 里，实例方法进 `prototype`，静态方法挂在构造函数自己身上，`extends` 同时接好实例原型链和构造函数原型链。面试如果追问继承，要能从“原型链查找”讲到“为什么组合继承要调用两次父构造，以及寄生组合 / class 如何避免”。

`Object.create(proto)` 可以不经过构造函数，直接指定原型。这是理解原型链的另一条路。
