---
id: go-goroutine
title: goroutine 和线程有什么区别？
category: Go
hot: true
difficulty: medium
tags:
  - goroutine
  - 并发
  - GMP
question: 请说明 goroutine 的特点、它和操作系统线程的差别，以及为什么适合高并发服务、又为什么仍要防止泄漏。
answerFocus: goroutine 是由 Go 运行时调度的轻量执行单元，初始栈很小，通常只有几 KB，并且可以按需增长。操作系统线程由内核调度，创建和切换成本更高。运行时通过 GMP 把大量 goroutine 复用到较少线程上，阻塞时还可以把线程让给其他 goroutine。所以写 HTTP 服务时，常常一个请求一个 goroutine，代码仍然是同步写法。goroutine 泄漏同样危险：channel 没人接收、锁一直等不到、context 没取消、循环里不断启动却不退出，都会让数量持续上涨，最终把内存打满。
followUps:
  - question: GMP 模型里 M、P、G 分别是什么？
    answer: G 是 goroutine，M 是操作系统线程，P 是调度上下文。M 必须拿到 P 才能运行 G。
      细节包括本地队列、work stealing 和系统调用时 P 解绑，可以放到 GMP 题里展开。
  - question: goroutine 泄漏怎么排查？
    answer:
      看 goroutine 数量是否持续上涨，再抓 pprof 的 goroutine profile，找出堵在 channel、锁或未取消 context 上的堆栈。
      修复时要给阻塞操作加上超时或取消，并保证每个启动的 goroutine 都有退出路径。
  - question: goroutine 越多越好吗？
    answer: 不是。goroutine 虽轻，无限制创建仍会占用栈内存，并打满下游连接和 CPU。
      任务很多时要用 worker 池或信号量限制并发。
---

操作系统线程由内核调度，创建和切换成本较高。goroutine 由 Go runtime 在用户态调度，初始栈通常只有几 KB，阻塞时还可以把线程让给其他 goroutine。

```go
go handle(req)
```

写 HTTP 服务时，常常“一个请求一个 goroutine”，代码仍然是同步写法，运行时负责把它映射到少量系统线程上。

和线程对比：

- 创建成本：goroutine 更低
- 栈：goroutine 初始更小，可增长
- 调度：goroutine 由 runtime 调度，线程由内核调度
- 通信：Go 更鼓励 channel，也可以用锁

要注意：goroutine 泄漏同样危险。

```go
func leak() {
    ch := make(chan int)
    go func() {
        ch <- 1 // 没人接收，这个 goroutine 永远堵住
    }()
}
```

每个 goroutine 都要有退出条件。请求结束、超时或取消后，后台任务也要停下来。

面试收束：先讲轻量和 GMP 复用，再讲泄漏。能举一个 channel 堵住的例子，比只说“比线程轻”更完整。
