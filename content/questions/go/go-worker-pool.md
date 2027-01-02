---
id: go-worker-pool
title: 如何限制 goroutine 的并发数？
category: Go
hot: true
difficulty: medium
tags:
  - 并发
  - worker pool
  - 信号量
question: 任务很多时，为什么不能无限制地开 goroutine？你会怎么用信号量或 worker 池限制并发，以及为什么还要限制队列长度。
answerFocus: goroutine 虽然轻，但无限制创建仍会打满 CPU、内存和下游连接。常见做法是带缓冲 channel 当信号量，限制同时运行的数量；或者起固定数量的 worker，从任务队列里取任务。信号量写法更轻，适合一次性并发控制；worker 池更适合长期消费队列。只限制并发、不限制队列长度时，提交速度远高于处理速度，内存里仍会堆很多待处理任务，必要时还要限流或拒绝。worker 退出、任务失败和 context 取消也要设计好，否则池子本身也会泄漏。并发控制是为了保护自己和下游，不是 goroutine 越多越好。
followUps:
  - question: 信号量和 worker 池有什么差别？
    answer:
      信号量限制同时运行的数量，写法更轻。worker 池固定一批工人循环取任务，更适合长期消费队列。
      任务量一次性、逻辑简单时，信号量往往够用。
  - question: 只限制并发，不限制队列长度会怎样？
    answer: 任务提交速度远高于处理速度时，内存里仍会堆很多待处理任务。必要时还要限流或拒绝。
      缓冲 channel 的容量就是一种队列上限，满了之后提交方要阻塞或失败。
  - question: worker 池怎么优雅退出？
    answer:
      先停止接收新任务，再关闭任务 channel，让 worker 把剩余任务做完后退出，最后 Wait 等待全部结束。
      如果任务可能卡住，还要把 context 传给 worker，超时后取消。
---

一个简单的信号量写法：

```go
sem := make(chan struct{}, 8)
var wg sync.WaitGroup

for _, job := range jobs {
    job := job
    wg.Add(1)
    go func() {
        defer wg.Done()
        sem <- struct{}{}
        defer func() { <-sem }()
        handle(job)
    }()
}
wg.Wait()
```

这样同时最多 8 个任务在跑。

worker 池写法：

```go
jobsCh := make(chan Job, 100)
var wg sync.WaitGroup
for i := 0; i < 8; i++ {
    wg.Add(1)
    go func() {
        defer wg.Done()
        for job := range jobsCh {
            handle(job)
        }
    }()
}
for _, job := range jobs {
    jobsCh <- job
}
close(jobsCh)
wg.Wait()
```

选择建议：

- 一次性限制并发：信号量
- 长期消费队列：固定 worker
- 需要失败取消整组：再配合 errgroup 或 context

面试时强调：并发控制是为了保护自己和下游。还要补队列上限和退出路径。
