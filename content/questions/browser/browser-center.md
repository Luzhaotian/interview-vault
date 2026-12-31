---
id: browser-center
title: 怎么做水平垂直居中？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - 居中
  - 布局
question: 请给出几种常见的水平垂直居中写法，并说明各自适用条件。
answerFocus: 现在最常用 Flex 或 Grid。已知宽高时也可以用绝对定位加位移。要按父容器和元素尺寸选择方案。
followUps:
  - question: 为什么 margin: auto 有时能居中？
    answer: 在 Flex 或 Grid 子项，或绝对定位且四边都设了值时，auto margin 会吸收剩余空间，从而居中。
  - question: 文字水平居中和盒子居中有什么不同？
    answer: 文字用 text-align: center 即可。盒子居中要处理的是整个元素在容器中的位置。
---

最稳妥的写法：

```css
.parent {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

也可以：

```css
.parent {
  display: grid;
  place-items: center;
}
```

如果元素绝对定位，可用 `inset: 0; margin: auto;`，或 `top/left: 50%` 再配合 `translate(-50%, -50%)`。面试时先写 Flex，再补 Grid 和定位方案。
