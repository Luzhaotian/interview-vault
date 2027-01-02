---
id: vue-composition
title: Composition API 比 Options API 好在哪？
category: Vue
hot: true
difficulty: medium
tags:
  - Composition API
  - composable
  - script setup
question: 为什么 Vue 3 要引入 Composition API？它如何改善逻辑复用和 TypeScript 体验？composable 和 mixin 有什么区别？script setup 做了哪些简化？
answerFocus: Composition API 按功能组织代码，而不是按 data、methods、computed 拆散。同一功能的状态、计算和副作用可以放在一起，并用 composable 复用。它比 mixin 来源更清楚，没有选项合并带来的重名和隐式注入。script setup 让顶层绑定自动暴露给模板，defineProps、defineEmits 也更直接。Options API 在小组件里仍然直观，Vue 3 并不禁止它。组合式函数要注意在 setup 同步阶段调用，才能正确绑定生命周期和当前实例。
followUps:
  - question: composable 和 mixin 有什么区别？
    answer: composable 来源清楚，变量从哪个函数返回一目了然，也可以传参、组合多个逻辑。mixin 会把选项合并进组件，容易重名、来源难查，TypeScript 也不好推导。Vue 3 更推荐 composable。
  - question: script setup 做了哪些简化？
    answer: 顶层绑定会自动暴露给模板，不必再写 return。组件、指令也能直接用。defineProps、defineEmits、defineModel 都是编译宏，样板代码少很多。需要额外选项时，可以用 defineOptions。
  - question: 为什么 composable 通常要在 setup 里同步调用？
    answer: onMounted、watch、provide 这些 API 依赖当前组件实例。如果在异步回调或普通函数里才调用，实例上下文可能已经丢了，生命周期也绑不上。异步请求可以放在 composable 内部，但 composable 本身应在 setup 同步执行。
---

Options API 在小组件里很直观：数据放 `data`，方法放 `methods`，计算放 `computed`。功能一多，同一个逻辑会被拆到各处。一个“搜索 + 分页 + 请求”可能同时出现在 `data`、`watch`、`methods`、`mounted` 里，阅读时要来回跳。

Composition API 允许按功能收拢：

```vue
<script setup>
import { computed, onMounted, ref, watch } from 'vue'

const keyword = ref('')
const page = ref(1)
const list = ref<string[]>([])

const query = computed(() => ({ keyword: keyword.value, page: page.value }))

async function load() {
  list.value = await fetchList(query.value)
}

watch(query, load)
onMounted(load)
</script>
```

相关状态和副作用挨在一起。再往前一步，就可以抽成 composable：

```ts
export function useSearch() {
  const keyword = ref('')
  const page = ref(1)
  const list = ref<string[]>([])

  async function load() {
    list.value = await fetchList({ keyword: keyword.value, page: page.value })
  }

  watch([keyword, page], load)
  onMounted(load)

  return { keyword, page, list, load }
}
```

组件里只写 `const { keyword, page, list } = useSearch()`。这就是组合式最直接的收益：逻辑复用不再依赖选项合并。

和 mixin 对比：

- mixin 把 `data`、`methods` 混进组件，字段从哪来要靠记忆
- 多个 mixin 同名时，覆盖规则不直观
- 模板里突然出现的方法，很难跳到定义
- composable 的返回值是显式的，重名时调用方自己改名
- composable 可以接收参数，也能在内部继续调用别的 composable

TypeScript 体验也更好。`ref`、`computed` 的类型能顺着推断走，`defineProps<{ id: string }>()` 直接得到 props 类型。Options API 也能写类型，但 `this` 上的字段推导更绕。

`script setup` 的简化：

- 顶层 `ref`、函数、import 的组件自动暴露给模板
- 不用 `export default { setup() { return { ... } } }`
- `defineProps`、`defineEmits`、`defineExpose`、`defineModel` 是编译宏
- 默认关闭的属性和事件透传，仍可通过 `$attrs` 控制

```vue
<script setup lang="ts">
const props = defineProps<{ title: string }>()
const emit = defineEmits<{ submit: [id: string] }>()
</script>
```

组合式不是没有约束。`useSearch()` 应在 `setup` 或 `<script setup>` 顶层同步调用，这样 `onMounted` 才能注册到当前组件。在 `setTimeout` 里再调用 `onMounted`，通常已经晚了。

`reactive` 解构、`watch` 监听 props，这些响应式细节在组合式里更显眼，因为你直接操作 `ref` 和 getter。Options API 把一部分细节藏在 `this` 后面，但问题并没有消失。

Options API 仍然适合简单展示组件，也方便 Vue 2 迁移。新的复杂逻辑、跨组件复用，优先组合式。

面试收束：先讲 Options API 把同一功能拆散的问题，再写一个 composable。对比 mixin 的来源不清，并说明 `script setup` 减少样板。最后提醒 composable 要在 setup 同步调用。
