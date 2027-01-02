---
id: js-map-object
title: Map 和普通对象有什么区别？
category: JavaScript
difficulty: easy
tags:
  - Map
  - 对象
question: 请比较 Map 和普通对象在键类型、顺序、性能、原型干扰和遍历上的差异，并说明什么时候该用 WeakMap。
answerFocus: 对象的键只能是字符串或 Symbol，并且可能撞上原型属性。Map 的键可以是任意值，按 SameValueZero 比较，有 size，遍历顺序是插入顺序，频繁增删查时更合适。WeakMap 的键必须是对象且是弱引用，不能遍历，适合给对象挂私有数据或缓存。
followUps:
  - question: 对象当 Map 用会有什么问题？
    answer: 键会被转成字符串，1 和 '1' 会冲突。还可能读到 toString、constructor 这些原型属性。需要 Object.create(null) 或 Map 才能避免。
  - question: Map 的键是对象时，怎么才能取到值？
    answer: 必须用同一个引用。内容相同但不是同一个对象，Map 视为不同键。这也是它和普通对象按字符串键查找的差别。
  - question: WeakMap 为什么不能遍历？
    answer: 键随时可能被回收，无法提供稳定的键列表和 size。它只适合按对象取附属数据，不适合当普通集合扫描。
---

普通对象适合结构化记录：固定字段、JSON 序列化、解构。`Map` 适合真正的键值表。

主要差异：

- 键类型：对象会把键转成字符串；Map 可以是对象、函数、NaN
- 默认键：对象有原型链；Map 没有这些默认键
- 大小：Map 有 `size`，对象要自己 `Object.keys`
- 顺序：Map 按插入顺序；对象整数键会按数字顺序排在前面
- 性能：频繁增删时 Map 通常更稳
- 序列化：对象能直接 `JSON.stringify`，Map 要先转成数组或对象

```js
const map = new Map()
const key = { id: 1 }
map.set(key, 'Ada')
map.get(key) // 'Ada'
map.get({ id: 1 }) // undefined
```

`WeakMap`：

```js
const cache = new WeakMap()
function process(node) {
  if (cache.has(node)) return cache.get(node)
  const result = expensive(node)
  cache.set(node, result)
  return result
}
```

DOM 节点或组件实例被销毁后，只要没有其它引用，对应缓存也能被回收。普通 Map 会把键留住，容易造成泄漏。
