---
id: vue-pinia
title: Pinia 解决什么问题？
category: Vue
difficulty: medium
tags:
  - Pinia
  - 状态管理
question: 什么时候需要 Pinia？它和把状态放在组件里、或用 provide/inject 有什么不同？
answerFocus: Pinia 用来管理跨页面、跨组件共享的状态，并提供清晰的 store、getter 和 action。局部状态仍应留在组件内，不必什么都放进全局 store。
followUps:
  - question: Pinia 和 Vuex 的主要差别是什么？
    answer: Pinia 去掉了 mutation，API 更简单，对 TypeScript 更友好，也天然支持组合式写法。它是 Vue 3 官方更推荐的状态库。
  - question: store 里的状态如何保持响应式？
    answer: state 本身是响应式对象，解构时要用 storeToRefs 才能保持引用。直接解构普通字段会丢掉响应式。
---

组件自己的开关、表单输入，放在组件内就够。多个路由都要读写的用户信息、题库筛选、权限，才适合进 Pinia。

Pinia 的特点：

- 每个 store 有明确的 state、getters、actions
- 对 TypeScript 更友好，没有 Vuex 那套 mutation 样板
- 可以配合组合式 API，在组件里按需取用

`provide` / `inject` 适合一层布局向下传依赖，不适合复杂共享状态。面试时强调：先判断状态的生命周期和共享范围，再决定放组件、组合函数还是 store。
