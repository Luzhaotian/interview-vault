---
id: browser-event
title: 事件捕获、冒泡和委托是什么？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - 事件
question: 请说明 DOM 事件流的三个阶段，以及事件委托的好处。
answerFocus: 事件先从 window 捕获到目标，再冒泡回去。委托把监听放在父元素上，利用冒泡统一处理子元素事件。
followUps:
  - question: stopPropagation 和 preventDefault 有什么区别？
    answer: stopPropagation 阻止事件继续往捕获/冒泡路径传播；preventDefault 阻止浏览器默认行为，比如跳转或勾选。两者互不替代。
  - question: 哪些事件不会冒泡？
    answer: 常见的有 focus、blur、mouseenter、mouseleave，以及部分媒体和资源事件。它们可以用捕获阶段监听。
---

DOM 事件流分捕获、目标、冒泡三个阶段。默认监听发生在冒泡阶段。

事件委托适合列表、表格这类子节点很多或会动态增删的场景：

- 父元素只绑一次
- 新插入的子节点也能响应
- 通过 `event.target` 判断真正点击的元素

`stopPropagation` 阻止继续传播，`preventDefault` 阻止默认行为，比如链接跳转。`focus`、`blur` 这类事件默认不冒泡，但可以用捕获或 `focusin`、`focusout`。
