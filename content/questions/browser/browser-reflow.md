---
id: browser-reflow
title: 回流和重绘有什么区别？
category: 浏览器与网络
difficulty: medium
tags:
  - 回流
  - 重绘
  - 性能
question: 请解释回流、重绘和合成，并给出减少回流的常见做法。
answerFocus: 回流会重新计算布局，重绘只更新外观，合成则把图层交给 GPU。改几何属性容易触发回流；动画尽量用 transform 和 opacity，并避免频繁读写布局。
followUps:
  - question: 哪些属性通常只触发合成？
    answer: transform 和 opacity 通常只需合成，不必重新布局或绘制整页。这也是动画优先改这两个属性的原因。
  - question: 为什么先读 offsetHeight 再改样式容易卡？
    answer: 读取布局信息会迫使浏览器立刻结算尚未完成的样式和布局。如果读写交错，就会反复强制同步布局，造成卡顿。
---

- 回流 reflow：元素尺寸、位置、结构变化后，浏览器重新计算布局。成本最高。
- 重绘 repaint：外观变化但不影响布局，比如改颜色。
- 合成 composite：图层位置和透明度变化时，可能跳过布局和大部分绘制。

减少回流的做法：

- 批量改 DOM，或先离线改完再一次性插入
- 动画优先用 `transform`、`opacity`
- 避免在循环里交替读取布局属性和写样式，这会造成强制同步布局

面试可以举列表动画或窗口拖拽：每帧都读 `offsetWidth` 再改宽度，就容易掉帧。
