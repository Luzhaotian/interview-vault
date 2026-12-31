---
id: go-slice-grow
title: slice 扩容时会发生什么？
category: Go
hot: true
difficulty: medium
tags:
  - slice
  - 扩容
question: 请说明 append 导致扩容时，新旧 slice 的关系会怎样变化。
answerFocus: 容量不够时，append 会分配更大的底层数组并复制元素。这时新 slice 和旧 slice 不再共享数组，后续修改互不影响。没扩容时它们仍可能互相影响。
followUps:
  - question: 为什么函数里 append 后要把结果重新赋回去？
    answer: append 可能返回指向新数组的 slice。如果调用方还拿着旧切片头，就看不到扩容后的结果。
  - question: 如何减少频繁扩容？
    answer: 如果能预估数量，创建时用 make 指定容量。容量够用时，append 不必反复分配和复制。
---

slice 包含指针、长度和容量。`append` 时：

- 容量够：直接在原底层数组上追加
- 容量不够：分配新数组，复制旧元素，再追加

所以这段代码要特别小心：

```go
a := []int{1, 2}
b := append(a, 3)
```

如果发生扩容，`a` 和 `b` 已经不是同一块数组。面试时最好补一句：是否扩容取决于容量，不能只看长度。
