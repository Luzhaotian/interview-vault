---
id: vue-what-component
title: Vue 组件是什么？
category: Vue
hot: true
difficulty: easy
tags:
  - 组件
  - 基础
question: 请说明 Vue 组件解决什么问题，以及一个组件通常包含哪些部分。
answerFocus: 组件把界面拆成可复用的单元，各自管理模板、逻辑和样式。页面由组件组合而成，数据和事件在父子之间传递。
followUps:
  - question: 为什么不要把整个页面写成一个大组件？
    answer: 大组件难复用、难测试，状态也会缠在一起。按职责拆开后，修改范围更清楚。
  - question: 组件之间最基本的通信方式是什么？
    answer: 父传子靠 props，子传父靠事件。跨很多层再考虑 provide/inject 或状态库。
---

组件可以理解成一块带功能的界面。例如搜索框、题目卡片、分页器都可以是组件。

一个 Vue 单文件组件通常有：

- 模板：长什么样
- 脚本：数据和交互
- 样式：局部外观

面试时强调：组件的价值是复用和边界，不是把文件拆得越碎越好。
