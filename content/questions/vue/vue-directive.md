---
id: vue-directive
title: 自定义指令适合做什么？
category: Vue
difficulty: medium
tags:
  - 指令
  - DOM
question: 请说明 Vue 自定义指令的适用场景，以及它和组件的差别。Vue 3 指令钩子有哪些？为什么权限控制不一定要用指令？
answerFocus: 自定义指令适合直接操作 DOM 的底层行为，比如聚焦、滚动监听、点击外部关闭。能用组件表达的结构、状态和交互，优先用组件。Vue 3 常用钩子是 mounted、updated、unmounted，需要在元素插入页面后做事时，mounted 最直接。指令拿得到绑定值和修饰符，但没有自己的模板和组件状态。权限控制如果只是简单显隐，可以用指令；一旦涉及路由、按钮状态和文案，放到组件或组合函数里更清楚。指令里注册的监听器必须在 unmounted 清理，否则会泄漏。
followUps:
  - question: Vue 3 指令钩子有哪些常用的？
    answer: 常见的是 mounted、updated、unmounted。需要在绑定元素插入页面后做事时，用 mounted 最直接。Vue 3 不再使用 Vue 2 的 bind、inserted、unbind 这些名字，迁移时要改钩子名。
  - question: 为什么权限控制不一定要用指令？
    answer: 指令适合简单显隐。复杂权限如果还涉及路由、按钮状态和文案，放到组件或组合函数里更清楚。指令里做权限判断，也不如路由守卫和明确的渲染分支好排查。
  - question: 指令和组件怎么选？
    answer: 需要一块可复用界面、自己的状态和生命周期时，用组件。只是给已有 DOM 挂底层行为，并且几乎不渲染新结构时，用指令。能用组件解决的，不要先上指令，因为指令更难测试，也更难看出数据从哪来。
---

指令是挂在元素上的底层钩子。它不负责描述一块完整 UI，而是在元素创建、更新、卸载时直接碰 DOM。

自动聚焦：

```ts
import type { Directive } from 'vue'

export const vFocus: Directive<HTMLInputElement> = {
  mounted(el) {
    el.focus()
  },
}
```

```vue
<script setup>
import { vFocus } from './vFocus'
</script>

<template>
  <input v-focus />
</template>
```

`script setup` 里，以 `v` 开头的驼峰命名变量可以自动当成指令用。也可以 `app.directive('focus', ...)` 全局注册。

Vue 3 的钩子和组件生命周期对齐：

- `created`：元素属性绑定前
- `beforeMount`
- `mounted`：元素已插入，最常用
- `beforeUpdate` / `updated`
- `beforeUnmount` / `unmounted`：清理监听

Vue 2 的 `bind`、`inserted`、`unbind` 已经换成这套名字。

带参数、修饰符和值：

```ts
export const vClickOutside: Directive<HTMLElement, () => void> = {
  mounted(el, binding) {
    const handler = (event: MouseEvent) => {
      if (!el.contains(event.target as Node)) {
        binding.value()
      }
    }
    el.__clickOutside__ = handler
    document.addEventListener('click', handler)
  },
  unmounted(el) {
    document.removeEventListener('click', el.__clickOutside__)
  },
}
```

```vue
<div v-click-outside="close">...</div>
```

`binding.value` 是指令的值，`binding.arg` 是参数，`binding.modifiers` 是修饰符。更新时如果值变了，要在 `updated` 里同步，比如重新绑定。

适合指令的场景：

- 聚焦、选中文本
- 点击外部关闭
- 滚动、拖拽、懒加载图片的底层监听
- 很薄的展示控制，比如按权限移除节点

不适合指令的场景：

- 需要自己的模板结构
- 有复杂状态和交互
- 权限还要配合路由、文案、禁用态

权限指令看起来省事：

```vue
<button v-permission="'question:edit'">编辑</button>
```

但如果没权限时要显示禁用原因、跳申请页、或根据角色渲染不同按钮，组件或 `v-if` 更直观。指令把逻辑藏进 DOM 操作，排查时不容易从模板看出完整分支。

指令必须清理副作用。`mounted` 里加的 `document` 监听、定时器、IntersectionObserver，都要在 `unmounted` 移除。只写挂载不写卸载，列表反复创建销毁时就会泄漏。

和组件生命周期一样，指令钩子里也能访问 `binding.instance`，但不要依赖它做复杂业务。指令越薄越好。

面试收束：先讲指令适合底层 DOM 行为，再写一个带清理的例子。对比 Vue 2 钩子名，并说明权限和复杂 UI 优先用组件。能强调 unmounted 清理，这题就完整了。
