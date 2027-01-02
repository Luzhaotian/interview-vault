---
id: go-map-concurrent
title: Go 的 map 并发安全吗？
category: Go
hot: true
difficulty: hard
tags:
  - map
  - 并发
  - sync.Map
question: 多个 goroutine 同时读写 map 会怎样？常见的保护方式有哪些，sync.Map 又适合什么场景？
answerFocus: 普通 map 不是并发安全的，并发读写可能直接 fatal，报 concurrent map read and map write。不要假设只是并发读就没事，只要存在并发写的可能，所有访问都要进同一套同步。写多或逻辑简单时，用 mutex 包住读写；读多写少可以用 RWMutex。sync.Map 适合键比较稳定、读多写少，或不同 goroutine 操作不同键的缓存。它的 API 更绕，普通互斥 map 更直观，也更适合频繁更新同一批键。对业务缓存，更清晰的是把 map 藏在带锁的结构体里，而不是到处传裸 map。
followUps:
  - question: 为什么并发读也不建议裸奔？
    answer:
      Go map 在读写并发时可能直接 fatal，即使当前看起来只是读。只要存在并发写的可能，或运行时无法保证只读，就应加锁或换并发容器。
      即使当前代码路径只有读，也要看整个生命周期里有没有别的 goroutine 在写。
  - question: sync.Map 适合什么场景？
    answer:
      适合键比较稳定、读多写少，或不同 goroutine 操作不同键的缓存。普通互斥 map 更直观，也更适合频繁更新同一批键。
      如果需要遍历、取长度或复杂事务，带锁 map 通常更好写。
  - question: 为什么 map 并发写会直接崩，而不是悄悄丢数据？
    answer: 运行时会检测并发读写，发现后直接 fatal，避免把哈希表写坏后继续跑出更难查的问题。
      这是保护机制，不是可恢复的普通 panic。业务上必须从源头避免并发裸写。
---

Go 的内建 map 没有内置锁。一个 goroutine 写、另一个同时读或写，运行时可能直接报：

```text
fatal error: concurrent map read and map write
```

常见做法：

```go
type SafeMap struct {
    mu sync.RWMutex
    m  map[string]int
}

func (s *SafeMap) Get(key string) (int, bool) {
    s.mu.RLock()
    defer s.mu.RUnlock()
    v, ok := s.m[key]
    return v, ok
}
```

- 写多或逻辑简单：`sync.Mutex` 包住读写
- 读多写少：`sync.RWMutex`
- 键稳定、读远多于写：考虑 `sync.Map`

`sync.Map` 的基本用法：

```go
var m sync.Map
m.Store("a", 1)
v, ok := m.Load("a")
```

不要假设“只是并发读就没事”。只要存在并发写，所有访问都要进同一套同步。扩容期间结构更复杂，并发裸写更容易把问题放大。

面试收束：内建 map 不能并发写。先讲 fatal，再讲锁和 sync.Map 的适用边界。
