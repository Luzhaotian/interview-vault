---
id: vue-async-component
title: Vue 异步组件解决什么问题？
category: Vue
difficulty: medium
tags:
  - 异步组件
  - 懒加载
  - Suspense
question: 请说明 defineAsyncComponent 的用途，以及它和路由懒加载有什么关系。loading、error、delay、timeout 分别做什么？Suspense 在异步组件里扮演什么角色？
answerFocus: 异步组件把组件定义推迟到真正需要渲染时再加载，用来拆包和按需加载。defineAsyncComponent 接收一个返回 Promise 的加载函数，常见写法是动态 import。它可以配置 loading 组件、error 组件、延迟显示和超时。路由级懒加载通常直接在路由表里写动态 import，页面内部的重面板再用异步组件。Suspense 可以等待异步组件或异步 setup，在完成前显示 fallback。异步组件失败时要有错误态，不要让页面一直停在空白。它解决的是加载时机和代码体积，不是状态管理问题。
followUps:
  - question: 路由懒加载和异步组件有什么差别？
    answer: 路由懒加载是进入某个路径时再加载页面组件，通常写在路由表的动态 import 里。异步组件更通用，任何组件都可以推迟加载，比如很少打开的弹窗、图表、编辑器。两者都基于动态 import 拆包，只是触发时机不同。
  - question: delay 和 timeout 有什么用？
    answer: delay 用来避免加载很快时 loading 闪一下，通常等一小段时间再显示加载态。timeout 用来在加载过慢时进入错误态，避免用户一直等。这两个参数都是体验配置，不改变组件最终会不会被加载。
  - question: Suspense 能替代异步组件的 loading 配置吗？
    answer: 可以在外层用 Suspense 统一处理等待态，异步组件加载完成前显示 fallback。Suspense 还能等待异步 setup。局部组件自己的 loading、error 配置仍然有用，尤其是不想为了一个小组件再包一层边界的时候。
---

异步组件解决的是：这块代码现在不必进首包，等真正要渲染时再加载。

```vue
<script setup>
import { defineAsyncComponent } from 'vue'

const HeavyEditor = defineAsyncComponent({
  loader: () => import('./HeavyEditor.vue'),
  loadingComponent: LoadingPanel,
  errorComponent: ErrorPanel,
  delay: 200,
  timeout: 8000,
})
</script>

<template>
  <HeavyEditor />
</template>
```

`loader` 返回动态 `import()`。打包工具会把 `HeavyEditor.vue` 拆成单独 chunk。第一次渲染到它时，才去拉这份代码。

简化写法：

```ts
const HeavyEditor = defineAsyncComponent(() => import('./HeavyEditor.vue'))
```

这种写法没有自定义 loading 和 error，适合外层已经有统一等待处理的场景。

配置项的意义：

- `loadingComponent`：加载中显示什么
- `errorComponent`：加载失败显示什么
- `delay`：多久之后才显示 loading，避免网络很快时闪一下
- `timeout`：超时后走失败态
- `onError`：失败时重试或上报

路由懒加载是异步组件最常见的用法：

```ts
const routes = [
  {
    path: '/editor',
    component: () => import('@/pages/Editor.vue'),
  },
]
```

Vue Router 会处理这个动态 import。页面内部还可以继续把图表、富文本编辑器做成异步组件，避免即使用户进了这个路由，也立刻加载所有重模块。

`Suspense` 提供另一种等待模型：

```vue
<template>
  <Suspense>
    <template #default>
      <HeavyEditor />
    </template>
    <template #fallback>
      <LoadingPanel />
    </template>
  </Suspense>
</template>
```

异步组件或带异步 `setup` 的组件在完成前，显示 fallback。它适合一块区域统一等待，而不是每个异步组件自己画一套 loading。

注意点：

- 异步组件仍然要有稳定的使用位置，不要在渲染函数里每次重新 `defineAsyncComponent`
- 加载失败要能重试，不要只剩空白
- SSR 时要确认异步组件的加载和渲染策略，避免服务端和客户端结果不一致
- 太碎的拆包会增加请求数，优先拆路由页和真正重的模块

和 `keep-alive` 一起用时，异步组件第一次加载后，缓存的是已经解析好的组件。切走再回来，不必重新下载，除非缓存被淘汰。

面试收束：先讲按需加载和拆包，再写 `defineAsyncComponent` 的配置。区分路由懒加载和页面内异步组件，并说明 `Suspense` 的等待边界。能提到 delay 避免 loading 闪烁，这题就完整了。
