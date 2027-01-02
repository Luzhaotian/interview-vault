---
id: vue-ref-reactive
title: ref 和 reactive 怎么选？
category: Vue
hot: true
difficulty: medium
tags:
  - ref
  - reactive
  - toRefs
question: ref 和 reactive 有什么区别？日常开发中如何选择？模板解包、整体替换、解构和 toRef/toRefs 分别要注意什么？
answerFocus: ref 可以包任意值，脚本里通过 .value 访问，模板中会自动解包。reactive 只能代理对象，访问属性和普通对象一样，但不能整体替换后再让原变量指向新对象。基本类型、可能被整体替换的值优先 ref；一组相关字段也可以用 reactive，但解构会丢失响应式，需要 toRefs。把 ref 放进 reactive 对象时会自动解包，再取出来仍是原来的值语义。需要保持对 props 某个字段的响应式引用时用 toRef。大型对象或只关心引用变化时，用 shallowRef 或 shallowReactive 降低深层代理成本。
followUps:
  - question: shallowRef 适合什么场景？
    answer: 适合大型对象、第三方实例或只想替换整个值、不希望深层递归代理的数据。它只在 .value 被替换时触发更新，内部字段就地修改不会自动触发。如果改了内部值又要刷新，需要手动 triggerRef。
  - question: toRefs 解决什么问题？
    answer: 它把 reactive 对象的每个属性转成 ref，解构后仍能保持响应式。组合函数返回一组状态时，也常用 toRefs，避免调用方解构后失去更新。单个属性用 toRef，还能保持和源对象的连接。
  - question: 为什么不建议把 reactive 对象整体重新赋值？
    answer: reactive 返回的是代理对象，变量本身指向这个代理。写成 state = reactive(newState) 只会让局部变量指向新代理，模板和其它闭包如果还握着旧代理，就不会跟着变。需要整体替换时用 ref，改 .value 更直接。
---

两者都能做响应式，差别在“值放在哪、怎么访问、能不能换掉整个值”。

```vue
<script setup>
import { reactive, ref } from 'vue'

const count = ref(0)
const form = reactive({
  name: '',
  age: 18,
})

count.value += 1
form.name = 'Ada'
</script>

<template>
  <p>{{ count }} {{ form.name }}</p>
</template>
```

`ref` 的规则：

- 脚本里读写都要 `.value`
- 模板、以及作为 reactive 对象的属性时，会自动解包
- 可以包数字、字符串、布尔，也可以包对象
- 整体替换写成 `count.value = 1` 或 `user.value = nextUser`

`reactive` 的规则：

- 只能用于对象、数组、Map、Set 这类引用类型
- 访问 `form.name` 即可，不必 `.value`
- 不能 `form = { name: 'next' }` 这种整体替换，否则原代理丢了
- 解构会断响应式

选择建议：

- 单个值、开关、请求结果、可能被整体换掉的列表：优先 `ref`
- 表单这种一组字段一起改、又不需要整体换对象：可以用 `reactive`
- 组合函数对外返回状态：更推荐 `ref` 或 `toRefs`，调用方解构更安全
- 团队统一用 `ref` 也可以，少记一套规则

解构失效是最高频的坑：

```ts
const state = reactive({ count: 0, name: 'vue' })

let { count } = state
count += 1 // 界面不变

const { count: countRef, name } = toRefs(state)
countRef.value += 1 // 界面会变
```

`toRef` 适合从 props 或 reactive 对象上取出单个字段，并保持连接：

```ts
const props = defineProps<{ title: string }>()
const title = toRef(props, 'title')
```

`props` 本身是只读的响应式对象。直接解构 `const { title } = props` 在普通脚本里会失去响应式；在 `script setup` 的模板里用 `title` 仍然可以，因为编译器会处理。把 props 字段传给 `watch` 时，要写成 `() => props.title` 或 `toRef(props, 'title')`，不要 `watch(props.title)`。

`ref` 放进 `reactive` 会自动解包：

```ts
const count = ref(0)
const state = reactive({ count })
state.count += 1 // 不用写 state.count.value
```

数组或 Map 里的 `ref` 不会按同样方式解包，读取时仍可能要 `.value`。这也是“能不用嵌套就不用嵌套”的原因。

`reactive` 还有一个替换陷阱：

```ts
let state = reactive({ list: [] as string[] })
state = reactive({ list: ['vue'] })
```

如果模板绑定的是旧的 `state` 引用，或者 `state` 被闭包按旧值捕获，界面不会按你的预期更新。列表、详情对象需要整体替换时，用 `ref` 更稳。

`shallowRef` / `shallowReactive` 留给大数据和外部实例。普通业务表单不必一上来就浅层。

面试收束：先讲 `.value` 和解包，再讲整体替换和解构失效。给出“基本类型和可替换值用 ref”的选择标准，并补上 `toRefs`，这题就够应付日常和追问。
