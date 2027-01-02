---
id: go-range-var
title: for range 里的循环变量要注意什么？
category: Go
hot: true
difficulty: medium
tags:
  - range
  - 闭包
  - Go 1.22
question: 请说明 for range 遍历时，把循环变量丢进 goroutine 或闭包为什么容易出错，以及 Go 1.22 前后语义有什么变化。
answerFocus: 在 Go 1.22 之前，for 循环变量会被复用，每次迭代只是改同一个变量的值。多个 goroutine 或延迟执行的闭包如果捕获这个变量，真正运行时可能都读到最后一次的值。规避写法是在循环体内再赋给局部变量，或把值作为参数传给 goroutine。Go 1.22 起，每次迭代都会新建循环变量，这个经典坑被修掉了。但维护旧代码、做 code review，或模块语言版本仍低于 1.22 时，仍然要认识这个问题。range 切片时拿到的值也是副本，改循环变量本身不会改到底层数组，除非再通过下标写回去。
followUps:
  - question: 旧代码里常见的规避写法是什么？
    answer: 在循环体内把当前值再赋给局部变量，或把值作为参数传给 goroutine。
      这两种写法在新旧版本都安全，维护老项目时仍然有用。
  - question: 这个问题只出现在 goroutine 里吗？
    answer:
      最常见是并发场景。只要闭包延后读取循环变量，例如把闭包存起来稍后再调用，也都可能踩到旧语义。
      如果闭包在当次循环里立刻执行，通常看不出问题。
  - question: range 拿到的 value 改了，原切片会变吗？
    answer:
      不会。range 出来的 value 是元素副本。要改原切片，应通过下标写，例如 items[i].Name = ...。
      如果元素是指针，改指针指向的对象，原数据会变。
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

for _, item := range items {
    go func(item Item) {
        fmt.Println(item)
    }(item)
}
```

Go 1.22 之后，每次迭代都有新的循环变量，上面第一段代码通常能打印出每个元素。模块的 `go` 版本如果还写着 1.21，仍按旧语义。

另一个容易混的点：

```go
for _, item := range items {
    item.Count++ // 改的是副本
}
for i := range items {
    items[i].Count++ // 改的是原切片
}
```

面试收束：先讲 1.22 前的复用语义，再讲规避写法。最后补一句 value 是副本，以及旧模块版本仍可能踩坑。
