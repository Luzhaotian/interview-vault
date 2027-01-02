---
id: js-generator
title: 迭代器和 Generator 是什么？
category: JavaScript
difficulty: medium
tags:
  - Generator
  - 迭代器
question: 请说明可迭代协议、迭代器协议，以及 Generator 如何暂停和恢复执行。它和 async/await 有什么关系？
answerFocus: 可迭代对象要有 Symbol.iterator，调用后返回迭代器。迭代器有 next 方法，返回 value 和 done。Generator 函数用 function* 定义，调用后得到迭代器，遇到 yield 暂停，下次 next 再继续。for...of、展开语法都依赖可迭代协议。async/await 可以看成基于 Promise 的自动执行器思路，但日常不必手写 co 库。
followUps:
  - question: 普通对象为什么不能直接 for...of？
    answer: 普通对象默认没有 Symbol.iterator。要遍历键值，应使用 Object.keys、entries，或自己实现可迭代协议。
  - question: yield 和 return 在 Generator 里有什么不同？
    answer: yield 暂停并产出一个值，之后还能继续。return 会结束迭代，done 变为 true。for...of 通常不会把 return 的值当作遍历项。
  - question: Generator 还能用来做什么？
    answer: 可以做懒序列、自定义遍历、把异步流程写成看似同步的暂停恢复。现在异步场景更多直接用 async/await。
---

两个协议：

- 可迭代协议：对象有 `Symbol.iterator`
- 迭代器协议：`next()` 返回 `{ value, done }`

```js
const list = [10, 20]
const iterator = list[Symbol.iterator]()
iterator.next() // { value: 10, done: false }
```

Generator：

```js
function* range(start, end) {
  for (let i = start; i < end; i += 1) {
    yield i
  }
}

for (const n of range(1, 4)) {
  console.log(n) // 1 2 3
}
```

`function*` 调用后不会立刻跑完，而是返回迭代器。每次 `next()` 执行到下一个 `yield`。`next(value)` 还能把值送回上一次 `yield` 的位置。

和异步的关系：以前常用 Generator + 自动执行器处理回调地狱。现在 `async/await` 是更直接的语法。Generator 仍适合自定义迭代和懒计算。

面试时把协议、`yield` 暂停、`for...of` 消费这三件事讲清即可。
