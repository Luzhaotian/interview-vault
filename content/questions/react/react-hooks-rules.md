---
id: react-hooks-rules
title: Hooks 为什么不能写在条件语句里？
category: React
hot: true
difficulty: easy
tags:
  - Hooks
question: 请解释 React Hooks 的调用规则，以及为什么必须保持稳定的调用顺序。
answerFocus: React 按调用顺序把 Hooks 存在组件对应的链表或数组里。条件调用会打乱顺序，导致状态错位。
followUps:
  - question: 自定义 Hook 为什么也要以 use 开头？
    answer: 这是约定，让人和 lint 规则能识别它内部用了 Hook，从而继续检查调用顺序。不叫 useXxx，规则就很难判断它是否遵守 Hooks 规则。
  - question: 为什么函数组件每次渲染都会重新执行？
    answer: 函数组件本身就是渲染函数。状态存在 React 内部，组件函数每次执行都根据最新 props 和 state 算出新的界面描述。
---

函数组件每次渲染都会从头执行。React 不靠变量名识别 `useState`，而是靠“这是第几个 Hook”。

如果把 Hook 放进 `if`、循环或提前返回之后，某次渲染少调用了一个 Hook，后面的状态就会全部错位。

所以规则是：

- 只在函数组件或自定义 Hook 顶层调用
- 不要在普通函数里调用
- 自定义 Hook 用 `use` 开头，方便 lint 检查
