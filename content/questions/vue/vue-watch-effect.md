---
id: vue-watch-effect
title: watch 和 watchEffect 怎么选？
category: Vue
hot: true
difficulty: medium
tags:
  - watch
  - watchEffect
question: 请说明 watch 和 watchEffect 的差别，以及各自适合什么场景。
answerFocus: watch 显式指定依赖，能拿到新旧值，默认懒执行。watchEffect 自动收集回调里用到的依赖，并立即执行一次。
followUps:
  - question: 什么时候必须用 watch？
    answer: 需要旧值、需要精确控制监听哪些源，或不想一创建就执行时，用 watch 更清楚。
  - question: watchEffect 容易踩什么坑？
    answer: 回调里读了哪些响应式数据，它就依赖哪些。不小心读到额外状态，会导致副作用被频繁触发。
---

`watch` 适合“某个值变了再做事”，比如根据路由参数重新请求。它能拿到新旧值，也可以配置 `immediate` 和 `deep`。

`watchEffect` 适合副作用依赖比较直观、写出来就会读到的场景。它会立刻跑一遍，并自动追踪依赖。

如果只是由现有状态算出新值，优先用 `computed`，不要用这两个 API 去同步派生数据。
