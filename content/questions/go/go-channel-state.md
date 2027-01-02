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
question: 请分别说明对 nil channel 和已关闭 channel 做发送、接收、close 时的结果，以及如何判断 channel 是否已关闭、nil channel 在 select 里有什么用。
answerFocus: nil channel 的发送和接收会永久阻塞，close nil channel 会 panic。向已关闭 channel 发送或再次 close 会 panic；接收会先取完缓冲，之后返回零值和 ok=false。应用 v, ok := <-ch 区分“收到零值”和“已经关闭且读空”。range 已关闭 channel 会把剩余数据读完后退出。关闭应由发送方负责，因为接收方不知道还有没有人会继续发送。nil channel 在 select 里永远不会就绪，所以可以把某个 case 的 channel 临时设为 nil，动态关掉这一路。
followUps:
  - question: 为什么关闭应由发送方负责？
    answer:
      接收方不知道还有没有人会继续发送。发送方关闭才能表示“不会再有新数据”；接收方关闭容易让还在发送的协程 panic。
      多个发送方时，要等大家都结束后再关，或者根本不靠 close 通知发送方。
  - question: nil channel 在 select 里有什么用？
    answer:
      对 nil channel 的发送和接收会永远阻塞，所以这个 case 不会被选中。把某个 channel 变量设为 nil，就能临时禁用这一路。
      常用来在多个输入源里动态开关某一路，而不必改 select 结构。
  - question: 只判断读到的值是不是零值，为什么不够？
    answer: 发送方完全可以发送零值。关闭后读空才会一直返回零值和 false。
      所以必须看第二个返回值，或者用 range，不能只看值本身。
---

把 channel 状态和操作分开记：

| 状态         | 发送               | 接收                           | close |
| ------------ | ------------------ | ------------------------------ | ----- |
| nil          | 永久阻塞           | 永久阻塞                       | panic |
| 已创建未关闭 | 视缓冲和接收方而定 | 视是否有数据而定               | 成功  |
| 已关闭       | panic              | 先读完缓冲，再返回零值和 false | panic |

收到零值时，用第二个返回值判断：

```go
v, ok := <-ch
if !ok {
    // channel 已关闭，且缓冲已空
}
```

`range` 等价于反复接收，直到关闭且读空：

```go
for v := range ch {
    handle(v)
}
```

nil channel 的阻塞特性可以这样用：

```go
var extra <-chan Event
if enable {
    extra = events
}
select {
case v := <-primary:
    handle(v)
case v := <-extra:
    handle(v)
}
```

`extra` 为 nil 时，第二个 case 不会就绪。

面试收束：先默写这张表，再讲关闭责任和 ok 判断。nil channel 在 select 里当开关，是这题的加分点。
