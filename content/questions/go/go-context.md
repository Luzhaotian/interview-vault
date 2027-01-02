---
id: go-context
title: context 在 Go 服务里解决什么问题？
category: Go
hot: true
difficulty: hard
tags:
  - context
  - 超时
  - 取消
question: 请说明 context 的取消、超时和传值能力，以及它在请求链路中的用法和常见误用。
answerFocus: context 用来在调用链中传递取消信号、截止时间和少量请求级数据。下游收到 Done 后应尽快退出，避免请求结束后还继续占资源。WithTimeout 从现在起再等多久，WithDeadline 等到某个绝对时间点，底层都是设定截止时间。函数第一个参数通常是 ctx，不要把 context 存进结构体长期持有。业务参数应走显式函数参数，context 只放 trace id、用户身份这类请求域元数据。创建了 cancel 就要调用，避免泄漏。不要用 context 代替所有错误处理和超时控制，数据库和 HTTP 调用也要把 ctx 传下去，否则取消传不到真正阻塞的地方。
followUps:
  - question: 为什么不建议把业务参数都塞进 context？
    answer:
      context 适合传递取消信号、截止时间和少量请求域元数据。业务参数应走显式函数参数，否则调用关系难查，类型也不安全。
      Value 查找是沿父链向上的，滥用会让依赖变得隐蔽。
  - question: WithTimeout 和 WithDeadline 有什么区别？
    answer:
      WithTimeout 从现在起再等多久，WithDeadline 等到某个绝对时间点。底层都是设定截止时间，只是表达方式不同。
      两者都会返回 cancel，用完要调用，避免定时器泄漏。
  - question: 父 context 取消后，子 context 会怎样？
    answer: 子 context 会一起取消。子取消不会反向取消父 context。
      所以请求级 context 取消后，由它派生出来的数据库查询、RPC 调用都应该停下来。
---

一个请求从网关进来后，可能要调数据库、缓存和下游 RPC。如果客户端已经断开，这些工作还继续跑，就是浪费。

`context` 把取消信号沿调用链传下去：

```go
ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
defer cancel()

req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
rows, err := db.QueryContext(ctx, query)
```

约定是：

- 函数第一个参数通常是 `ctx`
- 不要把 context 存进结构体长期持有
- 业务参数显式传递，context 只放 trace id、用户身份这类请求级信息
- 创建了 cancel 就要调用，避免泄漏
- 下游阻塞操作要能感知 `ctx.Done()`

```go
select {
case <-ctx.Done():
    return ctx.Err()
case result := <-ch:
    return result
}
```

常见误用：

- 用 `context.Background()` 丢掉上游取消信号
- 只设了超时，却没把 ctx 传给真正的 IO
- 把整个请求对象塞进 context
- 忘记 cancel

面试收束：context 是请求生命周期的绳子。先讲取消和超时，再讲不要滥用 Value，最后强调 cancel 和向下游传递。
