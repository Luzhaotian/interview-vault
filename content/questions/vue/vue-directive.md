---
id: vue-directive
title: 自定义指令适合做什么？
category: Vue
hot: true
difficulty: medium
tags:
  - 指令
  - DOM
question: 请说明 Vue 自定义指令的适用场景，以及它和组件的差别。
answerFocus: 自定义指令适合直接操作 DOM 的底层行为，比如聚焦、权限隐藏、滚动监听。能用组件表达的结构和逻辑，优先用组件。
followUps:
  - question: Vue 3 指令钩子有哪些常用的？
    answer: 常见的是 mounted、updated、unmounted。需要在绑定元素插入页面后做事时，用 mounted 最直接。
  - question: 为什么权限控制不一定要用指令？
    answer: 指令适合简单显隐。复杂权限如果还涉及路由、按钮状态和文案，放到组件或组合函数里更清楚。
---

指令是挂在元素上的底层钩子。比如输入框自动聚焦：

```ts
app.directive('focus', {
  mounted(el) {
    el.focus()
  },
})
```

适合：

- 操作原生 DOM
- 统一处理滚动、拖拽、点击外部关闭
- 很薄的展示控制

如果需求已经包含结构、状态和交互，做成组件通常更好维护。
