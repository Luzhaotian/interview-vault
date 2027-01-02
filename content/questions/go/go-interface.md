---
id: go-interface
title: Go 的 interface 怎么理解？
category: Go
hot: true
difficulty: hard
tags:
  - interface
  - 方法集
question: 请说明 Go interface 的隐式实现、方法集规则，以及空接口和 nil interface 的常见坑。
answerFocus: Go 的接口是方法集合，类型只要实现了这些方法就算实现接口，不必显式声明 implements。值类型的方法集只包含值接收者方法；指针类型的方法集包含值接收者和指针接收者方法。所以如果接口方法用了指针接收者，通常要把指针赋给接口，而不是值。接口值包含动态类型和动态值，只有两者都空才等于 nil。把一个值为 nil 的指针装进接口后，接口本身不是 nil。设计上更推荐由使用方定义小接口。空接口 any 会丢掉类型信息，边界处再用类型断言收回来。
followUps:
  - question: 为什么建议由使用方定义小接口？
    answer:
      Go 接口是隐式实现的，使用方按自己需要声明最小方法集，依赖更窄，也更好替换和测试。不必让实现方先设计一个大而全的接口。
      io.Reader 这种单方法接口就是典型例子。
  - question: 类型断言失败时怎么处理？
    answer:
      用 value, ok := x.(T) 的形式判断。失败时返回错误或走兜底分支，不要用单返回值断言，否则类型不符会 panic。
      多种类型分支可以用 type switch。
  - question: 为什么有的类型实现了方法，却不能赋给接口？
    answer: 常见原因是方法用了指针接收者，但你拿的是不可寻址的值，或者赋给接口的是值而不是指针。
      方法集对不上，编译器就会拒绝。
---

Go 不靠 `implements` 关键字。一个类型实现了接口要求的全部方法，就可以赋给这个接口。

```go
type Reader interface {
    Read(p []byte) (int, error)
}

type File struct{}
func (f *File) Read(p []byte) (int, error) { return 0, nil }

var r Reader = &File{}
```

方法集：

- `T` 的方法集：值接收者方法
- `*T` 的方法集：值接收者 + 指针接收者方法

所以 `Read` 如果是指针接收者，`var r Reader = File{}` 通常编译不过。

接口变量内部有两部分：动态类型和动态值。

```go
var p *MyError = nil
var err error = p
fmt.Println(err == nil) // false
```

空接口 `any` 可以装任何值，但取出时要断言。小接口、隐式实现、nil interface，是这题的三条主线。

面试收束：接口看方法集，不看声明。再讲清 nil 指针装进接口后不等于 nil。
