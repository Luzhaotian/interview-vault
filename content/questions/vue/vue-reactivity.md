---
id: vue-reactivity
title: Vue 3 响应式是怎么实现的？
category: Vue
hot: true
difficulty: medium
tags:
  - 响应式
  - Proxy
  - track
  - trigger
question: 请说明 Vue 3 如何通过 Proxy 实现响应式，以及依赖收集 track 和触发更新 trigger 的过程。它和 Vue 2 的 defineProperty 有什么本质差别？
answerFocus: Vue 3 用 Proxy 代理对象，用 getter/setter 代理 ref。读取时如果当前有正在运行的 effect，就 track 把这个 effect 收集进该属性的依赖集合；修改时 trigger 通知这些 effect 重新执行。组件渲染、computed、watch 本质上都是 effect。reactive 会深层代理普通对象，Map、Set 等集合类型走单独的代理逻辑。相比 Vue 2 的 Object.defineProperty，Proxy 能监听到新增属性、删除属性和数组索引变化，也不必初始化时递归遍历所有字段。解构 reactive 会拿到普通值，响应式会断，需要 toRefs 或直接访问原对象。
followUps:
  - question: 为什么 Vue 3 不再用 Object.defineProperty？
    answer: defineProperty 只能劫持已有属性的 get/set，难以监听新增属性、删除属性和数组下标变化，初始化时还要递归遍历。Proxy 可以代理整个对象，拦截 get、set、deleteProperty、has、ownKeys 等操作，响应式覆盖面更完整。
  - question: reactive 解构后为什么会丢失响应式？
    answer: 解构拿到的是当时的普通值或普通引用，不再经过 Proxy 的 get。后续修改原对象时，解构出来的变量不会自动更新，依赖收集也收集不到它。需要保持响应式时用 toRefs，或继续通过原对象访问。
  - question: track 和 trigger 分别发生在什么时候？
    answer: 读取响应式属性时，如果当前存在 active effect，就 track 收集依赖。修改属性时 trigger 遍历该属性的依赖并重新调度。同一个 effect 再次执行前会清理旧依赖，避免已经不再读取的属性继续触发它。
---

先给一句能落地的定义：Vue 3 的响应式是“读的时候记住谁在用，写的时候通知这些人重跑”。

`reactive` 用 `Proxy` 包住对象。组件 `setup` 或渲染函数执行时，会进入一个 effect。渲染过程中读到 `state.count`，就会走到 Proxy 的 `get`。如果当前有 active effect，Vue 调用 `track`，把这个 effect 记到 `count` 的依赖集合里。之后某处执行 `state.count++`，走到 `set`，Vue 调用 `trigger`，通知所有依赖 `count` 的 effect 重新跑。组件于是重新渲染。

可以把它想成简化模型：

```ts
const targetMap = new WeakMap<object, Map<PropertyKey, Set<Effect>>>()
let activeEffect: Effect | null = null

function track(target: object, key: PropertyKey) {
  if (!activeEffect) return
  let depsMap = targetMap.get(target)
  if (!depsMap) targetMap.set(target, (depsMap = new Map()))
  let deps = depsMap.get(key)
  if (!deps) depsMap.set(key, (deps = new Set()))
  deps.add(activeEffect)
}

function trigger(target: object, key: PropertyKey) {
  targetMap
    .get(target)
    ?.get(key)
    ?.forEach((effect) => effect.run())
}
```

真实实现还要处理嵌套 effect、调度队列、只读代理、浅层代理和数组的特殊情况，但面试时把 `track` / `trigger` 这条主链路讲清就够。

`ref` 适合基本类型，因为它把值包在 `{ value }` 里，通过 `.value` 的 getter/setter 做同样的收集和触发。对象也可以放进 `ref`，此时 `.value` 里通常会再被 `reactive` 深层代理。

```vue
<script setup>
import { reactive, ref, computed } from 'vue'

const count = ref(0)
const state = reactive({ name: 'vue', nested: { ok: true } })
const double = computed(() => count.value * 2)
</script>
```

模板里 `count` 会自动解包，脚本里必须写 `count.value`。`computed` 也是 effect：它读取 `count.value` 时收集依赖，`count` 变化后把自己标脏，下次读取再重新计算。

和 Vue 2 对比：

- Vue 2 在初始化时用 `Object.defineProperty` 递归劫持已有属性
- 后来新增的键没有 getter/setter，界面不会自动更新，需要 `Vue.set` / `this.$set`
- 数组要额外重写 `push`、`splice` 等方法，直接改下标或 `length` 不够完整
- Vue 3 的 Proxy 可以拦截新增、删除、`in`、遍历和数组索引

`reactive` 只代理普通对象。`Map`、`Set`、`WeakMap` 走集合类型的专用处理。DOM 节点、组件实例这类对象通常会被跳过或只做浅层处理，避免把宿主对象递归代理坏。

常见失效：

```ts
const state = reactive({ count: 0 })
let { count } = state
count += 1 // 改的是普通数字，界面不会变

const { count: countRef } = toRefs(state)
countRef.value += 1 // 仍然连着原对象
```

展开、解构、把 `state.count` 传给普通函数，都可能让后续读写离开 Proxy。模板里直接用 `state.count` 没问题，因为渲染 effect 会再次走 `get`。

`readonly` 和 `shallowReactive` 是同一套机制的变体：前者拦截写入并报警，后者只代理第一层。大型不可变数据或第三方实例，不必深层递归代理。

面试收束：先讲 Proxy 拦截读写，再讲 `track` 收集、`trigger` 通知。能对比 Vue 2 的 defineProperty，并指出解构会断响应式，这题就立住了。nextTick、调度队列可以留给后续追问。
