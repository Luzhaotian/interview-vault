---
id: go-generic
title: Go 泛型解决什么问题？
category: Go
hot: true
difficulty: medium
tags:
  - 泛型
  - 类型参数
question: 请说明 Go 泛型的基本写法和适用场景。
answerFocus: 泛型让函数和类型可以在保持类型安全的前提下处理多种类型。它适合容器、通用算法和减少重复代码，不适合把所有函数都改成泛型。
followUps:
  - question: comparable 约束是做什么的？
    answer: 它表示类型可以用 == 和 != 比较，常用于 map 键或去重这类场景。
  - question: 什么时候不该上泛型？
    answer: 只有一两种具体类型，或逻辑本身依赖特定类型行为时，直接写具体类型更清楚。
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

泛型适合：

- 切片、集合这类容器工具
- 不关心具体类型的通用算法
- 替换一部分空接口加类型断言的写法

它不是让 Go 变成另一门语言。业务代码里，能写清楚的具体类型仍然优先。
