---
id: eng-npm-script
title: package.json 和 npm scripts 是做什么的？
category: 全站工程化
hot: true
difficulty: easy
tags:
  - npm
  - 基础
question: 请说明 package.json 里常见字段，以及为什么要把启动、构建、测试写成 scripts。
answerFocus: package.json 记录项目依赖和脚本。scripts 把常用命令收成统一入口，比如 dev、build、test。这样团队不用记住一长串本地命令。
followUps:
  - question: dependencies 和 devDependencies 有什么区别？
    answer: 前者是运行需要的依赖，后者主要是开发、构建和测试时用。
  - question: 为什么要提交 lockfile？
    answer: 它锁定具体依赖版本，减少“我这边能装上、你那边装出来不一样”的问题。
---

`package.json` 通常包含：

- 项目名和版本
- 依赖列表
- `scripts`，例如 `npm run dev`

把命令写进 scripts 的好处是：新人只要会 `npm install` 和 `npm run dev`，就能把项目跑起来。CI 也走同一套命令，减少环境差异。
