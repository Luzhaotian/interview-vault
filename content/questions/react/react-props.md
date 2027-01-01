---
id: react-props
title: props 是什么？
category: React
hot: true
difficulty: easy
tags:
  - props
  - 基础
question: 请说明 React 里 props 的作用，以及为什么不要直接修改 props。
answerFocus: props 是父组件传给子组件的输入。子组件应读取 props，不应直接改它。需要变化时，由持有状态的父组件更新后再传下来。
followUps:
  - question: 子组件想通知父组件，该怎么办？
    answer: 父组件把回调函数当 props 传下来，子组件在事件里调用它。
  - question: props 和 state 有什么不同？
    answer: props 来自外部，state 由组件自己维护。界面变化通常来自这两者之一。
---

可以把 props 理解成函数参数。父组件决定传什么，子组件按这些输入渲染。

例如题目卡片接收 `title`、`difficulty`。它负责展示，不负责偷偷改父组件的数据。

React 强调单向数据流：数据往下传，事件往上传。直接改 props 会让数据来源变乱，也不符合 React 的更新方式。
