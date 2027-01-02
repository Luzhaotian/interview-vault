---
id: go-generic
title: Go 泛型解决什么问题？
category: Go
hot: true
difficulty: medium
tags:
  - 泛型
  - 类型参数
question: 请说明 Go 泛型的基本写法、约束和适用场景，以及什么时候不该上泛型。
answerFocus: 泛型让函数和类型可以在保持类型安全的前提下处理多种类型，从 Go 1.18 开始可用。它适合容器、通用算法和减少重复代码，不适合把所有函数都改成泛型。类型参数写在方括号里，约束用来限制类型必须满足的能力，例如 comparable 表示可以用 == 和 != 比较。any 表示没有额外限制。泛型可以替换一部分空接口加类型断言的写法，编译期就能发现类型错误。只有一两种具体类型，或逻辑本身依赖特定类型行为时，直接写具体类型更清楚。业务代码里，能写清楚的具体类型仍然优先。
followUps:
  - question: comparable 约束是做什么的？
    answer: 它表示类型可以用 == 和 != 比较，常用于 map 键或去重这类场景。
      slice、map、函数不能比较，所以不能拿来当 comparable 的类型参数。
  - question: 什么时候不该上泛型？
    answer: 只有一两种具体类型，或逻辑本身依赖特定类型行为时，直接写具体类型更清楚。
      泛型还会增加阅读成本。没有重复实现的痛点时，不必为了新特性而改。
  - question: 泛型和 interface 怎么选？
    answer:
      interface 适合运行期多态，调用方只关心方法。泛型适合编译期就确定类型、又要复用同一套算法的场景。
      需要不同实现走不同方法时，用接口；需要对多种类型做同样的容器操作时，用泛型。
---

一个最小例子：

```go
func MapKeys[K comparable, V any](m map[K]V) []K {
    keys := make([]K, 0, len(m))
    for key := range m {
        keys = append(keys, key)
    }
    return keys
}
```

约束可以是接口：

```go
type Number interface {
    ~int | ~int64 | ~float64
}

func Sum[T Number](nums []T) T {
    var total T
    for _, n := range nums {
        total += n
    }
    return total
}
```

`~int` 表示底层类型是 int 的类型也可以。

泛型适合：

- 切片、集合这类容器工具
- 不关心具体类型的通用算法
- 替换一部分空接口加类型断言的写法

它不是让 Go 变成另一门语言。标准库里的 `slices`、`maps` 就是典型用法。

面试收束：先写一个带约束的函数，再讲 comparable 和适用边界。强调业务代码不要为了泛型而泛型。
