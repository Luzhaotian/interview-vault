---
id: react-fiber
title: React Fiber 解决了什么问题？
category: React
hot: true
difficulty: hard
tags:
  - Fiber
  - 调度
question: 请说明 Fiber 架构的核心思想，以及它和可中断渲染的关系。
answerFocus: Fiber 把渲染工作拆成可暂停的单元，让 React 能按优先级调度更新，避免长时间占用主线程。
followUps:
  - question: render 阶段和 commit 阶段有什么区别？
    answer: render 阶段计算新的界面树，可以被打断；commit 阶段把变更一次性提交到 DOM，并执行布局副作用。用户看到的更新发生在 commit。
  - question: 并发特性为什么要求渲染可重入？
    answer: 同一次更新可能渲染多次，只有渲染过程可重入、结果可丢弃，React 才能安全地让出主线程再继续。
---

旧的递归渲染一旦开始就很难打断，大树更新时容易卡住输入和动画。Fiber 把组件树变成链表结构的工作单元，每个单元做完后都可以把控制权交回浏览器。

可以分成两段：

- render 阶段：计算新树，可中断、可重做
- commit 阶段：把变更一次性提交到 DOM，不可中断

因为 render 可能被打断重来，所以这个阶段必须尽量纯，副作用放到 commit 之后的 effect 里。并发更新、Suspense、transition 都建立在这套调度能力上。
