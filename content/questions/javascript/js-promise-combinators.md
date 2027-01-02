---
id: js-promise-combinators
title: Promise.all、race、allSettled、any 怎么选？
category: JavaScript
hot: true
difficulty: medium
tags:
  - Promise
  - 并发
question: 请说明这四个 Promise 组合方法的完成条件和失败条件，并说明失败后其它请求会不会取消，以及空数组时的行为。
answerFocus: all 要求全部成功，一个失败就整体失败。race 取最先敲定的那个，成功失败都算。allSettled 等全部结束并返回每项状态。any 取第一个成功的，全部失败才抛 AggregateError。这些方法都不会自动取消已经发出的请求，取消要靠 AbortController。空数组时 all 和 allSettled 立刻得到空数组，race 会一直挂起，any 会失败。
followUps:
  - question: all 失败时，已经发出的请求会取消吗？
    answer: 不会。Promise.all 只是让结果 Promise 拒绝，其它任务仍会继续跑。要中止请求，需要在失败分支里调用 AbortController.abort。
  - question: 空数组传给这四个方法会怎样？
    answer: all 和 allSettled 马上成功并得到空数组。race 永远 pending。any 马上以 AggregateError 拒绝。
  - question: 怎么给 Promise 加超时？
    answer: 用 Promise.race 让业务 Promise 和定时拒绝的 Promise 竞赛。超时后记得中止真实请求，否则请求还在后台跑。
---

按“什么时候算完成、失败怎么处理”来记：

- `Promise.all`：全部成功才成功；任意一个失败就立刻失败，结果顺序仍和输入顺序一致
- `Promise.race`：谁先敲定就用谁，成功或失败都行
- `Promise.allSettled`：等全部结束，返回 `{ status, value/reason }`
- `Promise.any`：取第一个成功的；全部失败才抛 `AggregateError`

```js
const timeout = (ms) =>
  new Promise((_, reject) => {
    setTimeout(() => reject(new Error('timeout')), ms)
  })

await Promise.race([fetchUser(), timeout(3000)])
```

选型：

- 页面初始化必须拿到用户信息和权限：`all`
- 多个镜像源，谁先成功用谁：`any`
- 批量导入，要展示每条成败：`allSettled`
- 超时、竞速：`race`

注意：

- `all` 失败不会取消其它请求
- 输入里的非 Promise 值会被 `Promise.resolve` 包装
- `allSettled` 永远等到全部结束，即使前面已经有失败
- 并发量很大时，不要无上限 `Promise.all`，要做并发池

面试时把四个方法的完成条件说清，再主动补“失败不取消”和空数组行为，通常就能接到下一问。
