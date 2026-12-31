---
id: go-channel-state
title: 向 nil 或已关闭的 channel 操作会怎样？
category: Go
hot: true
difficulty: hard
tags:
  - channel
  - close
  - nil
question: 请分别说明对 nil channel 和已关闭 channel 做发送、接收、close 时的结果，以及如何判断 channel 是否已关闭。
answerFocus: nil channel 的发送和接收会永久阻塞，close 会 panic。向已关闭 channel 发送或再次 close 会 panic；接收会先取完缓冲，之后返回零值和 ok=false。应用 v, ok := <-ch 区分“收到零值”和“已经关闭”。
followUps:
  - question: 为什么关闭应由发送方负责？
    answer: 接收方不知道还有没有人会继续发送。发送方关闭才能表示“不会再有新数据”；接收方关闭容易让还在发送的协程 panic。
  - question: nil channel 在 select 里有什么用？
    answer: 对 nil channel 的发送和接收会永远阻塞，所以可以在 select 里把某个 case 临时关掉。常用来动态启用或禁用一路信号。
---

把 channel 状态和操作分开记：

| 状态         | 发送               | 接收                             | close |
| ------------ | ------------------ | -------------------------------- | ----- |
| nil          | 永久阻塞           | 永久阻塞                         | panic |
| 已创建未关闭 | 视缓冲和接收方而定 | 视是否有数据而定                 | 成功  |
| 已关闭       | panic              | 先读完缓冲，再返回零值和 `false` | panic |

收到零值时，用第二个返回值判断：

```go
v, ok := <-ch
if !ok {
  // channel 已关闭，且缓冲已空
}
```

通常由发送方关闭，因为发送方才知道还会不会再发。多个发送方时，要等大家都结束后再关。`nil` channel 在 `select` 里永远不会就绪，可以用来临时关掉某个分支。
