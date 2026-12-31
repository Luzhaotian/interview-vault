---
id: go-make-new
title: make 和 new 有什么区别？
category: Go
difficulty: easy
tags:
  - make
  - new
question: 请说明 make 和 new 分别做什么，以及 slice、map、channel 为什么要用 make。
answerFocus: new(T) 分配一块零值内存并返回 *T。make 只用于 slice、map、channel，会初始化内部结构并返回可用的值本身，而不是指针。
followUps:
  - question: 只声明不 make 的 map 能直接写吗？
    answer: 不能。var m map[string]int 的零值是 nil，读通常得到零值，但写入会 panic。必须先 make 或用字面量初始化。
  - question: 为什么 slice、map、channel 通常不用 new？
    answer: new 只返回指向零值的指针。slice、map、channel 的可用状态需要 make 分配内部结构，只 new 出来往往还不能直接用。
---

`new(T)` 得到的是指向零值的指针。对结构体还算常见，但对 slice、map、channel 不够，因为它们的零值还不能直接用。

`make` 会把内部结构准备好：

- `make([]int, 0, 8)` 得到可追加的切片
- `make(map[string]int)` 得到可写入的 map
- `make(chan int, 1)` 得到可用的 channel

没初始化的 map 读到的是零值，写入会 panic。面试时抓住一句：`new` 管分配，`make` 管这三种引用类型的初始化。
