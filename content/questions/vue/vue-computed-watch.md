---
id: vue-computed-watch
title: computed 和 watch 怎么选？
category: Vue
hot: true
difficulty: easy
tags:
  - computed
  - watch
question: computed 和 watch 分别适合什么场景？为什么不建议用 watch 去同步派生状态？
answerFocus: computed 用来声明由已有状态算出的值，有缓存；watch 用来在数据变化后做副作用，比如请求、写本地存储。能算出来的值优先用 computed。
followUps:
  - question: watchEffect 和 watch 有什么区别？
    answer: watch 需要明确指定依赖，还能拿到新旧值；watchEffect 会自动收集回调里用到的响应式依赖，并立即执行一次。
  - question: computed 什么时候会重新计算？
    answer: 只有它依赖的响应式数据变了，并且有人读取这个 computed 时，才会重新计算。没人用时可以保持脏标记，避免无谓运算。
---

- `computed`：描述派生数据。依赖不变就复用上次结果，模板里直接当值用。
- `watch`：观察某个源，变化后执行副作用。可以拿到新旧值，也能控制 `immediate`、`deep`。

不建议用 `watch` 把 A 同步成 B，因为这会制造第二份状态，容易漏更新。能用 `computed` 表达的关系，就不要再存一份。

`watchEffect` 会自动收集内部用到的依赖，适合依赖较多、不关心旧值的副作用。需要明确监听某个字段，或比较新旧值时，用 `watch` 更清楚。
