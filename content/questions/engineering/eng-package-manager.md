---
id: eng-package-manager
title: npm、yarn、pnpm 有什么区别？
category: 全站工程化
hot: true
difficulty: medium
tags:
  - npm
  - pnpm
question: 请比较 npm、yarn 和 pnpm，并说明 pnpm 为什么能节省磁盘、减少幽灵依赖。
answerFocus: 三者都能安装依赖。pnpm 用内容寻址存储和链接，同样的包版本在磁盘上通常只存一份，项目里再链过去。默认也不把间接依赖提升到顶层，所以更不容易误引用幽灵依赖。npm 和 yarn 传统结构更容易出现“代码引用了自己没声明的包却还能跑”。团队必须统一包管理器和 lockfile，混用会导致安装结果和 CI 对不上。面试时要能讲清幽灵依赖是什么，以及为什么 CI 要用冻结 lockfile 的安装命令。
followUps:
  - question: 什么是幽灵依赖？
    answer: 项目代码引用了自己没声明、但被提升到 node_modules 顶层的包。这样能跑，但依赖关系是假的，换安装方式或依赖树一变就可能失败。pnpm 的严格结构能更早暴露这类问题。
  - question: 为什么团队要统一包管理器？
    answer: 不同工具的 lockfile 和 node_modules 结构不同。混用容易造成安装结果不一致，CI 和本地也会对不上。仓库里应只保留一种 lockfile，并用 packageManager 字段约束版本。
  - question: CI 里为什么不建议直接 npm install？
    answer: 在有 lockfile 的项目里，CI 更适合 npm ci 或 pnpm install --frozen-lockfile，按锁文件干净安装。普通 install 可能改 lockfile 或按当前 registry 解析出不同结果，流水线就不再可复现。
---

`npm` 是 Node 默认方案，生态最直接。`yarn` 早期靠更快的并行安装和 lockfile 流行起来。`pnpm` 的特点更明显：

- 全局内容寻址存储，相同包版本复用磁盘
- 项目通过硬链接和符号链接使用依赖
- 默认非扁平提升，减少幽灵依赖

幽灵依赖示例：你的 `package.json` 没写 `debug`，但某个依赖把它提升到了顶层，业务代码 `require('debug')` 居然能跑。换到 pnpm 或依赖升级后，这段代码会突然失败。正确做法是自己声明真正用到的依赖。

工程约定：

1. 仓库只保留一种 lockfile
2. 本地和 CI 用同一包管理器
3. 提交 lockfile
4. monorepo 用对应的 workspace 方案
5. 不要把 `node_modules` 提交进仓库

面试收束：包管理器的差别不只是快慢。pnpm 的价值在磁盘复用和更真实的依赖边界，团队统一和 lockfile 才是日常稳定性的关键。
