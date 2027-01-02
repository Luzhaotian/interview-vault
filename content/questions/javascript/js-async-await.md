---
id: js-async-await
title: async/await 和 Promise 是什么关系？
category: JavaScript
hot: true
difficulty: medium
tags:
  - async
  - Promise
  - 异步
question: 请说明 async/await 的本质、错误处理，以及串行和并行等待该怎么写。
answerFocus: async 函数一定返回 Promise。await 会暂停当前 async 函数，把后面的执行放到微任务里，等 Promise 敲定后再恢复。它是 Promise 的语法糖，不会跳出事件循环。互不依赖的请求应先发出再 Promise.all，不要写成无意义的串行 await。错误用 try/catch，或让调用方 catch 返回的 Promise。
followUps:
  - question: await 后面不是 Promise 会怎样？
    answer: 会先被 Promise.resolve 包装。如果是普通值，当前函数仍会让出执行，恢复时拿到这个值。它不会报错，但恢复发生在微任务里，不是同步继续。
  - question: forEach 里写 await 为什么经常不符合预期？
    answer: forEach 不会等待异步回调。回调里的 await 只暂停那个回调自己，外层函数会马上继续。要串行用 for...of，要并行用 map 加 Promise.all。
  - question: 顶层 await 有什么限制？
    answer: 它只能用在模块里。模块会等这个 Promise 结束后再完成初始化，依赖它的模块也会一起等。不要在会造成循环依赖死锁的路径上随意顶层等待。
---

`async/await` 让异步流程按同步顺序书写，底层仍是 Promise。

- `async` 函数的返回值会被包成 Promise；抛错等于返回拒绝的 Promise
- `await expr` 会先把 `expr` 转成 Promise，然后暂停当前 async 函数
- 成功则恢复并得到值，失败则在 `await` 处抛出，可被 `try/catch` 接住

```js
async function load() {
  try {
    const user = await fetchUser()
    return user
  } catch (error) {
    report(error)
    throw error
  }
}
```

串行和并行要分开：

```js
// 串行，总耗时接近两者相加
const user = await fetchUser()
const list = await fetchList(user.id)

// 并行，总耗时接近较慢的那个
const [user, list] = await Promise.all([fetchUser(), fetchList()])
```

`await` 不会把异步变成同步阻塞主线程。它只是暂停当前 async 函数，事件循环仍可处理其它任务。

常见坑：

- 忘记 `await`，拿到的是 Promise，后续逻辑提前跑
- 在循环里无脑 `await`，把可并行的请求做成串行
- `async` 函数当 `useEffect` 回调，清理函数不好返回；应在内部再定义异步函数
- 吞掉错误：空 `catch` 会让调用方以为成功

面试时把“语法糖、微任务恢复、并行写法、错误边界”四件事讲全，就比只说“更好写”扎实。
