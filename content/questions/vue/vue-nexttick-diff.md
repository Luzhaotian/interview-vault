---
id: vue-nexttick-diff
title: Vue 的 nextTick 和 DOM 更新是什么关系？
category: Vue
hot: true
difficulty: hard
tags:
  - nextTick
  - 异步更新
  - 调度
question: 请说明 Vue 为什么需要 nextTick，以及数据变化后 DOM 何时才会更新。nextTick 和微任务、多次修改合并、在更新后读取布局有什么关系？
answerFocus: 修改响应式数据后，Vue 不会立刻改 DOM，而是把组件更新放进队列，等本轮同步代码结束后一起刷新。nextTick 用来等待这次 DOM 更新完成，再读取新节点、滚动位置或调用依赖布局的第三方库。同一事件循环里多次改数据，通常只会触发一轮渲染。nextTick 内部优先用微任务，所以它会在当前调用栈清空后、浏览器绘制前后的合适时机执行。它解决的是“等视图更新”，虚拟 DOM Diff 解决的是“怎么把新旧树变成最少的真实 DOM 操作”，两者相关但不是同一个问题。
followUps:
  - question: 为什么改完数据立刻读 DOM 还是旧的？
    answer: 因为组件更新是异步批量的。当前同步代码里读到的仍是更新前的 DOM。要等 Vue 刷新完，再在 nextTick 回调或 await nextTick() 之后读取。不要用 setTimeout 猜时间，除非只是临时排查。
  - question: 多次修改同一个状态，会渲染多次吗？
    answer: 通常不会。同一轮事件循环里的多次修改会进入同一个更新队列，组件按最新状态渲染一次。所以连续 count++ 三次，视图往往只更新到最终值。
  - question: nextTick 和微任务是什么关系？
    answer: Vue 3 的 nextTick 会把回调排进微任务队列，常见实现基于 Promise.then。它保证在当前同步代码和本轮组件刷新之后执行。它不是宏任务，也不等于浏览器已经完成绘制，读布局通常没问题，等像素上屏则还要看后续帧。
---

修改响应式数据后，Vue 的策略是：先记下“这个组件脏了”，等当前同步代码跑完，再统一重新渲染。这样做是为了合并更新，避免每改一个字段就操作一次真实 DOM。

所以这段代码拿不到新文本：

```vue
<script setup>
import { nextTick, ref } from 'vue'

const count = ref(0)
const label = (ref < HTMLElement) | (null > null)

async function inc() {
  count.value += 1
  console.log(label.value?.textContent) // 往往还是旧值
  await nextTick()
  console.log(label.value?.textContent) // 已经是新值
}
</script>

<template>
  <button @click="inc">
    <span ref="label">{{ count }}</span>
  </button>
</template>
```

`count.value += 1` 会触发组件的更新任务入队。当前函数还没结束，渲染任务不会立刻插进来。`nextTick` 返回的 Promise 会在 DOM 更新后兑现，这时再读 `textContent`、`offsetHeight`、滚动位置才可靠。

同一轮里的多次修改会被合并：

```ts
count.value += 1
count.value += 1
count.value += 1
await nextTick()
// 视图通常只渲染到最终的 count
```

这也是为什么不要在一次点击处理里假设“改一次就渲染一次”。如果中间步骤必须看到某次 DOM，说明状态设计可能有问题，或者你确实需要 `flush: 'sync'` 的 watcher，但这种写法成本高，不该当常规手段。

`nextTick` 的典型用途：

- 数据变了之后让输入框聚焦、选中文本
- 列表更新后滚到底部
- 展开面板后测量高度，再开启动画
- 等子组件渲染完，再调用依赖 DOM 的第三方库

```ts
async function open() {
  visible.value = true
  await nextTick()
  inputRef.value?.focus()
}
```

它和 Diff 的分工要分开讲。`nextTick` 回答“何时能看到更新后的 DOM”；Diff 回答“新旧虚拟节点怎么复用、移动、卸载”。列表 `key`、同层比较、Vue 3 的 PatchFlag，都属于后者。`nextTick` 等的是这一轮 patch 做完，并不负责计算差异本身。

实现上，Vue 会维护一个更新队列。组件的渲染 effect 被调度进队列，队列刷新时执行渲染和 patch。`nextTick` 把回调挂到这次刷新之后。因为用的是微任务，它会在当前宏任务结束前执行，比 `setTimeout` 更早。连续 `await nextTick()` 两次，一般也只是再等一轮微任务，不能当成“等浏览器画完”。如果必须等绘制，还要再配合 `requestAnimationFrame`。

Vue 2 和 Vue 3 都有 `nextTick`，心智模型一样：异步批量更新，更新后再读 DOM。Vue 3 在组合式 API 里更常见的是 `await nextTick()`。

面试收束：先说明数据变化不会同步改 DOM，再解释队列合并和 `nextTick` 的等待时机。能写出聚焦或滚到底部的例子，并主动把 nextTick 和 Diff 分开，这题就不会答混。
