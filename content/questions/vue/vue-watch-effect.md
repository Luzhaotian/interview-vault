---
id: vue-watch-effect
title: watch 和 watchEffect 怎么选？
category: Vue
hot: true
difficulty: medium
tags:
  - watch
  - watchEffect
  - 副作用
question: 请说明 watch 和 watchEffect 的差别，以及各自适合什么场景。flush、immediate、deep、清理函数和竞态分别怎么处理？
answerFocus: watch 显式指定依赖，能拿到新旧值，默认懒执行，适合“某个源变了再做事”。watchEffect 自动收集回调里用到的响应式依赖，并立即执行一次，适合依赖直观、不关心旧值的副作用。回调里读了哪些响应式数据，watchEffect 就依赖哪些，不小心读到额外状态会导致频繁触发。异步副作用要用 onCleanup 或返回的清理函数取消过期请求。需要在 DOM 更新后执行时，把 flush 设为 post。只是派生数据时，两者都不如 computed。
followUps:
  - question: 什么时候必须用 watch？
    answer: 需要旧值、需要精确控制监听哪些源，或不想一创建就执行时，用 watch 更清楚。监听多个源、或者只想在某个字段变化时重置分页，也适合 watch。watchEffect 拿不到旧值，也不方便表达“我只关心这两个源”。
  - question: watchEffect 容易踩什么坑？
    answer: 回调里读了哪些响应式数据，它就依赖哪些。不小心读到额外状态，会导致副作用被频繁触发。异步回调里如果在 await 之后才读响应式值，这些值可能收集不到，因为依赖收集发生在同步执行阶段。
  - question: 请求竞态怎么处理？
    answer: 在清理函数里取消上一次请求，或用递增序号忽略过期响应。watch 的回调第三个参数 onCleanup，以及 watchEffect 的 onCleanup，都会在下次执行前或停止侦听时调用。不要让先发出的慢请求覆盖后发出的新结果。
---

两者都能在响应式数据变化时跑副作用，差别在依赖怎么声明、何时首次执行、能不能拿到旧值。

```vue
<script setup>
import { ref, watch, watchEffect } from 'vue'

const id = ref('1')
const detail = ref('')

watch(
  id,
  async (next, prev, onCleanup) => {
    const controller = new AbortController()
    onCleanup(() => controller.abort())
    const res = await fetch(`/api/q/${next}`, { signal: controller.signal })
    detail.value = await res.text()
  },
  { immediate: true },
)

watchEffect(async (onCleanup) => {
  const current = id.value
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  const res = await fetch(`/api/q/${current}`, { signal: controller.signal })
  detail.value = await res.text()
})
</script>
```

`watch` 的特点：

- 依赖要显式写出来：`id`、`() => props.id`、`[id, keyword]`
- 默认懒执行，第一次变化才跑；`immediate: true` 会立刻跑一次
- 能拿到 `next` 和 `prev`
- 对象默认浅监听，深层变化需要 `deep: true` 或监听具体字段

`watchEffect` 的特点：

- 立即执行
- 执行过程中同步读到的响应式值会被自动收集
- 没有旧值
- 依赖隐藏在回调里，写起来短，也更容易误收集

`watchEffect` 的依赖收集只发生在同步阶段。下面这种写法会漏依赖：

```ts
watchEffect(async () => {
  await Promise.resolve()
  console.log(id.value) // 这次读取发生在 await 之后，可能收集不到
})
```

正确做法是先把需要的值读出来，再去做异步：

```ts
watchEffect(async (onCleanup) => {
  const current = id.value
  // 再用 current 发请求
})
```

`flush` 决定副作用何时跑：

- `'pre'`：默认，组件更新前执行
- `'post'`：组件 DOM 更新后执行，适合读布局、操作真实节点
- `'sync'`：同步执行，容易在一次更新里被反复触发，一般只留给调试或极少数场景

```ts
watch(id, callback, { flush: 'post' })
watchEffect(callback, { flush: 'post' })
```

清理函数用来取消订阅、清定时器、中断请求。`watch` 在下一次回调前和侦听器停止时都会调用 `onCleanup`。组件卸载时，`script setup` 里创建的 watcher 会自动停止；如果在组件外创建，要自己调用返回的 stop 函数。

监听 props 或 reactive 字段时：

```ts
const props = defineProps<{ id: string }>()

watch(
  () => props.id,
  (id) => {
    /* ... */
  },
)

watchEffect(() => {
  console.log(props.id)
})
```

不要写 `watch(props.id, ...)`，那只是把当时的字符串传进去。

深度监听会递归遍历，嵌套大对象时成本高，还可能让新旧值看起来一样，因为它们常常是同一个引用。能写成 `() => state.query.keyword` 就不要 `deep: true`。

如果只是由现有状态算出新值，优先用 `computed`。`watch` 和 `watchEffect` 都是副作用工具，不是派生数据工具。

面试收束：用“显式依赖 + 新旧值”对“自动收集 + 立即执行”把两者分开。再补上异步依赖收集、清理竞态和 `flush: 'post'`。能指出 watchEffect 误读额外状态的问题，这题就完整了。
