---
id: browser-css-units
title: px、em、rem 怎么选？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - px
  - em
  - rem
question: 请说明 px、em、rem 的参照对象，以及移动端和响应式里怎么选。
answerFocus: px 是固定像素。em 相对当前元素字体大小。rem 相对根元素字体大小。需要跟随用户字体缩放时，优先 rem；局部相对当前文字尺寸时用 em。
followUps:
  - question: 为什么改 html 的 font-size 会影响整页 rem？
    answer: rem 的参照就是根元素字体大小。根节点一变，所有用 rem 的尺寸都会一起变。
  - question: 边框为什么常常仍写 px？
    answer: 1px 边框如果跟着 rem 缩放，可能变得过粗或发虚。细线、发丝边更适合固定像素。
---

三者参照不同：

- `px`：相对屏幕像素，稳定但不跟用户字体设置走
- `em`：相对当前元素的 `font-size`，层层嵌套时容易越乘越大
- `rem`：相对 `html` 的 `font-size`，整页比例更可控

正文、间距、组件尺寸常用 `rem`，方便整体缩放。某个按钮内部想跟着自己的字号变，再用 `em`。需要精确到设备像素的细线，继续用 `px`。
