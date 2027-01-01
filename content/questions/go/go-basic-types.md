---
id: go-basic-types
title: Go 常用基本类型有哪些？
category: Go
hot: true
difficulty: easy
tags:
  - 类型
  - 基础
question: 请说明 Go 里常见的整数、浮点、布尔、字符串，以及为什么类型不能随意混用。
answerFocus: Go 是静态类型语言，变量类型确定后不能随便拿来和别的类型运算。整数、浮点、布尔、字符串、byte、rune 是最常见基础类型。不同类型转换要显式进行。
followUps:
  - question: int 和 int64 能直接相加吗？
    answer: 不能。要先转换成同一类型。
  - question: byte 和 rune 有什么差别？
    answer: byte 是 uint8，常表示原始字节。rune 是 int32，常表示一个 Unicode 码点。
---

常见类型：

- 整数：`int`、`int64` 等
- 浮点：`float64`
- 布尔：`bool`
- 文本：`string`
- 字符相关：`byte`、`rune`

Go 不会悄悄帮你把字符串和数字加在一起。这样啰嗦一点，但错误更早暴露。面试时举一个显式转换的例子即可。
