---
id: browser-reflow
title: 回流和重绘有什么区别？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - 回流
  - 重绘
  - 性能
question: 请说明回流、重绘、合成的区别，哪些操作会触发回流，以及如何减少布局抖动。
answerFocus: 回流是重新计算几何信息，比如宽高、位置变化。重绘是几何不变、外观变化，比如颜色。合成是把已有图层交给 GPU 组合，transform 和 opacity 动画通常走这一层，成本更低。读 offsetHeight、getComputedStyle 等会强制同步布局。优化方法是批量改 DOM、用 class 一次切换、读写分离、动画优先 transform/opacity，必要时用文档碎片或离线节点。
followUps:
  - question: 什么是强制同步布局？
    answer: JS 先改了样式，又立刻读取布局信息，浏览器只能马上回流，否则读到的值可能过期。连续读写交错，就会造成布局抖动。
  - question: 为什么 transform 动画更流畅？
    answer: transform 和 opacity 通常只需合成，不必重新布局和重绘整页。改 width、top 这类属性更容易触发回流。
  - question: display:none 和 visibility:hidden 对回流有什么不同？
    answer: display:none 会让元素不生成盒子，通常引发回流。visibility:hidden 仍占位，更多是重绘。两者都不接受点击，但占位行为不同。
---

浏览器渲染大致是：样式计算 -> 布局（回流）-> 绘制（重绘）-> 合成。

- 回流：几何变了，后面的绘制和合成通常也要重做
- 重绘：几何没变，只是颜色、阴影、背景变了
- 合成：图层已经画好，只是移动、透明度变化，成本最低

会触发回流的常见操作：

- 改宽高、边距、定位、字体大小
- 增删 DOM、改文本导致尺寸变化
- 窗口 resize
- 读取 `offsetWidth`、`clientHeight`、`scrollTop`、`getBoundingClientRect`、`getComputedStyle`

布局抖动例子：

```js
for (const item of items) {
  item.style.width = box.offsetWidth + 'px' // 每次都写完立刻读，反复回流
}
```

改成先读后写：

```js
const width = box.offsetWidth
for (const item of items) {
  item.style.width = `${width}px`
}
```

优化手段：

- 用 class 一次改完，避免逐条改 style
- 批量插入用 `DocumentFragment`
- 动画用 `transform` / `opacity`
- 复杂动画提升到独立层，但层太多也会占内存
- 虚拟列表减少同时存在的 DOM

面试时用“改几何会回流，改颜色常重绘，transform 多走合成”这条线，再举强制同步布局的例子。
