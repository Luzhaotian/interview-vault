---
id: ts-declaration
title: 声明文件解决什么问题？
category: TypeScript
difficulty: hard
tags:
  - 声明文件
  - 模块
question: 什么是 .d.ts？给没有类型的 JS 库补类型时要注意什么？
answerFocus: 声明文件只描述类型，不包含实现。它让 TypeScript 能检查 JS 模块、全局变量和第三方库。补类型时要写清导出、参数和返回值，并避免用 any 把检查全部关掉。
followUps:
  - question: declare module 和普通模块声明有什么区别？
    answer: declare module 用来补充或声明某个模块的类型，常见于给没有类型的包写声明；普通模块则是项目里真实存在的实现文件。
  - question: 为什么有的包要同时看 types 和源码？
    answer: 声明文件可能滞后、过宽或和实现不一致。对关键 API，对照源码才能确认参数、返回值和运行时行为。
---

`.d.ts` 是类型说明书。业务代码引用某个模块时，编译器靠它知道导出了什么。

常见来源：

- 自己写的 JS 库补一份声明
- DefinitelyTyped 上的 `@types/*`
- 项目里给图片、CSS Module、环境变量补模块声明

给第三方库补类型时，先确认包本身有没有 `types` 字段。自己写时至少覆盖公开 API，不要为了省事全部写成 `any`。全局变量用 `declare const` 或 `interface Window` 扩展。

如果类型和运行时行为不一致，TypeScript 检查通过也不代表线上安全，所以声明要跟着库的实际导出走。
