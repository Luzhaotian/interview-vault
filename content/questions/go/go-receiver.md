---
id: go-receiver
title: 值接收者和指针接收者怎么选？
category: Go
hot: true
difficulty: medium
tags:
  - 方法
  - 接收者
question: 请说明 Go 方法的值接收者和指针接收者有什么差别，以及选择原则。
answerFocus: 值接收者拿到的是副本，改字段不会影响原对象。指针接收者可以修改原对象，也避免大结构体被反复复制。同一类型的方法接收者风格最好保持一致。
followUps:
  - question: 为什么有的方法必须用指针接收者？
    answer: 方法要改接收者状态，或结构体里有不能复制的锁，这时必须用指针接收者。
  - question: 值类型能不能调用指针方法？
    answer: 如果这个值可寻址，编译器会自动取地址。map 元素这类不可寻址的值就不行。
---

选择时可以按这几条判断：

- 要修改接收者，用指针
- 结构体较大，用指针避免复制
- 类型里有 `sync.Mutex` 这类不能复制的字段，用指针
- 很小且只读的值，值接收者也可以

例如：

```go
func (u *User) Rename(name string) {
  u.Name = name
}
```

同一类型不要一会儿值接收者、一会儿指针接收者，否则接口实现和调用方式都会更绕。
