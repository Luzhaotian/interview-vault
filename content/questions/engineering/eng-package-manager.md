---
id: eng-package-manager
title: npm、yarn、pnpm 有什么区别？
category: 前端工程化
hot: true
difficulty: medium
tags:
  - npm
  - pnpm
question: 请比较 npm、yarn 和 pnpm，并说明 pnpm 为什么能节省磁盘、减少幽灵依赖。
answerFocus: 三者都能安装依赖。pnpm 用内容寻址存储和符号链接，同样的包只存一份；默认也不把间接依赖提升到顶层，所以更不容易误引用幽灵依赖。
followUps:
  - question: 什么是幽灵依赖？
    answer: 项目代码引用了自己没声明、但被提升到 node_modules 顶层的包。这样能跑，但依赖关系是假的，换安装方式后就可能失败。
  - question: 为什么团队要统一包管理器？
    answer: 不同工具的 lockfile 和 node_modules 结构不同。混用容易造成安装结果不一致，CI 和本地也会对不上。
---

`npm` 是 Node 默认方案，生态最直接。`yarn` 早期靠更快的并行安装流行起来。`pnpm` 的特点更明显：

- 全局内容存储，相同版本的包只留一份
- 项目里通过硬链接和符号链接组装依赖
- 默认非扁平提升，未声明的包不容易被直接 import

选型时更重要的是锁定一种工具、提交对应 lockfile，并保证 CI 用同一套安装命令。
