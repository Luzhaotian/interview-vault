---
id: js-proxy
title: Proxy 能做什么？
category: JavaScript
hot: true
difficulty: medium
tags:
  - Proxy
  - 元编程
question: 请说明 Proxy 的基本用法，以及它和 Object.defineProperty 的差别。
answerFocus: Proxy 可以拦截对象的读取、赋值、删除、函数调用等操作。它能监听新增属性和数组变化，Vue 3 的响应式就建立在这上面。
followUps:
  - question: Proxy 为什么还要配合 Reflect？
    answer: Reflect 提供和拦截器对应的默认行为。在 trap 里用 Reflect 转发，能保持 this 和返回值语义，也减少自己重写默认操作时的遗漏。
  - question: Proxy 有什么性能或兼容性注意点？
    answer: 深层代理和频繁拦截会有开销；另外 Proxy 无法被完美 polyfill，老环境支持有限。
---

`Proxy` 用来给目标对象套一层拦截器：

```js
const proxy = new Proxy(target, {
  get(obj, key, receiver) {
    return Reflect.get(obj, key, receiver)
  },
  set(obj, key, value, receiver) {
    return Reflect.set(obj, key, value, receiver)
  },
})
```

和 `Object.defineProperty` 相比，它能监听新增、删除、`in`、函数调用和数组下标变化，不必在初始化时递归遍历所有已有键。常见用途包括响应式、校验、负索引和访问日志。
