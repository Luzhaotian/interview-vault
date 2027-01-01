---
id: eng-git-basic
title: Git 最基本的工作流程是什么？
category: 全站工程化
hot: true
difficulty: easy
tags:
  - Git
  - 基础
question: 请说明工作区、暂存区、本地仓库的关系，以及一次常见提交会经过哪些命令。
answerFocus: 改动先出现在工作区，git add 放进暂存区，git commit 记入本地仓库，需要共享时再 push。先分清这几层，才不容易把不该提交的文件带上去。
followUps:
  - question: 为什么不建议直接提交还没看过的全部改动？
    answer: 工作区里可能混着调试文件、密钥或无关修改。先看 git status 和 diff，再决定暂存什么。
  - question: commit 之后别人就能看到吗？
    answer: 不能。commit 只进入本地仓库，push 之后远程才会有。
---

最常见流程：

1. 修改文件
2. `git status` 查看
3. `git add` 选择要提交的内容
4. `git commit` 写下这次改动说明
5. `git push` 推到远程

面试时把三层说清：工作区、暂存区、仓库。再补一句：提交说明要能看出这次为什么改。
