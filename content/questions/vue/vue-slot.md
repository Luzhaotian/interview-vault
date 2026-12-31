---
id: vue-slot
title: Vue 插槽解决什么问题？
category: Vue
difficulty: medium
tags:
  - 插槽
  - 组件
question: 请说明默认插槽、具名插槽和作用域插槽的差异，以及它们分别适合什么场景。
answerFocus: 插槽让父组件把内容分发给子组件。默认插槽放主体，具名插槽区分多个区域，作用域插槽把子组件内部数据回传给父组件来决定怎么渲染。
followUps:
  - question: 作用域插槽和 props 回调有什么不同？
    answer: 两者都能让子组件把数据交给父组件决定如何渲染。插槽更适合“这块 UI 由父组件填”，回调更适合事件通知。
  - question: 具名插槽在 Vue 3 里怎么写？
    answer: 子组件用 <slot name="header">，父组件用 <template #header> 或 v-slot:header 传入内容。
---

插槽的价值是“结构由子组件定，内容由父组件填”。

- 默认插槽：卡片正文这类单一出口
- 具名插槽：头部、底部、操作区同时存在
- 作用域插槽：列表组件把 `item` 交给父组件，父组件决定每一行长什么样

Vue 3 里具名插槽常用：

```vue
<template #header>标题</template>
<template #default="{ item }">{{ item.name }}</template>
```

如果只是把数据传进去显示，props 就够了。需要父组件接管一块 UI 结构时，再用插槽。
