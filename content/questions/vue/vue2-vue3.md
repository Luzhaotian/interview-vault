---
id: vue2-vue3
title: Vue 2 和 Vue 3 有哪些关键区别？
category: Vue
hot: true
difficulty: medium
tags:
  - Vue2
  - Vue3
  - Proxy
question: 请从响应式、API 风格、性能和生态几个方面对比 Vue 2 和 Vue 3。
answerFocus: Vue 2 用 Object.defineProperty，难监听新增属性和数组下标。Vue 3 用 Proxy，并推荐 Composition API。Vue 3 还带来 Fragment、Teleport、更好的 TypeScript 支持和更小的打包体积。
followUps:
  - question: 为什么 Vue 2 检测不到对象新增属性？
    answer: Vue 2 在初始化时用 defineProperty 递归劫持已有属性。后来新增的键没有 getter/setter，界面就不会自动更新，需要 Vue.set。
  - question: Options API 在 Vue 3 里还能用吗？
    answer: 能。Vue 3 仍然支持 Options API，Composition API 是增量能力，不是强制替换。老项目可以逐步迁移。
---

最常被问到的差异有这几条：

- 响应式：Vue 2 是 `Object.defineProperty`，初始化时递归劫持已有属性；Vue 3 是 `Proxy`，能监听新增、删除和数组变化
- 组织方式：Vue 2 以 Options API 为主；Vue 3 推荐 Composition API，逻辑可以按功能聚合
- 模板能力：Vue 3 支持多根节点、`Teleport`、`Suspense`
- 工程体验：Vue 3 的 TypeScript 支持和 Tree Shaking 更好，运行时也可以按需引入

Options API 在 Vue 3 里仍然可用，方便渐进迁移。面试时把“响应式实现”和“代码组织方式”分开讲，不要只背功能清单。
