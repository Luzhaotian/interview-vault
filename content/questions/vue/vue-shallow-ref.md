---
id: vue-shallow-ref
title: shallowRef 和 shallowReactive 适合什么场景？
category: Vue
difficulty: medium
tags:
  - shallowRef
  - shallowReactive
  - 响应式
question: 请说明 shallowRef、shallowReactive 和普通 ref、reactive 的差别。什么时候不该做深层代理？修改浅层数据内部字段后，如何手动触发更新？
answerFocus: shallowRef 只追踪 .value 本身的替换，不会把对象内部做成深层响应式。shallowReactive 只代理对象第一层，嵌套字段就地修改不会自动触发更新。它们适合大型列表快照、第三方实例、只关心引用变化的数据，能降低深层代理成本。如果必须改内部值又要刷新界面，可以替换整个 .value，或调用 triggerRef。普通业务表单仍然用 ref 或 reactive 更省心。不要对已经被 Vue 深层代理过的对象再混用浅层 API，否则更新来源会变乱。
followUps:
  - question: 什么时候该用 shallowRef，而不是 ref？
    answer: 数据很大、嵌套很深，或者值是第三方类实例、图表实例、不可变快照时，用 shallowRef 更合适。你只在整体替换时希望触发更新。普通表单和需要深层响应的对象，继续用 ref 或 reactive。
  - question: 改了 shallowRef 内部字段，界面为什么不更新？
    answer: 因为浅层 ref 只在 .value 被替换时触发。内部字段就地修改不会被当成这次更新。需要刷新时，替换整个对象，或手动 triggerRef。不要以为改了内部值界面就会自动变。
  - question: shallowReactive 和 shallowRef 怎么选？
    answer: 需要直接改第一层字段、又不想深层代理时，用 shallowReactive。需要整体替换引用、或值可能是基本类型时，用 shallowRef。两者都是性能和可控性的选择，不是默认写法。
---

Vue 的 `ref` 和 `reactive` 默认是深层的。对象放进去后，嵌套字段也会被代理。大多数业务数据这样最省心，但大列表、第三方实例、不可变快照如果也深层代理，成本和意外更新都会变多。

```ts
import { shallowRef, triggerRef } from 'vue'

const list = shallowRef([{ id: '1', title: 'Vue' }])

list.value = [{ id: '2', title: 'React' }] // 会触发更新
list.value[0].title = 'changed' // 不会自动触发更新

triggerRef(list) // 手动通知依赖
```

`shallowRef` 的规则：

- `.value` 被替换时触发更新
- `.value` 内部就地修改，默认不触发
- 适合“整份换掉”的数据流

`shallowReactive` 的规则：

```ts
const state = shallowReactive({
  count: 0,
  nested: { ok: true },
})

state.count += 1 // 会更新
state.nested.ok = false // 不会自动更新
```

它只代理第一层。第一层字段变化能触发，嵌套对象仍是普通对象。

适用场景：

- 很大的只读列表，每次请求回来都整体替换
- ECharts、地图、编辑器这类第三方实例，不该被 Proxy 包一层
- 只关心引用变化的缓存结果
- 明确采用不可变更新的状态，比如每次都返回新数组

```ts
const chart = shallowRef<ECharts | null>(null)

onMounted(() => {
  chart.value = echarts.init(el.value)
})
```

如果用普通 `ref`，Vue 可能尝试代理这个实例，既没必要，也可能干扰第三方内部字段。

和不可变更新配合时：

```ts
list.value = list.value.map((item) => (item.id === '1' ? { ...item, title: 'next' } : item))
```

因为 `.value` 被换成了新数组，浅层 ref 也能触发更新。这和 React 里“换引用才更新”的思路接近。

`triggerRef` 只对 `shallowRef` 有意义。深层 `ref` 内部变化本来就会触发，不必手动触发。`shallowReactive` 如果改了嵌套字段，通常应改成替换第一层引用，而不是到处手动触发。

`readonly`、`shallowReadonly` 是另一组浅层 API，重点是禁止修改，不是性能。不要和 `shallowRef` 混为一谈。

普通表单不要一上来就浅层。深层响应式写起来更直接。只有在数据规模、第三方实例或更新模型确实需要时，再换成 shallow。

面试收束：先对比深层和浅层追踪的范围，再给出大对象和第三方实例的例子。说明就地修改不会更新，以及替换引用或 `triggerRef` 的处理方式。强调这不是默认选择。
