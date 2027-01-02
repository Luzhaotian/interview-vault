---
id: go-mutex
title: mutex 和 channel 怎么选？
category: Go
hot: true
difficulty: hard
tags:
  - mutex
  - channel
  - 并发
question: 保护共享数据和传递数据时，mutex 与 channel 分别适合什么场景？并说明 RWMutex、死锁和锁粒度要注意什么。
answerFocus: 保护同一份内存里的状态用 mutex 更直接；在 goroutine 之间传递所有权和编排流程用 channel 更合适。Go 提倡用通信共享内存，但这不是说 mutex 过时了。sync.Mutex 不可重入，同一 goroutine 重复加锁会死锁。RWMutex 适合读多写少，读锁允许并发读，写锁仍互斥；写很频繁时不一定比 Mutex 快。死锁常见原因是锁顺序不一致、持锁时又去等 channel，或向无缓冲 channel 发送却没人收。临界区要尽量短，不要在锁里做慢 IO。先想清楚数据是共享状态还是流动消息，再选工具。
followUps:
  - question: RWMutex 适合什么读多写少的场景？
    answer: 配置快照、只读缓存这类读远多于写的数据。读锁允许并发读，写锁仍互斥。
      写很频繁时，RWMutex 不一定比 Mutex 快，因为读写锁本身维护成本更高。
  - question: 死锁通常怎么产生？
    answer:
      常见是互相等待对方持有的锁、同一 goroutine 重复加不可重入锁，或 channel 收发双方都在等对方。循环等待是核心特征。
      排查时看 goroutine dump，通常能看到一堆 goroutine 堵在 lock 或 channel 上。
  - question: 为什么 Mutex 不能复制？
    answer:
      锁的状态在结构体里。复制后两份锁各管各的，保护不了同一份数据，还可能出现“看起来加了锁，其实没锁住”。
      包含 Mutex 的结构体应该传指针，也不要按值传递。
---

Go 的建议可以概括成：用通信共享内存，不要靠共享内存通信。但这不是说 mutex 过时了。

- 多个 goroutine 同时改同一份 map、缓存、计数器：`sync.Mutex` 或 `RWMutex` 更直观
- 任务队列、流水线、把结果从 worker 传回主流程：channel 更合适

```go
type Cache struct {
    mu   sync.RWMutex
    data map[string]string
}

func (c *Cache) Get(key string) string {
    c.mu.RLock()
    defer c.mu.RUnlock()
    return c.data[key]
}
```

死锁例子：

```go
mu.Lock()
mu.Lock() // 同一 goroutine 再次加锁，死锁
```

或者两个 goroutine 以相反顺序拿两把锁。避免办法是固定锁顺序，并缩短持锁时间。

面试时最好能讲一个具体例子，并说明先想清楚数据是“共享状态”还是“流动消息”，再选工具。
