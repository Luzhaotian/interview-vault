---
id: js-proxy
title: Proxy 能做什么？
category: JavaScript
hot: true
difficulty: medium
tags:
  - Proxy
  - 元编程
question: 请说明 Proxy 的基本用法、常见 trap，以及它和 Object.defineProperty 的差异。Vue 3 响应式也可以作为例子。
answerFocus: Proxy 可以代理整个对象，拦截 get、set、deleteProperty、has、ownKeys、apply 等操作。它能监听到新增属性、删除和数组索引变化，这是 defineProperty 很难完整做到的。使用时通常配合 Reflect，保证默认行为和 this 正确。Proxy 有性能和兼容成本，不能代理已经被冻结或某些内置对象的内部槽。
followUps:
  - question: 为什么 trap 里常常要写 Reflect？
    answer: Reflect 提供和 trap 一一对应的默认操作。用它转发，能保留正确的 this、返回值和异常行为，避免自己重写时漏掉边界。
  - question: Proxy 能直接代理数组的 length 和索引吗？
    answer: 能。对数组的赋值、删除、push 等最终都会走到 set、deleteProperty 或相关 trap。这也是 Vue 3 能直接处理数组变化的原因之一。
  - question: Proxy 和 Object.defineProperty 在 Vue 里分别对应什么？
    answer: Vue 2 用 defineProperty 递归劫持已有属性，新增属性和部分数组操作要额外处理。Vue 3 用 Proxy 代理对象本身，拦截范围更完整，初始化也不必先遍历所有键。
---

`Proxy` 给目标对象包一层，拦截基本操作：

```js
const raw = { count: 1 }
const proxy = new Proxy(raw, {
  get(target, key, receiver) {
    console.log('get', key)
    return Reflect.get(target, key, receiver)
  },
  set(target, key, value, receiver) {
    console.log('set', key, value)
    return Reflect.set(target, key, value, receiver)
  },
})
```

常见 trap：

- `get` / `set`：读写
- `has`：`in` 操作
- `deleteProperty`：`delete`
- `ownKeys`：`Object.keys`、`for...in` 等
- `apply` / `construct`：函数调用和 `new`

和 `Object.defineProperty` 比：

- `defineProperty` 针对单个已有属性，新增属性要再定义一次
- `Proxy` 针对整个对象，新增、删除、原型链相关操作都能拦
- `defineProperty` 兼容更老的环境；`Proxy` 无法完美 polyfill

注意点：

- 代理后对象身份变了，`proxy !== raw`
- 某些内置对象依赖内部槽，直接代理可能出问题，这时要在 trap 里把 this 绑回原对象
- 深度代理要在 get 时再包一层，否则只能拦第一层
- 不要在 trap 里无节制做重计算，读写会被放大

面试可以主动落到 Vue 3：`reactive` 用 Proxy，`ref` 则是把基本类型包进对象，通过 `.value` 的 getter/setter 做依赖收集。
