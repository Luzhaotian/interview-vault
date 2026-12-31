---
id: go-mutex
title: mutex 和 channel 怎么选？
category: Go
difficulty: hard
tags:
  - mutex
  - 并发
question: 保护共享数据和传递数据时，mutex 与 channel 分别适合什么场景？
answerFocus: 保护同一份内存里的状态用 mutex 更直接；在 goroutine 之间传递所有权和编排流程用 channel 更合适。不要为了用 channel 而把简单临界区写复杂。
followUps:
  - question: RWMutex 适合什么读多写少的场景？
    answer: 配置快照、只读缓存这类读远多于写的数据。读锁允许并发读，写锁仍互斥；写很频繁时，RWMutex 不一定比 Mutex 快。
  - question: 死锁通常怎么产生？
    answer: 常见是互相等待对方持有的锁、同一 goroutine 重复加不可重入锁，或 channel 收发双方都在等对方。循环等待是核心特征。
---

Go 的建议可以概括成：用通信共享内存，不要靠共享内存通信。但这不是说 mutex 过时了。

- 多个 goroutine 同时改同一份 map、缓存、计数器：`sync.Mutex` 或 `RWMutex` 更直观
- 任务队列、流水线、把结果从 worker 传回主流程：channel 更合适

死锁常见原因是锁顺序不一致、持锁时又去等 channel，或向无缓冲 channel 发送却没人收。面试时最好能讲一个具体例子，并说明先想清楚数据是“共享状态”还是“流动消息”，再选工具。
