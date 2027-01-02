---
id: js-event-loop-output
title: 如何分析事件循环输出题？
category: JavaScript
hot: true
difficulty: hard
tags:
  - 事件循环
  - 输出题
question: 请给出分析宏任务、微任务、async/await 输出题的步骤，并分析一段综合代码。
answerFocus: 先执行同步代码，再清空微任务，再进入下一个宏任务。遇到 async 函数，先执行到第一个 await 前的同步部分；await 后面的内容作为微任务恢复。Promise.then 进微任务，setTimeout 进宏任务。分析时按“当前调用栈、微任务队列、宏任务队列”三列记录，不要凭感觉猜顺序。
followUps:
  - question: await 一个已经 fulfilled 的 Promise，后面的代码是同步执行吗？
    answer: 不是。即使 Promise 已经成功，await 后面的代码仍会作为微任务恢复。所以它会排在当前同步代码之后，但通常早于下一个 setTimeout。
  - question: Promise 构造函数里的代码是同步还是异步？
    answer: executor 是同步执行的。只有 then/catch/finally 回调才进微任务。把 new Promise 里的 console.log 当成异步，是输出题里最常见的错误。
  - question: 微任务里又创建了微任务，会怎样？
    answer: 会继续在这一轮清空。只有微任务队列空了，才可能渲染或取下一个宏任务。所以微任务可以插队到 setTimeout 前面，甚至把页面卡住。
---

固定步骤：

1. 从上到下执行同步代码，函数调用立即进入调用栈
2. 同步结束，按入队顺序清空微任务
3. 取一个宏任务，再重复

看这段代码：

```js
console.log(1)

setTimeout(() => {
  console.log(2)
  Promise.resolve().then(() => console.log(3))
}, 0)

new Promise((resolve) => {
  console.log(4)
  resolve()
}).then(() => {
  console.log(5)
})

async function run() {
  console.log(6)
  await Promise.resolve()
  console.log(7)
}

run()
console.log(8)
```

分析：

- 同步：`1`，注册 timeout，Promise executor 打出 `4`，`run` 打出 `6`，最后 `8`
- 此时微任务：`then` 的 `5`，以及 `await` 后的 `7`
- 清空微任务：`5 7`
- 下一个宏任务：`2`，然后它又产生微任务 `3`

输出：`1 4 6 8 5 7 2 3`

易错点：

- `new Promise` 的 executor 是同步的
- `await` 后面不是同步继续
- 宏任务回调里产生的微任务，会在这个宏任务结束后、下一个宏任务前执行

面试时把队列写出来，比直接报答案更能证明你真懂。
