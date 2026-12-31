---
id: go-nil-interface
title: 为什么 interface 不等于 nil？
category: Go
hot: true
difficulty: hard
tags:
  - interface
  - nil
question: 请解释：把一个 nil 指针赋给 interface 后，为什么 interface 和 nil 比较会失败。
answerFocus: interface 内部包含动态类型和动态值。只有两者都空时，interface 才等于 nil。带着类型信息的 nil 指针，会让 interface 本身不是 nil。
followUps:
  - question: 函数返回 error 时怎样避免这个坑？
    answer: 没有错误时直接返回 nil，不要返回一个值为 nil 的具体错误指针。
  - question: 怎么判断这种 interface 里实际是空指针？
    answer: 先确认它不是 nil interface，再对动态值做类型断言，检查指针是否为 nil。
---

看这段代码：

```go
var p *MyError = nil
var err error = p
fmt.Println(err == nil) // false
```

`err` 里已经记下了动态类型 `*MyError`，只是值是 nil。所以它不是真正的空 interface。

这也是很多 `if err != nil` 误判的来源。函数签名返回 `error` 时，成功路径应直接 `return nil`。
