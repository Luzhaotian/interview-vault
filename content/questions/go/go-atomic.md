---
id: go-atomic
title: atomic 和 mutex 怎么选？
category: Go
hot: true
difficulty: medium
tags:
  - atomic
  - mutex
question: 请说明什么时候用原子操作，什么时候必须上锁。
answerFocus: atomic 适合单个计数器、开关这类简单状态。一旦要同时保护多个字段，或更新前后有不变量，就应该用 mutex。
followUps:
  - question: 为什么不能用多个 atomic 拼出复杂状态？
    answer: 每个字段各自原子，不代表组合更新是原子的。中间状态可能被别的 goroutine 看到。
  - question: atomic.Value 适合存什么？
    answer: 适合读多写少的配置快照这类整体替换场景。它不适合频繁修改对象内部字段。
---

可以这样选：

- 单个整数计数、标志位：优先 `atomic`
- 多个字段要一起改：用 `mutex`
- 临界区里还有判断和复杂逻辑：用 `mutex`

例如全局 QPS 计数用原子加一很合适。但如果“检查余额再扣款”这种操作，必须把整段逻辑放进锁里。

面试时不要说 atomic 一定更快。先讲正确性，再讲适用边界。
