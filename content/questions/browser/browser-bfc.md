---
id: browser-bfc
title: BFC 是什么？怎么触发？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - BFC
  - CSS
  - 布局
question: 请解释块级格式化上下文是什么，常见触发方式，以及它能解决哪些布局问题。
answerFocus: BFC 是一块独立的布局区域，内部元素的布局不会影响外部。常见触发方式包括 overflow 不为 visible、浮动、绝对定位和 display: flow-root。它常用来清除浮动、阻止 margin 重叠和避免文字环绕。
followUps:
  - question: 为什么 overflow: hidden 能清除浮动？
    answer: 它会让元素生成 BFC。BFC 计算高度时会把内部浮动盒算进去，所以父元素能包住浮动子元素。
  - question: margin 重叠发生在什么情况下？
    answer: 相邻块级盒子的垂直 margin、父子之间没有边框/内边距/BFC 阻隔时，会发生重叠，最终取较大值。
---

BFC（Block Formatting Context）可以理解成一个独立的布局容器。容器内部的块级盒子按规则排列，计算时不会跑到容器外面去影响别人。

常见触发方式：

- `overflow` 不是 `visible`
- `float` 不是 `none`
- `position` 为 `absolute` 或 `fixed`
- `display: flow-root`，或 `inline-block`、`flex`、`grid` 等

它常用来：

- 包住内部浮动，避免父元素高度塌陷
- 阻止相邻块级元素的垂直 margin 重叠
- 让文字不去环绕旁边的浮动元素

`display: flow-root` 是更干净的触发方式，不必借用 `overflow: hidden` 带来的裁剪副作用。
