---
id: go-struct-tag
title: struct tag 是做什么的？
category: Go
difficulty: easy
tags:
  - struct
  - json
  - 反射
question: 请说明结构体标签的用途、JSON 序列化时的常见写法，以及 omitempty、未导出字段和标签格式要注意什么。
answerFocus: struct tag 给字段附加元信息，本身只是字符串，真正解释它的是 encoding/json、ORM、校验库这些工具。最常见的是 json、db、validate。encoding/json 会按标签决定字段名、是否忽略空值和是否跳过字段。json:"-" 表示这个字段不参与序列化和反序列化。omitempty 会忽略空值，比如 0、false、空字符串，如果这些值本身有业务含义，前端可能误以为字段不存在。未导出字段不会被 encoding/json 处理。标签必须用反引号，格式通常是 key:"value"，写错了编译往往不报错，运行时才发现字段名不对。
followUps:
  - question: json:"-" 是什么意思？
    answer: 表示这个字段不参与 JSON 序列化和反序列化，常用于密码、内部状态。
      如果只是不想输出零值，用 omitempty，而不是直接减号。
  - question: omitempty 有什么坑？
    answer:
      它会忽略空值，比如 0、false、空字符串。如果这些值本身有业务含义，前端可能误以为字段不存在。
      需要区分“没传”和“传了 0”时，不要用 omitempty，或者改用指针字段。
  - question: 为什么改了字段名，接口返回还是旧名字？
    answer: JSON 输出看的是 json tag，不是 Go 字段名。只改字段名不改 tag，对外名字可能不变。
      反过来，tag 写错或漏了引号，也可能导致输出不符合预期。
---

标签写在字段后面：

```go
type User struct {
    ID   int64  `json:"id"`
    Name string `json:"name"`
    Pass string `json:"-"`
    Age  int    `json:"age,omitempty"`
}
```

没有标签时，JSON 默认用导出字段名。有了 `json:"name"`，对外字段就会变成 `name`。

常见规则：

- 未导出字段不会被序列化
- `json:"-"` 跳过该字段
- `omitempty` 忽略空值
- 标签靠反射读取，写错不一定编译失败

`encoding/json` 遇到嵌套结构、指针、`time.Time` 时还有各自规则。指针字段配合 `omitempty`，可以区分“没传”和“零值”。

标签本身只是字符串。`db`、`yaml`、`validate` 都是别的库在读。面试时举 JSON 例子就够，再补一句“未导出字段不会被序列化”和 `omitempty` 的坑。
