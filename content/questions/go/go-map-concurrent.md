---
id: go-map-concurrent
title: Go 的 map 并发安全吗？
category: Go
hot: true
difficulty: medium
tags:
  - map
  - 并发
question: 多个 goroutine 同时读写 map 会怎样？常见的保护方式有哪些？
answerFocus: 普通 map 不是并发安全的，并发读写可能直接 panic。可以用 mutex 或 RWMutex 保护，也可以在读多写少且键值模式合适时用 sync.Map。
followUps:
  - 为什么并发读也不建议裸奔？
  - sync.Map 适合什么场景？
---

Go 的内建 map 没有内置锁。一个 goroutine 写、另一个同时读或写，运行时可能直接报 `concurrent map read and map write`。

常见做法：

- 写多或逻辑简单：`sync.Mutex` 包住读写
- 读多写少：`sync.RWMutex`，读路径用读锁
- 键稳定、读远多于写：考虑 `sync.Map`

不要假设“只是并发读就没事”。只要存在并发写，所有访问都要进同一套同步。对业务缓存，更清晰的是把 map 藏在带锁的结构体里，而不是到处传裸 map。
