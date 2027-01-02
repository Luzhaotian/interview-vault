---
id: go-nil-interface
title: 为什么 interface 不等于 nil？
category: Go
hot: true
difficulty: hard
tags:
  - interface
  - nil
  - error
question: 请解释把一个 nil 指针赋给 interface 后，为什么 interface 和 nil 比较会失败，以及函数返回 error 时怎样避免这个坑。
answerFocus: interface 内部包含动态类型和动态值。只有两者都空时，interface 才等于 nil。带着类型信息的 nil 指针，会让 interface 本身不是 nil，因为它已经记下了具体类型。这也是很多 if err != nil 误判的来源。函数签名返回 error 或其它接口时，成功路径应直接 return nil，不要返回一个值为 nil 的具体错误指针。判断这种坑时，先看接口是不是 nil，再对动态值做类型断言，检查指针是否为 nil。打印接口的 %T 和 %v，也能看出动态类型还在。
followUps:
  - question: 函数返回 error 时怎样避免这个坑？
    answer: 没有错误时直接返回 nil，不要返回一个值为 nil 的具体错误指针。
      如果内部变量是 *MyError，不要写成 return err，而应在 err == nil 时 return nil。
  - question: 怎么判断这种 interface 里实际是空指针？
    answer: 先确认它不是 nil interface，再对动态值做类型断言，检查指针是否为 nil。
      也可以用反射看 IsNil，但反射只适用于指针、slice、map 等可为 nil 的动态类型。
  - question: 为什么 fmt 打印出来看起来像 nil，比较却不是 nil？
    answer:
      打印时看到的是动态值，nil 指针就会显示成 <nil> 或类似结果。比较时看的是接口本身，动态类型还在，所以不等于 nil。
      这也是这个坑容易被忽略的原因。
---

看这段代码：

```go
type MyError struct{}
func (e *MyError) Error() string { return "failed" }

func fail() error {
    var p *MyError = nil
    return p
}

err := fail()
fmt.Println(err == nil) // false
```

`err` 里已经记下了动态类型 `*MyError`，只是值是 nil。所以它不是真正的空 interface。

正确写法：

```go
func fail() error {
    var p *MyError = nil
    if p == nil {
        return nil
    }
    return p
}
```

接口的两种空：

- 真正的 nil interface：类型和值都空
- 带类型的 nil：类型还在，值是空指针

这个问题不只出现在 error。任何接口返回值都可能踩到。

面试收束：先画接口的两元组，再举 error 例子，最后给出“成功就 return nil”。
