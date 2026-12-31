---
id: react-render
title: React 为什么会重新渲染？
category: React
hot: true
difficulty: medium
tags:
  - 渲染
  - 状态
question: 请说明 React 组件重新渲染的常见原因，以及如何避免无意义渲染。
answerFocus: 自身 state 变化、父组件渲染、context 变化都会触发重渲染。可以用状态下沉、memo、稳定引用和合理拆分来减少无效渲染。
followUps:
  - question: useMemo 和 useCallback 什么时候真的有用？
    answer: 计算很贵，或要把稳定引用传给 memo 子组件、作为 effect 依赖时才值得用。到处包一层通常没有收益。
  - question: React 19 的编译器会改变哪些优化习惯？
    answer: 它会推动大家少手写记忆化，更多关注组件纯度和数据流。性能优化从“到处包 Hook”转向“让编译器能看懂代码”。
---

常见触发原因：

- 组件自己的 `state` 或 `useReducer` 更新
- 父组件重新渲染，子组件默认也会跟着渲染
- 订阅的 Context 值变化

优化时先找真正的性能问题，再考虑：

- 把状态放到真正需要它的组件里
- 用 `memo` 挡住 props 没变的子树
- 避免每次渲染都创建新的对象、数组、函数
- 列表保持稳定 key

`useMemo` / `useCallback` 有成本，只有计算昂贵或要把稳定引用传给 memo 子组件时才值得用。
