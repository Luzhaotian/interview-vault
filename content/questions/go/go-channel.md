---
id: go-channel
title: channel 应该怎么用？
category: Go
hot: true
difficulty: medium
tags:
  - channel
question: 请说明有缓冲和无缓冲 channel 的区别，以及常见误用。
answerFocus: 无缓冲 channel 要求收发双方同时就绪；有缓冲 channel 可以暂存数据。关闭 channel 应由发送方负责，重复关闭会 panic。
followUps:
  - question: 如何用 select 做超时？
    answer: 同时等待业务 channel 和 time.After 或 context 超时。哪个先就绪就走哪个分支，超时后返回错误或取消后续工作。
  - question: 什么时候不该用 channel，而该用 mutex？
    answer: 保护共享计数、缓存、结构体字段这类临界区时，mutex 更直接。channel 更适合传递所有权和编排流程，硬用 channel 模拟锁会更绕。
---

- 无缓冲：发送和接收必须碰面，适合做同步信号
- 有缓冲：缓冲区未满时发送不必等待，适合削峰

常见误用：

- 从已关闭且读空的 channel 读到零值，却当成正常数据
- 多个发送方都去 close
- 用 channel 传递本该由锁保护的共享状态

超时可以用：

```go
select {
case result := <-ch:
    return result, nil
case <-time.After(2 * time.Second):
    return nil, errors.New("timeout")
}
```

共享计数、缓存这类临界区，mutex 往往更直接。channel 更适合传递所有权和编排流程。
