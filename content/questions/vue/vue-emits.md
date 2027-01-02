---
id: vue-emits
title: Vue 组件如何向外抛事件？
category: Vue
difficulty: easy
tags:
  - emits
  - 组件通信
question: 请说明子组件怎样通知父组件，以及 Vue 3 里为什么建议声明 emits。组件事件会冒泡吗？和原生事件、v-model、attrs 透传是什么关系？
answerFocus: 子组件用 emit 抛出事件，父组件用 v-on 或 @ 监听。声明 emits 能标明组件对外事件，也能避免和原生事件监听混淆，并让 TypeScript 检查参数。组件事件不会自动冒泡到更上层，只传给直接父级。更上层要继续听，需要父组件再向外抛，或改用 store。v-model 本质上也是约定好的 prop 加 update 事件。未声明的监听器可能落到 attrs 里，封装组件时要注意透传和重复触发。跨很多层时，不要层层转发到失控。
followUps:
  - question: emit 的事件会自动冒泡到更上层吗？
    answer: 不会。组件事件只传给直接父级。更上层要继续听，需要父组件再向外抛，或改用 provide/inject、Pinia。不要把组件事件理解成 DOM 冒泡。
  - question: v-model 和普通 emit 是什么关系？
    answer: 组件 v-model 本质上也是约定好的 prop 加 update 事件。普通业务通知，比如提交、删除、选中，仍然用自定义事件更合适。不要把所有子传父都改成 v-model。
  - question: 为什么 Vue 3 建议声明 emits？
    answer: 声明后，组件接口更清楚，TypeScript 也能检查事件名和参数。未声明的监听器可能被当成 attrs 落到根节点上，和原生 click 混在一起，导致一次点击触发两次。声明 emits 可以避免这种混淆。
---

子组件不直接改父组件数据，而是抛事件，让持有状态的那一层去改。

```vue
<!-- 子 -->
<script setup lang="ts">
const emit = defineEmits<{
  submit: [payload: { name: string }]
  cancel: []
}>()

function onSubmit() {
  emit('submit', { name: 'Ada' })
}
</script>

<template>
  <button @click="onSubmit">提交</button>
  <button @click="emit('cancel')">取消</button>
</template>

<!-- 父 -->
<UserForm @submit="handleSubmit" @cancel="visible = false" />
```

`defineEmits` 在 `script setup` 里是编译宏。声明之后：

- 父组件能看到这个组件会发出哪些事件
- 事件名写成 `submit`，不要和原生事件随便撞车
- TypeScript 能检查 payload

Vue 3 里，如果一个事件没有出现在 `emits` 声明中，父组件的 `@click` 可能被当成原生监听落到子组件根节点。子组件内部再 `$emit('click')` 时，就可能触发两次。声明 `emits: ['click']` 后，Vue 会把它当成组件事件，不再当原生 attrs 透传。

组件事件不冒泡：

```vue
<GrandParent>
  <Parent>
    <Child @save="..." />
  </Parent>
</GrandParent>
```

`Child` 发出的 `save` 只会到 `Parent`。`GrandParent` 听不到，除非 `Parent` 再 emit 一次。层数一多，这种层层转发会很烦，这时应考虑 provide/inject 或 Pinia，而不是把事件总线重新请回来。

事件名习惯用 kebab-case 写在模板里，脚本里可以按声明使用。Vue 会做对应转换。payload 可以是任意值，多个参数也能传，但更推荐传一个对象，后续加字段更稳。

和 `v-model` 的关系：

```vue
<UserName :modelValue="name" @update:modelValue="name = $event" />
```

这仍然是 emit，只是事件名约定成了 `update:modelValue`。输入同步用它，业务动作仍用 `submit`、`delete` 这类名字。

`.once`、`.stop` 这些修饰符对组件事件的含义和原生不完全一样。组件上的 `.stop` 不会按 DOM 冒泡去理解，因为组件事件本来就不冒泡。需要阻止原生点击冒泡时，应在子组件内部处理原生事件。

Options API 里用 `this.$emit('submit', payload)`，并在 `emits` 选项里声明。组合式里用 `defineEmits` 返回的 `emit` 函数。不要在子组件里通过模板 ref 直接改父组件状态，事件才是对外的正式出口。

面试收束：先写 emit 和父组件监听，再强调事件不冒泡、必须声明 emits。能说明它和 v-model、attrs 透传的关系，这题就完整了。
