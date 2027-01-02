---
id: vue-pinia
title: Pinia 解决什么问题？
category: Vue
hot: true
difficulty: medium
tags:
  - Pinia
  - 状态管理
  - storeToRefs
question: 什么时候需要 Pinia？它和把状态放在组件里、或用 provide/inject 有什么不同？store 如何保持响应式？和 Vuex 比有哪些关键差别？
answerFocus: Pinia 用来管理跨页面、跨组件共享的状态，并提供清晰的 store、getter 和 action。局部状态仍应留在组件内，不必什么都放进全局 store。state 本身是响应式的，解构时要用 storeToRefs 才能保持引用，直接解构普通字段会丢掉响应式。Pinia 去掉了 Vuex 的 mutation，对 TypeScript 更友好，也天然支持组合式写法。provide/inject 适合向下传依赖，不适合当可追踪的全局状态库。每个请求或每个应用实例都要有独立的 pinia，SSR 时尤其不能把用户状态写进单例。
followUps:
  - question: Pinia 和 Vuex 的主要差别是什么？
    answer: Pinia 去掉了 mutation，修改状态可以直接在 action 里做，API 更简单。它对 TypeScript 更友好，也天然支持组合式写法。模块嵌套和命名空间也不再是必须样板。它是 Vue 3 官方更推荐的状态库。
  - question: store 里的状态如何保持响应式？
    answer: state 和 getter 都是响应式的。解构时要用 storeToRefs，直接解构普通字段会丢掉响应式。action 可以直接解构，因为函数不需要保持响应式引用。模板里用 store.count 或 storeToRefs 后的 ref 都可以。
  - question: 什么状态不该放进 Pinia？
    answer: 只服务于单个组件的开关、输入中间态、一次性弹窗状态，留在组件内更简单。能从现有状态算出来的值，用 getter 或 computed，不要再存一份。跨页面共享、需要持久化或被多个路由读写的业务状态，才适合进 store。
---

组件自己的开关、表单输入，放在组件内就够。多个路由都要读写的用户信息、权限、题库筛选、购物车，才适合进 Pinia。先判断状态的生命周期和共享范围，再决定放组件、composable 还是 store。

一个组合式写法的 store：

```ts
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const profile = ref<{ id: string; name: string } | null>(null)
  const isLogin = computed(() => profile.value !== null)

  async function login(name: string) {
    profile.value = await fetchLogin(name)
  }

  function logout() {
    profile.value = null
  }

  return { profile, isLogin, login, logout }
})
```

组件里使用：

```vue
<script setup>
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user'

const user = useUserStore()
const { profile, isLogin } = storeToRefs(user)
const { logout } = user
</script>
```

`storeToRefs` 只把 state 和 getter 转成 ref，action 直接解构即可。如果写成 `const { profile } = user`，拿到的是当时的普通值，后续登录成功界面也不会自动更新。

Options 风格也可以：

```ts
export const useCounterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  getters: {
    double: (state) => state.count * 2,
  },
  actions: {
    inc() {
      this.count += 1
    },
  },
})
```

`state` 必须是函数，避免多个应用实例共享同一份状态对象。这一点在 SSR 里尤其重要。

和另外两种方案对比：

- 组件内状态：生命周期跟组件走，卸载就丢，适合局部 UI
- `provide/inject`：适合主题、表单上下文这类祖先向下传依赖，来源分散后很难追踪谁改了值
- Pinia：有明确的 store id、devtools、插件和持久化入口，适合跨页面业务状态

Pinia 和 Vuex 的差别：

- 没有 mutation，action 里可以直接改 state，包括异步
- 没有强制的模块嵌套，每个 store 自己就是一块
- TypeScript 推导更直接，不必写一长串类型辅助
- 组合式 store 和 `setup` 的心智一致
- 仍然支持插件、订阅 `$subscribe`、devtools

不要把 Pinia 当成万能事件总线。组件之间一次性通知，能用 props 和 emits 就不要先绕到全局。store 里也不要堆满页面私有状态，否则缓存、重置和权限边界都会变乱。

SSR 时，每个请求都要 `createPinia()`，并在渲染前把服务端状态序列化给客户端。如果 store 挂在模块单例上，请求之间会串用户数据。

面试收束：先讲什么状态该进 store，再写 `storeToRefs` 这个高频坑。对比 Vuex 和 provide/inject，并提醒 SSR 不能共享单例。局部状态留在组件里，是这题必须守住的边界。
