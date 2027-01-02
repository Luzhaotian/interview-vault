---
id: go-channel
title: channel 应该怎么用？
category: Go
hot: true
difficulty: hard
tags:
  - channel
  - 并发
question: 请说明有缓冲和无缓冲 channel 的区别，以及关闭规则、range、泄漏和什么时候该改用 mutex。
answerFocus: 无缓冲 channel 要求收发双方同时就绪，适合做同步信号。有缓冲 channel 可以暂存数据，缓冲未满时发送不必等待，适合削峰。关闭 channel 应由发送方负责，表示不会再有新数据；重复关闭或向已关闭 channel 发送会 panic。接收方用 v, ok := <-ch 区分零值和已关闭。range 会一直读到 channel 关闭，发送方不关，接收方就会一直等。goroutine 堵在没人收的发送或没人发的接收上，就会泄漏。channel 适合传递所有权和编排流程；保护共享计数、缓存这类临界区，mutex 更直接。
followUps:
  - question: 如何用 select 做超时？
    answer:
      同时等待业务 channel 和 time.After 或 context 超时。哪个先就绪就走哪个分支，超时后返回错误或取消后续工作。
      热路径里频繁 time.After 要注意定时器开销，更常见的是用 context.WithTimeout。
  - question: 什么时候不该用 channel，而该用 mutex？
    answer:
      保护共享计数、缓存、结构体字段这类临界区时，mutex 更直接。channel 更适合传递所有权和编排流程。
      硬用 channel 模拟锁，代码会更绕，也更容易写出死锁。
  - question: 多个发送方时谁来关闭 channel？
    answer:
      不要让每个发送方都去 close。可以等所有发送方结束后，由一个协调者关闭；或者用额外的完成信号，而不是靠关闭 channel 通知每个发送方。
      接收方通常不该关闭 channel，因为发送方不知道已经关了，再发送就会 panic。
---

- **无缓冲**：发送和接收必须碰面，适合做同步
- **有缓冲**：缓冲区未满时发送不必等待，适合削峰

```go
ch := make(chan int)     // 无缓冲
buf := make(chan int, 8) // 有缓冲
```

关闭规则：

- 通常由发送方关闭
- 关闭后仍可读完缓冲里的剩余数据
- 再发送或再关闭会 panic
- 从已关闭且读空的 channel 读到零值，必须用 `ok` 判断

```go
for v := range ch {
    handle(v)
}
// ch 关闭且读空后，range 结束
```

常见误用和泄漏：

- 发送方不关，接收方 `range` 一直等
- 接收方提前返回，发送方永远堵在发送上
- 多个发送方都去 close
- 把 channel 当锁用，临界区反而更绕

超时可以用：

```go
select {
case result := <-ch:
    return result, nil
case <-ctx.Done():
    return nil, ctx.Err()
}
```

面试收束：先讲缓冲和无缓冲，再讲关闭、range 和泄漏。最后补一句：传数据用 channel，守状态用 mutex。
