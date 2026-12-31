---
id: go-select
title: select 应该怎么用？
category: Go
hot: true
difficulty: medium
tags:
  - select
  - channel
  - 超时
question: 请说明 select 的基本语义，以及如何用它做超时、取消和非阻塞收发。
answerFocus: select 同时等待多个 channel 操作，随机选择一个已就绪的分支。配合 time.After 或 context.Done 可以做超时和取消。带 default 时，没有就绪分支就立刻走 default，变成非阻塞。
followUps:
  - question: 多个 case 同时就绪时会选哪个？
    answer: 会伪随机选一个就绪的 case，避免总是偏向写在前面的分支。不要依赖 select 的书写顺序来做优先级。
  - question: 空 select 会发生什么？
    answer: select{} 没有任何 case，会永远阻塞当前 goroutine。有时用来卡住主 goroutine，但更容易被误写成泄漏。
---

`select` 用来同时等待多个 channel：

```go
select {
case v := <-ch:
  handle(v)
case <-ctx.Done():
  return ctx.Err()
case <-time.After(2 * time.Second):
  return errTimeout
}
```

要点：

- 有多个分支就绪时，会随机选一个，避免总是偏向写在前面的 case
- `ctx.Done()` 适合跟请求生命周期绑定
- `time.After` 能做超时，但热路径里频繁创建要注意开销
- 加上 `default` 后，如果暂时收不到也发不出，就立刻继续，不会阻塞

空的 `select {}` 会永远阻塞。面试时可以再补一句：`select` 解决的是“等多路事件”，共享计数这类临界区还是更适合 mutex。
