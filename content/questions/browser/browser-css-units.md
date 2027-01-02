---
id: browser-css-units
title: px、em、rem 怎么选？
category: 浏览器与网络
difficulty: easy
tags:
  - CSS
  - 单位
question: 请说明 px、em、rem、vw/vh、% 的参照对象，以及移动端和组件开发里通常怎么选。
answerFocus: px 是 CSS 像素，直观但不跟用户字体设置走。em 相对当前元素字体，容易层层叠加。rem 相对根元素 html 的字体，适合做整体缩放。百分比相对包含块。vw/vh 相对视口，适合全屏区块，但要注意移动端地址栏和滚动条。组件内部间距常用 px 或 rem，需要跟随字号的地方用 em。
followUps:
  - question: 为什么说 em 容易叠加失控？
    answer: 子元素的 em 基于自己的字体。如果父子都用 em 设字体，实际像素会一层层乘上去。rem 只看根字体，更可控。
  - question: 移动端为什么还要谈 rem 或 vw？
    answer: 设计稿宽度固定，屏幕宽度不同。用 rem 或 vw 可以按比例缩放。现在也常用弹性布局加少量媒体查询，不必所有尺寸都换算。
  - question: 1px 边框在高清屏上为什么看起来粗？
    answer: CSS 像素不等于物理像素。devicePixelRatio 为 2 或 3 时，1 CSS 像素会占多个物理像素。细线常用 transform 缩放或伪元素处理。
---

参照对象：

- `px`：CSS 像素
- `em`：当前元素的 `font-size`
- `rem`：根元素 `html` 的 `font-size`
- `%`：相对包含块的对应尺寸
- `vw` / `vh`：视口宽高的 1%
- `vmin` / `vmax`：视口较短边或较长边

选择建议：

- 边框、细线、图标：`px` 更直观
- 按钮内边距想跟字号走：`em`
- 全局间距、字体体系：`rem`
- 全屏高度：`vh` 或更稳的 `dvh`
- 流式布局：百分比配合 max-width

```css
html {
  font-size: 16px;
}
.title {
  font-size: 1.25rem;
}
.button {
  padding: 0.5em 1em;
}
```

注意：

- 用户改浏览器默认字体时，`rem` 能跟着变，纯 `px` 不会
- `100vh` 在移动端可能被地址栏影响
- 不要为了“响应式”把所有值都改成 vw，可读性和点击区域会失控
