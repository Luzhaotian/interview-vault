---
id: browser-center
title: 怎么做水平垂直居中？
category: 浏览器与网络
difficulty: easy
tags:
  - CSS
  - 居中
question: 请给出几种常见的水平垂直居中写法，并说明各自适用条件。
answerFocus: 最稳的是父元素 flex 或 grid，子元素不必知道宽高。已知宽高时，可以用绝对定位加 margin 负一半，或绝对定位加 transform。行内内容可用 text-align 和 line-height 做单行居中。面试时至少写出 flex 方案，并说明未知宽高时为什么更推荐它。
followUps:
  - question: 为什么 transform 居中有时会让文字发虚？
    answer: 元素被放到半像素位置时，高清或低清屏都可能出现模糊。必要时改用 flex，或保证位移落在整数像素。
  - question: margin: auto 什么时候能垂直居中？
    answer: 绝对定位且上下左右都为 0，同时元素有明确宽高时，水平和垂直 margin auto 都能居中。普通文档流里垂直 margin auto 通常不起这个作用。
  - question: 单行文字垂直居中为什么常用 line-height？
    answer: 把行高设成和容器高度一样，单行文字会在行盒里居中。多行文字不要这么做，否则行距会乱。
---

未知宽高，优先 flex：

```css
.parent {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

grid 同样简单：

```css
.parent {
  display: grid;
  place-items: center;
}
```

已知宽高，绝对定位：

```css
.child {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 200px;
  height: 80px;
  margin-top: -40px;
  margin-left: -100px;
}
```

未知宽高也可以：

```css
.child {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

单行文本：

```css
.box {
  height: 40px;
  line-height: 40px;
  text-align: center;
}
```

选择建议：能用 flex/grid 就用；旧项目或必须脱离文档流时再用绝对定位。面试时先写现代方案，再补两种绝对定位，显得你知道兼容和适用条件。
