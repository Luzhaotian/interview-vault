---
id: go-defer-return
title: defer 和 return 的执行顺序是什么？
category: Go
hot: true
difficulty: hard
tags:
  - defer
  - return
question: 请说明函数返回时，return、返回值和 defer 的执行顺序，以及命名返回值和匿名返回值有什么差别。
answerFocus: return 不是原子的。它先计算返回表达式，把结果写入返回值，再按后进先出执行 defer，最后才把结果交给调用方。命名返回值在函数里就是普通局部变量，return 赋值后、函数真正离开前，defer 仍能改到它。匿名返回值在 return 时已经拷到返回槽，defer 再改原来的局部变量，调用方看不到。所以同样的 defer 加一，命名返回值可能从 1 变成 2，匿名返回值仍是 1。panic 时如果没有 recover，defer 仍会执行，但函数不会按正常路径返回。
followUps:
  - question: 为什么 defer 能改命名返回值？
    answer: 命名返回值在函数里就是普通局部变量。return 赋值后、函数真正离开前，defer 仍能改到它。
      这就是 func demo() (n int) 里 defer 给 n 加一后，调用方看到 2 的原因。
  - question: 匿名返回值时 defer 改局部变量有用吗？
    answer: 没用。匿名返回值在 return 时已经拷走，defer 再改原来的局部变量，调用方看不到。
      如果一定要在返回前调整结果，要么用具名返回值，要么在 return 前自己改好。
  - question: defer 里 return 会怎样？
    answer:
      defer 的函数如果自己有返回值，那个返回值会被丢弃。defer 不能靠内部 return 改变外层函数的返回值，除非它修改的是外层具名返回值。
      更清晰的做法是不要在 defer 里搞复杂控制流。
---

可以记成三步：

1. 计算 return 后面的表达式，并写入返回值
2. 按后进先出执行 defer
3. 函数真正返回

命名返回值：

```go
func demo() (n int) {
    defer func() { n += 1 }()
    return 1
}
// 结果是 2
```

匿名返回值：

```go
func demo() int {
    n := 1
    defer func() { n += 1 }()
    return n
}
// 结果是 1
```

再看一个容易混的例子：

```go
func demo() (n int) {
    defer func() { n += 1 }()
    n = 1
    return
}
// 结果是 2
```

`return` 先把当前 `n` 当作返回值，随后 defer 又改了 `n`，所以调用方看到 2。

面试收束：return 赋值、执行 defer、真正返回。命名返回值能被 defer 改，匿名返回值不能。这题最好当场写这两个小函数。
