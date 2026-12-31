---
id: vue-emits
title: Vue 组件如何向外抛事件？
category: Vue
hot: true
difficulty: easy
tags:
  - emits
  - 组件通信
question: 请说明子组件怎样通知父组件，以及 Vue 3 里为什么建议声明 emits。
answerFocus: 子组件用 emit 抛出事件，父组件用 v-on 或 @ 监听。声明 emits 能标明组件对外事件，也避免和原生事件监听混淆。
followUps:
  - question: emit 的事件会自动冒泡到更上层吗？
    answer: 不会。组件事件只传给直接父级。更上层要继续听，需要父组件再向外抛，或改用 store。
  - question: v-model 和普通 emit 是什么关系？
    answer: 组件 v-model 本质上也是约定好的 prop 加 update 事件。普通业务通知仍然用自定义事件更合适。
---

子组件不直接改父组件数据，而是抛事件：

```vue
<button @click="$emit('submit', payload)">提交</button>
```

父组件：

```vue
<UserForm @submit="handleSubmit" />
```

Vue 3 建议在 `emits` 里声明这些事件。这样组件接口更清楚，也能避免把 `submit` 这类名字误当成原生监听。

跨很多层时，不要层层转发到失控，优先考虑 provide/inject 或 Pinia。
