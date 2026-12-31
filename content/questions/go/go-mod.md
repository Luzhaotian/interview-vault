---
id: go-mod
title: go.mod 是做什么的？
category: Go
hot: true
difficulty: easy
tags:
  - go.mod
  - 依赖
question: 请说明 go.mod 和 go.sum 分别记录什么，以及为什么构建要可复现。
answerFocus: go.mod 声明模块路径、Go 版本和依赖版本。go.sum 记录依赖内容的校验和，防止下载到的代码被悄悄替换。两者一起保证不同机器构建结果一致。
followUps:
  - question: 为什么 go.sum 也要提交进仓库？
    answer: 它能校验依赖内容。只提交 go.mod 时，别人仍可能下载到被篡改或不一致的包。
  - question: replace 指令适合什么场景？
    answer: 适合本地联调、临时替换 fork 版本。长期依赖最好还是回到正式模块版本，避免构建环境绑死本地路径。
---

`go.mod` 是模块的依赖说明书，里面通常有：

- 当前模块路径
- Go 版本
- 直接依赖及版本

`go.sum` 则保存这些依赖的校验信息。执行 `go mod tidy` 会按代码实际引用整理依赖。

面试时可以强调：提交 `go.mod` 和 `go.sum`，比只写“用了哪些库”更重要，因为 CI 和同事机器都靠它们复现同一套依赖。
