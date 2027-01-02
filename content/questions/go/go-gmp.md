---
id: go-gmp
title: GMP 调度模型是什么？
category: Go
hot: true
difficulty: hard
tags:
  - GMP
  - 调度
  - goroutine
question: 请说明 G、M、P 分别代表什么，goroutine 如何被调度，以及 work stealing、系统调用交接和 GOMAXPROCS 分别起什么作用。
answerFocus: G 是 goroutine，M 是操作系统线程，P 是调度上下文。M 必须拿到 P 才能运行 Go 代码。每个 P 有本地运行队列，P 为空时会先看全局队列，再从其它 P 偷一半任务，这就是 work stealing。G 陷入阻塞系统调用时，M 可能和 P 解绑，P 再找别的 M 继续跑其它 G。GOMAXPROCS 决定同一时刻最多有多少个 P 在执行 Go 代码，默认通常等于 CPU 核数。GMP 的目标是把大量 goroutine 复用到较少线程上，并在某个 G 阻塞时不让整个线程闲死。
followUps:
  - question: 发生系统调用时 M 和 P 会怎样？
    answer:
      如果是阻塞系统调用，运行时会把 P 和当前 M 解绑，P 可以交给别的 M 继续执行。原 M 在系统调用返回后，尝试拿回 P，拿不到就把 G 放回队列。
      网络 IO 更多是交给 netpoller，G 被挂起后 P 可以去跑别的 G，不必真的占着线程死等。
  - question: GOMAXPROCS 影响什么？
    answer: 它决定可同时执行 Go 代码的 P 数量，也就是并行度上限。默认通常等于 CPU 核数。
      调大不一定更快，尤其是大量阻塞或锁竞争时。容器里还要注意 CPU quota，避免 P 数量远大于实际可用核数。
  - question: 什么是 work stealing？
    answer:
      某个 P 的本地队列空了，它会先检查全局队列，再去别的 P 偷一半可运行的 G。这样不容易出现有的 P 很忙、有的 P 没事干。
      本地队列优先是为了局部性；偷取是为了负载均衡。
---

GMP 用来解释“为什么能开很多 goroutine，却不必对应很多线程”。

- **G**：goroutine，包含栈、状态和要执行的函数
- **M**：操作系统线程，真正执行指令
- **P**：调度器持有的逻辑处理器，有本地运行队列和内存缓存

```text
G G G     G G
  \ /     /
   P     P
   |     |
   M     M
```

调度大致过程：

1. M 绑定 P
2. 从 P 的本地队列取 G 执行
3. 本地队列空了，从全局队列取，或从其它 P 偷
4. G 阻塞在 channel、锁或网络 IO 时，P 去跑别的 G
5. G 做阻塞系统调用时，P 可能和 M 分离

为什么需要 P：早期只有 G 和 M 时，全局队列一把大锁，扩展性差。P 把队列拆开，并限制同时执行 Go 代码的并行度。

`runtime.GOMAXPROCS(n)` 可以改 P 的数量。CPU 密集任务通常让它接近核数；IO 密集时瓶颈往往不在 P 的数量，而在阻塞和下游。

面试收束：G 是任务，M 是线程，P 是调度上下文。能讲清本地队列、偷取、系统调用时 P 解绑，以及 GOMAXPROCS，这题就完整了。
