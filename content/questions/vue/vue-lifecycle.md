---
id: vue-lifecycle
title: Vue 3 常用生命周期有哪些？
category: Vue
hot: true
difficulty: medium
tags:
  - 生命周期
  - 组合式 API
question: 请按顺序列出 Vue 3 组件从创建到卸载的主要生命周期，并说明请求、DOM 操作和事件监听该放在哪。父子组件挂载和卸载顺序是什么？keep-alive 和 SSR 会怎样改变这些钩子？
answerFocus: 组合式里 setup 同步执行，此时还拿不到真实 DOM。挂载阶段是 onBeforeMount、onMounted，更新阶段是 onBeforeUpdate、onUpdated，卸载阶段是 onBeforeUnmount、onUnmounted。请求可以在 setup 或 onMounted 发起，但访问节点、测量布局要等 onMounted。事件监听、定时器和订阅必须在卸载时成对清理。父子挂载是父 beforeMount、子挂载完成、父 mounted；卸载是父先 beforeUnmount，再卸子组件。keep-alive 缓存时走 onActivated 和 onDeactivated。SSR 不会执行依赖浏览器 DOM 的钩子。
followUps:
  - question: setup 和 onMounted 有什么区别？
    answer: setup 在组件创建时同步执行，此时还拿不到真实 DOM，也不能假设子组件已经挂载。onMounted 在挂载完成后执行，适合访问节点、发请求后操作页面。服务端渲染时 setup 会执行，onMounted 不会。
  - question: 为什么清理逻辑要放在 onUnmounted？
    answer: 组件销毁后，事件监听、定时器和订阅如果还在，就会泄漏或继续改已经不存在的界面。卸载时必须成对清理。keep-alive 切走时组件并没有卸载，这类副作用还要在 onDeactivated 里暂停。
  - question: onUpdated 适合做什么？要注意什么？
    answer: 它在组件 DOM 更新后执行，适合读取更新后的布局。不要在 onUpdated 里无条件改响应式状态，否则可能再次触发更新，形成循环。多数派生关系应该用 computed 或 watch，而不是塞进 updated。
---

Vue 3 的生命周期可以按“创建、挂载、更新、卸载”来记。组合式 API 里，这些钩子都要在 `setup` 同步阶段注册。

对应关系：

- `setup`：组件实例创建后立刻执行，替代 Vue 2 的 `beforeCreate` / `created` 大部分职责
- `onBeforeMount`：模板编译或渲染函数已就绪，尚未挂到页面
- `onMounted`：真实 DOM 已挂上，可以访问模板 ref
- `onBeforeUpdate`：响应式数据变了，DOM 还没打补丁
- `onUpdated`：DOM 已经按新状态更新
- `onBeforeUnmount`：开始卸载，实例还在
- `onUnmounted`：卸载完成，适合做最后清理

```vue
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const input = (ref < HTMLInputElement) | (null > null)

function onResize() {
  // 读布局
}

onMounted(() => {
  input.value?.focus()
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <input ref="input" />
</template>
```

请求放哪：

- 只依赖数据、不碰 DOM 的请求，可以在 setup 里直接发，或封装进 composable
- 请求回来后要操作节点、初始化图表，放到 `onMounted`，或在 `watch` 里配合 `flush: 'post'`
- 路由参数变化要重新请求时，监听参数，不要只写在 `onMounted`

父子顺序：

- 挂载：父 `beforeMount` → 子 `beforeMount` → 子 `mounted` → 父 `mounted`
- 更新：父 `beforeUpdate` → 子更新 → 父 `updated`
- 卸载：父 `beforeUnmount` → 子卸载 → 父 `unmounted`

所以父组件的 `onMounted` 里，通常已经能拿到子组件挂载后的 DOM。反过来，子组件卸载清理时，父组件还没完全卸完。

`setup` 里不要直接操作真实 DOM。模板 ref 此时还是 `null`。也不要在 `onUpdated` 里无条件写状态，否则每次更新都会再改数据，可能循环。

keep-alive 会改变“离开页面”的含义。被缓存的组件切走时走 `onDeactivated`，回来走 `onActivated`，不会重新 `onMounted`，也不会 `onUnmounted`。轮询和监听如果只在卸载时清理，缓存期间还会继续跑。

SSR 时，`setup`、`onBeforeMount` 可以执行，`onMounted` 及之后依赖浏览器的钩子不会执行。`window`、`document` 放到 `onMounted`。

和 Vue 2 对照：

- `beforeDestroy` / `destroyed` 改名为 `beforeUnmount` / `unmounted`
- Options API 的 `mounted()` 对应 `onMounted`
- 组合式钩子可以注册多次，按注册顺序执行

面试收束：按创建到卸载把钩子顺一遍，说明 DOM 操作放 `onMounted`、清理放 `onUnmounted`。能补上父子顺序、keep-alive 和 SSR 的差异，这题就超过了背名单。
