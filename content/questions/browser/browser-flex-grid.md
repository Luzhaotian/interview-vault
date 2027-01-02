---
id: browser-flex-grid
title: Flex 和 Grid 怎么选？
category: 浏览器与网络
difficulty: easy
tags:
  - Flex
  - Grid
question: 请说明 Flex 和 Grid 的布局思路差异，以及什么场景更适合哪一种。
answerFocus: Flex 是一维布局，擅长在一行或一列里分配空间、对齐和排序。Grid 是二维布局，同时管行和列，适合页面骨架和规则网格。导航、工具栏、一组按钮更常用 Flex；整页分区、卡片墙、复杂对齐更常用 Grid。两者可以嵌套，不是只能选一个。
followUps:
  - question: Flex 里 flex: 1 是什么意思？
    answer: 它通常相当于 flex-grow: 1、flex-shrink: 1、flex-basis: 0%，让项目按比例瓜分剩余空间。具体默认值还要看写法和浏览器，面试时说出三要素即可。
  - question: Grid 的 fr 单位是什么？
    answer: fr 表示剩余空间的一份。1fr 1fr 就是两列平分。它比百分比更方便，因为不用先扣掉间隙。
  - question: 为什么有了 Flex 还要 Grid？
    answer: Flex 很难同时精确控制行和列的轨道。二维对齐、跨行跨列、区域命名这些事，Grid 更直接。
---

一句话：Flex 管一条轴，Grid 管一张网。

Flex 适合：

- 导航栏左右分布
- 一组按钮、标签
- 垂直居中
- 未知数量的项目在主轴上伸缩

Grid 适合：

- 页头、侧栏、主区、页脚
- 等宽卡片墙
- 需要跨行跨列的仪表盘
- 行列都要对齐的表单或画廊

```css
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}
```

面试时不要说谁淘汰谁。真实项目里经常外层 Grid 定骨架，内层 Flex 排组件。能讲清一维和二维，再各举一个场景，就够了。
