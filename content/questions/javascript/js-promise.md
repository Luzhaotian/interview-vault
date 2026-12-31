---
id: js-promise
title: 如何手写一个 Promise？
category: JavaScript
hot: true
difficulty: hard
tags:
  - Promise
  - 手写题
question: 请实现一个符合基本 Promise/A+ 行为的 MyPromise，说明状态流转和 then 的异步执行。
answerFocus: Promise 有 pending、fulfilled、rejected 三种状态，且只能改变一次。then 必须异步执行，并支持链式调用和值穿透。
followUps:
  - question: Promise.all 和 Promise.allSettled 有什么区别？
    answer: all 要全部成功才成功，一个失败就整体失败；allSettled 等全部结束，并分别给出成功或失败结果，适合收口一批互不影响的任务。
  - question: 为什么 then 的回调要异步执行？
    answer: 规范要求 then 回调进入微任务队列，保证 Promise 状态变化后的行为稳定，也避免当前调用栈里同步重入造成难以预料的顺序。
---

面试时先讲约束，再写核心代码：

- 状态只能从 `pending` 变成 `fulfilled` 或 `rejected`
- `then` 返回新的 Promise，实现链式调用
- 回调放到微任务中执行
- 如果回调返回 Promise，要继续展开

```js
class MyPromise {
  constructor(executor) {
    this.state = 'pending'
    this.value = undefined
    this.handlers = []

    const resolve = (value) => {
      if (this.state !== 'pending') return
      this.state = 'fulfilled'
      this.value = value
      this.handlers.forEach((handler) => handler())
    }

    const reject = (reason) => {
      if (this.state !== 'pending') return
      this.state = 'rejected'
      this.value = reason
      this.handlers.forEach((handler) => handler())
    }

    try {
      executor(resolve, reject)
    } catch (error) {
      reject(error)
    }
  }

  then(onFulfilled, onRejected) {
    return new MyPromise((resolve, reject) => {
      const run = () => {
        queueMicrotask(() => {
          try {
            const handler = this.state === 'fulfilled' ? onFulfilled : onRejected
            if (typeof handler !== 'function') {
              this.state === 'fulfilled' ? resolve(this.value) : reject(this.value)
              return
            }
            resolve(handler(this.value))
          } catch (error) {
            reject(error)
          }
        })
      }

      if (this.state === 'pending') this.handlers.push(run)
      else run()
    })
  }
}
```

完整 A+ 还要处理 thenable、循环引用和回调只执行一次。面试里先把状态机和异步链式讲清楚，再补这些边界。
