---
id: vue-for-key
title: Vue 列表为什么要写 key？
category: Vue
hot: true
difficulty: medium
tags:
  - v-for
  - key
  - Diff
question: 请说明 v-for 中 key 的作用，以及为什么不建议用下标当 key。key 变化时组件会发生什么？没有稳定业务 id 时怎么处理？
answerFocus: key 用来标识节点身份，帮助 Vue 在同层 Diff 时判断哪些节点可以复用、哪些需要移动或重建。稳定且唯一的 key 能让插入、排序、删除时 DOM 和组件状态对上正确的数据。数组下标在插入、删除、排序时会变，容易让输入框内容、勾选状态错位。key 变化时，Vue 会把它当成新节点，旧组件卸载，新组件重新创建，内部状态也会丢掉。没有业务 id 时，用稳定字段组合，不要用随机数。只有静态且永不重排的列表，才勉强能用下标。
followUps:
  - question: 没有业务 id 时怎么办？
    answer: 尽量用稳定的业务字段组合出 key，比如类型加名称。不要用 Math.random 或每次渲染都变的值，否则列表会反复销毁重建。只有静态且永不重排、也没有内部状态的列表，才勉强能用下标。
  - question: key 变化时组件会发生什么？
    answer: Vue 会把它当成新节点，旧组件卸载，新组件重新创建，内部状态、未保存输入和生命周期都会重来。有时这正是你想要的，比如切换不同详情页时强制重置表单。
  - question: 为什么不建议在同一节点上同时写 v-if 和 v-for？
    answer: Vue 3 里 v-if 优先级更高，可能拿不到当前循环变量，意图也不清楚。应先计算过滤后的列表，或把 v-if 放到内层元素上。key 仍然要写在真正循环的那个节点或组件上。
---

`v-for` 更新列表时，Vue 要判断哪些节点能复用。`key` 就是这份身份证明。同层比较时，标签相同且 `key` 相同，才更可能复用已有 DOM 和组件实例。

看一个会错位的例子：

```vue
<script setup>
import { ref } from 'vue'

const list = ref([
  { id: 'a', name: 'Vue' },
  { id: 'b', name: 'React' },
])

function insert() {
  list.value.unshift({ id: 'c', name: 'TypeScript' })
}
</script>

<template>
  <div v-for="(item, index) in list" :key="index">
    <input :placeholder="item.name" />
  </div>
</template>
```

用户如果在第一行输入了内容，再点插入，原来的第一行数据变成了第二行，但下标 `0` 的那个 DOM 还在。输入框里的字会留在第一行，看起来就像“内容跑到了新数据上”。组件内部的 `ref`、未保存表单也会一起错位。

改成稳定 `key`：

```vue
<div v-for="item in list" :key="item.id">
  <input :placeholder="item.name" />
</div>
```

插入新数据时，Vue 能识别原来的 `a`、`b` 还在，只是位置变了，于是移动节点，而不是按位置重填内容。

`key` 还用来强制重建：

```vue
<UserForm :key="userId" :user-id="userId" />
```

`userId` 一变，旧表单卸载，新表单挂载，避免上一个用户的本地状态留下来。这是有意利用“key 变化就重建”。

选择 `key` 的原则：

- 兄弟节点之间唯一即可，不必全局唯一
- 用数据自带的稳定 id，不要用会随排序变化的下标
- 不要用随机数，每次渲染都会重建整表
- 组件和元素都可以写 `key`，写在 `v-for` 的那一层

Vue 3 的列表 Diff 会尽量复用节点，并处理移动。没有 `key` 时，它更依赖“就地复用”的默认策略，静态列表也许看不出问题，一旦重排就容易错。有 `key` 时，才能做基于身份的移动和增删。

`template v-for` 时，`key` 要写在 `template` 上，而不是只写在内部某个子节点上。否则身份信息挂不到循环单元。

```vue
<template v-for="item in list" :key="item.id">
  <dt>{{ item.name }}</dt>
  <dd>{{ item.desc }}</dd>
</template>
```

和 React 的 `key` 很像，但 Vue 的 `key` 还用在 `transition-group`、强制替换组件等场景。面试里先把“身份、复用、下标错位”讲清，再补一句 key 变化会重置状态。

面试收束：用插入列表导致输入框错位的例子说明 key 的意义。强调稳定业务 id，不要用 index 和随机数。能解释 key 变化会卸载重建，这题就够了。
