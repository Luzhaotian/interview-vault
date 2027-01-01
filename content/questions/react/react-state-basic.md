---
id: react-state-basic
title: 什么是组件状态？
category: React
hot: true
difficulty: easy
tags:
  - state
  - 基础
question: 请用简单例子说明 React 组件为什么需要 state。
answerFocus: state 保存会随交互变化、并且要反映到界面上的数据。比如输入框内容、是否展开答案、当前页码。状态变了，React 才知道要重新渲染。
followUps:
  - question: 所有变量都要放进 state 吗？
    answer: 不用。不驱动界面的临时值可以放普通变量或 ref。
  - question: 为什么修改 state 后不能立刻假设页面已经变了？
    answer: 因为状态更新会触发后续渲染，不是改完变量就同步改完 DOM。
---

普通变量改了，页面不一定更新。React 需要一份明确的状态，才能知道什么时候重新计算界面。

例子：

- 详情页是否显示答案
- 搜索框里正在输入的词
- 当前选中的分类

状态应放在真正需要它的组件，或放到共同父组件。放得太高，无关组件也会跟着重渲染。
