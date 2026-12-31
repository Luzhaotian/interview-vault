---
id: vue-communication
title: Vue 组件之间怎么通信？
category: Vue
hot: true
difficulty: medium
tags:
  - 组件通信
  - provide
  - Pinia
question: 请按父子、跨层级、全局状态分别说明 Vue 里常用的通信方式，以及怎么选。
answerFocus: 父子用 props 和 emits。跨层级用 provide/inject。多个页面共享的业务状态用 Pinia。不要用事件总线把所有通信都做成全局广播。
followUps:
  - question: provide/inject 为什么不适合当全局状态？
    answer: 它适合祖先向后代传递依赖，但来源分散后很难追踪谁改了值。跨页面、可调试的全局状态更适合 Pinia 这类显式 store。
  - question: 兄弟组件为什么不建议直接互调？
    answer: 兄弟之间没有稳定的父子契约，直接互调会把组件耦死。更常见的做法是状态提升到共同父级，或交给 store。
---

按距离选方式，比罗列 API 更清楚：

- 父子：父传 `props`，子通过 `emits` 通知父组件；需要双向时用 `v-model`
- 跨层级：祖先 `provide`，后代 `inject`，适合主题、表单上下文这类局部共享
- 全局业务状态：登录用户、购物车等用 Pinia
- 一次性协作：也可以把状态下沉到共同父组件，再分别传下去

`provide/inject` 没有统一的变更入口和调试工具，不适合当全局 store。事件总线缺少类型和来源追踪，中大型项目里优先用明确的 props、emits 或 Pinia。
