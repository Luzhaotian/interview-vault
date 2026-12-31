---
id: react-concurrent
title: 并发渲染解决什么问题？
category: React
difficulty: hard
tags:
  - 并发
  - 调度
question: 请说明 React 并发特性想改善什么体验，以及 useTransition、useDeferredValue 分别适合什么场景。
answerFocus: 并发渲染让 React 可以打断低优先级更新，先响应用户输入。useTransition 把某次更新标成可延后，useDeferredValue 让展示值落后于最新输入，从而保持输入流畅。
followUps:
  - question: 并发渲染为什么要求渲染阶段尽量纯？
    answer: 并发模式下渲染可能被打断、重做或丢弃。如果渲染阶段就发请求、改 DOM，重入时会产生重复副作用。
  - question: Suspense 在数据请求里扮演什么角色？
    answer: 它让组件在数据未就绪时抛出等待信号，由边界显示 fallback。数据好了再重新渲染，避免每个组件自己维护一套 loading 分支。
---

并发不是多线程，而是让渲染可中断、可按优先级让路。用户正在打字时，列表过滤可以稍后再完成，避免输入框卡住。

- `useTransition`：把一次状态更新标成过渡，期间可以显示 pending
- `useDeferredValue`：拿到一个延后版本的值，适合把重渲染和输入拆开

这些能力建立在 Fiber 调度上。因为低优先级渲染可能被丢弃重做，渲染阶段不能随便改外部状态，副作用仍应放在 effect 或事件里。

Suspense 让组件在数据或代码还没就绪时先展示备用 UI，和并发更新一起用来改善等待体验。
