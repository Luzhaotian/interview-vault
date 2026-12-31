---
id: go-worker-pool
title: 如何限制 goroutine 的并发数？
category: Go
hot: true
difficulty: medium
tags:
  - 并发
  - worker pool
question: 任务很多时，为什么不能无限制地开 goroutine？你会怎么限制并发？
answerFocus: goroutine 虽然轻，但无限制创建仍会打满 CPU、内存和下游连接。常见做法是带缓冲 channel 当信号量，或固定数量的 worker 池。
followUps:
  - question: 信号量和 worker 池有什么差别？
    answer: 信号量限制同时运行的数量，写法更轻。worker 池固定一批工人循环取任务，更适合长期消费队列。
  - question: 只限制并发，不限制队列长度会怎样？
    answer: 任务提交速度远高于处理速度时，内存里仍会堆很多待处理任务。必要时还要限流或拒绝。
---

一个简单的信号量写法：

```go
sem := make(chan struct{}, 8)
for _, job := range jobs {
  sem <- struct{}{}
  go func(job Job) {
    defer func() { <-sem }()
    handle(job)
  }(job)
}
```

这样同时最多 8 个任务在跑。任务类型稳定、需要长期消费时，也可以起固定数量 worker，从 channel 里取任务。

面试时强调：并发控制是为了保护自己和下游，不是 goroutine 越多越好。
