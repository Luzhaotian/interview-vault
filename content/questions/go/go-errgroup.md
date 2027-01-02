---
id: go-errgroup
title: errgroup 适合什么场景？
category: Go
hot: true
difficulty: medium
tags:
  - errgroup
  - 并发
  - context
question: 请说明 errgroup 和 WaitGroup 的差别，以及 WithContext、错误收集、并发限制分别怎么用。
answerFocus: WaitGroup 只等待一组任务结束，不收集错误，也不会因为某个任务失败就取消其它任务。errgroup 能收集错误，并在某个任务失败时取消同一组的 context，适合一组子任务要一起成功的场景。Wait 通常返回第一个收到的错误；如果需要全部错误，要自己收集。WithContext 能在首个错误出现后取消其他任务，避免失败后其余 goroutine 还继续跑。任务彼此独立、失败了也要继续时，就不必强行用 errgroup 取消全部。errgroup 还可以 SetLimit 限制并发，避免一组任务把下游打满。
followUps:
  - question: 为什么 errgroup 常和 context 一起用？
    answer: WithContext 能在首个错误出现后取消其他任务，避免失败后其余 goroutine 还继续跑。
      子任务必须尊重 ctx.Done()，否则取消信号传不进去，errgroup 也停不掉它们。
  - question: 多个任务都失败时会返回哪个错误？
    answer: Wait 通常返回第一个收到的错误。如果需要全部错误，要自己收集。
      面试里要主动说出这一点，避免以为 errgroup 会把所有错误都拼回来。
  - question: errgroup 能限制并发吗？
    answer: 可以。SetLimit 之后，超过上限的 Go 会阻塞，直到有任务结束。
      这比自己再套一层信号量更省事，但队列积压和超时仍然要单独考虑。
---

一组请求要并行发出，并且任意一个失败就整体失败时，可以用：

```go
g, ctx := errgroup.WithContext(ctx)
g.SetLimit(8)
g.Go(func() error { return fetchUser(ctx) })
g.Go(func() error { return fetchOrders(ctx) })
if err := g.Wait(); err != nil {
    return err
}
```

它比手写 WaitGroup 更适合“一起成功、一起失败”的流程。

对比：

- `WaitGroup`：只等结束
- `errgroup`：等结束、收错误、可取消、可限并发
- 自己用 channel 收错误：更灵活，但样板代码更多

如果任务彼此独立，失败了也要继续，可以不用 WithContext，只在 Wait 时看错误；或者干脆不用 errgroup。

子任务里要检查 ctx：

```go
g.Go(func() error {
    return fetch(ctx, url)
})
```

面试收束：errgroup 适合一组子任务要一起成功。讲清和 WaitGroup 的差别、首个错误、context 取消和并发限制。
