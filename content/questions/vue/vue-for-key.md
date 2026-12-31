---
id: vue-for-key
title: Vue 列表为什么要写 key？
category: Vue
hot: true
difficulty: easy
tags:
  - v-for
  - key
question: 请说明 v-for 中 key 的作用，以及为什么不建议用下标当 key。
answerFocus: key 用来标识节点身份，帮助 Vue 复用正确的 DOM 和组件状态。下标在插入、删除、排序时会变，容易让状态错位。
followUps:
  - question: 没有业务 id 时怎么办？
    answer: 尽量用稳定的业务字段组合出 key。只有静态且永不重排的列表，才勉强能用下标。
  - question: key 变化时组件会发生什么？
    answer: Vue 会把它当成新节点，旧组件卸载，新组件重新创建，内部状态也会丢掉。
---

`v-for` 更新列表时，Vue 要判断哪些节点能复用。`key` 就是这份身份证明。

有稳定 `key` 时，插入一条新数据只新增对应节点；用下标时，后面所有项的 key 都会变，输入框内容、组件状态可能跟着错位。

所以列表项应使用不会随排序改变的 id，而不是 `index`。
