---
id: js-promise-combinators
title: Promise.all、race、allSettled、any 怎么选？
category: JavaScript
hot: true
difficulty: medium
tags:
  - Promise
  - 并发
  - 异步
question: 请说明这四个 Promise 组合方法的完成条件和失败条件，并各举一个适合的场景。
answerFocus: all 要求全部成功，一个失败就整体失败。race 取最先敲定的那个，成功失败都算。allSettled 等全部结束，并返回每项结果。any 取第一个成功的，全部失败才失败。
followUps:
  - question: all 失败时，已经发出的请求会取消吗？
    answer: 不会自动取消。Promise.all 只是让结果 Promise 拒绝，已经发出的请求仍会继续，除非你自己用 AbortController 中止。
  - question: 空数组传给这四个方法会怎样？
    answer: all 和 allSettled 会马上得到空数组；race 会一直挂起；any 会马上以 AggregateError 拒绝。
---

按“什么时候算完成、失败怎么处理”来记：

- `Promise.all`：全部成功才成功；任意一个失败就立刻失败。适合一组必须都拿到的数据。
- `Promise.race`：谁先敲定就用谁，成功或失败都行。适合超时控制。
- `Promise.allSettled`：等全部结束，返回每项的 `fulfilled` / `rejected`。适合批量任务要看各自成败。
- `Promise.any`：取第一个成功的；全部失败才抛 `AggregateError`。适合多个镜像源抢最快可用结果。

要注意：`all` 失败不会自动取消其它请求，只是不再采用它们的结果。空数组时，`all` 和 `allSettled` 立刻成功，`race` 会一直挂起，`any` 会失败。
