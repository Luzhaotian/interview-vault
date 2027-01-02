---
id: go-memory-model
title: Go 内存模型和 happens-before 是什么？
category: Go
hot: true
difficulty: hard
tags:
  - 内存模型
  - happens-before
  - 并发
question: 请说明 Go 内存模型要解决什么问题，happens-before 如何保证可见性，以及 channel、mutex、Once 分别建立了哪些同步关系。
answerFocus: 内存模型规定一个 goroutine 的写，在什么条件下保证被另一个 goroutine 看见。没有同步时，编译器和 CPU 可以重排，读到的值也可能是旧的。happens-before 是这种保证的核心：如果 A happens-before B，那么 B 能看到 A 的效果。同一 goroutine 里按程序顺序成立；channel 发送 happens-before 对应接收完成；mutex Unlock happens-before 后续 Lock；Once.Do 里的函数执行 happens-before 任意一次 Do 返回。数据竞争是指两个 goroutine 并发访问同一变量，且至少一次是写，又没有 happens-before。有竞争的程序行为不再被内存模型保证，应用 go test -race 检查。
followUps:
  - question: 只靠 sleep 等待另一个 goroutine 写完，为什么不可靠？
    answer:
      sleep 不建立 happens-before。时间到了，另一个 goroutine 可能还没写，或者写了但你这边仍可能看不到按预期排列的结果。
      应该用 channel、WaitGroup、mutex 或 atomic 建立同步，而不是靠延时猜。
  - question: atomic 能建立 happens-before 吗？
    answer:
      能。对同一个变量的原子写 happens-before 后续观察到该值的原子读。atomic 适合简单状态，但不能自动保护一组字段的不变量。
      复杂临界区仍然用 mutex。
  - question: 数据竞争和竞态条件是一回事吗？
    answer:
      数据竞争是内存模型术语，指无同步的并发读写同一变量。竞态条件更宽，即使每次访问都加了锁，业务顺序不对也仍可能出错。
      先消灭数据竞争，再检查业务时序。
---

没有同步时，下面这段代码不能保证打印一定是 1：

```go
var x int
go func() { x = 1 }()
fmt.Println(x)
```

主 goroutine 可能在写入前就读，也可能因为没有 happens-before 而看不到那次写。

常见 happens-before 规则：

- **同一 goroutine**：前面的语句 happens-before 后面的语句
- **channel**：发送 happens-before 对应接收完成；关闭 happens-before 因关闭而返回的零值接收
- **mutex**：第 n 次 Unlock happens-before 第 n+1 次 Lock
- **Once**：`once.Do(f)` 中 f 的执行 happens-before 任意 `once.Do` 返回
- **WaitGroup**：一组 `Done` happens-before `Wait` 返回

```go
var mu sync.Mutex
var x int

go func() {
    mu.Lock()
    x = 1
    mu.Unlock()
}()

mu.Lock()
fmt.Println(x) // 如果这次 Lock 发生在 Unlock 之后，就能看到 1
mu.Unlock()
```

channel 例子：

```go
ch := make(chan struct{})
go func() {
    x = 1
    close(ch)
}()
<-ch
fmt.Println(x) // 能看到 1
```

检测数据竞争：

```bash
go test -race
```

面试收束：内存模型管的是“什么时候保证看见”。先讲 happens-before，再举 mutex 和 channel 的同步例子，最后强调不要用 sleep 做同步。
