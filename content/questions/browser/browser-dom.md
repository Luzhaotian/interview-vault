---
id: browser-dom
title: DOM 是什么？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - DOM
  - 基础
question: 请说明 DOM 的含义，以及为什么频繁直接操作 DOM 会比较慢。
answerFocus: DOM 是浏览器把 HTML 转成的节点树，脚本通过它读取和修改页面。频繁改 DOM 可能触发重新计算样式和布局，所以要减少无效操作，或交给框架批量更新。
followUps:
  - question: DOM 和 HTML 源码是一回事吗？
    answer: 不是。HTML 是文本，DOM 是浏览器解析后的对象树。脚本改的是 DOM。
  - question: 为什么说回流比重绘更贵？
    answer: 回流要重新计算布局，影响范围通常更大。只改颜色可能只重绘，改尺寸位置就可能回流。
---

页面加载后，浏览器会生成一棵 DOM 树。`document.querySelector`、修改文本、插入节点，都是在操作这棵树。

直接操作 DOM 本身不是错，错的是：

- 循环里反复读写布局
- 一次插入大量节点却不做合并
- 不必要地整页重绘

框架出现的一个原因，就是帮你把状态变化批量反映到 DOM 上。
