---
id: react-context
title: Context 适合解决什么问题？
category: React
difficulty: medium
tags:
  - Context
question: 请说明 Context 的适用场景，以及它为什么不能完全替代专门的状态库。
answerFocus: Context 用来跨层级传递主题、登录用户、语言这类相对稳定的数据，避免一层层 props。它的值一变，消费组件都会重新渲染，不适合高频变化的复杂全局状态。
followUps:
  - question: 怎么减少 Context 引起的无效渲染？
    answer: 把 Context 拆细，只让真正依赖变化值的组件订阅；稳定 provider 的 value，必要时再配合 memo。
  - question: 为什么要把 state 和 dispatch 拆成两个 Context？
    answer: dispatch 通常不变，只消费动作的组件不必因为 state 更新而重渲染。拆开后订阅范围更精确。
---

当很多深层组件都要读同一份数据时，Context 比逐层传 props 更干净。常见例子是主题、当前用户、路由信息。

它的限制也很明确：

- Provider 的 value 变化后，所有消费组件都会更新
- 不适合鼠标位置、输入中间态这类高频状态
- 缺少中间件、时间旅行这些状态库能力

实践上可以把不常变的数据和更新函数拆开，或者把 Context 只当作依赖注入，真正的复杂状态交给更细粒度的 store。局部状态仍应留在组件内部。
