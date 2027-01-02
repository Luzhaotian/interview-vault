---
id: js-event-loop
title: 浏览器里的事件循环是怎么跑的？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 事件循环
  - 宏任务
  - 微任务
question: 请说明浏览器事件循环中调用栈、宏任务、微任务和渲染的顺序，并分析一段包含 Promise、async/await、setTimeout 的代码输出。
answerFocus: 同步代码先跑完当前调用栈。栈清空后，会清空微任务队列，比如 Promise.then、queueMicrotask、MutationObserver。微任务清空后，浏览器才有机会渲染。然后再取下一个宏任务，比如 setTimeout、I/O、UI 事件。async 函数遇到 await 会先执行 await 前的同步部分，后面的代码作为微任务恢复。不要把 requestAnimationFrame 简单归成 setTimeout。
followUps:
  - question: Node 的事件循环和浏览器完全一样吗？
    answer: 不完全一样。Node 按 timers、pending、poll、check、close 等阶段推进，process.nextTick 和微任务的插入时机也和浏览器不同。面试前端题默认按浏览器模型答，被问到 Node 再分开讲。
  - question: 为什么微任务比宏任务更先执行？
    answer: 微任务用来在当前任务结束后立刻收口状态，比如 Promise 回调、DOM 变更观察。如果每个 then 都拖到下一个宏任务，异步顺序会更难预测，渲染也可能插入到不该插入的位置。
  - question: 连续递归 queueMicrotask 会怎样？
    answer: 微任务队列会一直被塞满，宏任务和渲染都进不来，页面会卡住。微任务适合短收口，不适合无限递归。
---

浏览器一次循环可以按这个顺序讲：

1. 执行当前宏任务里的同步代码，也就是清空调用栈
2. 栈空后，依次执行微任务，直到微任务队列清空
3. 必要时进行样式计算、布局、绘制
4. 再取下一个宏任务

宏任务常见来源：`script` 整体、`setTimeout`、`setInterval`、`setImmediate`（部分环境）、I/O、UI 事件。  
微任务常见来源：`Promise.then/catch/finally`、`queueMicrotask`、`MutationObserver`、`async/await` 恢复执行。

```js
console.log(1)
setTimeout(() => console.log(2), 0)
Promise.resolve().then(() => console.log(3))
console.log(4)
// 1 4 3 2
```

再看 `await`：

```js
async function run() {
  console.log('a')
  await Promise.resolve()
  console.log('b')
}

console.log('c')
run()
console.log('d')
// c a d b
```

`run()` 执行到 `await` 之前都是同步的。`await` 会把后面的 `console.log('b')` 放到微任务里，所以先打出后面的 `d`。

`requestAnimationFrame` 发生在下一次重绘前，跟屏幕刷新走，适合改视觉。它既不是普通 `setTimeout`，也不该和微任务混为一谈。

面试时最好主动写一段输出题，并说明：如果微任务里又产生微任务，仍要在进入渲染和下一个宏任务前清完。页面卡顿，经常就是主线程被同步代码或过长微任务占住。
