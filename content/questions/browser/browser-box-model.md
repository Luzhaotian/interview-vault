---
id: browser-box-model
title: CSS 盒模型是什么？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - CSS
  - 盒模型
  - 基础
question: 请说明 content、padding、border、margin 的关系，以及 content-box 和 border-box 的差别。
answerFocus: 盒模型描述一个元素占多大空间。标准盒模型里 width 只算内容区；border-box 里 width 包含 padding 和 border。现在项目里通常统一使用 border-box，尺寸更好算。
followUps:
  - question: margin 算进 width 吗？
    answer: 不算。margin 是盒子外面的间距。
  - question: 为什么两个并排元素会掉下去？
    answer: 常见原因是宽度加 padding、border 后超出容器。改用 border-box 或重新计算宽度。
---

一个盒子从里到外是：

1. content
2. padding
3. border
4. margin

`box-sizing: content-box` 时，设置的 width 不含 padding 和 border。
`box-sizing: border-box` 时，width 包含它们，更符合“这块卡片就这么宽”的直觉。

面试时画出四层，再说项目里为什么常用 border-box。
