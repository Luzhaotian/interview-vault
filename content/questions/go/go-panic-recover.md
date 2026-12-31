---
id: go-panic-recover
title: panic 和 recover 应该怎么用？
category: Go
hot: true
difficulty: medium
tags:
  - panic
  - recover
question: 请说明 panic、recover 的用途，以及为什么业务代码不该靠它们代替 error。
answerFocus: panic 表示不可恢复的异常路径，recover 只能在 defer 里接住当前 goroutine 的 panic。普通业务失败应返回 error。
followUps:
  - question: recover 为什么必须写在 defer 里？
    answer: panic 发生后，当前函数会开始执行已注册的 defer。只有这时调用 recover，才能拦住继续向上崩的过程。
  - question: 子 goroutine 里的 panic 能被主 goroutine recover 吗？
    answer: 不能。每个 goroutine 要自己在内部 recover，否则整个进程仍可能退出。
---

`panic` 会立刻中断当前函数，并依次执行 defer。如果没人 `recover`，进程会退出。

适合 `panic` 的情况很少，比如程序启动时关键依赖缺失。接口参数不合法、数据库没查到，都应返回 `error`。

`recover` 常见于服务入口，避免单个请求把进程打挂。即便接住了，也要记日志，并返回明确错误，而不是假装成功。
