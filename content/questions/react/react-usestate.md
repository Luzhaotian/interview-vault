---
id: react-usestate
title: useState 的状态是怎么保存的？
category: React
hot: true
difficulty: medium
tags:
  - useState
  - Hooks
  - 渲染
question: 请说明函数组件重新执行时，useState 如何拿到上一次的状态，以及为什么更新状态会触发重新渲染。
answerFocus: 状态不存在函数局部变量里，而是挂在该组件对应的 Fiber 上。每次渲染按 Hooks 调用顺序读取。调用 setState 会登记更新并安排重新渲染，下一次执行时读到新值。
followUps:
  - question: 为什么连续多次 setState 有时只渲染一次？
    answer: React 会把同一轮事件里的多次更新合并，最后按最新状态渲染一次。这是批处理，不是状态丢了。
  - question: 函数式更新 setCount(c => c + 1) 解决什么问题？
    answer: 它基于最新的待更新状态计算，避免闭包里拿到旧的 count。连续加一或异步回调里更新时尤其必要。
---

函数组件每次渲染都会重新执行，但 `useState` 的值不会丢，因为它存在组件对应的 Fiber 节点上，不存在这次函数调用的局部变量里。

React 靠调用顺序识别是哪一个 Hook。第一次渲染按顺序创建状态，之后的渲染按同样顺序取回。所以 Hooks 不能写在条件分支里。

`setState` 会把更新放进队列并请求重新渲染。下一次函数执行时，`useState` 返回新状态。React 18 会把同一事件里的多次更新合并成一次渲染。如果新状态依赖旧状态，用 `setCount((count) => count + 1)`，避免读到过期闭包。
