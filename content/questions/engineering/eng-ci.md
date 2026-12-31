---
id: eng-ci
title: 前端项目为什么要做 CI？
category: 全站工程化
difficulty: easy
tags:
  - CI
  - 质量
question: 一个基础的前端 CI 流程通常包含哪些步骤？它解决什么问题？
answerFocus: CI 在合并前自动安装依赖、做类型检查、lint、单测和构建，尽早发现“在我机器上能跑”的问题。
followUps:
  - question: CI 和 CD 有什么区别？
    answer: CI 是持续集成，关注合并后自动安装、检查和测试；CD 是持续交付或部署，把通过验证的产物发布到环境。
  - question: 为什么要把 lockfile 提交进仓库？
    answer: lockfile 锁住依赖树的精确版本，保证不同机器和 CI 装到同一套包。不提交就容易出现“我这儿能跑”。
---

基础流水线通常包括：

1. 安装锁定版本的依赖
2. 类型检查和 lint
3. 单元测试
4. 生产构建

这样每次提交都能验证项目仍然可构建、可运行。CD 则是在 CI 通过后继续部署。提交 lockfile 是为了保证本地、同事和 CI 装到同一套依赖版本。
