---
id: go-slice-grow
title: slice 扩容时会发生什么？
category: Go
hot: true
difficulty: hard
tags:
  - slice
  - 扩容
  - append
question: 请说明 append 导致扩容时新旧 slice 的关系，Go 的扩容策略大概怎么变化，以及为什么函数里 append 后要把结果重新赋回去。
answerFocus: slice 是指针、长度和容量组成的切片头。容量够时，append 在原底层数组上追加；容量不够时，会分配更大的新数组，复制旧元素，再追加。一旦扩容，新 slice 和旧 slice 不再共享数组，后续修改互不影响。没扩容时它们仍可能互相影响。Go 的扩容不是永远 2 倍：较小切片常常翻倍，变大之后增长因子会下降，并且还会按内存分配的 size class 对齐。函数参数是切片头拷贝，append 可能返回新的切片头，所以必须把结果赋回去，调用方才能看到新长度和新数组。
followUps:
  - question: 为什么函数里 append 后要把结果重新赋回去？
    answer:
      append 可能返回指向新数组的 slice。函数参数只是切片头拷贝，调用方原来的长度和指针不会自动更新。
      即使没扩容，长度变了也要把新切片头传回去，否则调用方仍按旧长度看。
  - question: 如何减少频繁扩容？
    answer: 如果能预估数量，创建时用 make 指定容量。容量够用时，append 不必反复分配和复制。
      预分配不能解决所有问题，但如果循环里已知上限，这是最直接的办法。
  - question: 扩容后旧 slice 还能继续用吗？
    answer:
      能，但旧 slice 仍指向旧数组，看不到扩容后新增的元素。如果两边都改同一下标，没扩容时会互相影响，扩容后就不会。
      所以不能假设 append 之后所有持有者都看到同一份数据。
---

slice 可以理解成：

```go
type slice struct {
    ptr *T
    len int
    cap int
}
```

`append` 时：

- 容量够：直接在原底层数组上写，长度加一
- 容量不够：分配新数组，复制旧元素，再追加

```go
a := []int{1, 2}
b := append(a, 3)
```

如果发生扩容，`a` 和 `b` 已经不是同一块数组。是否扩容取决于容量，不能只看长度。

扩容策略面试里讲趋势即可：

- 容量较小时，常常按 2 倍增长
- 容量变大后，增长因子下降，避免一次扩太多
- 最终容量还会向内存分配器的规格靠拢，所以实际 cap 可能比“刚好够用”更大

函数里的经典坑：

```go
func add(s []int) {
    s = append(s, 1) // 只改了局部切片头
}

func addOK(s []int) []int {
    return append(s, 1)
}
```

完整切片表达式可以限制容量，避免后续 append 改到共享数组的后半段：

```go
b := a[:2:2] // len=2, cap=2，再 append 必扩容
```

面试收束：先讲切片头和是否共享数组，再讲扩容后新旧分离。一定要补“append 的返回值必须接住”。
