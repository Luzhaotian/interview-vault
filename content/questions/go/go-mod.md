---
id: go-mod
title: go.mod 是做什么的？
category: Go
difficulty: easy
tags:
  - go.mod
  - 依赖
  - 模块
question: 请说明 go.mod 和 go.sum 分别记录什么，以及最小版本选择、replace 和可复现构建分别要注意什么。
answerFocus: go.mod 声明模块路径、Go 版本和依赖版本。go.sum 记录依赖内容的校验和，防止下载到的代码被悄悄替换。两者一起保证不同机器构建结果一致，所以都应该提交进仓库。Go 使用最小版本选择，依赖图里同一个模块通常选满足要求的最低版本，而不是自动升到最新。go mod tidy 会按代码实际引用整理依赖。replace 适合本地联调或临时替换 fork，长期依赖最好回到正式模块版本。构建可复现，比只写“用了哪些库”更重要。
followUps:
  - question: 为什么 go.sum 也要提交进仓库？
    answer: 它能校验依赖内容。只提交 go.mod 时，别人仍可能下载到被篡改或不一致的包。
      CI 和同事机器都靠 go.mod 加 go.sum 复现同一套依赖。
  - question: replace 指令适合什么场景？
    answer:
      适合本地联调、临时替换 fork 版本。长期依赖最好还是回到正式模块版本，避免构建环境绑死本地路径。
      如果必须长期用 fork，更清楚的做法是发布一个正式版本号。
  - question: go 指令和 toolchain 有什么关系？
    answer: go.mod 里的 go 版本表示模块期望的语言和标准库版本。新版本工具链还会参考 toolchain 行。
      面试里至少要知道：这个版本会影响语言特性和某些默认行为，不只是注释。
---

`go.mod` 是模块的依赖说明书，里面通常有：

```text
module github.com/example/app

go 1.22

require (
    github.com/gin-gonic/gin v1.9.1
)
```

- 当前模块路径
- Go 版本
- 直接依赖及版本
- 必要时还有 replace、exclude

`go.sum` 保存这些依赖的校验信息。执行 `go mod tidy` 会按代码实际引用整理依赖，并更新 go.sum。

最小版本选择的直觉是：如果 A 需要某库 v1.2，B 需要 v1.4，最终通常用 v1.4，因为这是能同时满足两边的版本。它不会无故跳到 v1.9。

面试时强调：提交 `go.mod` 和 `go.sum`。CI 构建失败时，先看是不是有人只改了代码、没 tidy。
