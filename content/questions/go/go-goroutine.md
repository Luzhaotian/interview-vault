---
id: go-goroutine
title: goroutine 和线程有什么区别？
category: Go
hot: true
difficulty: easy
tags:
  - goroutine
  - 并发
question: 请说明 goroutine 的特点，以及它为什么适合高并发服务。
answerFocus: goroutine 是由 Go 运行时调度的轻量执行单元，初始栈很小，切换成本低，可以轻松创建大量并发任务。
followUps:
  - question: GMP 模型里 M、P、G 分别是什么？
    answer: G 是 goroutine，M 是操作系统线程，P 是调度上下文。M 必须拿到 P 才能运行 G。
  - question: goroutine 泄漏怎么排查？
    answer: 看 goroutine 数量是否持续上涨，再抓 pprof 的 goroutine profile，找出堵在 channel、锁或未取消 context 上的堆栈。
---

操作系统线程由内核调度，创建和切换成本较高。goroutine 由 Go runtime 在用户态调度，初始栈通常只有几 KB，阻塞时还可以把线程让给其他 goroutine。

所以写 HTTP 服务时，常常“一个请求一个 goroutine”，代码仍然是同步写法，运行时负责把它映射到少量系统线程上。

要注意：goroutine 泄漏同样危险。channel 没人接收、循环里不断启动却不退出，都会让数量持续上涨。
