---
id: go-embedding
title: Go 的嵌入和组合怎么理解？
category: Go
hot: true
difficulty: medium
tags:
  - 嵌入
  - 组合
  - 方法提升
question: 请说明 Go 为什么强调组合而不是继承，结构体嵌入带来什么效果，以及方法提升、字段冲突和接口实现如何理解。
answerFocus: Go 没有传统继承，也没有 extends。嵌入结构体后，外层类型可以直接访问内层字段和方法，这叫方法提升，本质是组合复用，不是父子类型关系。如果嵌入字段带来的方法集满足接口，外层类型就可以当作该接口使用。字段或方法冲突时，外层同名定义会遮住内层，需要时用显式路径访问。嵌入的是指针还是值，会影响方法集：嵌入指针时，外层也能获得内层的指针方法。组合的好处是复用实现，同时避免脆弱的继承层次。
followUps:
  - question: 嵌入后，外层类型算实现了内层接口吗？
    answer:
      如果嵌入字段带来的方法集满足接口，外层类型就可以当作该接口使用。这是方法提升，不是继承体系。
      如果外层自己又实现了同名方法，接口调用走的是外层方法。
  - question: 字段名冲突时怎么办？
    answer: 外层同名字段会遮住内层字段。需要时用显式路径访问，比如 user.Base.ID。
      如果两个嵌入字段有同名提升字段，直接写外层字段名会冲突，必须写完整路径。
  - question: 嵌入指针和嵌入值有什么差别？
    answer:
      嵌入值时，外层拿到的是一份内层副本，方法集也按值类型算。嵌入指针时，多个外层对象可以共享同一份内层数据，并且能提升指针接收者方法。
      选择时仍要看是否需要共享和修改。
---

Go 更提倡组合：

```go
type Reader struct{}
func (r Reader) Read() string { return "data" }

type LogReader struct {
    Reader
    prefix string
}

lr := LogReader{}
lr.Read() // 方法提升
```

`LogReader` 可以直接使用 `Reader` 的方法。它解决的是复用，不表示 `LogReader` 是 `Reader` 的子类。

接口实现看方法集：

```go
type Source interface {
    Read() string
}

var s Source = LogReader{}
```

只要提升后的方法满足接口，就可以赋值。

冲突时：

```go
type Base struct{ ID int }
type User struct {
    Base
    ID int
}

u := User{}
u.ID      // 外层
u.Base.ID // 内层
```

面试时强调三点：

- Go 没有 extends
- 嵌入是组合
- 接口实现看方法集，不看类型声明关系
