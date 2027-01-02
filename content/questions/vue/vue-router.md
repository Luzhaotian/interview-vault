---
id: vue-router
title: Vue Router 导航守卫怎么用？
category: Vue
hot: true
difficulty: medium
tags:
  - Vue Router
  - 导航守卫
  - 懒加载
question: 请说明全局守卫、路由独享守卫和组件内守卫的区别，以及登录拦截一般放在哪。hash 模式和 history 模式有什么差别？动态路由和懒加载怎么配合？
answerFocus: 全局前置守卫适合登录、权限这类所有路由都要过的检查。路由独享守卫适合个别页面，组件内守卫适合离开前提示未保存，以及参数变化时复用同一组件。守卫里必须明确放行、重定向或取消，避免死循环跳转。history 模式路径更干净，但服务器要把未知路径回退到 index.html；hash 模式不依赖服务端回退。路由表里用动态 import 做懒加载，进入对应路径时再拉取页面代码。导航是异步的，数据请求可以放在守卫里，也可以进页面后再请求，关键是要处理失败和重复进入。
followUps:
  - question: 动态路由和懒加载怎么配合？
    answer: 路由表里用动态 import 加载页面组件，用户进入对应路径时再拉取代码。这样首包不必包含所有页面。权限路由还可以在登录后动态 addRoute，但要注意刷新后路由表要能恢复，并且 addRoute 之后可能需要重新进入当前导航。
  - question: hash 模式和 history 模式有什么差别？
    answer: hash 靠 # 后面的路径，刷新不依赖服务器回退，适合静态托管但不改写规则的场景。history 用真实路径，更好看，也更利于分享，但服务器要把未知路径回退到 index.html，否则刷新会 404。
  - question: 组件复用时为什么参数变了页面不刷新？
    answer: 从 /user/1 到 /user/2 时，Vue Router 可能复用同一个组件实例，不会重新走完整挂载。要监听路由参数，或给 router-view 加 key。只把请求写在 onMounted 里，参数变化时就不会重新拉取。
---

导航守卫解决的是“这次跳转能不能走、走之前要准备什么”。按作用范围分成三层。

全局守卫：

```ts
router.beforeEach((to) => {
  const user = useUserStore()
  if (to.meta.requiresAuth && !user.isLogin) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})
```

Vue Router 4 里，守卫可以直接 `return false` 取消，`return` 一个路由地址表示重定向，什么都不返回或 `return true` 表示放行。旧的 `next()` 写法还能见到，但新代码更推荐返回值，避免漏调 `next` 导致导航挂起。

路由独享守卫写在单条路由上：

```ts
{
  path: '/admin',
  component: () => import('@/pages/Admin.vue'),
  beforeEnter: (to) => {
    if (!hasAdminRole()) return { name: 'forbidden' }
  },
}
```

组件内守卫适合和当前页面强相关的逻辑：

```ts
onBeforeRouteLeave(() => {
  if (dirty.value) {
    return window.confirm('内容未保存，确定离开吗？')
  }
})

onBeforeRouteUpdate((to) => {
  return loadDetail(String(to.params.id))
})
```

`onBeforeRouteUpdate` 很重要。`/question/1` 跳到 `/question/2` 时，组件往往被复用，`onMounted` 不会再跑。参数变化要在这里或 `watch(() => route.params.id)` 里处理。

登录拦截通常放在 `beforeEach`：

- 没有登录态就去登录页，并带上原目标地址
- 已经在登录页时不要再重定向到登录页，否则会循环
- 登录成功后再跳回 `redirect`
- 权限不足去 403，不要一律打回登录

完整导航解析顺序大致是：离开组件守卫、全局 `beforeEach`、路由独享 `beforeEnter`、进入组件守卫、全局 `beforeResolve`、确认导航、全局 `afterEach`。`afterEach` 适合打点、改标题，不适合再做拦截。

两种历史模式：

```ts
createRouter({
  history: createWebHistory(),
  routes,
})

createRouter({
  history: createWebHashHistory(),
  routes,
})
```

`history` 用 `/library/1`，需要服务器把前端路由回退到 `index.html`。`hash` 用 `/#/library/1`，刷新时服务器只看到 `/`，静态托管更省事，但地址里有 `#`。

懒加载：

```ts
const routes = [
  {
    path: '/library/:id',
    component: () => import('@/pages/QuestionDetail.vue'),
  },
]
```

页面级组件用动态 `import`，首包只保留壳和当前路由需要的代码。公共依赖仍可能被拆到公共 chunk。不要把所有页面都同步 import 进路由表。

动态权限路由可以在拿到角色后 `router.addRoute`。刷新时内存里的动态路由会丢，应用启动时要根据本地登录态重新加一遍。加完后如果当前地址已经匹配失败，需要重新导航一次。

面试收束：先按全局、路由、组件三层讲守卫职责，再写登录拦截和死循环防护。补上 history 回退、懒加载和组件复用时参数不刷新，这题就覆盖了 Vue Router 的高频追问。
