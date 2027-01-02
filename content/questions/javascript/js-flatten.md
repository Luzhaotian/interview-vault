---
id: js-flatten
title: 如何实现数组扁平化？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 数组
  - 手写题
question: 请实现数组扁平化，支持指定深度，并说明递归、迭代和 flat 的差异。
answerFocus: 扁平化是把嵌套数组按指定深度展开。可以用递归、栈迭代，或直接用 Array.prototype.flat。默认 flat 深度是 1，Infinity 会全部展开。手写时要处理非数组元素，并说明深度用完就停止。面试官常继续问去重、乱序和复杂对象嵌套，不要一上来就把题目扩太大。
followUps:
  - question: flat 能展开稀疏数组的空槽吗？
    answer: flat 会跳过空槽。手写时如果用 forEach 或 map，也常跳过空槽。需要保留空位时，要先确认业务到底把空槽当什么。
  - question: 递归太深会怎样？
    answer: 嵌套层数过大可能栈溢出。这时改用显式栈做迭代，或者限制深度。
  - question: 为什么有人用 reduce 写扁平化？
    answer: reduce 可以把“遇到数组就继续展开，否则收集”收成一个累加过程。它和递归本质一样，只是写法不同。
---

目标：

```js
flatten([1, [2, [3, 4]]], 1) // [1, 2, [3, 4]]
flatten([1, [2, [3, 4]]], Infinity) // [1, 2, 3, 4]
```

递归实现：

```js
function flatten(list, depth = 1) {
  const result = []
  for (const item of list) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...flatten(item, depth - 1))
    } else {
      result.push(item)
    }
  }
  return result
}
```

迭代实现，避免过深递归：

```js
function flattenIter(list) {
  const stack = [...list]
  const result = []
  while (stack.length) {
    const item = stack.pop()
    if (Array.isArray(item)) stack.push(...item)
    else result.push(item)
  }
  return result.reverse()
}
```

现成方法：

```js
;[1, [2, [3]]]
  .flat() // [1, 2, [3]]
  [(1, [2, [3]])].flat(Infinity) // [1, 2, 3]
```

面试时先问清要不要指定深度，再写递归。被问性能或层数时，再换成迭代。
