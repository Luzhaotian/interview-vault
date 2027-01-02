---
id: vue-props
title: Vue 里 props 是什么？
category: Vue
difficulty: easy
tags:
  - props
  - 单向数据流
  - 组件
question: 请说明 Vue 组件为什么要用 props，以及子组件能不能直接修改 props。对象和数组 props、默认值、单向数据流和 attrs 透传分别要注意什么？
answerFocus: props 是父组件传给子组件的输入，子组件应读取 props，不应直接改它。需要变化时，通过事件通知父组件更新后再传下来。这就是单向数据流：数据向下，事件向上。对象和数组仍是引用传递，子组件改内部字段时，父组件的数据也可能一起变。props 是只读的，开发环境里直接赋值会警告。根据 props 算出的展示值用 computed，不要再存一份容易过期的本地状态。未声明为 props 的属性会落到 attrs，封装组件时要注意透传。
followUps:
  - question: 为什么不建议在子组件里直接改 props？
    answer: 数据来源会变乱，父组件也不知道值被谁改过。单向数据流要求修改发生在持有这份数据的地方。子组件如果确实要编辑，应 emit 新值，或用 defineModel 走明确的更新事件。
  - question: props 可以传函数或对象吗？
    answer: 可以。对象和数组仍是引用传递，子组件改内部字段时，父组件的数据也可能一起变。需要隔离时，子组件先拷贝再改，或者约定只读，修改一律通过事件完成。
  - question: 为什么不建议把 props 同步成一份本地 state 再改？
    answer: 本地副本和 props 容易不同步。父组件后来更新了 props，本地值如果没有跟上，界面就会显示旧数据。只有在“打开弹窗时用 props 初始化一次草稿”这种明确场景，才值得做本地副本，并且要处理重置。
---

可以把 props 理解成组件的参数。父组件决定传入题目、开关、列表，子组件按这些输入渲染。

```vue
<!-- 父 -->
<QuestionCard :title="item.title" :difficulty="item.difficulty" />

<!-- 子 -->
<script setup lang="ts">
const props = defineProps<{
  title: string
  difficulty: string
}>()
</script>

<template>
  <h3>{{ props.title }}</h3>
</template>
```

基本约定：

- 父组件通过属性把数据传下来
- 子组件声明自己接收哪些 props
- 子组件不要直接给 props 重新赋值
- 需要改数据时，用事件把新值传回父组件

```vue
<script setup>
const props = defineProps<{ modelLike: string }>()
const emit = defineEmits<{ change: [value: string] }>()
</script>

<template>
  <input :value="props.modelLike" @input="emit('change', $event.target.value)" />
</template>
```

直接写 `props.modelLike = next` 是错的。prop 是只读代理，开发环境会警告，生产环境即使看起来改了，也破坏了数据来源。

对象 props 的陷阱更隐蔽：

```ts
const props = defineProps<{ user: { name: string } }>()
props.user.name = 'Lin' // 没有改 props 本身，但改了父组件对象内部
```

父组件如果把同一个对象传给多个子组件，这种就地修改会互相影响。展示型组件应把对象当只读；编辑型组件拷贝一份草稿，提交时再 emit。

默认值和校验：

```ts
const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md'
    tags?: string[]
  }>(),
  {
    size: 'md',
    tags: () => [],
  },
)
```

对象和数组的默认值必须用工厂函数，避免多个实例共享同一份引用。TypeScript 项目里，类型声明和运行时声明要选一种主写法，不要互相打架。

根据 props 派生展示值：

```ts
const label = computed(() => `${props.difficulty} · ${props.title}`)
```

不要再 `const label = ref(props.title)` 存一份。除非你明确要做“可编辑草稿”，否则本地副本会过期。

`boolean` props 要注意传值方式。`<Switch disabled />` 在 Vue 里会被当成 `disabled=true`。从 HTML 习惯写成 `disabled="false"` 反而容易错。

未声明的属性会进入 `attrs`，包括 class、style 和事件监听。封装输入框时，常用 `v-bind="$attrs"` 把原生属性透传到内部 `input`。`inheritAttrs: false` 可以关掉默认落到根节点的行为。

面试收束：先讲 props 是输入、子组件不能直接改，再强调对象引用和本地副本的坑。能说明单向数据流和 attrs 透传，这题就超过了“props 就是参数”的一句话。
