---
id: eng-monorepo
title: 什么时候适合上 monorepo？
category: 全站工程化
difficulty: hard
tags:
  - monorepo
  - 工程化
question: monorepo 解决什么问题？它和多仓库相比有哪些成本和适用条件？
answerFocus: monorepo 把多个应用和共享包放在同一仓库，方便一起改契约、统一依赖和做原子提交。它适合前端、后端、组件库、Agent 工具定义需要频繁联动的团队。代价是仓库体积、权限边界、CI 时长和发布流程都会变复杂，没有任务图和缓存时，改一行也可能全量构建。多仓库更适合团队边界清晰、发布节奏完全不同、或代码必须隔离的情况。面试时要能讲清 workspace、受影响构建、版本策略，以及什么时候不该为了整齐硬上 monorepo。
followUps:
  - question: pnpm workspace 解决什么问题？
    answer: 它让多个本地包互相引用、一次安装共享依赖，并用更严格的 node_modules 结构减少幽灵依赖。包之间用 workspace 协议指向本地版本，避免为了联调先发到私服。它解决的是安装和引用，不自动解决构建编排和发布。
  - question: 如何避免改一个包却全量构建？
    answer: 用任务图只构建受影响的包及其下游，并给构建结果做缓存。Turborepo、Nx 这类工具会按包依赖和文件哈希决定哪些任务可以跳过。CI 还要正确计算 base 分支，否则缓存命中再高也会误判变更范围。
  - question: monorepo 里版本怎么发？
    answer: 内部应用可以始终引用 workspace 源码，不必每个包都独立发版。如果共享包要给仓库外使用，就要有变更检测、changelog 和独立版本号。不要在没有发布策略时让所有包共用一个版本号，否则无关包也会被迫升级。
---

如果多个应用共享组件、工具函数、接口类型和 Agent 工具 schema，分散在多个仓库里会反复发版、版本对不齐。monorepo 让这些包一起改、一起测，跨包重构也更直接。

典型目录：

```txt
apps/web
apps/api
apps/agent
packages/ui
packages/contracts
packages/config
```

适合上 monorepo 的信号：

- 改一个接口类型，前端和 Agent 必须同步改
- 多个包经常在同一次需求里一起提交
- 希望统一 lint、测试、构建和依赖版本

不适合的信号：

- 各团队发布完全独立，几乎没有共享代码
- 权限必须隔离到“这个组看不到那个仓”
- 仓库已经大到 CI 和本地检索都不可接受，又没有增量构建

常见配套：

- pnpm/npm/yarn workspace 做本地包引用
- 任务编排和远程缓存，避免全量构建
- 代码所有权、目录级权限和变更检测
- 统一的 TypeScript、ESLint、提交规范

容易踩的坑：把业务逻辑都塞进 `packages/shared`，最后谁都能改、谁都不敢改。共享层只放稳定契约、生成类型和真正通用的工具。另一个坑是本地能跑，CI 却按仓库根全量安装，缓存键没带 lockfile，结果又慢又脏。

面试收束：monorepo 服务的是协作频率，不是仓库形态崇拜。能一起改、一起测、按影响面构建，才值得承担它的复杂度。
