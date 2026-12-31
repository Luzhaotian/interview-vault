---
id: react-error-boundary
title: 错误边界能捕获哪些错误？
category: React
difficulty: medium
tags:
  - 错误边界
  - 异常
question: 请说明 React 错误边界的作用和限制，以及函数组件里通常怎么做。
answerFocus: 错误边界捕获子树渲染期错误，展示降级 UI，避免整页白屏。它捕不到事件处理、异步回调和自身抛出的错误。函数组件通常用现成库或在外层包 class 边界。
followUps:
  - question: 为什么错误边界必须是 class 组件？
    answer: 捕获渲染错误依赖 getDerivedStateFromError 和 componentDidCatch，这些目前仍是 class 生命周期。函数组件还没有等价的官方 Hook。
  - question: 路由切换后如何重置错误状态？
    answer: 给错误边界一个随路由变化的 key，或在路由变化时主动清掉错误状态。否则用户离开出错页后，边界可能仍停在失败界面。
---

错误边界通过 `static getDerivedStateFromError` 和 `componentDidCatch` 接住子组件渲染错误，然后渲染备用界面。适合按页面或按模块隔离故障。

它捕获不到：

- 事件处理函数里的错误
- `setTimeout`、请求回调里的错误
- 服务端渲染中的部分错误
- 错误边界自己抛出的错误

这些仍要靠 `try/catch` 或全局监控。React 目前还是用 class 实现边界，业务里常用 `react-error-boundary` 这类封装。面试可以补充：出错后最好提供重试，并在路由变化时重置状态，避免用户卡在错误页。
