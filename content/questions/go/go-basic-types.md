---
id: go-basic-types
title: Go 常用基本类型有哪些？
category: Go
difficulty: easy
tags:
  - 类型
  - 基础
question: 请说明 Go 里常见的整数、浮点、布尔、字符串，以及 byte、rune 和显式类型转换要注意什么。
answerFocus: Go 是静态类型语言，变量类型确定后不能随便拿来和别的类型运算。常见基础类型包括整数、浮点、布尔、字符串，以及 byte 和 rune。int 的宽度跟平台有关，64 位系统上通常是 64 位，需要固定宽度时用 int64、int32。不同类型不能直接混算，必须显式转换。byte 是 uint8 的别名，常表示原始字节；rune 是 int32 的别名，常表示一个 Unicode 码点。字符串按字节存储，len 得到的是字节数，不是字符数。没有隐式数值提升，这比 C 啰嗦，但错误更早暴露。
followUps:
  - question: int 和 int64 能直接相加吗？
    answer: 不能。要先转换成同一类型。Go 不会自动把 int 提升成 int64。
      跨平台代码如果关心宽度，不要假设 int 永远是 64 位。
  - question: byte 和 rune 有什么差别？
    answer: byte 是 uint8，常表示原始字节。rune 是 int32，常表示一个 Unicode 码点。
      处理中文时，按字节切字符串可能切坏字符，应按 rune 或 utf8 包处理。
  - question: 浮点数为什么不适合直接用 == 比较？
    answer:
      float64 是二进制近似，0.1 + 0.2 不一定精确等于 0.3。金额计算更适合用整数分，或专门的 decimal 类型。
      必须比较时，用误差范围，而不是直接 ==。
---

常见类型：

- 整数：`int`、`int8`、`int64`、`uint` 等
- 浮点：`float32`、`float64`
- 布尔：`bool`
- 文本：`string`
- 字符相关：`byte`、`rune`

```go
var n int = 10
var x int64 = 20
// n + x 不能直接加
sum := int64(n) + x
```

零值也要记住：数字是 0，布尔是 false，字符串是 `""`，指针、slice、map、channel、interface 是 nil。

字符串相关：

```go
s := "你好"
len(s)          // 6，按字节
len([]rune(s))  // 2，按字符
```

面试时举一个显式转换的例子，再补 byte/rune 和字符串按字节存储，就比只报类型名单更完整。
