---
id: vue-teleport
title: Teleport 解决什么问题？
category: Vue
hot: true
difficulty: easy
tags:
  - Teleport
  - 弹窗
question: 请说明 Vue 的 Teleport 做什么，以及弹窗为什么常用它。
answerFocus: Teleport 让组件逻辑仍留在当前位置，但把 DOM 渲染到指定节点，比如 body。这样弹窗、提示层不容易被父级 overflow 或 z-index 限制住。
followUps:
  - question: Teleport 之后组件状态还在原来的位置吗？
    answer: 在。变的是渲染出去的 DOM 位置，组件实例、props 和事件仍按原来的组件树工作。
  - question: 目标节点还不存在时怎么办？
    answer: 可以先禁用 Teleport，或确保挂载点在应用启动时已经存在。目标找不到时内容无法正确传送。
---

弹窗如果渲染在深层组件里，经常被父元素的 `overflow: hidden` 裁掉，或被局部层叠上下文压住。`Teleport` 可以把这部分 DOM 送到 `body`：

```vue
<Teleport to="body">
  <div class="modal">...</div>
</Teleport>
```

逻辑上它仍是当前组件的子树，关闭、传参、权限判断都不用改到全局。适合模态框、抽屉、全局消息。
