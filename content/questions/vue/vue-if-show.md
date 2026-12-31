---
id: vue-if-show
title: v-if 和 v-show 有什么区别？
category: Vue
difficulty: easy
tags:
  - 条件渲染
question: 请说明 v-if 和 v-show 的差异，以及什么时候该用哪个。
answerFocus: v-if 会真正创建或销毁节点，切换成本更高；v-show 只是切换 display，节点一直在。频繁开关用 v-show，条件很少成立或需要懒渲染时用 v-if。
followUps:
  - question: v-if 和 template 一起用时要注意什么？
    answer: template 本身不会渲染成真实节点，适合包一组元素做条件切换。不要指望在 template 上拿到 DOM ref。
  - question: 为什么不建议在同一节点上同时写 v-if 和 v-for？
    answer: Vue 3 里 v-if 优先级更高，可能拿不到当前循环变量；而且同时过滤和渲染会让意图不清楚。应先计算过滤后的列表，或把 v-if 放到内层。
---

`v-if` 是真正的条件渲染：条件为假时组件不会挂载，切回来会重新走创建过程。适合权限块、很少展示的面板。

`v-show` 始终渲染，只改 CSS `display`。适合 tab 切换、展开收起这类频繁操作。

补充两点：

- `v-if` 可以配合 `v-else-if` / `v-else`
- `v-show` 不支持 `template`，因为它要直接改元素样式

同一节点上优先不要同时写 `v-if` 和 `v-for`。Vue 3 里 `v-if` 优先级更高，容易拿到还没遍历出来的变量。
