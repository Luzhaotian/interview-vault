---
id: eng-lint
title: ESLint 和 Prettier 分别做什么？
category: 全站工程化
difficulty: easy
tags:
  - ESLint
  - Prettier
question: 请说明代码检查和代码格式化的分工，以及为什么两者都需要。
answerFocus: ESLint 关注代码质量和潜在错误，比如未使用变量、Hooks 规则。Prettier 只负责统一格式，比如引号、缩进和换行。格式问题交给 Prettier，逻辑问题交给 ESLint，避免两套规则互相打架。
followUps:
  - question: 为什么要把 lint 放进 CI？
    answer: 本地可以漏跑或规则不一致，CI 能拦住明显的错误和风格漂移。它让主干上的代码始终经过同一套检查。
  - question: lint-staged 解决什么问题？
    answer: 它只对本次暂存的文件跑 lint 和格式化，避免每次提交都扫全仓库。反馈更快，也更容易在提交前修掉问题。
---

两者目标不同：

- Prettier：让代码长得一样，减少无意义的格式争论
- ESLint：找出可能出错或不一致的写法

如果 ESLint 也管缩进、分号，就容易和 Prettier 冲突。常见做法是用 Prettier 管格式，ESLint 管质量，并关掉重叠的格式规则。

本地可以在提交前只检查改动文件，CI 里再跑全量。这样既不会漏掉主分支问题，也不会让每次提交都慢到不可接受。
