---
id: browser-flex-grid
title: Flex 和 Grid 怎么选？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - Flex
  - Grid
question: 请说明 Flex 和 Grid 的差别，以及常见布局该怎么选。
answerFocus: Flex 擅长一维排列，适合导航、工具条和对齐。Grid 擅长二维网格，适合整页骨架和同时控制行与列。
followUps:
  - question: Flex 里 flex: 1 是什么意思？
    answer: 它通常表示 flex-grow: 1、flex-shrink: 1、flex-basis: 0%，让项目按比例瓜分剩余空间。
  - question: Grid 的 fr 单位是什么？
    answer: fr 表示按比例分配网格剩余空间。1fr 1fr 就是两列平分。
---

Flex 是一维布局：主轴方向排成一行或一列，再处理对齐、换行和伸缩。导航栏、按钮组、垂直居中都很合适。

Grid 是二维布局：同时定义行和列。页面骨架、卡片墙、表单分区更适合它。

两者可以嵌套。外层用 Grid 切大区域，内层用 Flex 排按钮，是很常见的组合。
