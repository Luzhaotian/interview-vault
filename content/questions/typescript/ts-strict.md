---
id: ts-strict
title: TypeScript 的 strict 模式主要检查什么？
category: TypeScript
hot: true
difficulty: medium
tags:
  - strict
  - tsconfig
question: 请说明开启 strict 后，项目里通常会多出哪些约束。
answerFocus: strict 会打开一组严格检查，常见包括禁止隐式 any、严格空值检查、严格函数类型和严格属性初始化。它让类型错误更早暴露，而不是拖到运行时。
followUps:
  - question: strictNullChecks 为什么最有用？
    answer: 它让 null 和 undefined 不能随便赋给普通类型。很多“读到空属性才报错”的问题，会提前在编译期出现。
  - question: 老项目不敢开 strict 怎么办？
    answer: 可以先开其中几项，比如 noImplicitAny 和 strictNullChecks，再按模块逐步收紧，而不是一次改完全仓库。
---

`strict: true` 不是单一规则，而是一组检查的总开关。面试时至少能说到：

- `noImplicitAny`：不允许悄悄变成 any
- `strictNullChecks`：空值必须显式处理
- `strictFunctionTypes`：函数参数检查更严
- `strictPropertyInitialization`：类属性要在构造时完成初始化

开启后，代码会多一些判空和类型收窄，但线上因为 `undefined` 炸掉的情况会少很多。新项目默认应该打开。
