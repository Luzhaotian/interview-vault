---
id: vue-keep-alive
title: keep-alive 是做什么的？
category: Vue
hot: true
difficulty: medium
tags:
  - keep-alive
  - 缓存
  - 生命周期
question: keep-alive 如何缓存组件？被缓存的组件还有哪些额外生命周期？include、exclude、max 怎么用？缓存会带来哪些状态和内存问题？
answerFocus: keep-alive 会缓存切走的组件实例，而不是销毁它。再次回来时直接复用，从而保留状态、滚动位置和已请求数据。被缓存组件切走时触发 onDeactivated，回来时触发 onActivated，不会走完整的卸载流程。include 和 exclude 按组件名决定缓存范围，组件需要有稳定的 name。max 限制缓存数量，超出时按最近最少使用淘汰。缓存实例会占内存，定时器、订阅和过期数据都要在失活或激活时处理，不能假设组件每次都是新的。
followUps:
  - question: include 和 exclude 怎么用？
    answer: 它们按组件名决定哪些页面进入缓存。include 只缓存名单内的，exclude 排除名单内的，也可以传正则或数组。组件需要有稳定的 name，script setup 默认用文件名推断，必要时显式声明。名字对不上时，缓存条件不会生效。
  - question: 缓存太多会有什么问题？
    answer: 被缓存的组件不会销毁，状态、定时器和内存都会留下来。页面很多时要限制缓存范围，并用 max 控制数量。失活时要清理轮询和监听，激活时再决定是否刷新过期数据。
  - question: keep-alive 和路由怎么配合？
    answer: 常见写法是在 router-view 外面包 keep-alive，再按路由 meta 或组件名决定缓存哪些页面。切换路由时，被缓存页面走 activated/deactivated，而不是完整的 mount/unmount。要注意动态参数变化时，缓存页可能还显示旧数据。
---

路由或动态组件切换时，默认会销毁旧组件。`keep-alive` 把符合条件的实例缓存起来，回来时不用重新创建。列表页的筛选条件、表单填到一半的内容、滚动位置，都可以留下。

```vue
<template>
  <router-view v-slot="{ Component }">
    <keep-alive include="QuestionList,ReviewList" :max="8">
      <component :is="Component" />
    </keep-alive>
  </router-view>
</template>
```

被缓存组件的生命周期会变：

- 第一次进入：正常 `onMounted`
- 切走：`onDeactivated`，实例还在，DOM 被移走或隐藏
- 回来：`onActivated`，不会再次 `onMounted`
- 真正被淘汰或父级卸载：才走 `onUnmounted`

所以“每次进入页面都请求”如果只写在 `onMounted`，缓存后再回来就不会重新请求。需要按数据新鲜度决定：有的页面在 `onActivated` 里刷新，有的页面接受缓存数据，只在参数变化时再请求。

```vue
<script setup>
import { onActivated, onDeactivated, onMounted } from 'vue'

onMounted(() => {
  // 只在第一次创建时执行
})

onActivated(() => {
  // 每次从缓存回来都会执行
})

onDeactivated(() => {
  // 切走时暂停轮询、取消订阅
})
</script>
```

`include` / `exclude` 匹配的是组件 `name`。Options API 可以写 `name: 'QuestionList'`。`script setup` 在 Vue 3.3 后可以用文件名推断，也可以：

```vue
<script setup>
defineOptions({ name: 'QuestionList' })
</script>
```

名字不稳定或匿名组件，缓存条件会失效。路由懒加载组件也要确认最终组件名符合预期。

`max` 使用 LRU：缓存超过上限时，最久没被访问的实例会被销毁。这能避免把所有历史页面都留在内存里。

缓存不是免费的：

- 实例、DOM、响应式状态都占内存
- `setInterval`、事件监听、WebSocket 如果只在 `onUnmounted` 清理，切走后还会继续跑
- 详情页如果按组件名缓存，参数从 `id=1` 变成 `id=2` 时，可能仍复用旧实例
- 第三方图表在隐藏后再显示，可能需要在 `onActivated` 里 `resize`

动态参数页面更稳妥的做法是：不缓存，或者缓存后在 `onActivated` / 监听路由参数时重新拉数据。不要假设 `keep-alive` 之后页面还是“全新进入”。

Vue 2 和 Vue 3 都有 `keep-alive`，核心行为一致。Vue 3 用 `activated` / `deactivated`，组合式 API 对应 `onActivated` / `onDeactivated`。它缓存的是组件实例，不是单纯的 DOM 字符串。

面试收束：先讲缓存实例而不是销毁，再讲 `onActivated` / `onDeactivated`。能说明 `include` 依赖组件名，以及缓存后请求和清理该放哪，这题就超过了“用来缓存页面”的一句话回答。
