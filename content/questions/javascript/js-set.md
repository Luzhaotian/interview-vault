---
id: js-set
title: Set 适合什么场景？
category: JavaScript
difficulty: easy
tags:
  - Set
  - 去重
question: 请说明 Set 的特点、和数组去重的关系，以及它和 WeakSet 的差别。
answerFocus: Set 保存唯一值，查找和插入平均是常数时间，适合去重、成员判断和集合运算。它按 SameValueZero 比较，NaN 等于 NaN，对象按引用去重。WeakSet 只能放对象，弱引用，不能遍历，适合给对象打标记又不阻止回收。
followUps:
  - question: Set 能去掉对象数组里内容相同的项吗？
    answer: 默认不能。对象按引用比较，两个内容一样的对象仍是两个成员。要按业务键去重，应先取出 id 再放 Set，或用 Map 按键覆盖。
  - question: Set 和数组互相转换怎么做？
    answer: 数组转 Set 用 new Set(array)，Set 转数组用 [...set] 或 Array.from(set)。去重后再保持原顺序，这是最常见写法。
  - question: WeakSet 为什么不能遍历？
    answer: 成员可能随时被回收，遍历结果不稳定。它只提供 add、has、delete，用来标记对象是否处理过。
---

`Set` 是值的集合，同一个值只会出现一次。

```js
const ids = new Set([1, 2, 2, 3])
ids.has(2) // true
;[...ids] // [1, 2, 3]
```

相等规则接近 `===`，但 `NaN` 在 Set 里视为同一个值。对象、数组、函数按引用判断：

```js
const set = new Set()
set.add({ id: 1 })
set.add({ id: 1 })
set.size // 2
```

常见场景：

- 数组去重
- 判断某个 id 是否已经处理
- 求交集、并集、差集
- 需要频繁 `has` 的查找，比数组 `includes` 更合适

```js
const a = new Set([1, 2, 3])
const b = new Set([3, 4])
const union = new Set([...a, ...b])
const intersect = new Set([...a].filter((item) => b.has(item)))
```

`WeakSet` 的成员必须是对象，且是弱引用。对象没有其它引用时，可以被回收。它适合记录“这个 DOM 节点或实例是否已经绑定过事件”，又避免集合本身把节点留住。
