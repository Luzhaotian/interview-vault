---
id: js-promise
title: 如何手写一个 Promise？
category: JavaScript
hot: true
difficulty: hard
tags:
  - Promise
  - 手写题
  - Promise/A+
question: 请实现一个符合基本 Promise/A+ 行为的 MyPromise，说明状态机、then 异步执行、值穿透和 thenable 展开。
answerFocus: Promise 有 pending、fulfilled、rejected 三种状态，只能从 pending 改变一次。then 必须返回新 Promise，回调要异步执行，非函数回调要做值穿透。如果 then 回调返回 Promise 或 thenable，必须继续展开，不能把 Promise 对象当成普通成功值。完整实现还要处理循环引用、resolve 一个 Promise、以及回调只执行一次。
followUps:
  - question: 为什么 then 的回调要异步执行？
    answer: 规范要求 then 回调进入微任务。这样无论 Promise 已经敲定还是尚未敲定，订阅顺序都稳定，也避免在当前调用栈里同步重入。实现上可用 queueMicrotask 或 MutationObserver，不要用 setTimeout 冒充微任务。
  - question: resolve 一个 Promise 和 resolve 一个普通值有什么不同？
    answer: resolve 普通值会让当前 Promise 变为 fulfilled。resolve 另一个 Promise 或 thenable 时，当前 Promise 要跟随那个对象的最终状态，不能立刻把自己标成成功并把那个对象当值。
  - question: Promise 构造函数里抛错会怎样？
    answer: 会把当前 Promise 变成 rejected。then 回调里抛错，会让 then 返回的那个新 Promise 变成 rejected。这就是错误能沿链传递的原因。
---

先讲约束，再写代码：

- 状态只能 `pending -> fulfilled` 或 `pending -> rejected`
- `then` 返回新 Promise，实现链式调用
- 回调必须异步执行
- 回调不是函数时做值穿透
- 回调返回 thenable 时继续解析

```js
function resolvePromise(promise, result, resolve, reject) {
  if (promise === result) {
    reject(new TypeError('Chaining cycle'))
    return
  }

  if (result !== null && (typeof result === 'object' || typeof result === 'function')) {
    let called = false
    try {
      const then = result.then
      if (typeof then === 'function') {
        then.call(
          result,
          (value) => {
            if (called) return
            called = true
            resolvePromise(promise, value, resolve, reject)
          },
          (reason) => {
            if (called) return
            called = true
            reject(reason)
          },
        )
        return
      }
    } catch (error) {
      if (!called) reject(error)
      return
    }
  }

  resolve(result)
}

class MyPromise {
  constructor(executor) {
    this.state = 'pending'
    this.value = undefined
    this.handlers = []

    const settle = (state, value) => {
      if (this.state !== 'pending') return
      this.state = state
      this.value = value
      this.handlers.forEach((handler) => handler())
      this.handlers = []
    }

    try {
      executor(
        (value) =>
          resolvePromise(
            this,
            value,
            (v) => settle('fulfilled', v),
            (r) => settle('rejected', r),
          ),
        (reason) => settle('rejected', reason),
      )
    } catch (error) {
      settle('rejected', error)
    }
  }

  then(onFulfilled, onRejected) {
    return new MyPromise((resolve, reject) => {
      const run = () => {
        queueMicrotask(() => {
          try {
            if (this.state === 'fulfilled') {
              if (typeof onFulfilled !== 'function') {
                resolve(this.value)
                return
              }
              resolvePromise(this, onFulfilled(this.value), resolve, reject)
              return
            }

            if (typeof onRejected !== 'function') {
              reject(this.value)
              return
            }
            resolvePromise(this, onRejected(this.value), resolve, reject)
          } catch (error) {
            reject(error)
          }
        })
      }

      if (this.state === 'pending') this.handlers.push(run)
      else run()
    })
  }

  catch(onRejected) {
    return this.then(undefined, onRejected)
  }
}
```

上面这份已经覆盖面试里最常追的点：状态锁、异步 then、值穿透、thenable 展开、循环引用。还可以补 `finally`：它不改变上游的值或原因，除非自己抛错或返回拒绝的 Promise。

如果时间不够，至少手写状态机、异步 then 和链式返回；被问到 A+ 再补 thenable 和循环引用。不要交一份把 then 写成同步回调的实现。
