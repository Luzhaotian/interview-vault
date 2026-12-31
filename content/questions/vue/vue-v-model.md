---
id: vue-v-model
title: Vue 3 的 v-model 是怎么工作的？
category: Vue
hot: true
difficulty: medium
tags:
  - v-model
  - 组件通信
question: 请说明组件上的 v-model 对应哪些 props 和事件，以及如何支持多个绑定。
answerFocus: Vue 3 组件 v-model 默认对应 modelValue 和 update:modelValue。多个绑定写成 v-model:title，对应 title 和 update:title。defineModel 可以少写样板代码。
followUps:
  - question: Vue 2 的 v-model 和 Vue 3 有什么不同？
    answer: Vue 2 默认对应 value 和 input；Vue 3 默认对应 modelValue 和 update:modelValue，并且一个组件可以有多个 v-model。
  - question: 修饰符在组件 v-model 里怎么拿到？
    answer: Vue 3 通过 modelModifiers 或对应参数名的 modifiers 传入。自定义组件要显式声明并处理这些修饰符。
---

在原生输入框上，`v-model` 是值和事件的语法糖。在组件上，Vue 3 默认约定是：

- 父组件传入 `modelValue`
- 子组件触发 `update:modelValue`

```vue
<UserName v-model="name" />
<!-- 等价于 -->
<UserName :modelValue="name" @update:modelValue="name = $event" />
```

多个绑定用参数区分：`v-model:title="title"` 对应 `title` 和 `update:title`。Vue 3.4 起可以用 `defineModel()`，在子组件里直接得到可写的 ref。

`.trim`、`.number` 这类修饰符会通过 `modelModifiers` 传给子组件。Vue 2 默认是 `value` 和 `input`，并且一个组件只能有一个 `v-model`。
