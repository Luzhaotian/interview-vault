---
id: go-string-byte
title: string 和 []byte 怎么互相转换？
category: Go
hot: true
difficulty: easy
tags:
  - string
  - byte
question: 请说明 string 和 []byte 转换时发生了什么，以及为什么不能随便改字符串内容。
answerFocus: string 是只读的字节序列。转成 []byte 通常会复制一份数据；转回 string 也会再复制。字符串本身不能按下标修改。
followUps:
  - question: 为什么 for range 字符串时拿到的不一定是字节？
    answer: range 字符串按 rune 遍历，一个中文字符可能对应多个字节。要按下标拿字节，应使用普通 for 循环。
  - question: 频繁转换会有什么问题？
    answer: 每次转换都可能分配和复制。热点路径上要减少来回转换，必要时直接处理 []byte。
---

常见写法：

```go
b := []byte(s)
s2 := string(b)
```

要注意：

- `string` 不可变，不能写 `s[0] = 'a'`
- 转换通常伴随复制，不是共享同一块可写内存
- `len(s)` 得到的是字节数，不是字符数

处理中文时，如果关心“第几个字”，要用 `[]rune(s)` 或 `utf8` 相关函数，而不是直接按字节下标切。
