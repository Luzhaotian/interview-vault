---
id: vue-slot
title: Vue 插槽解决什么问题？
category: Vue
difficulty: medium
tags:
  - 插槽
  - 作用域插槽
  - 组件
question: 请说明默认插槽、具名插槽和作用域插槽的差异，以及它们分别适合什么场景。插槽内容在哪个作用域编译？Vue 2 和 Vue 3 的插槽写法有什么不同？
answerFocus: 插槽让父组件把内容分发给子组件，结构由子组件定，内容由父组件填。默认插槽放主体，具名插槽区分头部、底部等多个区域，作用域插槽把子组件内部数据回传给父组件来决定怎么渲染。插槽内容在父组件作用域里编译，能访问父组件的数据，不能直接访问子组件状态，除非子组件通过作用域插槽传出来。Vue 3 统一用 v-slot 或 # 语法，废弃了 Vue 2 的 slot 和 slot-scope 分开写法。只传数据用 props 就够，需要父组件接管一块 UI 结构时再用插槽。
followUps:
  - question: 作用域插槽和 props 回调有什么不同？
    answer: 两者都能让子组件把数据交给父组件决定如何渲染。插槽更适合这块 UI 由父组件填，回调更适合事件通知。列表组件把 item 交给父组件定制每一行时，作用域插槽通常更自然。
  - question: 具名插槽在 Vue 3 里怎么写？
    answer: 子组件用 slot name="header"，父组件用 template #header 或 v-slot:header 传入内容。默认插槽可以写 #default。具名插槽和作用域插槽可以同时用，比如 #item="{ row }"。
  - question: 为什么插槽内容访问不到子组件里的数据？
    answer: 插槽内容是在父组件作用域里编译的，所以能用父组件的状态和方法。子组件内部数据对外不可见，必须通过作用域插槽把数据作为 slot props 传出来。这是为了保持组件边界，避免父组件随便摸到子组件内部实现。
---

插槽的价值是“结构由子组件定，内容由父组件填”。如果只是把字符串或数字传进去显示，props 就够了。需要父组件决定某一块长什么样时，再用插槽。

默认插槽：

```vue
<!-- Card.vue -->
<template>
  <section class="card">
    <slot>默认内容</slot>
  </section>
</template>

<!-- 父组件 -->
<Card>
  <p>题目正文</p>
</Card>
```

父组件没传内容时，显示 `<slot>` 里的后备内容。

具名插槽用来放多个出口：

```vue
<!-- Card.vue -->
<template>
  <section class="card">
    <header><slot name="header" /></header>
    <main><slot /></main>
    <footer><slot name="footer" /></footer>
  </section>
</template>

<!-- 父组件 -->
<Card>
  <template #header>标题</template>
  <p>正文</p>
  <template #footer>
    <button>保存</button>
  </template>
</Card>
```

`#header` 是 `v-slot:header` 的缩写。只有 `<template>` 上能写 `v-slot`，普通元素上不行。

作用域插槽把子组件数据交给父组件：

```vue
<!-- List.vue -->
<script setup lang="ts">
defineProps<{ items: { id: string; name: string }[] }>()
</script>

<template>
  <ul>
    <li v-for="item in items" :key="item.id">
      <slot name="item" :item="item">{{ item.name }}</slot>
    </li>
  </ul>
</template>

<!-- 父组件 -->
<List :items="list">
  <template #item="{ item }">
    <strong>{{ item.name }}</strong>
  </template>
</List>
```

列表组件负责循环和布局，每一行怎么展示由父组件决定。这比把一堆 `renderItem` 布尔开关塞进 props 更灵活。

作用域规则是这题的关键：插槽内容写在父组件模板里，所以能访问父组件的 `list`、`open`，不能直接访问子组件的内部 `ref`。子组件想把 `item`、`index` 给父组件，必须通过 slot props 传出。

Vue 2 和 Vue 3 写法差异：

- Vue 2 具名插槽常用 `slot="header"`，作用域插槽用 `slot-scope`
- Vue 3 统一成 `v-slot` / `#`
- Vue 2.6 已经可以用 `v-slot`，但旧项目里两种写法都可能见到
- Vue 3 不再支持在普通元素上写 `slot` 属性作为推荐用法

`$slots` 可以在渲染函数或判断插槽是否存在时使用：

```ts
const slots = useSlots()
const hasFooter = computed(() => Boolean(slots.footer))
```

没有传入 footer 时，子组件可以不渲染底部区域，避免留一块空白。

动态插槽名也可以：`#[name]`。后台配置化页面偶尔会用到，普通业务组件不必先上动态插槽。

面试收束：按默认、具名、作用域三种插槽讲清分工，并强调插槽内容在父作用域编译。能对比 Vue 2 的 `slot-scope`，并说明何时用 props、何时用插槽，这题就完整了。
