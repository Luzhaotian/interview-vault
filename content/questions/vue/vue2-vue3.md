---
id: vue2-vue3
title: Vue 2 和 Vue 3 有哪些关键区别？
category: Vue
hot: true
difficulty: medium
tags:
  - Vue2
  - Vue3
  - Proxy
  - Composition API
question: 请从响应式、API 风格、模板能力、性能和生态几个方面对比 Vue 2 和 Vue 3。迁移时最容易踩哪些坑？
answerFocus: Vue 2 用 Object.defineProperty 递归劫持已有属性，难监听新增属性和数组下标，需要 Vue.set。Vue 3 用 Proxy，能覆盖新增、删除和数组变化，并推荐 Composition API 按功能组织逻辑。Vue 3 还带来 Fragment、Teleport、Suspense、更好的 TypeScript 支持和更小的按需打包。Options API 在 Vue 3 里仍然可用，方便渐进迁移。迁移时要注意 v-model 约定、过滤器移除、事件总线替代、以及生命周期命名从 beforeDestroy 变成 beforeUnmount。
followUps:
  - question: 为什么 Vue 2 检测不到对象新增属性？
    answer: Vue 2 在初始化时用 defineProperty 递归劫持已有属性。后来新增的键没有 getter/setter，界面就不会自动更新，需要 Vue.set 或 this.$set。删除属性同样不完整，需要 Vue.delete。Vue 3 的 Proxy 可以直接拦截这些操作。
  - question: Options API 在 Vue 3 里还能用吗？
    answer: 能。Vue 3 仍然支持 Options API，Composition API 是增量能力，不是强制替换。老项目可以逐步迁移，新逻辑优先用组合式和 composable。不要为了迁移而一次性重写所有组件。
  - question: Vue 3 的 v-model 和 Vue 2 有什么不同？
    answer: Vue 2 组件默认对应 value 和 input，多个双向绑定常用 .sync。Vue 3 默认对应 modelValue 和 update:modelValue，并且支持多个 v-model。迁移自定义组件时，这是最常见的破坏性变更之一。
---

面试里不要只背功能清单。把“响应式实现”和“代码组织方式”分开讲，再补模板能力和迁移差异。

响应式是最本质的差别：

```js
// Vue 2
this.obj.count = 1 // 如果 count 一开始就存在，可以更新
this.obj.extra = 2 // 新增属性，界面通常不会自动变
this.$set(this.obj, 'extra', 2)

this.list[0] = 'vue' // 直接改下标，Vue 2 检测不到
this.$set(this.list, 0, 'vue')
```

Vue 2 初始化时遍历 data，用 `Object.defineProperty` 把已有键变成 getter/setter。数组则重写 `push`、`pop`、`splice` 等方法。所以新增对象字段、直接改数组下标、改 `length`，都是经典坑。

Vue 3：

```ts
const state = reactive({ count: 1 })
state.extra = 2 // 可以触发更新
state.list[0] = 'vue' // 可以触发更新
```

`Proxy` 代理的是整个对象，`get` / `set` / `deleteProperty` 都能拦到。`ref` 则用 `.value` 的存取器处理基本类型。

API 风格：

- Vue 2 以 Options API 为主，逻辑按 `data`、`methods`、`computed`、`watch` 拆开
- 复用主要靠 mixin，来源不清晰，容易重名
- Vue 3 推荐 Composition API，同一功能的状态和逻辑可以放在一起
- 复用改成 `useXxx` composable，来源清楚
- `script setup` 进一步减少 `return` 和注册样板

```vue
<script setup>
import { computed, ref } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)
</script>
```

模板和内置能力：

- Vue 3 支持多根节点，不必再强行包一层
- `Teleport` 把弹窗 DOM 送到 `body`
- `Suspense` 配合异步组件和异步 setup
- Fragment、Teleport 在 Vue 2 里没有对等的一等公民

工程和性能：

- Vue 3 对 TypeScript 更友好，`defineProps`、`defineEmits` 能直接推导
- 运行时可以按需引入，打包体积通常更小
- 编译器做静态提升、PatchFlag、块级更新，减少无意义 Diff
- Vue 2 已结束官方支持，新项目应选 Vue 3

生命周期命名也变了：`beforeDestroy` / `destroyed` 变成 `beforeUnmount` / `unmounted`。`beforeCreate` / `created` 在组合式里基本被 `setup` 取代。

迁移时还要盯这些破坏性变化：

- `v-model` 默认 prop / 事件名变了，`.sync` 改成 `v-model:prop`
- 过滤器 `filters` 移除，改用方法或 computed
- `$on` / `$off` / `$once` 事件总线移除，改用 mitt 或 Pinia
- `v-if` 和 `v-for` 优先级变化，Vue 3 里 `v-if` 更高
- 全局 API 从 `Vue.xxx` 改成 `createApp().xxx`
- `$listeners`、`$scopedSlots` 等实例属性调整

Options API 仍然能在 Vue 3 跑，所以迁移可以先升级构建和依赖，再逐步把复杂组件改成组合式。

面试收束：先对比 Proxy 和 defineProperty，再讲 Composition API 如何改善复用。最后点出 v-model、过滤器和生命周期这些迁移坑。能说明 Options API 仍可用，回答会更稳。
