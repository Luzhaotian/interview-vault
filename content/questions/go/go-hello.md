---
id: go-hello
title: 一个最简单的 Go 程序包含什么？
category: Go
hot: true
difficulty: easy
tags:
  - 入门
  - 基础
question: 请说明 package main、func main 和 import 在 Go 程序里的作用。
answerFocus: 可执行程序需要 package main 和 main 函数。import 用来引入其他包。Go 程序从 main 开始执行，这也是面试里最基础的入口问题。
followUps:
  - question: 为什么包名不是 main 就不能直接运行？
    answer: 只有 main 包会被当成可执行程序入口。其他包通常作为库被引用。
  - question: Go 文件里的包名和目录有什么关系？
    answer: 同一目录下的文件应属于同一个包。导入路径通常对应模块路径加目录。
---

最小程序通常是：

- `package main`：声明这是可执行包
- `import "fmt"`：引入格式化输出
- `func main()`：程序入口

Go 没有类和继承那一套入门负担，但包、模块和入口规则要先清楚。面试时能手写这个骨架，再往下讲变量和函数。
