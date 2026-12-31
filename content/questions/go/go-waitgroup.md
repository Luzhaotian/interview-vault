---
id: go-waitgroup
title: WaitGroup 解决什么问题？
category: Go
hot: true
difficulty: easy
tags:
  - WaitGroup
  - goroutine
  - 并发
question: 请说明 sync.WaitGroup 的基本用法，以及 Add、Done、Wait 使用时要注意什么。
answerFocus: WaitGroup 用来等待一组 goroutine 结束。启动前 Add，结束时 Done，主流程 Wait。Add 必须发生在 Wait 之前，计数不能变成负数，Done 最好放在 defer 里，避免中途返回导致永远等不到。
followUps:
  - question: 为什么不能在 goroutine 里面才 Add？
    answer: Wait 可能在 Add 之前就开始等，计数还是 0 就会提前返回。Add 应在启动 goroutine 之前完成。
  - question: WaitGroup 能用来限制并发数吗？
    answer: 它只能等待一组任务结束，不能限制同时运行的数量。限流要用带缓冲的 channel、信号量或 worker 池。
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

- `Add` 要在启动 goroutine 之前调用，否则 `Wait` 可能提前返回
- 每个 `Add` 都要对应 `Done`，计数减到负数会 panic
- `Done` 放在 `defer` 里，避免 `handle` 提前返回或 panic 后漏减

WaitGroup 只负责“等结束”，不负责限制同时运行的数量。限流还要用带缓冲 channel、信号量或 worker 池。
