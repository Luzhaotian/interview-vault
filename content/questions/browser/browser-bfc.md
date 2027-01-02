---
id: browser-bfc
title: BFC 是什么？怎么触发？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - BFC
  - CSS
question: 请说明 BFC 的含义、常见触发条件，以及它如何解决外边距塌陷、清除浮动和自适应两栏布局。
answerFocus: BFC 是块级格式化上下文，内部布局和外部隔离。触发条件包括根元素、float 不为 none、绝对定位、overflow 不是 visible、display flow-root/inline-block/flex/grid/table-cell 等。它能包住浮动子元素，阻止和外部发生 margin 塌陷，也能让左侧浮动、右侧形成 BFC 做出自适应两栏。现代布局更常用 flex/grid，但面试仍常问 BFC。
followUps:
  - question: 父子元素 margin 塌陷怎么解决？
    answer: 给父元素触发 BFC，比如 overflow hidden 或 display flow-root，父子的垂直 margin 就不会叠到一起。也可以给父元素加 padding 或 border 隔开。
  - question: 为什么 float 的父元素高度会塌陷？
    answer: 浮动元素脱离普通文档流，父元素计算高度时默认不管它们。让父元素形成 BFC 后，会把浮动子元素的高度也算进去。
  - question: display: flow-root 有什么用？
    answer: 它专门用来创建 BFC，不必借助 overflow 或 float 这些带副作用的写法。需要清除浮动或隔离 margin 时更干净。
---

BFC 可以理解成一块独立的布局区域。区域内部怎么排，尽量不影响外面；外面的浮动也不会轻易闯进来。

常见触发条件：

- 根元素 `html`
- `float` 不是 `none`
- `position` 为 `absolute` 或 `fixed`
- `overflow` 不是 `visible`，比如 `hidden`、`auto`
- `display` 为 `inline-block`、`flow-root`、`flex`、`grid`、`table-cell` 等

它常用来解决三件事。

1. 清除浮动，避免父元素高度塌陷：

```css
.parent {
  display: flow-root;
}
```

2. 阻止垂直 margin 塌陷。普通文档流里，相邻块级元素的垂直 margin 会合并；BFC 内外的 margin 不会这样合并。

3. 自适应两栏：左侧固定宽度并浮动，右侧触发 BFC 后，不会钻到浮动元素下面，宽度还能自适应剩余空间。

```css
.left {
  float: left;
  width: 200px;
}
.right {
  overflow: hidden;
}
```

现在新项目更常用 flex/grid，但面试问 BFC，考的是你是否理解文档流、浮动和 margin 合并。回答时先给定义，再给触发条件，最后落到这三个问题上。
