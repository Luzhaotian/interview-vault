---
id: go-graceful
title: HTTP 服务如何优雅退出？
category: Go
hot: true
difficulty: medium
tags:
  - 优雅退出
  - HTTP
  - Shutdown
question: 请说明 Go HTTP 服务收到退出信号后，怎样尽量不中断正在处理的请求，以及 Shutdown、Close、后台任务和超时分别要注意什么。
answerFocus: 监听 SIGINT 或 SIGTERM，先停止接收新请求，再给已有请求一段时间完成，最后关闭服务和依赖。不要直接杀进程。Shutdown 会停止接收新连接，并等待现有请求结束；Close 会立刻关掉，正在处理的请求可能被打断。给 Shutdown 一个带超时的 context，超时后记录未完成请求，再强制退出，避免发布卡住。后台任务、消费者、连接池也要能收到取消信号并停下来。健康检查应先摘流量，再开始 Shutdown，这样负载均衡不会继续把新请求打过来。优雅退出的目标是发布时少丢请求。
followUps:
  - question: Shutdown 和 Close 有什么区别？
    answer:
      Shutdown 会停止接收新连接，并等待现有请求结束。Close 会立刻关掉，正在处理的请求可能被打断。
      生产发布通常用 Shutdown，Close 更适合已经决定放弃在途请求的场景。
  - question: 超时了还没处理完怎么办？
    answer: 给 Shutdown 一个带超时的 context。超时后记录未完成请求，再强制退出，避免发布卡住。
      超时时间要小于编排系统的杀进程宽限期，否则进程仍会被直接 SIGKILL。
  - question: 为什么只 Shutdown HTTP 还不够？
    answer:
      进程里往往还有消费者、定时任务、数据库连接和未刷完的日志。HTTP 停了，这些如果不收尾，仍可能丢消息或留下半截事务。
      优雅退出要把整条依赖链一起停干净。
---

常见流程是：

1. 监听退出信号
2. 健康检查失败或从负载均衡摘流
3. 调用 `server.Shutdown(ctx)`，停止接新请求
4. 等待在途请求完成，或等到超时
5. 再关闭消费者、数据库、消息队列等依赖

```go
quit := make(chan os.Signal, 1)
signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
<-quit

ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
defer cancel()
if err := server.Shutdown(ctx); err != nil {
    log.Println(err)
}
```

注意：

- `ListenAndServe` 要放在单独 goroutine，主流程等信号
- Shutdown 之后，`ListenAndServe` 会返回 `http.ErrServerClosed`
- 长连接、SSE、WebSocket 不一定能在超时内自然结束，要单独处理
- Kubernetes 里还要考虑 `preStop` 和 `terminationGracePeriodSeconds`

优雅退出的目标是发布时少丢请求。后台任务、消费者也要能收到取消信号并停下来。
