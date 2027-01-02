---
id: vue-if-show
title: v-if 和 v-show 有什么区别？
category: Vue
difficulty: easy
tags:
  - 条件渲染
  - v-if
  - v-show
question: 请说明 v-if 和 v-show 的差异，以及什么时候该用哪个。v-else、template、和 v-for 优先级分别要注意什么？
answerFocus: v-if 会真正创建或销毁节点，条件为假时组件不会挂载，切回来会重新走创建过程，切换成本更高。v-show 始终渲染，只是切换 display，节点和组件实例都还在，频繁开关更合适。权限块、很少展示的面板用 v-if；tab、展开收起用 v-show。v-if 可以配合 v-else-if 和 v-else，v-show 不支持 template，因为它要直接改元素样式。Vue 3 里同一节点上 v-if 优先级高于 v-for，容易拿不到循环变量，应先过滤列表或把 v-if 放到内层。
followUps:
  - question: v-if 和 template 一起用时要注意什么？
    answer: template 本身不会渲染成真实节点，适合包一组元素做条件切换。不要指望在 template 上拿到 DOM ref。v-show 不能用在 template 上，因为它需要真实元素来改 display。
  - question: 为什么不建议在同一节点上同时写 v-if 和 v-for？
    answer: Vue 3 里 v-if 优先级更高，可能拿不到当前循环变量；而且同时过滤和渲染会让意图不清楚。应先计算过滤后的列表，或把 v-if 放到内层。Vue 2 里 v-for 优先级更高，迁移时这个差异也要记得。
  - question: v-if 切换时组件状态会怎样？
    answer: 条件为假时组件被卸载，内部状态、未保存输入和定时器都会清掉。再显示时是全新实例。v-show 只是隐藏，状态会保留。需要保留状态又要频繁切换时，用 v-show，或把状态提升出去。
---

两者都能控制“看不看得见”，但一个管节点在不在，一个管样式显不显示。

```vue
<script setup>
import { ref } from 'vue'

const showAnswer = ref(false)
const tab = (ref < 'desc') | ('code' > 'desc')
</script>

<template>
  <button @click="showAnswer = !showAnswer">显示答案</button>
  <section v-if="showAnswer">这里是很少展开的答案面板</section>

  <button @click="tab = 'desc'">说明</button>
  <button @click="tab = 'code'">代码</button>
  <div v-show="tab === 'desc'">说明内容</div>
  <div v-show="tab === 'code'">代码内容</div>
</template>
```

`v-if` 的特点：

- 条件为假时，节点不创建，或已有节点被销毁
- 组件会走完整的挂载或卸载
- 切换成本更高，但初始为假时可以懒渲染
- 适合权限块、很少打开的重面板、条件互斥的大分支

`v-show` 的特点：

- 节点始终渲染，只改 `display: none`
- 组件实例和内部状态保留
- 初始渲染成本更高，之后切换更便宜
- 适合 tab、折叠面板、频繁开关的工具条

`v-else-if` / `v-else` 必须紧跟在 `v-if` 或 `v-else-if` 后面，中间不能插入别的节点：

```vue
<p v-if="status === 'loading'">加载中</p>
<p v-else-if="status === 'error'">加载失败</p>
<p v-else>加载完成</p>
```

一组元素要一起切换时，用 `template` 包起来：

```vue
<template v-if="ready">
  <h2>{{ title }}</h2>
  <p>{{ desc }}</p>
</template>
```

`template` 不会生成真实 DOM，所以不能在上面写 `v-show`，也不能指望拿到它的 ref。

和 `v-for` 的优先级是高频坑。Vue 3 里 `v-if` 更高：

```vue
<!-- 不推荐：v-if 可能拿不到 item -->
<li v-for="item in list" v-if="item.visible" :key="item.id">
  {{ item.name }}
</li>
```

更清楚的写法是先过滤：

```vue
<script setup>
const visibleList = computed(() => list.value.filter((item) => item.visible))
</script>

<li v-for="item in visibleList" :key="item.id">{{ item.name }}</li>
```

或者把 `v-if` 放到内层元素。Vue 2 里同一节点上 `v-for` 优先级更高，迁移时不要按旧印象理解。

`v-if` 切换还会重置子组件状态。表单填到一半被 `v-if` 卸掉，再打开就是空的。如果只是暂时隐藏，用 `v-show` 或把草稿状态提升到父组件。`keep-alive` 解决的是另一类缓存问题，不要和 `v-show` 混为一谈。

面试收束：先对比销毁重建和 display 切换，再给出选择场景。补上 `template`、`v-else` 和 Vue 3 的 `v-if`/`v-for` 优先级，这题就完整了。
