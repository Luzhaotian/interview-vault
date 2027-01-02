---
id: browser-box-model
title: CSS 盒模型是什么？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - CSS
  - 盒模型
question: 请说明标准盒模型和 IE 盒模型的区别，box-sizing 怎么切换，以及 width 在两种模型下分别算什么。
answerFocus: 标准盒模型里，width/height 只包含 content，padding 和 border 另外加。IE 盒模型里，width/height 包含 content、padding 和 border。现在常用 box-sizing: border-box，让宽高更好算。margin 在两种模型里都不算进 width。元素最终占位还要再加 margin。
followUps:
  - question: 为什么项目里常全局设置 border-box？
    answer: 设了宽度后再加 padding 和 border，元素不会被撑破。布局计算更接近“这个盒子就这么宽”，少很多意外溢出。
  - question: margin 塌陷和盒模型是一回事吗？
    answer: 不是。盒模型讲一个盒子由哪些部分组成。margin 塌陷讲相邻垂直外边距如何合并。两者相关，但问题不同。
  - question: 行内元素适用完整盒模型吗？
    answer: 不完全适用。行内元素的宽高通常由内容决定，垂直 padding 和 margin 的表现也和块级元素不同。需要完整盒子时常用 inline-block 或块级。
---

一个 CSS 盒子从内到外是：

1. content
2. padding
3. border
4. margin

`content-box`（标准）：

- `width` = 内容宽
- 实际占用宽度 = content + padding + border + margin

`border-box`（IE / 常用）：

- `width` = content + padding + border
- 实际占用宽度 = width + margin

```css
* {
  box-sizing: border-box;
}

.card {
  width: 320px;
  padding: 16px;
  border: 1px solid #ccc;
}
```

在 `border-box` 下，`.card` 的边框外沿宽度就是 320px。若用默认 `content-box`，实际会变成 320 + 32 + 2。

面试时画这四层，再说两种 `box-sizing` 的差异，最后补一句 margin 不计入 width。被问到布局溢出时，通常就是这里没算清。
