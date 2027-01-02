---
id: browser-margin-collapse
title: 什么是 margin 塌陷？怎么解决？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - CSS
  - margin
question: 请说明垂直方向 margin 塌陷的几种情况，以及常用解决办法。
answerFocus: 普通文档流里，相邻块级元素的垂直 margin 会合并成较大的那个，而不是相加。父子之间如果没有 border、padding、BFC 或行内内容隔开，子元素的垂直 margin 也可能和父元素合并。左右 margin 通常不这样塌陷。解决办法是给父元素加 padding/border、触发 BFC、改用 padding/gap，或换成 flex/grid。
followUps:
  - question: 为什么两个 20px 的垂直 margin 合在一起还是 20px？
    answer: 这是 CSS 的外边距合并规则，目的是让段落等垂直间距更自然。它取较大值，不是取和。设计稿如果按相加理解，就会觉得间距不对。
  - question: flex 或 grid 容器里还会 margin 塌陷吗？
    answer: 通常不会按普通文档流那样合并。这也是很多布局改用 flex/grid 后，间距更好控的原因之一。
  - question: 空元素的上下 margin 会怎样？
    answer: 如果元素没有 border、padding、高度和内容，它自己的上下 margin 也可能合并。看起来就像这个元素把间距“穿”过去了。
---

margin 塌陷主要发生在垂直方向的普通文档流。

常见情况：

1. 相邻兄弟：上面元素 `margin-bottom: 20px`，下面元素 `margin-top: 30px`，实际间距是 30px
2. 父子：父元素没有 padding/border，子元素的 `margin-top` 可能跑到父元素外面
3. 空块：自身上下 margin 合并

```html
<div class="parent">
  <div class="child">内容</div>
</div>
```

```css
.parent {
  background: #eee;
}
.child {
  margin-top: 24px;
}
```

这时你可能看到父元素整体被往下推，而不是父元素内部出现 24px 空隙。

解决：

- 父元素加 `padding-top` 或 `border-top`
- 父元素触发 BFC，比如 `display: flow-root`
- 用 `gap`、`padding` 代替部分 margin
- 父元素改成 flex/grid

面试时举父子塌陷的例子最直观，再补一句“水平方向通常不塌陷，flex/grid 里规则不同”。
