---
id: vue-composition
title: Composition API 比 Options API 好在哪？
category: Vue
hot: true
difficulty: medium
tags:
  - Composition API
question: 为什么 Vue 3 要引入 Composition API？它如何改善逻辑复用？
answerFocus: Composition API 按功能组织代码，而不是按 data、methods、computed 拆散。同一功能的状态和逻辑可以放在一起，并用 composable 复用。
followUps:
  - question: composable 和 mixin 有什么区别？
    answer: composable 来源清楚，变量从哪来一目了然；mixin 会把选项合并进组件，容易重名、来源难查。Vue 3 更推荐 composable。
  - question: script setup 做了哪些简化？
    answer: 顶层绑定会自动暴露给模板，不必再写 return；组件、指令也能直接用。它让 Composition API 的样板代码少很多。
---

Options API 在小组件里很直观，但功能一多，同一个逻辑会被拆到 `data`、`methods`、`watch` 各处，阅读和抽离都困难。

Composition API 允许把“搜索、分页、请求”这类功能收成一个 `useSearch()`。它比 mixin 更好，因为来源清晰，也不会有命名冲突和隐式注入。

`script setup` 进一步减少样板：顶层绑定自动暴露给模板，`defineProps`、`defineEmits` 也更直接。
