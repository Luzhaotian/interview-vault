---
id: browser-stacking
title: 层叠上下文是什么？z-index 为什么有时失效？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - CSS
  - 层叠上下文
  - z-index
question: 请说明层叠上下文的创建条件、层叠顺序，以及为什么子元素 z-index 再大也可能盖不住外面的元素。
answerFocus: 层叠上下文是一组元素在三维方向上的独立叠放环境。position 不为 static 且 z-index 不是 auto、opacity 小于 1、transform、filter、isolation 等都可能创建它。子元素的 z-index 只在当前上下文里比较。如果父级上下文整体低于外面另一个上下文，子元素 z-index 再大也出不去。所以弹层被遮挡，常常不是数值不够，而是父级创建了更低的上下文。
followUps:
  - question: z-index 对没有定位的元素有效吗？
    answer: 对普通静态定位元素通常无效。要让 z-index 按预期工作，元素一般需要 position 不是 static，或者它本身就是 flex/grid 子项等特定情况。
  - question: 为什么给父元素加 transform 后，里面的弹层突然被挡住？
    answer: transform 会创建新的层叠上下文。弹层只能在这个上下文内部比较，父级整体如果低于外面的导航或遮罩，里面的 z-index 再高也盖不出去。
  - question: 弹层为什么常常挂到 body 下？
    answer: 为了离开被裁切或低层叠上下文的父容器。挂到 body 后，更容易按全局层级管理。组件库的 Portal、Teleport 就是在做这件事。
---

页面不是所有元素都在同一个平面比 `z-index`。一旦某个元素创建了层叠上下文，它和后代会先作为一组，再和外面比较。

常见创建条件：

- 根元素
- `position` 为 relative/absolute/fixed/sticky，且 `z-index` 不是 `auto`
- `opacity` 小于 1
- `transform`、`filter`、`perspective` 不是 `none`
- `isolation: isolate`
- `will-change` 指定了上述属性
- flex/grid 子项且 `z-index` 不是 `auto`

失效例子：

```html
<div class="a">
  <div class="popup">弹层</div>
</div>
<div class="b">遮挡</div>
```

```css
.a {
  position: relative;
  z-index: 1;
}
.popup {
  position: absolute;
  z-index: 9999;
}
.b {
  position: relative;
  z-index: 2;
}
```

`.popup` 的 9999 只在 `.a` 内部有效。`.a` 整体低于 `.b`，弹层还是会被挡住。

排查步骤：

1. 看被遮挡元素的祖先有没有创建层叠上下文
2. 比较的是这些上下文，不是只看自己的 z-index
3. 必要时把弹层移出当前上下文，或提高真正挡住它的那一层

面试时用“子元素出不了父级上下文”这个例子，比背创建条件更有用。
