---
id: eng-npm-script
title: package.json 和 npm scripts 是做什么的？
category: 全站工程化
difficulty: easy
tags:
  - npm
  - 基础
question: 请说明 package.json 里常见字段，以及为什么要把启动、构建、测试写成 scripts。
answerFocus: package.json 记录项目元信息、依赖和脚本，是前端工程的入口清单。scripts 把常用命令收成统一入口，比如 dev、build、test，团队和 CI 都跑同一套命令。dependencies 是运行或构建产物需要的包，devDependencies 主要是开发和测试工具。lockfile 锁定精确版本，必须和 package.json 一起提交。面试时要能讲清 npx、生命周期脚本和为什么不要在文档里只写一长串本地命令。
followUps:
  - question: dependencies 和 devDependencies 有什么区别？
    answer: 前者是运行或生产构建需要的依赖，后者主要是开发、构建和测试时用。装错分类不一定立刻坏，但会影响生产安装和生产镜像体积。CI 应用 lockfile 做干净安装，而不是依赖某台机器上的全局包。
  - question: 为什么要提交 lockfile？
    answer: 它锁定具体依赖版本和解析树，减少“我这边能装上、你那边装出来不一样”。没有 lockfile，CI 和同事可能装到不同次版本，出现只在某台机器复现的问题。
  - question: scripts 里为什么常用 npm run 而不是直接敲工具命令？
    answer: npm run 会把本地 node_modules/.bin 加进 PATH，保证用的是项目声明的工具版本。直接敲全局 eslint 或 vite，很容易和项目版本不一致。CI 和文档都应写 npm run 或 pnpm 对应脚本。
---

`package.json` 通常包含：

- `name`、`version`、`private`
- `scripts`：dev、build、test、lint
- `dependencies` / `devDependencies`
- `engines`、`packageManager` 等约束

scripts 的价值是统一入口。团队成员和 CI 都执行：

```bash
pnpm dev
pnpm lint
pnpm test
pnpm build
```

而不是各自记住 `vite --host` 或某条很长的 node 命令。脚本还可以串起来，比如 `prebuild` 先做类型检查。

还要注意：

- `npx` / `pnpm exec` 用来跑本地工具
- 生命周期脚本有供应链风险，不要随便执行来源不明的包脚本
- `packageManager` 字段能减少混用 npm/pnpm 导致的 lockfile 冲突

面试收束：package.json 是项目说明书，scripts 是团队和 CI 的统一按钮。依赖分类、lockfile 和本地工具版本，是这道基础题里真正该讲清的工程点。
