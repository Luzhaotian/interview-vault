---
id: js-inherit
title: JavaScript 有哪些常见继承方式？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 继承
  - 原型
question: 请比较原型链继承、借用构造函数、组合继承、寄生组合继承和 class extends，并说明各自缺点。
answerFocus: 原型链继承能共享方法，但引用属性会被实例共享，也不能向父构造传参。借用构造函数能传参、属性独立，但方法无法复用。组合继承把两者合起来，但会调用两次父构造。寄生组合继承只让子原型接到父原型上，避免多余实例属性。class extends 本质上就是这套模型的语法糖，还要处理 super。
followUps:
  - question: 为什么组合继承会调用两次父构造函数？
    answer: 一次是 Child 里 Parent.call(this)，一次是 Child.prototype = new Parent()。第二次会把父实例属性挂到子原型上，这是多余的。
  - question: 寄生组合继承怎么写？
    answer: 用 Parent.call 继承实例属性，再用 Object.create(Parent.prototype) 作为 Child.prototype，并修正 constructor。这样子原型上不会多出一份父实例属性。
  - question: class 继承时为什么要在使用 this 前调用 super？
    answer: 子类实例的 this 要由父类构造过程初始化。super 之前访问 this 会报错。这是 class 相对旧写法更严格的地方。
---

旧面试常按演进讲。

1. 原型链继承：`Child.prototype = new Parent()`  
   问题：引用属性共享，不能传参。

2. 借用构造函数：`Parent.call(this, ...)`  
   问题：方法都在构造函数里，无法复用。

3. 组合继承：构造函数借父构造，原型再 `new Parent()`  
   问题：父构造执行两次。

4. 寄生组合继承：

```js
function Parent(name) {
  this.name = name
  this.tags = []
}
Parent.prototype.say = function () {
  return this.name
}

function Child(name, age) {
  Parent.call(this, name)
  this.age = age
}
Child.prototype = Object.create(Parent.prototype)
Child.prototype.constructor = Child
```

5. class：

```js
class Parent {
  constructor(name) {
    this.name = name
  }
  say() {
    return this.name
  }
}

class Child extends Parent {
  constructor(name, age) {
    super(name)
    this.age = age
  }
}
```

`extends` 会接好实例原型链，也会让子类构造函数的原型指向父类构造函数，所以静态方法也能继承。

面试时不必把五种都默写完，但要能讲清“为什么组合继承还不够，寄生组合解决了什么，class 对应哪一步”。
