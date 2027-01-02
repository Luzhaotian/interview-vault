---
id: go-pass-by-value
title: Go 是值传递还是引用传递？
category: Go
hot: true
difficulty: medium
tags:
  - 值传递
  - 指针
  - slice
question: 请说明 Go 函数传参的规则，以及 slice、map、channel 为什么看起来像引用，但语言本身仍然只有值传递。
answerFocus: Go 只有值传递。传结构体时复制整个结构体；传指针时复制地址，双方指向同一对象。传 slice、map、channel 时，复制的是内部描述符或指针，底层数据仍共享，所以函数里改 slice 元素或 map 内容，外面能看到。这并不等于语言有引用传递。想改调用方的整型、结构体字段或切片头本身，需要传指针，或把新结果返回去。函数里对 slice append 后，调用方不一定看得到，因为参数是切片头拷贝，扩容后更是指向了新数组。
followUps:
  - question: 为什么函数里改 slice 的某个元素，外面能看到？
    answer: slice 的底层数组是共享的。复制的是切片头，不是整份数组。
      所以改 s[i] 会影响原数组；改切片头本身，例如重新赋值 s，不影响调用方的变量。
  - question: 为什么函数里给 slice append 后，调用方不一定看得到？
    answer: append 可能扩容并返回新的切片头。函数参数是拷贝，调用方原来的长度和指针不会自动更新。
      即使没扩容，长度变了也要把新切片头传回去。
  - question: map 作为参数时，函数里新增键，外面能看到吗？
    answer: 能。map 变量本身是指向运行时 hmap 的指针，复制后仍指向同一张表。
      但如果函数里把 map 重新赋成另一张表，调用方的变量不会变，除非传的是 *map。
---

Go 传参一律复制一份值。区别在于这个值是什么：

- 传结构体：复制整个结构体
- 传指针：复制地址，双方指向同一对象
- 传 slice、map、channel：复制的是内部描述符，底层数据仍共享

```go
func mutate(s []int) {
    s[0] = 9          // 外面能看到
    s = append(s, 1)  // 只改了局部切片头
}
```

所以“看起来像引用”，并不等于语言有引用传递。要修改调用方的整型、结构体或切片头，应传指针，或把新结果返回去。

```go
func add(s []int) []int {
    return append(s, 1)
}
```

channel 也一样：传递的是 channel 值，收发发生在同一条通道上。把 channel 变量重新赋成另一条通道，调用方看不到。

面试收束：先说“只有值传递”，再解释描述符拷贝为什么会造成共享错觉。slice 的 append 坑是这题的核心。
