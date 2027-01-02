---
id: go-receiver
title: 值接收者和指针接收者怎么选？
category: Go
hot: true
difficulty: medium
tags:
  - 方法
  - 接收者
  - 方法集
question: 请说明 Go 方法的值接收者和指针接收者有什么差别，方法集如何影响接口实现，以及选择原则。
answerFocus: 值接收者拿到的是副本，改字段不会影响原对象。指针接收者可以修改原对象，也避免大结构体被反复复制。类型里有 sync.Mutex 这类不能复制的字段时，必须用指针接收者。同一类型的方法接收者风格最好保持一致。方法集规则是：T 只有值接收者方法，*T 同时有值接收者和指针接收者方法。所以接口方法如果用了指针接收者，通常要把指针赋给接口。值类型如果可寻址，调用指针方法时编译器会自动取地址；map 元素这类不可寻址的值就不行。
followUps:
  - question: 为什么有的方法必须用指针接收者？
    answer: 方法要改接收者状态，或结构体里有不能复制的锁，这时必须用指针接收者。
      如果用值接收者复制了带锁的结构体，锁的语义就坏了。
  - question: 值类型能不能调用指针方法？
    answer: 如果这个值可寻址，编译器会自动取地址。map 元素、函数返回值这类不可寻址的值就不行。
      所以 users[0].Rename() 如果 Rename 是指针接收者，而 users 是 []User，通常可以；如果是 map[string]User，就不行。
  - question: 为什么同一类型的接收者风格要一致？
    answer:
      一会儿值接收者、一会儿指针接收者，方法集和接口实现会更绕，调用方也更难看清这个类型该不该被复制。
      只要有一个方法必须用指针接收者，其它方法通常也统一成指针接收者。
---

选择时可以按这几条判断：

- 要修改接收者，用指针
- 结构体较大，用指针避免复制
- 类型里有 `sync.Mutex` 这类不能复制的字段，用指针
- 很小且只读的值，值接收者也可以
- 同一类型尽量统一

```go
func (u *User) Rename(name string) {
    u.Name = name
}

func (u User) DisplayName() string {
    return u.Name
}
```

接口和方法集：

```go
type Renamer interface {
    Rename(string)
}

var r Renamer = &User{} // 通常需要指针
```

map 元素不可寻址：

```go
m := map[string]User{"a": {}}
// m["a"].Rename("b") 编译失败
u := m["a"]
u.Rename("b")
m["a"] = u
```

面试收束：值接收者改的是副本，指针接收者改的是原对象。再补方法集和 map 元素不可寻址这两个坑。
