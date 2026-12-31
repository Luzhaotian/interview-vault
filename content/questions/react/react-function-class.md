---
id: react-function-class
title: 函数组件和类组件有什么区别？
category: React
hot: true
difficulty: easy
tags:
  - 函数组件
  - Hooks
question: 请比较函数组件和类组件，并说明现在为什么更推荐函数组件。
answerFocus: 类组件靠 this 和生命周期，函数组件靠 Hooks 保存状态和处理副作用。新代码优先函数组件，逻辑复用也更直接。
followUps:
  - question: 现在还有必须用 class 的地方吗？
    answer: 错误边界目前仍主要靠 class 生命周期。除此之外，新业务基本都可以用函数组件。
  - question: Hooks 复用逻辑比高阶组件好在哪？
    answer: 自定义 Hook 来源清楚，不会额外套一层组件，也更容易组合多个逻辑。
---

类组件用 `this.state`、`componentDidMount` 这些 API；函数组件用 `useState`、`useEffect` 保存状态和处理副作用。

函数组件更受欢迎，是因为：

- 没有 `this` 绑定问题
- 相关逻辑可以放在一起，而不是拆进多个生命周期
- 自定义 Hook 复用状态逻辑更自然

类组件仍能运行，维护旧代码时需要认识它。新功能默认写函数组件即可。
