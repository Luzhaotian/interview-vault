---
id: go-slice-map
title: slice 和 array 有什么区别？
category: Go
hot: true
difficulty: medium
tags:
  - slice
  - array
question: 请说明 slice 和 array 的差别、slice 的底层结构，以及扩容、共享底层数组和复制时可能带来的问题。
answerFocus: array 长度是类型的一部分，[3]int 和 [4]int 不是同一种类型，赋值会复制整份数组。slice 是对底层数组的视图，包含指针、长度和容量，长度可以变化。多个 slice 可能共享同一段底层数组，改一个下标可能影响另一个。append 在容量不够时会分配新数组，这时新旧 slice 分离。直接把 slice 赋给另一个变量，只是复制切片头，不会复制元素。需要隔离时用 copy，或用完整切片表达式限制容量。函数传 slice 时复制的是切片头，所以改元素外面能看到，append 后却要把结果返回去。
followUps:
  - question: 如何安全地复制一个 slice？
    answer:
      新建足够长度的目标切片，再用 copy 复制元素。直接赋值只是共享底层数组，改一边会影响另一边。
      copy 的数量取两边长度的较小值，所以目标切片要先准备好长度。
  - question: 为什么 s[1:3] 之后改元素，原 slice 也可能变？
    answer: 因为切片表达式通常共享底层数组。新 slice 看到的是原数组的一段。
      如果要独立副本，需要 copy 到新数组。
  - question: array 什么时候还会用到？
    answer: 长度固定、需要作为 map key，或明确要值拷贝时，array 更合适。日常可变列表几乎都用 slice。
      数组可以比较，前提是元素可比较；slice 不能比较内容。
---

array：

```go
var a [3]int
b := a // 复制整份数组
```

slice：

```go
type slice struct {
    ptr *T
    len int
    cap int
}
```

```go
s := []int{1, 2, 3, 4}
t := s[1:3] // 共享底层数组
t[0] = 9    // s 也会变成 [1, 9, 3, 4]
```

`append` 在容量足够时可能改到共享底层数组；容量不够时会分配新数组。所以把 slice 传给函数后，调用方看到的内容可能被改掉。

完整切片表达式：

```go
t := s[1:3:3] // cap 被限制，后续 append 不容易改到 s 后面的元素
```

复制：

```go
dst := make([]int, len(src))
copy(dst, src)
```

面试收束：array 是值，slice 是视图。先讲共享和扩容，再讲 copy 和函数传参。map 的细节放到 map 题里。
