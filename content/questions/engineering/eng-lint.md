---
id: eng-lint
title: ESLint 和 Prettier 分别做什么？
category: 全站工程化
difficulty: easy
tags:
  - ESLint
  - Prettier
question: 请说明代码检查和代码格式化的分工，以及为什么两者都需要。
answerFocus: ESLint 关注代码质量和潜在错误，比如未使用变量、Hooks 规则和危险写法。Prettier 只负责统一格式，比如引号、缩进和换行。格式问题交给 Prettier，逻辑问题交给 ESLint，避免两套规则互相打架。lint 应进入 CI，本地可用 lint-staged 只检查本次改动。面试时要能讲清为什么不要用 ESLint 管所有排版细节，以及规则升级为什么可能突然让主干变红。
followUps:
  - question: 为什么要把 lint 放进 CI？
    answer: 本地可以漏跑或规则不一致，CI 能拦住明显的错误和风格漂移。它让主干上的代码始终经过同一套检查。只靠自觉执行，团队一大就会失效。
  - question: lint-staged 解决什么问题？
    answer: 它只对本次暂存的文件跑 lint 和格式化，避免每次提交都扫全仓库。反馈更快，也更容易在提交前修掉问题。全量检查仍应留给 CI，防止漏网。
  - question: ESLint 和 Prettier 冲突时怎么处理？
    answer: 关掉 ESLint 里和格式重复的规则，让 Prettier 负责排版。可以先跑 Prettier 再跑 ESLint，或用兼容配置避免互相改来改去。冲突不处理，保存一次文件就会来回抖动。
---

两者目标不同：

- ESLint：发现可能出错或违反约定的代码
- Prettier：让代码长得一样，减少无意义的格式争论

例如未使用变量、React Hooks 依赖缺失，应由 ESLint 报。缩进两个空格还是四个空格，交给 Prettier 统一。

工程落地通常是：

1. 仓库提交共享配置
2. 编辑器保存时格式化
3. 提交前对暂存文件检查
4. CI 做全量 lint 和类型检查

不要把格式问题升级成大量 ESLint 报错，否则团队会开始忽略整个 lint。也不要指望 Prettier 发现逻辑错误，它根本不管变量有没有用到。

规则要克制。突然引入一套很严的新规则，应先评估存量，必要时分批修，而不是让所有 PR 一起红。

面试收束：ESLint 管对错和约定，Prettier 管长相。两者都进仓库和 CI，并且分工清楚，代码审查才能把时间留给真正的逻辑。
