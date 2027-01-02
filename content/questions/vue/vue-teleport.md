---
id: vue-teleport
title: Teleport 解决什么问题？
category: Vue
difficulty: easy
tags:
  - Teleport
  - 弹窗
  - DOM
question: 请说明 Vue 的 Teleport 做什么，以及弹窗为什么常用它。Teleport 之后组件状态还在原来的位置吗？目标节点不存在、disabled 和多个 Teleport 到同一容器时要注意什么？
answerFocus: Teleport 让组件逻辑仍留在当前位置，但把 DOM 渲染到指定节点，比如 body。这样弹窗、提示层不容易被父级 overflow 或局部层叠上下文限制住。变的是渲染出去的 DOM 位置，组件实例、props、事件和 provide/inject 仍按原来的组件树工作。目标节点必须存在，否则内容无法正确传送。disabled 可以临时把内容留在原地，适合 SSR 或目标尚未就绪。多个 Teleport 到同一容器时，按渲染顺序排列。它解决的是 DOM 层级问题，不是状态管理问题。
followUps:
  - question: Teleport 之后组件状态还在原来的位置吗？
    answer: 在。变的是渲染出去的 DOM 位置，组件实例、props 和事件仍按原来的组件树工作。父组件传值、子组件 emit、依赖注入都不受 DOM 搬家影响。CSS 选择器和事件冒泡如果按真实 DOM 走，则要按新位置理解。
  - question: 目标节点还不存在时怎么办？
    answer: 可以先禁用 Teleport，或确保挂载点在应用启动时已经存在。目标找不到时内容无法正确传送。SSR 时也常先 disabled，等客户端再传送，避免服务端找不到 document 节点。
  - question: Teleport 和直接把弹窗挂到 body 有什么差别？
    answer: 手动挂到 body 也能避开 overflow，但组件状态、卸载和 Vue 的更新都要自己管。Teleport 仍然由 Vue 管理这棵子树，关闭组件时传送出去的 DOM 也会一起清理。逻辑位置和 DOM 位置被分开了。
---

弹窗如果渲染在深层组件里，经常被父元素的 `overflow: hidden` 裁掉，或被局部层叠上下文压住。`z-index` 再大，也出不了祖先创建的 stacking context。`Teleport` 可以把这部分 DOM 送到 `body`：

```vue
<script setup>
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <button @click="open = true">打开</button>

  <Teleport to="body">
    <div v-if="open" class="modal">
      <p>确认删除这道题吗？</p>
      <button @click="open = false">关闭</button>
    </div>
  </Teleport>
</template>
```

逻辑上，这个弹窗仍是当前组件的子树。`open`、props、事件、注入的主题，都还按原来的组件树走。变的只是最终 DOM 挂到了哪里。

`to` 可以是选择器，也可以是真实元素：

```vue
<Teleport to="#overlay-root">...</Teleport>
<Teleport :to="targetEl">...</Teleport>
```

应用启动时，`index.html` 里最好先放好 `#overlay-root`。目标不存在，Teleport 无法把内容送过去。

`disabled` 用来临时取消传送：

```vue
<Teleport to="body" :disabled="isMobile">
  <div class="panel">...</div>
</Teleport>
```

移动端希望面板留在原地、桌面端送到顶层时，这个开关很有用。SSR 时也可以先 `disabled`，避免服务端去找 `body`。

多个 Teleport 指向同一目标时，后渲染的内容排在后面。全局消息、多层弹窗要自己管理顺序和遮罩，不要假设 Teleport 会自动处理栈。

事件要注意两层：

- Vue 组件事件仍按组件树传播，父组件能听到子组件 emit
- 原生 DOM 事件按真实 DOM 冒泡，弹窗已经在 `body` 下，不会再冒泡穿过原来的父节点

所以“点弹窗外部关闭”如果依赖原来父节点的监听，搬家后可能失效。应监听 `document`，或把逻辑放在弹窗自己身上。

样式也一样。原来写在父组件 scoped 里、指望祖先选择器命中的样式，可能因为 DOM 已经不在原来位置而失效。弹窗样式通常单独写，或把类名挂在传送出去的根节点上。

Vue 2 没有内置 Teleport，常见做法是插件或手动 portal。Vue 3 把它做成一等公民。它和 React 的 Portal 解决的是同一类 DOM 层级问题。

面试收束：先讲 overflow 和层叠上下文为什么会困住弹窗，再说明 Teleport 只搬 DOM、不搬组件逻辑。补上目标节点、disabled、以及原生事件冒泡按真实 DOM 走，这题就完整了。
