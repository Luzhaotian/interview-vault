---
id: go-waitgroup
title: WaitGroup 解决什么问题？
category: Go
hot: true
difficulty: medium
tags:
  - WaitGroup
  - goroutine
  - 并发
question: 请说明 sync.WaitGroup 的基本用法，以及 Add、Done、Wait 使用时要注意什么，它和 errgroup、channel 有什么差别。
answerFocus: WaitGroup 用来等待一组 goroutine 结束。启动前 Add，结束时 Done，主流程 Wait。Add 必须发生在 Wait 之前，否则 Wait 可能在计数还是 0 时提前返回。计数不能变成负数，Done 最好放在 defer 里，避免中途返回或 panic 后漏减。WaitGroup 只负责等结束，不能限制并发数，也不能收集错误。需要首个错误就取消整组任务时，用 errgroup。需要传递结果或编排流程时，再用 channel。WaitGroup 不能复制，必须通过指针或保证始终操作同一个实例。
followUps:
  - question: 为什么不能在 goroutine 里面才 Add？
    answer: Wait 可能在 Add 之前就开始等，计数还是 0 就会提前返回。Add 应在启动 goroutine 之前完成。
      如果任务数事先不知道，也要保证每次启动前先 Add，或者改用别的同步方式。
  - question: WaitGroup 能用来限制并发数吗？
    answer:
      它只能等待一组任务结束，不能限制同时运行的数量。限流要用带缓冲的 channel、信号量或 worker 池。
      常见组合是：WaitGroup 等结束，信号量控制同时运行数。
  - question: WaitGroup 复制了会怎样？
    answer: WaitGroup 内部有状态，复制后再分别 Add/Done，计数会对不上，可能 panic 或永远等不到。
      所以不要按值传递 WaitGroup，应传指针。
---

`main` 返回时不会等待其它 goroutine。要等一组任务完成，用 `sync.WaitGroup`：

```go
var wg sync.WaitGroup
for _, job := range jobs {
    wg.Add(1)
    go func(job Job) {
        defer wg.Done()
        handle(job)
    }(job)
}
wg.Wait()
```

注意：

- `Add` 要在启动 goroutine 之前调用
- 每个 `Add` 都要对应 `Done`，计数减到负数会 panic
- `Done` 放在 `defer` 里，避免 `handle` 提前返回或 panic 后漏减
- 不要复制 WaitGroup

Go 1.25 起可以用 `wg.Go`，把 Add、启动和 Done 收在一起，减少漏调用。旧代码里仍然常见手写三件套。

WaitGroup 不收集错误。如果任务失败也要让主流程知道，应自己把 error 送回 channel，或改用 `errgroup`。

面试收束：Add 在前、Done 用 defer、Wait 收尾。再讲清它不能限流、不能传错误。
