---
id: react-lifting-state
title: 什么是状态提升？
category: React
hot: true
difficulty: easy
tags:
  - 状态提升
  - 组件通信
question: 请说明什么时候要把状态提升到共同父组件。
answerFocus: 多个组件要共享同一份会变化的数据时，把状态放到最近的共同父组件，再通过 props 下发，用回调通知更新。
followUps:
  - question: 状态提升和 Context 怎么选？
    answer: 只有两三个相邻组件共享时，提升更直接。层级很深、很多节点都要读同一份数据时，再考虑 Context。
  - question: 所有状态都该提升到顶层吗？
    answer: 不该。只服务于单个组件的输入值、展开状态，留在本地更简单。
---

如果两个兄弟组件都要显示并修改同一个值，各自保存一份就会不同步。这时把状态放到它们的父组件：

- 父组件持有 state
- 子组件通过 props 读取
- 子组件通过回调请求更新

这就是状态提升。它让数据只有一个来源。等共享范围继续扩大，再考虑 Context 或状态库。
