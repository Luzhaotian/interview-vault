---
id: vue-ssr
title: Vue 做 SSR 要注意什么？
category: Vue
hot: true
difficulty: hard
tags:
  - SSR
  - 水合
  - Nuxt
question: 请说明 Vue SSR 的基本流程，以及水合失败、跨请求状态污染这些常见问题。哪些生命周期和浏览器 API 不能在服务端直接用？客户端激活时为什么要求首屏输出一致？
answerFocus: SSR 先在服务器把组件渲染成 HTML，浏览器展示后再用水合接管交互。水合要求服务端和客户端第一次渲染结果一致，随机数、时间、本地存储和仅客户端才有的分支都容易造成不一致。每个请求必须使用独立的 app、router、store，避免把用户状态写进模块级单例。onMounted、onUpdated、onUnmounted 这些依赖浏览器 DOM 的钩子不会在服务端执行。window、document、localStorage 要放到 onMounted 或明确的客户端分支里。SSR 能改善首屏和部分抓取场景，但不是所有页面都必须上。
followUps:
  - question: 哪些生命周期在服务端不会执行？
    answer: onMounted、onUpdated、onUnmounted、onActivated、onDeactivated 这些依赖浏览器环境的钩子不会在服务端跑。服务端主要做数据准备和渲染字符串。组合式里的 setup 会执行，所以 setup 顶层不能随便访问 window。
  - question: 客户端专有 API 应该放在哪里？
    answer: 放在 onMounted 或明确的客户端分支里，比如 window、document、localStorage。不要在 setup 顶层直接访问，否则 SSR 会报错或水合不一致。也可以用 import.meta.env.SSR 或框架提供的 ClientOnly 包住仅客户端组件。
  - question: 为什么每个请求都要新建应用实例？
    answer: Node 服务是常驻进程，模块级单例会在请求之间复用。如果把当前用户、路由状态写进单例 store，下一个请求可能读到上一个用户的数据。每个请求都要新建 app、router、pinia，渲染结束后再丢掉。
---

SSR 的目标是更快给出可看的首屏，并改善部分抓取场景。流程通常是：

1. 服务器按当前 URL 创建应用、匹配路由、准备数据
2. 把组件渲染成 HTML 字符串，连同初始状态一起返回
3. 浏览器先展示这份 HTML
4. 客户端 JS 加载后做 hydration，接管事件和后续更新

```ts
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'

export async function render(url: string) {
  const app = createSSRApp(App)
  const router = createRouter(/* 每个请求一份 */)
  const pinia = createPinia()
  app.use(router)
  app.use(pinia)
  await router.push(url)
  await router.isReady()
  const html = await renderToString(app)
  return { html, state: pinia.state.value }
}
```

客户端再用 `createSSRApp` 创建同一套应用，读取服务端注入的状态，然后 `app.mount('#app')` 做水合。水合不是重新生成一整页 DOM，而是在已有 HTML 上绑定响应式和事件。

所以第一次客户端渲染必须和服务端 HTML 对得上。常见不一致来源：

- `Date.now()`、`Math.random()`、本地时区
- `localStorage`、`window.innerWidth`
- 服务端没有的 `v-if="isClient"` 分支
- 插件只在一端注册
- 列表 `key` 不稳定，导致节点对不齐

```vue
<script setup>
import { onMounted, ref } from 'vue'

const width = ref(0)

onMounted(() => {
  width.value = window.innerWidth
})
</script>
```

如果在 setup 顶层写 `const width = window.innerWidth`，服务端直接报错。即便用判断包起来，服务端输出 `0`、客户端第一次渲染却是 `1280`，水合也会警告，并可能丢掉服务端 DOM 重新按客户端结果修补。

跨请求污染是第二个大坑。下面这种写法在 SSR 里危险：

```ts
export const userStore = reactive({ name: '' })
```

模块只加载一次，所有请求共用这个对象。正确做法是每个请求新建 pinia，把状态序列化到页面里，客户端再恢复。序列化时注意 XSS，不能把未转义的 JSON 直接插进 HTML。

数据请求可以放在路由守卫、页面的 `async setup`，或 Nuxt 这类框架提供的服务端数据 API。关键是：服务端拉到的数据要带到客户端，避免水合后再打一遍同样的请求，也避免首屏先空后跳。

`Teleport`、依赖真实布局的测量、第三方只在浏览器运行的库，都要放到客户端。SEO 或首屏真正需要的内容，则应在服务端就能渲染出来。

不是所有后台系统都值得上 SSR。内部工具、强交互且几乎不在乎首屏 HTML 的页面，SPA 更简单。需要首屏、分享预览、搜索引擎抓取时，再承担水合和状态同步的成本。

面试收束：先讲服务端出 HTML、客户端水合，再强调首屏一致和请求级实例隔离。能指出 `onMounted` 与 `window` 的放置位置，这题就覆盖了 Vue SSR 最常被追问的部分。
