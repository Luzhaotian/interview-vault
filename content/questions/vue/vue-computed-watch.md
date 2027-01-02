---
id: vue-computed-watch
title: computed 和 watch 怎么选？
category: Vue
hot: true
difficulty: medium
tags:
  - computed
  - watch
  - 副作用
question: computed 和 watch 分别适合什么场景？为什么不建议用 watch 去同步派生状态？computed 的缓存、可写 computed 和 watch 的新旧值分别怎么理解？
answerFocus: computed 用来声明由已有状态算出的值，有缓存，依赖不变就复用上次结果。watch 用来在数据变化后做副作用，比如请求、写本地存储、操作第三方实例。能算出来的值优先用 computed，不要用 watch 再存一份，否则容易漏更新、出现两份状态。computed 默认懒计算，只有依赖变了并且有人读取时才重算。需要旧值、精确指定监听源时用 watch。只是派生展示文案时，不要上 watch。
followUps:
  - question: watchEffect 和 watch 有什么区别？
    answer: watch 需要明确指定依赖，还能拿到新旧值，默认懒执行。watchEffect 会自动收集回调里用到的响应式依赖，并立即执行一次。需要旧值或精确控制监听哪些源时用 watch；副作用依赖直观、写出来就会读到时用 watchEffect。
  - question: computed 什么时候会重新计算？
    answer: 只有它依赖的响应式数据变了，并且有人读取这个 computed 时，才会重新计算。没人用时可以保持脏标记，避免无谓运算。依赖没变时重复读取会直接返回缓存。computed 里不要做请求这类副作用。
  - question: 可写 computed 适合什么场景？
    answer: 适合把一份状态映射成另一种读写形式，比如把分和元、全名和姓与名互相转换。getter 负责展示，setter 负责写回源状态。它仍然是派生关系，不要在 setter 里偷偷做无关副作用。
---

选择标准很简单：能从现有状态算出来的，用 `computed`；状态变了之后要对外部世界做事，用 `watch`。

```vue
<script setup>
import { computed, ref, watch } from 'vue'

const keyword = ref('')
const list = ref(['vue', 'react', 'typescript'])

const filtered = computed(() => list.value.filter((item) => item.includes(keyword.value)))

watch(keyword, (next, prev) => {
  console.log('keyword changed', prev, '->', next)
})
</script>
```

`filtered` 是派生数据。`keyword` 或 `list` 变了，下次读取 `filtered` 才重新过滤。模板里写 `{{ filtered }}` 就会读取它。依赖没变时，重复读取走缓存。

反例是用 `watch` 同步第二份状态：

```ts
const filtered = ref<string[]>([])

watch(
  [keyword, list],
  () => {
    filtered.value = list.value.filter((item) => item.includes(keyword.value))
  },
  { immediate: true },
)
```

这段代码能跑，但你多维护了一份 `filtered`。漏掉 `immediate`、漏掉某个依赖、或在别处直接改 `filtered`，界面就会和源数据不一致。`computed` 把关系写成声明，来源只有一处。

`watch` 适合这些副作用：

- 路由参数变了重新请求
- 把筛选条件同步到 URL 或 localStorage
- 值变化后调用图表库、播放器实例
- 需要比较新旧值，决定要不要重置页码

```ts
watch(
  () => route.params.id,
  async (id) => {
    detail.value = await fetchDetail(String(id))
  },
  { immediate: true },
)
```

监听对象内部字段时，要写成 getter：`watch(() => state.count, ...)`。直接 `watch(state.count)` 监听的是当时的普通值。深度监听 `deep: true` 会遍历嵌套对象，成本更高，能监听具体字段就不要图省事开 deep。

`computed` 默认只读。可写版本适合双向映射：

```ts
const firstName = ref('Ada')
const lastName = ref('Lovelace')

const fullName = computed({
  get: () => `${firstName.value} ${lastName.value}`,
  set: (value: string) => {
    const [first, last] = value.split(' ')
    firstName.value = first ?? ''
    lastName.value = last ?? ''
  },
})
```

`computed` 里不要发请求、不要改别的状态。它应该是纯的派生。需要副作用时，让 `watch` 去读这个 computed，或直接读源状态。

和 `watchEffect` 的边界：`watchEffect` 自动收集依赖，适合“这段副作用用到什么就跟什么”。需要旧值、需要在依赖变化前做清理、或不想立刻执行时，用 `watch`。

面试收束：先给选择标准，再写一个 computed 过滤和一个 watch 请求。强调不要用 watch 同步派生状态，并补上缓存和懒计算。被问到 watchEffect 时再展开自动收集依赖。
