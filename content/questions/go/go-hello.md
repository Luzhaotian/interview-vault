---
id: go-hello
title: 一个最简单的 Go 程序包含什么？
category: Go
difficulty: easy
tags:
  - 入门
  - 基础
question: 请说明 package main、func main 和 import 在 Go 程序里的作用，以及可执行程序和库包有什么差别。
answerFocus: 可执行程序需要 package main 和 func main，程序从 main 包的 main 函数开始执行。import 用来引入其他包，未使用的导入在 Go 里会编译失败。只有 main 包会被当成可执行程序，其他包通常作为库被引用。同一目录下的 Go 文件应属于同一个包。模块路径加上目录，构成常见的导入路径。init 函数会在 main 之前执行，但业务入口仍然是 main。这题是入门概念，面试里用来确认候选人对包、模块和程序入口是否清楚。
followUps:
  - question: 为什么包名不是 main 就不能直接运行？
    answer: 只有 main 包会被链接成可执行程序，并且必须有 main 函数。其他包编译后作为库给别人导入。
      go run 一个非 main 包会直接报错。
  - question: Go 文件里的包名和目录有什么关系？
    answer:
      同一目录下的文件应属于同一个包。导入路径通常对应模块路径加目录，而目录名和包名可以不同，但最好保持一致以免混乱。
      包名是代码里的标识，导入路径才是编译器找包的依据。
  - question: init 和 main 的执行顺序是怎样的？
    answer:
      先初始化导入的包，再执行当前包的 init，最后进入 main。一个包可以有多个 init，按文件和声明顺序执行。
      init 适合做注册，不适合写复杂业务流程。
---

最小程序通常是：

```go
package main

import "fmt"

func main() {
    fmt.Println("hello")
}
```

- `package main`：声明这是可执行包
- `import "fmt"`：引入格式化输出
- `func main()`：程序入口

Go 没有类和继承那一套入门负担，但包、模块和入口规则要先清楚。未使用的局部变量和未使用的 import 都会导致编译失败，这是为了减少死代码。

`go.mod` 声明模块路径后，本地包用模块路径导入，标准库直接用短路径，例如 `fmt`、`net/http`。

面试时能手写这个骨架，再往下讲变量、函数和包管理即可。
