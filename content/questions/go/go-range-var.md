---
id: go-range-var
title: for range 里的循环变量要注意什么？
category: Go
hot: true
difficulty: medium
tags:
  - range
  - 闭包
question: 请说明 for range 遍历时，把循环变量丢进 goroutine 为什么容易出错。
answerFocus: 旧版本里循环变量会被复用，多个 goroutine 可能读到同一个最终值。Go 1.22 起每次循环都有新变量，但面试时仍要能讲清这个坑和规避写法。
followUps:
  - question: 旧代码里常见的规避写法是什么？
    answer: 在循环体内把当前值再赋给局部变量，或把值作为参数传给 goroutine。
  - question: 这个问题只出现在 goroutine 里吗？
    answer: 最常见是并发场景。只要闭包延后读取循环变量，也都可能踩到旧语义。
---

经典错误是：

```go
for _, item := range items {
  go func() {
    fmt.Println(item)
  }()
}
```

在 Go 1.22 之前，`item` 是复用的循环变量，goroutine 真正执行时，它可能已经变成最后一次的值。

规避方式：

```go
for _, item := range items {
  item := item
  go func() {
    fmt.Println(item)
  }()
}
```

现在的新版本已经改成每次迭代新建变量，但维护旧代码、做 code review 时，仍然要认识这个问题。
