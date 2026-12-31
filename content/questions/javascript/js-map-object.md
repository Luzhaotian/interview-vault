---
id: js-map-object
title: Map 和普通对象有什么区别？
category: JavaScript
hot: true
difficulty: easy
tags:
  - Map
  - 对象
question: 什么时候该用 Map，而不是普通对象来存键值对？
answerFocus: Map 的键可以是任意类型，并且记住插入顺序；普通对象的键会被转成字符串，还可能撞上原型链上的键。频繁增删的字典更适合 Map。
followUps:
  - question: WeakMap 和 Map 有什么不同？
    answer: WeakMap 的键必须是对象，而且是弱引用，不能遍历。对象没被别处引用时，对应条目可以被回收。
  - question: 为什么说普通对象不适合当纯字典？
    answer: 对象会继承原型上的键，键也会被转成字符串。除非用 Object.create(null) 或仔细检查自有属性，否则容易读到意外字段。
---

普通对象适合描述有固定字段的记录。如果是动态字典，`Map` 更合适：

- 键可以是对象、函数、`NaN` 等任意值
- 有 `size`，增删查更直接
- 默认按插入顺序迭代
- 不会和原型链上的键混在一起

需要 JSON 序列化、或数据本身就是配置对象时，继续用普通对象更方便。
