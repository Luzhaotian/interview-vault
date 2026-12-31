---
id: go-nil-slice
title: nil slice 和空 slice 有什么区别？
category: Go
hot: true
difficulty: easy
tags:
  - slice
  - nil
question: 请说明 nil slice 和空 slice 在表现、JSON 序列化和使用上的差别。
answerFocus: 两者长度都是 0，也都能 range 和 append。差别主要在于是否为 nil，以及 JSON 序列化时一个是 null，一个是 []。
followUps:
  - question: 什么时候该返回 nil slice，什么时候返回空 slice？
    answer: 如果接口约定“没有数据”要输出 []，就返回空 slice。内部逻辑里两者通常都能用，但对外协议要先统一。
  - question: append 一个 nil slice 可以吗？
    answer: 可以。append 会在需要时分配底层数组，所以 nil slice 也能安全追加元素。
---

在 Go 里：

```go
var a []int          // nil slice
b := []int{}         // 空 slice
c := make([]int, 0)  // 空 slice
```

它们的 `len` 都是 0，都能 `range`，也都能 `append`。常见差别是：

- `a == nil` 为 true，`b == nil` 为 false
- JSON 序列化时，nil slice 常常变成 `null`，空 slice 变成 `[]`

面试时先说“日常使用几乎一样”，再补 JSON 和对外协议这一点。
