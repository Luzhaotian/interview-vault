---
id: react-virtual-dom
title: 虚拟 DOM 解决了什么问题？
category: React
hot: true
difficulty: medium
tags:
  - 虚拟 DOM
  - Diff
question: 请说明虚拟 DOM 是什么，以及它为什么不等于“一定比直接操作 DOM 快”。
answerFocus: 虚拟 DOM 是用 JavaScript 对象描述界面。React 通过比较新旧树，算出最小必要更新。它的价值是声明式编程和跨平台，不是单纯追求最快。
followUps:
  - question: Diff 为什么要靠 key？
    answer: 同层比较时，key 用来判断节点是移动、复用还是新建。没有稳定 key，列表更新容易复用错状态。
  - question: 现在还要不要手写操作 DOM？
    answer: 业务界面优先让 React 管。测量尺寸、集成第三方非 React 控件时，再通过 ref 做必要的命令式操作。
---

直接改 DOM 又快又容易把状态和界面改乱。虚拟 DOM 让你只描述“界面应该长什么样”，React 负责找出差异并更新真实节点。

它并不保证每次都更快。真正的收益是：

- 用声明式代码降低手动同步成本
- 同一套组件模型可以对应不同渲染目标
- 配合批量更新，减少不必要的 DOM 操作

面试时别只说“虚拟 DOM 更快”，要讲清它是一种更新策略。
