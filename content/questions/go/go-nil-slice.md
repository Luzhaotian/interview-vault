---
id: go-nil-slice
title: nil slice 和空 slice 有什么区别？
category: Go
hot: true
difficulty: easy
tags:
  - slice
  - nil
question: 请说明 nil slice 和空 slice 在表现、JSON 序列化和使用上的差别，以及 append 和比较时要注意什么。
answerFocus: nil slice 和空 slice 长度都是 0，也都能 range 和 append。差别主要在于是否为 nil，以及 JSON 序列化时一个常常是 null，一个是 []。var a []int 是 nil slice；[]int{} 或 make([]int, 0) 是空 slice。append 一个 nil slice 是安全的，需要时会分配底层数组。对外 API 如果约定没有数据要输出 []，就应返回空 slice，不要返回 nil。内部逻辑里两者通常都能用，但和 nil 比较、以及序列化协议要先统一。不要用 == 比较两个 slice 的内容，slice 只能和 nil 比较。
followUps:
  - question: 什么时候该返回 nil slice，什么时候返回空 slice？
    answer:
      如果接口约定“没有数据”要输出 []，就返回空 slice。内部逻辑里两者通常都能用，但对外协议要先统一。
      数据库查询没有结果时，也常见返回空 slice，避免前端把 null 和 [] 分开处理。
  - question: append 一个 nil slice 可以吗？
    answer: 可以。append 会在需要时分配底层数组，所以 nil slice 也能安全追加元素。
      这和 nil map 不能写不同。
  - question: 为什么 slice 不能互相用 == 比较？
    answer:
      slice 是引用语义的描述符，语言规定它只能和 nil 比较。比较内容要用循环，或 bytes.Equal、slices.Equal。
      这也是 nil slice 和空 slice 虽然内容都空，但一个等于 nil、一个不等于 nil 的原因。
---

在 Go 里：

```go
var a []int          // nil slice
b := []int{}         // 空 slice
c := make([]int, 0)  // 空 slice
```

它们的 `len` 都是 0，都能 `range`，也都能 `append`。常见差别是：

- `a == nil` 为 true，`b == nil` 为 false
- JSON 序列化时，nil slice 常常变成 `null`，空 slice 变成 `[]`

```go
json.Marshal(a) // null
json.Marshal(b) // []
```

`append`：

```go
var s []int
s = append(s, 1) // 合法
```

面试时先说“日常使用几乎一样”，再补 JSON、对外协议，以及 slice 不能互相 ==。
