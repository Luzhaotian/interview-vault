---
id: go-once
title: sync.Once 解决什么问题？
category: Go
hot: true
difficulty: medium
tags:
  - sync.Once
  - 初始化
  - 并发
question: 请说明 sync.Once 的用途、它如何保证只执行一次，以及函数 panic、嵌套调用和错误处理要注意什么。
answerFocus: sync.Once 保证某个函数在并发下只执行一次，常用于懒加载单例和一次性初始化。多个 goroutine 同时调用 Do 时，只有一个会真正执行，其它会等到这次执行结束。它比自己用 mutex 写“先检查再初始化”更不容易写错。Once 里的函数如果 panic，Once 仍会认为已经执行过，后续调用不会重试。初始化可能失败时，要把错误保存下来给调用方，或者不要用 Once 包住可能失败还想重试的逻辑。不要在 Once 里再嵌套调用同一个 Once，否则会死锁。Go 1.21 之后还可以用 OnceFunc、OnceValue、OnceValues。
followUps:
  - question: Once 里的函数 panic 了会怎样？
    answer: Once 仍会认为已经执行过，后续调用不会重试。初始化可能失败时，要把错误保存下来给调用方。
      如果业务要求失败后还能重试，Once 就不合适，应改成带锁的可重试初始化。
  - question: 为什么不要在 Once 里再嵌套调用同一个 Once？
    answer: 这会造成死锁。Once 执行期间再次等待自己完成，永远等不到。
      初始化函数里如果可能间接触发同一个 Once，也要小心。
  - question: 双重检查为什么容易写错？
    answer:
      如果没有正确同步，可能重复创建，或者看到尚未初始化完的对象。自己实现时还要处理内存可见性。
      Once 把这些细节收掉了，所以一次性初始化优先用它。
---

并发初始化最容易写成双重检查，但稍不注意就会重复创建。`sync.Once` 把这件事收成一次调用：

```go
var once sync.Once
var client *Client
var initErr error

func GetClient() (*Client, error) {
    once.Do(func() {
        client, initErr = newClient()
    })
    return client, initErr
}
```

多个 goroutine 同时进来时，只有一次会真正执行。其它调用会等到 Do 返回，因此随后读取 `client` 是安全的。`once.Do` 的完成 happens-before 任意一次 Do 返回。

它适合配置加载、单例客户端、全局注册这类“只该做一次”的事。

Go 1.21 的简化写法：

```go
var getClient = sync.OnceValue(func() *Client {
    return newClient()
})
```

面试收束：Once 保证并发下只执行一次。重点讲 panic 不重试、错误要保存、不能嵌套自调用。
