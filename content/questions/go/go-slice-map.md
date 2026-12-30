---
id: go-slice-map
title: slice 和 array 有什么区别？
category: Go
hot: true
difficulty: medium
tags:
  - slice
  - map
question: 请说明 slice 的底层结构，以及扩容和共享底层数组可能带来的问题。
answerFocus: array 长度固定，slice 是对底层数组的视图，包含指针、长度和容量。append 可能扩容并更换底层数组，多个 slice 也可能共享同一段内存。
followUps:
  - 为什么 map 遍历顺序不稳定？
  - 如何安全地复制一个 slice？
---

slice 可以理解成：

```go
type slice struct {
    ptr *T
    len int
    cap int
}
```

`append` 在容量足够时可能改到共享底层数组；容量不够时会分配新数组。所以把 slice 传给函数后，调用方看到的内容可能被改掉。需要隔离时用 `copy` 或完整切片表达式控制容量。

map 是哈希表，遍历顺序被刻意随机化，不能依赖。并发读写 map 会直接 panic，需要加锁或使用 `sync.Map`。
