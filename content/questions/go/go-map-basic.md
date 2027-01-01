---
id: go-map-basic
title: Go 的 map 怎么用？
category: Go
hot: true
difficulty: easy
tags:
  - map
  - 基础
question: 请说明 Go map 的基本用法，以及读取不存在的键、删除键时分别会得到什么。
answerFocus: map 用来按键存取值。读取不存在的键会返回该类型的零值，所以要用第二个返回值判断键是否存在。删除用 delete。未初始化的 nil map 可以读，但不能写。
followUps:
  - question: 为什么判断键是否存在不能只看返回值是不是零值？
    answer: 因为键对应的值本身就可能是 0、false 或空字符串。要用 `value, ok := m[key]` 里的 ok 判断。
  - question: 对 nil map 赋值会发生什么？
    answer: 会 panic。使用前要用 make 或字面量初始化。只读 nil map 不会 panic，得到的是零值。
---

常见操作：

```go
ages := map[string]int{"Ada": 20}
ages["Lin"] = 18

age, ok := ages["Lin"]
delete(ages, "Ada")
```

要记住：

- 读不存在的键，得到零值，不会报错
- 用 `ok` 区分“没有这个键”和“值刚好是零值”
- `delete` 删除键；键不存在时也不会报错
- nil map 不能写

遍历 map 的顺序不稳定。需要固定顺序时，先取出键再排序。并发读写 map 也要额外保护，这一点可以放到后续题目里展开。
