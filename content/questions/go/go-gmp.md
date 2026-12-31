---
id: go-gmp
title: GMP 调度模型是什么？
category: Go
hot: true
difficulty: hard
tags:
  - GMP
  - 调度
question: 请说明 G、M、P 分别代表什么，以及 goroutine 是怎么被调度执行的。
answerFocus: G 是 goroutine，M 是操作系统线程，P 是调度上下文。M 必须拿到 P 才能运行 G。P 的本地队列为空时，会从全局队列或其它 P 偷任务，从而把大量 goroutine 复用到较少线程上。
followUps:
  - question: 发生系统调用时 M 和 P 会怎样？
    answer: M 陷入系统调用时，P 可以和它解绑，交给别的 M 继续跑其他 G。系统调用返回后，原 M 再尝试拿回 P 或把 G 放回队列。
  - question: GOMAXPROCS 影响什么？
    answer: 它决定同一时刻最多有多少个 P 在执行 Go 代码，也就是并行度上限。通常默认等于 CPU 核数。
---

GMP 用来解释“为什么能开很多 goroutine，却不必对应很多线程”。

- G：要执行的 goroutine
- M：真正干活的系统线程
- P：持有可运行队列和调度资源

M 绑定 P 后，从 P 的本地队列取 G 来跑。当前 P 没活时，会去全局队列或其它 P 偷一半任务。

如果 G 陷入阻塞系统调用，M 可能和 P 分离，P 再找别的 M 继续跑其它 G。`GOMAXPROCS` 决定可同时执行 Go 代码的 P 数量，默认通常等于 CPU 核数。
