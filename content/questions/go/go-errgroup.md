---
id: go-errgroup
title: errgroup 适合什么场景？
category: Go
hot: true
difficulty: medium
tags:
  - errgroup
  - 并发
question: 请说明 errgroup 和 WaitGroup 的差别，以及它怎么处理其中一个任务失败。
answerFocus: WaitGroup 只等待一组任务结束。errgroup 还能收集错误，并在某个任务失败时取消同一组的 context，适合一组子任务要一起成功的场景。
followUps:
  - question: 为什么 errgroup 常和 context 一起用？
    answer: WithContext 能在首个错误出现后取消其他任务，避免失败后其余 goroutine 还继续跑。
  - question: 多个任务都失败时会返回哪个错误？
    answer: Wait 通常返回第一个收到的错误。如果需要全部错误，要自己收集。
---

一组请求要并行发出，并且任意一个失败就整体失败时，可以用：

```go
g, ctx := errgroup.WithContext(ctx)
g.Go(func() error { return fetchUser(ctx) })
g.Go(func() error { return fetchOrders(ctx) })
if err := g.Wait(); err != nil {
  return err
}
```

它比手写 WaitGroup 更适合“一起成功、一起失败”的流程。如果任务彼此独立、失败了也要继续，就不必强行用 errgroup 取消全部。
