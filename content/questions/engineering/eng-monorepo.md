---
id: eng-monorepo
title: 什么时候适合上 monorepo？
category: 全站工程化
difficulty: hard
tags:
  - monorepo
  - 工程化
question: monorepo 解决什么问题？它和多仓库相比有哪些成本和适用条件？
answerFocus: monorepo 把多个包放在同一仓库，方便共享代码、统一依赖和原子提交。代价是仓库体积、权限、构建缓存和发布流程更复杂，适合多包协作频繁的团队。
followUps:
  - question: pnpm workspace 解决什么问题？
    answer: 它让多个本地包互相引用、共享依赖安装，并用严格的 node_modules 结构减少幽灵依赖。适合 monorepo 里的包管理。
  - question: 如何避免改一个包却全量构建？
    answer: 用任务图只构建受影响的包及其下游，并给构建结果做缓存。Turborepo、Nx 这类工具就是在做这件事。
---

如果多个应用共享组件、工具函数和类型，分散在多个仓库里会反复发版、版本对不齐。monorepo 让这些包一起改、一起测，跨包重构也更直接。

常见配套：

- workspace 管理本地包依赖
- 任务编排和缓存，只构建受影响的包
- 统一 lint、测试和发布规范

不适合的情况：团队边界清晰、发布节奏完全独立、仓库权限必须严格隔离。面试时不要把 monorepo 说成先进标志，而要讲共享成本和协作收益是否匹配。
