---
id: go-embedding
title: Go 的嵌入和组合怎么理解？
category: Go
hot: true
difficulty: medium
tags:
  - 嵌入
  - 组合
question: 请说明 Go 为什么强调组合而不是继承，以及结构体嵌入带来什么效果。
answerFocus: Go 没有传统继承。嵌入结构体后，外层类型可以直接访问内层字段和方法，这是组合复用，不是父子类型关系。
followUps:
  - question: 嵌入后，外层类型算实现了内层接口吗？
    answer: 如果嵌入字段带来的方法集满足接口，外层类型就可以当作该接口使用。这是方法提升，不是继承体系。
  - question: 字段名冲突时怎么办？
    answer: 外层同名字段会遮住内层字段。需要时用显式路径访问，比如 user.Base.ID。
---

Go 更提倡组合：

```go
type Reader struct{}

type LogReader struct {
  Reader
  prefix string
}
```

`LogReader` 可以直接使用 `Reader` 的方法，这叫方法提升。它解决的是复用，不表示 `LogReader` 是 `Reader` 的子类。

面试时强调三点：

- Go 没有 extends
- 嵌入是组合
- 接口实现看方法集，不看类型声明关系
