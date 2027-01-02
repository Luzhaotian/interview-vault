---
id: go-defer
title: defer 的执行顺序是什么？
category: Go
hot: true
difficulty: medium
tags:
  - defer
  - 资源释放
question: 请说明 defer 的执行时机、参数求值时间和多个 defer 的顺序，以及循环里使用 defer 有什么风险。
answerFocus: defer 把函数调用推迟到当前函数返回前执行，多个 defer 按后进先出。它适合关文件、解锁、recover。defer 的参数在注册时就求值，不是执行时才求值，所以 defer fmt.Println(i) 打印的是注册那一刻的 i。函数 panic 时，已经注册的 defer 仍会执行，所以 recover 必须写在 defer 里。循环里直接 defer 关闭资源，可能要等到整个函数结束才释放，循环很大时会拖住文件和锁。性能极敏感的热路径上，defer 有成本，但普通业务代码优先保证释放正确。
followUps:
  - question: defer 里调用的参数什么时候求值？
    answer:
      defer 注册时就会求值参数，真正执行函数是在外层返回前。所以 defer fmt.Println(i) 打印的是注册那一刻的 i。
      如果希望执行时再读最新值，应 defer 一个闭包，在闭包里读变量。
  - question: 循环里写 defer 有什么风险？
    answer:
      defer 要等函数返回才执行，不是每轮循环结束就跑。文件、锁如果堆到函数末尾才释放，可能拖住资源。
      循环里应在每轮结束时立刻关闭，或把单次处理抽成独立函数，让 defer 随该函数返回执行。
  - question: defer 和 return 谁先谁后？
    answer:
      return 先把返回值准备好，再执行 defer，最后才真正返回给调用方。具名返回值可以被 defer 改到。
      细节可以放到 defer 和 return 那题继续展开。
---

`defer` 会把函数调用推迟到当前函数返回前执行，多个 defer 按栈顺序，后注册的先执行。

```go
func demo() {
    defer fmt.Println(1)
    defer fmt.Println(2)
    fmt.Println(3)
}
// 3 2 1
```

要注意三点：

- defer 的参数在注册时就求值
- 函数 panic 时，已经注册的 defer 仍会执行
- 循环里直接 defer 关闭资源，可能要等到整个函数结束才释放

```go
func read(path string) error {
    f, err := os.Open(path)
    if err != nil {
        return err
    }
    defer f.Close()
    // ...
    return nil
}
```

参数求值例子：

```go
i := 1
defer fmt.Println(i) // 最终打印 1
i = 2
```

如果写成 `defer func() { fmt.Println(i) }()`，打印的才是执行时的 i。

面试收束：后进先出、参数立刻求值、panic 也会执行。再补循环里不要堆 defer。
