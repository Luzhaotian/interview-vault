---
id: go-panic-recover
title: panic 和 recover 应该怎么用？
category: Go
hot: true
difficulty: medium
tags:
  - panic
  - recover
  - error
question: 请说明 panic、recover 的用途和执行过程，以及为什么业务代码不该靠它们代替 error。
answerFocus: panic 表示异常路径，会立刻中断当前函数，并依次执行已注册的 defer。如果没人 recover，这个 goroutine 会把 panic 继续向上抛，最终可能导致进程退出。recover 只能在 defer 里调用，而且只能接住当前 goroutine 的 panic。普通业务失败应返回 error，例如参数不合法、记录不存在。适合 panic 的情况很少，比如程序启动时关键依赖缺失，或明显的不变式被破坏。服务入口可以 recover，避免单个请求把进程打挂，但接住后也要记日志并返回明确错误，不能假装成功。
followUps:
  - question: recover 为什么必须写在 defer 里？
    answer:
      panic 发生后，当前函数会开始执行已注册的 defer。只有这时调用 recover，才能拦住继续向上崩的过程。
      在普通代码路径里调用 recover，返回值是 nil，接不住已经发生的 panic。
  - question: 子 goroutine 里的 panic 能被主 goroutine recover 吗？
    answer: 不能。每个 goroutine 要自己在内部 recover，否则整个进程仍可能退出。
      所以工作池、HTTP 处理函数里如果自己开了 goroutine，也要在那个 goroutine 里保护。
  - question: recover 之后程序还能继续跑吗？
    answer: 当前 goroutine 如果 recover 成功，就不会继续向外 panic，可以返回错误给调用方。
      但 panic 前如果破坏了共享状态，不能假装什么都没发生。该回滚的状态还是要处理。
---

`panic` 会立刻中断当前函数，并依次执行 defer。如果没人 `recover`，进程会退出。

```go
func safeHandle() (err error) {
    defer func() {
        if r := recover(); r != nil {
            err = fmt.Errorf("panic: %v", r)
        }
    }()
    handle()
    return nil
}
```

适合 `panic` 的情况很少，比如程序启动时关键配置缺失。接口参数不合法、数据库没查到，都应返回 `error`。

要注意：

- `recover` 只在 defer 中有效
- 只能接住当前 goroutine
- 接住后要记日志，并转成错误
- 不要用 panic 做正常控制流

`net/http` 的服务端会 recover 处理函数里的 panic，避免一个请求打挂进程。但这不是让业务代码随便 panic 的理由。

面试收束：业务失败返回 error。panic 留给真正不可恢复的情况。recover 必须在 defer 里，而且不能跨 goroutine。
