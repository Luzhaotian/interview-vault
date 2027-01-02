---
id: go-make-new
title: make 和 new 有什么区别？
category: Go
hot: true
difficulty: easy
tags:
  - make
  - new
question: 请说明 make 和 new 分别做什么，以及 slice、map、channel 为什么要用 make，而不是只 new。
answerFocus: new(T) 分配一块零值内存并返回 *T，适合给结构体或基本类型拿到指针。make 只用于 slice、map、channel，会初始化内部结构并返回可用的值本身，而不是指针。slice、map、channel 的零值是 nil，只声明或只 new 出来，往往还不能直接写。nil map 写入会 panic，nil channel 收发会永久阻塞，nil slice 可以 append 但不能当已分配好的缓冲区用。实际代码里结构体更常见的是 &T{}，make 则专门用来创建这三种引用类型。
followUps:
  - question: 只声明不 make 的 map 能直接写吗？
    answer:
      不能。var m map[string]int 的零值是 nil，读通常得到零值，但写入会 panic。必须先 make 或用字面量初始化。
      这是新手最常见的 panic 之一。
  - question: 为什么 slice、map、channel 通常不用 new？
    answer:
      new 只返回指向零值的指针。例如 new([]int) 得到的是 *[]int，指向一个 nil slice，还要再解引用和 make 才能方便使用。
      这三种类型的可用状态需要 make 分配内部结构。
  - question: make([]int, 0, 8) 和 make([]int, 8) 有什么差别？
    answer:
      前者长度 0、容量 8，适合后续 append。后者长度和容量都是 8，每个元素已经是零值，适合按下标直接写。
      把长度写成 8 再 append，会从第 9 个位置开始，前面留下 8 个零值。
---

`new(T)` 得到的是指向零值的指针：

```go
p := new(int)  // *int，值为 0
u := new(User) // *User，字段都是零值
```

`make` 会把内部结构准备好：

```go
s := make([]int, 0, 8)
m := make(map[string]int)
c := make(chan int, 1)
```

对比：

|      | new      | make                   |
| ---- | -------- | ---------------------- |
| 适用 | 任意类型 | 仅 slice、map、channel |
| 返回 | *T       | T 本身                 |
| 结果 | 零值指针 | 已初始化的可用值       |

没初始化的 map 读到的是零值，写入会 panic。面试时抓住一句：`new` 管分配零值内存，`make` 管这三种引用类型的初始化。
