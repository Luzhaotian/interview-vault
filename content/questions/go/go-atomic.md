---
id: go-atomic
title: atomic 和 mutex 怎么选？
category: Go
hot: true
difficulty: medium
tags:
  - atomic
  - mutex
  - 并发
question: 请说明什么时候用原子操作，什么时候必须上锁，以及 atomic.Value 和多个 atomic 拼状态有什么坑。
answerFocus: atomic 适合单个计数器、开关这类简单状态，能保证单次读写或加减的原子性和可见性。一旦要同时保护多个字段，或更新前后有不变量，就应该用 mutex。每个字段各自原子，不代表组合更新是原子的，中间状态可能被别的 goroutine 看到。atomic.Value 适合读多写少的配置快照这类整体替换，不适合频繁修改对象内部字段。不要说 atomic 一定更快，先讲正确性，再讲适用边界。高并发计数如果竞争激烈，还可以考虑把热点拆开，但业务正确性仍然优先。
followUps:
  - question: 为什么不能用多个 atomic 拼出复杂状态？
    answer: 每个字段各自原子，不代表组合更新是原子的。中间状态可能被别的 goroutine 看到。
      例如先改余额再改版本号，别人可能看到新余额配旧版本。这种不变量要用锁，或把状态收成一个整体再原子替换。
  - question: atomic.Value 适合存什么？
    answer: 适合读多写少的配置快照这类整体替换场景。它不适合频繁修改对象内部字段。
      存进去的具体类型还要保持一致，第一次 Store 之后不能换成另一种类型。
  - question: atomic 能代替锁做可见性吗？
    answer: 对同一个变量，原子写 happens-before 后续原子读，所以简单标志位可以用 atomic。
      如果临界区里还有判断、循环或多个字段，锁更清楚，也更不容易漏同步。
---

可以这样选：

- 单个整数计数、标志位：优先 `atomic`
- 多个字段要一起改：用 `mutex`
- 临界区里还有判断和复杂逻辑：用 `mutex`

```go
var qps atomic.Int64
qps.Add(1)

var running atomic.Bool
running.Store(false)
```

例如全局 QPS 计数用原子加一很合适。但如果“检查余额再扣款”这种操作，必须把整段逻辑放进锁里。

`atomic.Value` 例子：

```go
var cfg atomic.Value
cfg.Store(newConfig)
c := cfg.Load().(*Config)
```

它适合整体替换，读路径几乎无锁。写路径仍然应该一次换上新快照，而不是改旧对象内部字段。

面试时不要说 atomic 一定更快。先讲正确性，再讲适用边界。简单状态用 atomic，有不变量就上锁。
