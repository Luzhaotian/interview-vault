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
question: 请说明 async/await 的本质，以及串行、并行等待时该怎么写。
answerFocus: async 函数一定返回 Promise。await 会暂停当前 async 函数，等 Promise 敲定后再继续。互不依赖的请求应先发出再一起 await，避免写成无意义的串行。
followUps:
  - question: await 后面不是 Promise 会怎样？
    answer: 会被包装成已完成的 Promise，await 得到的就是那个值本身。它不会报错，但也不会带来真正的异步等待。
  - question: 怎么处理 async 函数里的错误？
    answer: 用 try/catch 包住 await，或让调用方对返回的 Promise 做 catch。漏掉的拒绝会变成未处理的 Promise 错误。
---

`async/await` 是 Promise 的语法糖，让异步代码按同步顺序书写。

- `async` 函数的返回值会被包成 Promise
- `await` 后面的表达式会先转成 Promise，当前函数让出执行权
- 恢复执行时，成功值就是 `await` 的结果，失败会抛出异常

错误处理用 `try/catch`，或在调用方 `.catch()`。

两个互不依赖的请求不要这样写：

```js
const user = await fetchUser()
const list = await fetchList()
```

更合适的是：

```js
const [user, list] = await Promise.all([fetchUser(), fetchList()])
```

这样总耗时接近较慢的那个请求，而不是两者相加。
