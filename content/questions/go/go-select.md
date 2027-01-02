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
question: 请说明 select 的基本语义，以及如何用它做超时、取消和非阻塞收发，多个 case 同时就绪时会怎样。
answerFocus: select 同时等待多个 channel 操作，随机选择一个已就绪的分支，避免总是偏向写在前面的 case。配合 context.Done 或定时器可以做超时和取消。带 default 时，没有就绪分支就立刻走 default，变成非阻塞。空 select 会永远阻塞当前 goroutine。nil channel 的 case 永远不会就绪，可以用来临时关掉某一路。不要依赖 select 的书写顺序做优先级。热路径里频繁 time.After 要注意定时器开销，请求级超时更常见的是 context.WithTimeout。select 解决的是等多路事件，共享计数这类临界区还是更适合 mutex。
followUps:
  - question: 多个 case 同时就绪时会选哪个？
    answer:
      会伪随机选一个就绪的 case，避免总是偏向写在前面的分支。不要依赖 select 的书写顺序来做优先级。
      如果业务真的要优先级，需要自己先非阻塞检查高优先级 channel，再决定下一步。
  - question: 空 select 会发生什么？
    answer:
      select{} 没有任何 case，会永远阻塞当前 goroutine。有时用来卡住主 goroutine，但更容易被误写成泄漏。
      更常见的收尾方式是等信号、等 WaitGroup，或阻塞在明确的 channel 上。
  - question: 带 default 的 select 适合什么场景？
    answer:
      适合尝试收发一次，失败就继续做别的事，避免阻塞。例如尝试往缓冲 channel 投递，满了就丢弃或降级。
      不要在循环里无脑 default 空转，否则会把 CPU 打满。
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

- 有多个分支就绪时，会随机选一个
- `ctx.Done()` 适合跟请求生命周期绑定
- `time.After` 能做超时，但热路径里频繁创建要注意开销
- 加上 `default` 后，如果暂时收不到也发不出，就立刻继续，不会阻塞

非阻塞发送：

```go
select {
case ch <- job:
default:
    return errBusy
}
```

用 nil channel 关掉某一路：

```go
var out chan<- Result
if ready {
    out = resultCh
}
select {
case out <- result:
case <-ctx.Done():
}
```

面试时可以再补一句：`select` 解决的是“等多路事件”，共享状态还是更适合 mutex。
