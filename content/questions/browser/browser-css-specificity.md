---
id: browser-css-specificity
title: CSS 选择器优先级怎么算？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - CSS
  - 优先级
question: 请说明 CSS 优先级的比较规则，以及 !important、行内样式、继承在其中的位置。
answerFocus: 先比来源和重要性，再比选择器权重。权重大致是行内样式高于 ID，ID 高于类、属性和伪类，它们又高于标签和伪元素。相同权重时，后写的覆盖先写的。!important 会抬高这条声明的优先级，但也会让后续维护变难。继承来的样式优先级很低，元素自己的任何声明都能盖过继承值。
followUps:
  - question: 一个 ID 选择器和很多个类选择器谁更高？
    answer: 按规范，ID 的权重大于任意数量的类。所以不要靠堆类去压 ID，应该降低选择器强度。
  - question: 为什么不建议滥用 !important？
    answer: 它会打断正常覆盖关系，后面只能用更重的 !important 或更高权重去救。组件库和工具类偶尔用，业务样式应尽量靠结构和顺序解决。
  - question: :is() 和 :where() 对优先级有什么影响？
    answer: :is() 按参数里最高的那个算。:where() 的优先级是 0，适合写默认样式，方便后面覆盖。
---

比较顺序可以记成：

1. 是否有 `!important`
2. 行内样式
3. ID 选择器数量
4. 类、属性、伪类数量
5. 标签、伪元素数量
6. 都相同，后写的赢

```css
#app .title {
  color: red;
} /* 1 个 ID + 1 个类 */
.page .title.active {
  color: blue;
} /* 3 个类 */
```

上面第一条更高，因为有 ID。

注意：

- 继承值低于元素自己的声明
- `*` 通配符优先级是 0
- 相同选择器，后出现的覆盖先出现的
- 样式来源也有层次：作者样式、用户样式、浏览器默认样式，再叠加 important

工程建议：

- 选择器尽量短，用类，不靠 ID 和层层嵌套
- 覆盖组件样式时优先提高结构清晰度，而不是堆权重
- 需要默认又容易被改的样式，可用 `:where()` 降低权重
