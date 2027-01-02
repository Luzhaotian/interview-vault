---
id: go-map-basic
title: Go 的 map 怎么用？
category: Go
hot: true
difficulty: medium
tags:
  - map
  - 基础
question: 请说明 Go map 的基本用法，以及读取不存在的键、nil map、遍历顺序和并发访问分别要注意什么。
answerFocus: map 用来按键存取值。读取不存在的键会返回该类型的零值，所以要用 value, ok := m[key] 判断键是否存在。删除用 delete，键不存在时也不会报错。未初始化的 nil map 可以读，但不能写，写入会 panic。遍历 map 的顺序不稳定，运行时会随机化起点，需要固定顺序时先取出键再排序。map 不是并发安全的，并发读写可能直接 fatal。map 的 key 必须可比较，slice、map、函数不能当 key。
followUps:
  - question: 为什么判断键是否存在不能只看返回值是不是零值？
    answer: 因为键对应的值本身就可能是 0、false 或空字符串。要用 value, ok := m[key] 里的 ok 判断。
      只看零值会把“没有这个键”和“值刚好是零值”混在一起。
  - question: 对 nil map 赋值会发生什么？
    answer: 会 panic。使用前要用 make 或字面量初始化。只读 nil map 不会 panic，得到的是零值。
      函数返回 map 时，如果调用方还要写入，不要返回未初始化的 nil map。
  - question: 为什么 map 不能并发读写？
    answer:
      内建 map 没有内置锁。一个 goroutine 写、另一个同时读或写，运行时可能直接报 concurrent map read and map write。
      要用 mutex 保护，或在合适场景用 sync.Map。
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
- 遍历顺序不稳定
- 不能并发读写

```go
for key, value := range ages {
    fmt.Println(key, value)
}
```

需要稳定输出时：

```go
keys := make([]string, 0, len(ages))
for key := range ages {
    keys = append(keys, key)
}
sort.Strings(keys)
```

`make(map[K]V, hint)` 可以提示容量，减少扩容，但 hint 不是上限。

面试时先讲读写删和 ok 判断，再补 nil map、遍历顺序和并发安全。扩容细节可以放到 map 扩容题里。
