---
id: go-graceful
title: HTTP 服务如何优雅退出？
category: Go
hot: true
difficulty: medium
tags:
  - 优雅退出
  - HTTP
question: 请说明 Go HTTP 服务收到退出信号后，怎样尽量不中断正在处理的请求。
answerFocus: 监听 SIGINT/SIGTERM，先停止接收新请求，再给已有请求一段时间完成，最后关闭服务和依赖。不要直接杀进程。
followUps:
  - question: Shutdown 和 Close 有什么区别？
    answer: Shutdown 会停止接收新连接，并等待现有请求结束。Close 会立刻关掉，正在处理的请求可能被打断。
  - question: 超时了还没处理完怎么办？
    answer: 给 Shutdown 一个带超时的 context。超时后记录未完成请求，再强制退出，避免发布卡住。
---

常见流程是：

1. 监听退出信号
2. 调用 `server.Shutdown(ctx)`，停止接新请求
3. 等待在途请求完成，或等到超时
4. 再关闭数据库、消息消费者等依赖

```go
ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
defer cancel()
if err := server.Shutdown(ctx); err != nil {
  log.Println(err)
}
```

优雅退出的目标是发布时少丢请求。后台任务、消费者也要能收到取消信号并停下来。
