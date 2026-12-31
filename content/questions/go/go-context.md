---
id: go-context
title: context 在 Go 服务里解决什么问题？
category: Go
difficulty: hard
tags:
  - context
  - 超时
question: 请说明 context 的取消、超时和传值能力，以及它在请求链路中的用法。
answerFocus: context 用来在调用链中传递取消信号、截止时间和少量请求级数据。下游收到 Done 后应尽快退出，避免请求结束后还继续占资源。
followUps:
  - question: 为什么不建议把业务参数都塞进 context？
    answer: context 适合传递取消信号、截止时间和少量请求域元数据。业务参数应走显式函数参数，否则调用关系难查，类型也不安全。
  - question: WithTimeout 和 WithDeadline 有什么区别？
    answer: WithTimeout 从现在起再等多久，WithDeadline 等到某个绝对时间点。底层都是设定截止时间，只是表达方式不同。
---

一个请求从网关进来后，可能要调数据库、缓存和下游 RPC。如果客户端已经断开，这些工作还继续跑，就是浪费。

`context` 把取消信号沿调用链传下去：

```go
ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
defer cancel()

req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
```

约定是：

- 函数第一个参数通常是 `ctx`
- 不要把 context 存进结构体长期持有
- 业务参数显式传递，context 只放 trace id、用户身份这类请求级信息
- 创建了 cancel 就要调用，避免泄漏
