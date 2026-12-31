---
id: go-defer-return
title: defer 和 return 的执行顺序是什么？
category: Go
hot: true
difficulty: medium
tags:
  - defer
  - return
question: 请说明函数返回时，return、返回值和 defer 的执行顺序。
answerFocus: return 先给返回值赋值，再执行 defer，最后才把结果交给调用方。命名返回值可以被 defer 修改。
followUps:
  - question: 为什么 defer 能改命名返回值？
    answer: 命名返回值在函数里就是普通局部变量。return 赋值后、函数真正离开前，defer 仍能改到它。
  - question: 匿名返回值时 defer 改局部变量有用吗？
    answer: 没用。匿名返回值在 return 时已经拷走，defer 再改原来的局部变量，调用方看不到。
---

可以记成三步：

1. 计算 return 后面的表达式，并写入返回值
2. 按后进先出执行 defer
3. 函数真正返回

所以：

```go
func demo() (n int) {
  defer func() { n += 1 }()
  return 1
}
```

结果是 2。如果返回值没有名字，defer 就改不到已经准备返回的结果。
