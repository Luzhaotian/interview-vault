---
id: react-fragment
title: Fragment 是做什么的？
category: React
hot: true
difficulty: easy
tags:
  - Fragment
  - 基础
question: 请说明 React Fragment 解决什么问题。
answerFocus: Fragment 让组件返回多个相邻元素，又不必额外包一层真实 DOM。这样能少一些无意义节点，避免破坏表格或样式结构。
followUps:
  - question: <>...</> 和 <Fragment> 有什么差别？
    answer: 短语法更常见。需要写 key 时，要用 <Fragment key=...>。
  - question: 为什么不总是包一个 div？
    answer: 多余 div 可能破坏 flex、grid 或表格结构，也会让 DOM 更难读。
---

React 组件过去要求只能返回一个根节点。Fragment 提供了一个不渲染真实标签的容器。

适合这些情况：

- 返回标题和段落，但不想多包一层
- 表格里返回多个单元格
- 列表渲染时一组节点需要 key

它不负责样式，也不产生额外 DOM。面试时一句话即可：多个节点要一起返回，又不想多一层标签。
