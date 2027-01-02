---
id: go-string-byte
title: string 和 []byte 怎么互相转换？
category: Go
hot: true
difficulty: medium
tags:
  - string
  - byte
  - UTF-8
question: 请说明 string 和 []byte 转换时发生了什么，为什么字符串不能按下标修改，以及 range 字符串时拿到的为什么不一定是字节。
answerFocus: string 是只读的字节序列，底层按 UTF-8 存储。转成 []byte 通常会复制一份数据；转回 string 也会再复制。字符串本身不能按下标修改。len(s) 得到的是字节数，不是字符数。for range 字符串按 rune 遍历，一个中文字符可能对应多个字节。要按下标拿字节，应使用普通 for 循环。热点路径上频繁转换会带来分配和复制，能直接处理 []byte 时就不要来回转。编译器在某些只读场景可能优化掉复制，但面试时按“通常会复制”回答更稳妥。
followUps:
  - question: 为什么 for range 字符串时拿到的不一定是字节？
    answer:
      range 字符串按 rune 遍历，一个中文字符可能对应多个字节。索引也是字节下标，不是第几个字符。
      要按下标拿字节，应使用普通 for 循环。
  - question: 频繁转换会有什么问题？
    answer: 每次转换都可能分配和复制。热点路径上要减少来回转换，必要时直接处理 []byte。
      例如哈希、协议解析，尽量在同一种表示上完成。
  - question: 为什么不能直接 s[0] = 'a'？
    answer: 字符串不可变。要修改内容，应转成 []byte 或 []rune，改完再转回 string。
      不可变让字符串可以安全共享，也适合当 map key。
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

```go
s := "你好"
fmt.Println(len(s)) // 6

for i, r := range s {
    fmt.Println(i, r) // i 是字节下标，r 是 rune
}

for i := 0; i < len(s); i++ {
    fmt.Println(s[i]) // 字节
}
```

处理中文时，如果关心“第几个字”，要用 `[]rune(s)` 或 `utf8` 相关函数，而不是直接按字节下标切。按字节切片可能切出非法 UTF-8。

```go
rs := []rune(s)
fmt.Println(string(rs[0])) // 你
```

面试收束：string 只读、转换会复制、range 按 rune。能讲清字节数和字符数，这题就够用。
