---
id: react-list-key
title: 列表渲染为什么需要 key？
category: React
difficulty: easy
tags:
  - key
  - 列表
question: React 列表里的 key 有什么用？为什么不建议用数组下标当 key？
answerFocus: key 帮助 React 识别哪些节点可以复用。稳定且唯一的 key 能让插入、排序、删除时状态不串位。数组下标在顺序变化时会错配组件状态。
followUps:
  - question: key 变化时组件会发生什么？
    answer: React 会把它当成新节点，卸载旧组件再挂载新组件，内部 state 也会重置。
  - question: 没有合适 id 时怎么办？
    answer: 可以用稳定的业务字段组合出 key。不要用随机数；只有静态且永不重排的列表，才勉强能用下标。
---

Diff 同层节点时，React 靠 `key` 判断元素身份。key 相同就复用，不同就销毁重建。

用下标当 key 的问题：在列表头部插入一项后，后面每项的下标都变了，React 会以为还是原来那些组件，输入框内容、勾选状态就可能跑到别的行上。

正确做法是用数据里稳定的 id。如果列表只是静态展示、从不重排，下标问题不明显，但面试仍应说明风险。key 只需要在兄弟节点之间唯一，不必全局唯一。
