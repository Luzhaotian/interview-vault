---
id: vue-nexttick-diff
title: Vue 的 nextTick 和 Diff 分别解决什么问题？
category: Vue
difficulty: hard
tags:
  - nextTick
  - Diff
question: 请说明 Vue 为什么需要 nextTick，以及虚拟 DOM Diff 的大致过程。
answerFocus: 数据变更后 DOM 更新是异步批量的，nextTick 用来拿到更新后的 DOM。Diff 通过同层比较和 key 复用节点，减少真实 DOM 操作。
followUps:
  - question: 为什么列表渲染需要稳定的 key？
    answer: key 用来识别节点身份。稳定 key 能让 Vue 复用正确的 DOM 和组件状态，减少错位更新。
  - question: Vue 3 的静态提升做了什么？
    answer: 编译器把不会变的节点和属性提到渲染函数外面，重复渲染时直接复用，减少创建虚拟节点的开销。
---

修改响应式数据后，Vue 不会立刻改 DOM，而是把更新放进队列，等本轮同步代码结束后一起刷新。所以要在数据变化后读取新 DOM，需要 `nextTick`。

Diff 的目标是复用已有节点：

- 只比较同一层级，不跨层移动
- 标签或 key 不同，就卸载旧节点、创建新节点
- 列表通过 key 识别节点身份，减少错位复用

Vue 3 还会做静态提升和 PatchFlag，把不会变的节点提出去，更新时只比对真正动态的部分。
