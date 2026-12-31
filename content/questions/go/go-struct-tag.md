---
id: go-struct-tag
title: struct tag 是做什么的？
category: Go
hot: true
difficulty: easy
tags:
  - struct
  - json
question: 请说明结构体标签的用途，以及 JSON 序列化时常见写法。
answerFocus: struct tag 给字段附加元信息，最常见的是 json、db、validate。encoding/json 会按标签决定字段名、是否忽略空值和是否跳过字段。
followUps:
  - question: json:"-" 是什么意思？
    answer: 表示这个字段不参与 JSON 序列化和反序列化，常用于密码、内部状态。
  - question: omitempty 有什么坑？
    answer: 它会忽略空值，比如 0、false、空字符串。如果这些值本身有业务含义，前端可能误以为字段不存在。
---

标签写在字段后面：

```go
type User struct {
  ID   int64  `json:"id"`
  Name string `json:"name"`
  Pass string `json:"-"`
}
```

没有标签时，JSON 默认用导出字段名。有了 `json:"name"`，对外字段就会变成 `name`。

标签本身只是字符串，真正解释它的是 `encoding/json`、ORM、校验库这些工具。面试时举 JSON 例子就够，再补一句“未导出字段不会被序列化”。
