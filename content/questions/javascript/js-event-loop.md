---
id: js-event-loop
title: 浏览器里的事件循环是怎么跑的？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 事件循环
  - 异步
question: 请说明浏览器事件循环中宏任务、微任务的执行顺序，并举例。
answerFocus: 一次循环先执行一个宏任务，然后清空微任务队列，必要时再渲染。Promise.then 属于微任务，setTimeout 属于宏任务。
followUps:
  - question: async/await 在事件循环里如何表现？
    answer: async 函数返回 Promise，await 后面的代码会作为微任务继续执行。它让异步流程看起来同步，但并不会跳出事件循环。
  - question: requestAnimationFrame 算宏任务还是微任务？
    answer: 它既不是普通宏任务也不是微任务，而是在下一次重绘前执行的回调。时机跟屏幕刷新走，适合做视觉更新。
---

可以按这个顺序讲：

1. 执行当前调用栈，也就是同步代码
2. 栈清空后，依次执行微任务，比如 `Promise.then`、`queueMicrotask`、`MutationObserver`
3. 微任务清空后，浏览器可能进行渲染
4. 再取下一个宏任务，比如 `setTimeout`、`setInterval`、I/O、UI 事件

所以这段代码的输出是 `1 4 3 2`：

```js
console.log(1)
setTimeout(() => console.log(2), 0)
Promise.resolve().then(() => console.log(3))
console.log(4)
```

`async/await` 可以理解成：`await` 后面的代码相当于放进微任务。`requestAnimationFrame` 发生在下一次渲染前，通常放在渲染阶段讨论，不要简单归到 `setTimeout`。
