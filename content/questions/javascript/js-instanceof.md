---
id: js-instanceof
title: instanceof 和 typeof 有什么区别？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 类型判断
  - instanceof
question: 请说明 typeof 和 instanceof 分别适合判断什么，以及 instanceof 的原理和失效场景。
answerFocus: typeof 返回类型字符串，适合原始值，但 null 会得到 object，数组也是 object。instanceof 检查构造函数的 prototype 是否在对象原型链上，适合判断实例关系。跨 iframe、改 prototype、原始值、以及 Symbol.hasInstance 都会影响结果。数组更推荐 Array.isArray。
followUps:
  - question: 如何手写 instanceof？
    answer: 从对象的原型开始沿链向上找，看是否遇到构造函数的 prototype。找到返回 true，走到 null 仍没有就返回 false。原始值直接返回 false。
  - question: 为什么跨窗口时 iframe 里的数组 instanceof Array 可能是 false？
    answer: 每个窗口有自己的全局对象和 Array.prototype。iframe 里的数组原型链连的是那个窗口的 Array.prototype，不是当前窗口的。跨环境判断数组用 Array.isArray。
  - question: Object.prototype.toString 适合什么时候用？
    answer: 需要区分 Null、Array、Date、RegExp、Arguments 这类内部类型时。它看的是内部 [[Class]] 或 Symbol.toStringTag，比 typeof 细。
---

`typeof` 看的是值的基本类别：

```js
typeof 1 // 'number'
typeof null // 'object'
typeof [] // 'object'
typeof function () {} // 'function'
```

它判断不了数组和普通对象，也分不清 `null`。

`instanceof` 看的是原型链：

```js
[] instanceof Array // true
[] instanceof Object // true
function myInstanceof(obj, Ctor) {
  if (obj === null || (typeof obj !== 'object' && typeof obj !== 'function')) {
    return false
  }
  let proto = Object.getPrototypeOf(obj)
  while (proto) {
    if (proto === Ctor.prototype) return true
    proto = Object.getPrototypeOf(proto)
  }
  return false
}
```

失效或易错场景：

- 原始值：`'a' instanceof String` 是 false，要用 `typeof` 或装箱后再看
- 改了 `Ctor.prototype`，旧实例可能突然不再匹配
- 跨 iframe / 跨 realm
- 构造函数实现了 `Symbol.hasInstance`，会走自定义逻辑

实际建议：

- 原始值：`typeof`
- 数组：`Array.isArray`
- 明确的类实例：`instanceof`
- 精细内置类型：`Object.prototype.toString.call(value)`
- 纯字典：`Object.getPrototypeOf(obj) === null`
