---
id: vue-v-model
title: Vue 3 的 v-model 是怎么工作的？
category: Vue
hot: true
difficulty: medium
tags:
  - v-model
  - 组件通信
  - defineModel
question: 请说明原生输入框和组件上的 v-model 分别对应哪些属性和事件，以及如何支持多个绑定和修饰符。Vue 2 和 Vue 3 的默认约定有什么不同？defineModel 解决了什么问题？
answerFocus: 原生输入框上的 v-model 是值和事件的语法糖，文本框通常对应 value 和 input。Vue 3 组件 v-model 默认对应 modelValue 和 update:modelValue。多个绑定写成 v-model:title，对应 title 和 update:title。Vue 3.4 起可以用 defineModel 得到可写 ref，少写 props 和 emit 样板。trim、number、lazy 等修饰符会通过 modelModifiers 或参数对应的 modifiers 传给子组件。Vue 2 默认对应 value 和 input，并且一个组件只能有一个主要的 v-model，多个双向绑定要靠 .sync。
followUps:
  - question: Vue 2 的 v-model 和 Vue 3 有什么不同？
    answer: Vue 2 组件默认对应 value 和 input，自定义事件名要靠 model 选项。多个双向绑定常用 .sync，对应 update:prop。Vue 3 默认对应 modelValue 和 update:modelValue，一个组件可以有多个 v-model，.sync 不再作为推荐写法。
  - question: 修饰符在组件 v-model 里怎么拿到？
    answer: Vue 3 通过 modelModifiers 或对应参数名的 modifiers 传入，比如 titleModifiers。自定义组件要显式声明并处理这些修饰符，原生的 trim、number 不会自动套到组件内部逻辑上。
  - question: defineModel 和手写 props/emit 有什么差别？
    answer: defineModel 会在编译期生成对应的 prop 和 update 事件，并返回一个可写 ref。子组件改这个 ref 时，会自动通知父组件。它减少样板代码，但数据流仍然是父传子、子通知父，并没有变成真正的双向随意修改。
---

`v-model` 看起来像双向绑定，本质仍是单向数据流：父组件把值传下去，子组件通过事件把新值传回来。

原生控件上，编译器会按控件类型选择属性和事件：

- 文本框、textarea：`value` + `input`
- checkbox：`checked` + `change`
- radio、select：对应选中值和 `change`
- `.lazy` 会改成在 `change` 时同步
- `.trim` 去掉首尾空格
- `.number` 尽量转成数字

组件上的 Vue 3 约定是：

```vue
<UserName v-model="name" />
<!-- 等价于 -->
<UserName :modelValue="name" @update:modelValue="name = $event" />
```

子组件可以这样写：

```vue
<script setup>
const props = defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <input
    :value="props.modelValue"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>
```

多个绑定用参数区分：

```vue
<UserForm v-model:title="title" v-model:content="content" />
```

对应 `title` / `update:title`，以及 `content` / `update:content`。这取代了 Vue 2 里常见的 `.sync`。

Vue 3.4 的 `defineModel` 把样板收掉：

```vue
<script setup>
const title = (defineModel < string) > ('title', { default: '' })
</script>

<template>
  <input v-model="title" />
</template>
```

`title` 是可写的 computed ref。子组件写 `title.value = next` 时，会触发 `update:title`。默认的 `v-model` 对应 `defineModel()`，也就是 `modelValue`。

修饰符不会自动生效到组件内部，必须自己接：

```vue
<script setup>
const model = defineModel<string>()
const props = defineProps<{ modelModifiers?: { trim?: boolean } }>()

function onInput(event: Event) {
  let value = (event.target as HTMLInputElement).value
  if (props.modelModifiers?.trim) value = value.trim()
  model.value = value
}
</script>
```

带参数时，修饰符对象叫 `titleModifiers`。

Vue 2 的差别：

- 默认 prop 是 `value`，默认事件是 `input`
- 一个组件通常只有一个 `v-model`
- 其它字段双向更新靠 `:title.sync="title"` 和 `@update:title`
- Vue 3 迁移时，要把这些改成 `v-model:title`

不要在子组件里直接改 `props.modelValue`。prop 是只读的，改了既不符合单向数据流，也可能在开发环境收到警告。本地要编辑时，用 `defineModel`，或把 prop 同步到本地 ref，再在提交时 emit。后一种要注意父组件值变化时本地副本如何跟上。

`v-model` 也不适合所有通信。一次性通知、提交、删除，用普通事件更清楚。`v-model` 适合“这个值就是要和父组件保持同步”的输入状态。

面试收束：先讲原生和组件两套映射，再写 Vue 3 的 `modelValue` / `update:modelValue`。能对比 Vue 2 的 `value` / `input` 和 `.sync`，并说明 `defineModel` 只是语法糖，这题就完整了。
