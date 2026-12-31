---
id: go-once
title: sync.Once 解决什么问题？
category: Go
hot: true
difficulty: easy
tags:
  - sync.Once
  - 初始化
question: 请说明 sync.Once 的用途，以及它和普通加锁初始化的差别。
answerFocus: sync.Once 保证某个函数在并发下只执行一次，常用于懒加载单例和一次性初始化。它比自己用 mutex 写“先检查再初始化”更不容易写错。
followUps:
  - question: Once 里的函数 panic 了会怎样？
    answer: Once 仍会认为已经执行过，后续调用不会重试。初始化可能失败时，要把错误保存下来给调用方。
  - question: 为什么不要在 Once 里再嵌套调用同一个 Once？
    answer: 这会造成死锁。Once 执行期间再次等待自己完成，永远等不到。
---

并发初始化最容易写成双重检查，但稍不注意就会重复创建。`sync.Once` 把这件事收成一次调用：

```go
var once sync.Once
var client *Client

func GetClient() *Client {
  once.Do(func() {
    client = newClient()
  })
  return client
}
```

多个 goroutine 同时进来时，只有一次会真正执行。它适合配置加载、单例客户端、全局注册这类“只该做一次”的事。
