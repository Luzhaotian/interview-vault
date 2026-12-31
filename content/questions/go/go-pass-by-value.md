---
id: go-pass-by-value
title: Go 是值传递还是引用传递？
category: Go
hot: true
difficulty: easy
tags:
  - 值传递
  - 指针
question: 请说明 Go 函数传参的规则，以及 slice、map、channel 为什么看起来像引用。
answerFocus: Go 只有值传递。传指针、slice、map、channel 时，复制的是描述符或地址，所以函数里改底层数据，外面能看到。想改调用方的变量本身，需要传指针。
followUps:
  - question: 为什么函数里改 slice 的某个元素，外面能看到？
    answer: slice 的底层数组是共享的。复制的是切片头，不是整份数组。
  - question: 为什么函数里给 slice append 后，调用方不一定看得到？
    answer: append 可能扩容并返回新的切片头。函数参数是拷贝，调用方原来的长度和指针不会自动更新。
---

Go 传参一律复制一份值。区别在于这个值是什么：

- 传结构体：复制整个结构体
- 传指针：复制地址，双方指向同一对象
- 传 slice、map、channel：复制的是内部描述符，底层数据仍共享

所以“看起来像引用”，并不等于语言有引用传递。要修改调用方的整型、结构体字段或切片头，应传指针，或把新结果返回去。
