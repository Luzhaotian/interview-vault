---
id: go-interface
title: Go 的 interface 怎么理解？
category: Go
difficulty: medium
tags:
  - interface
question: 请说明 Go interface 的隐式实现，以及空接口和 nil interface 的常见坑。
answerFocus: Go 的接口是方法集合，类型只要实现了这些方法就算实现接口，不必显式声明。接口值包含动态类型和动态值，只有两者都空才等于 nil。
followUps:
  - question: 为什么建议由使用方定义小接口？
    answer: Go 接口是隐式实现的，使用方按自己需要声明最小方法集，依赖更窄，也更好替换和测试。不必让实现方先设计一个大而全的接口。
  - question: 类型断言失败时怎么处理？
    answer: 用 value, ok := x.(T) 的形式判断。失败时返回错误或走兜底分支，不要用单返回值断言，否则类型不符会 panic。
---

Go 不靠 `implements` 关键字。一个类型实现了接口要求的全部方法，就可以赋给这个接口。这让替换实现和写测试更轻。

接口变量内部有两部分：动态类型和动态值。把一个值为 nil 的指针装进接口后，接口本身不是 nil，因为动态类型还在。这是常见坑：

```go
var p *MyError = nil
var err error = p
fmt.Println(err == nil) // false
```

设计上更推荐小接口，比如只包含一两个方法，由调用方按需声明。空接口 `any` 会丢掉类型信息，边界处再用类型断言收回来。
