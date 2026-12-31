---
id: vue-reactivity
title: Vue 3 响应式是怎么实现的？
category: Vue
hot: true
difficulty: medium
tags:
  - 响应式
  - Proxy
question: 请说明 Vue 3 如何通过 Proxy 实现响应式，以及依赖收集和触发更新的过程。
answerFocus: Vue 3 用 Proxy 代理对象。读取时 track 收集 effect，修改时 trigger 通知更新。ref 则通过 .value 的 getter/setter 做同样的事。
followUps:
  - question: 为什么 Vue 3 不再用 Object.defineProperty？
    answer: defineProperty 难以监听新增属性和数组下标变化，初始化时还要递归遍历。Proxy 可以代理整个对象，拦截更多操作。
  - question: reactive 解构后为什么会丢失响应式？
    answer: 解构拿到的是当时的普通值或普通引用，不再经过 Proxy 的 get。后续修改原对象时，解构出来的变量不会自动更新。
---

Vue 3 的响应式核心是：

1. `reactive` 用 `Proxy` 拦截 get / set / deleteProperty 等操作
2. 组件渲染或 `watchEffect` 执行时，读取到的属性会被 `track` 收集到依赖集合
3. 属性变化时 `trigger` 通知这些 effect 重新执行

`ref` 适合基本类型，因为它把值包在对象里，通过 `.value` 访问。`reactive` 适合对象，但解构或展开后会拿到普通值，响应式会断。

相比 Vue 2 的 `Object.defineProperty`，Proxy 可以监听到新增属性、删除属性和数组索引变化，也不需要一开始递归遍历所有字段。
