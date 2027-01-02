---
id: eng-babel
title: Babel 在前端工程里做什么？
category: 全站工程化
difficulty: easy
tags:
  - Babel
  - 编译
  - 兼容
question: 请说明 Babel 的主要职责，以及它和 TypeScript 编译、打包工具的分工。
answerFocus: Babel 把新语法或 JSX 转成目标环境能运行的 JavaScript，也可按需注入 polyfill。TypeScript 负责类型检查和类型擦除，Vite 或 Webpack 负责依赖打包和产物输出。现代项目里三者经常一起出现，但职责不同。browserslist 决定要兼容哪些浏览器，目标越旧，转换和垫片越多，产物也越大。面试时要能讲清语法转换和 API 垫片不是一回事，以及为什么有了 Babel 还可能需要 core-js。
followUps:
  - question: browserslist 如何影响 Babel 输出？
    answer: browserslist 告诉工具要兼容哪些浏览器。目标越旧，Babel 需要转换的语法和补的能力就越多，产物也更大。目标放宽到现代浏览器后，很多转换可以去掉，构建也会更快。
  - question: 为什么有了 Babel 还可能需要 core-js？
    answer: Babel 主要转换语法，像 Promise、Array.includes 这类新 API 并不会自动出现。core-js 负责按需补这些运行时能力。只转箭头函数，解决不了旧浏览器没有 includes 的问题。
  - question: Vite 项目还需要 Babel 吗？
    answer: 不一定。很多 Vite 项目用 esbuild 做语法转换，速度更快。需要特殊 Babel 插件、特定 JSX 流程或旧版兼容策略时，才会再接入 Babel。先看目标环境和插件需求，不要默认每个项目都叠一层 Babel。
---

Babel 是 JavaScript 编译器，主要做语法转换：

- 把新语法转成旧环境能解析的代码
- 转换 JSX
- 配合插件做按需 polyfill

它通常不负责：

- 类型检查，这是 TypeScript 的事
- 打包模块图，这是 Vite/Webpack/Rollup 的事
- 业务代码压缩，这通常交给专门的压缩器

一个常见分工：

```txt
TypeScript：检查类型，去掉类型标注
Babel 或 esbuild：按目标环境转换语法和 JSX
打包器：解析依赖、拆包、输出静态资源
```

`@babel/preset-env` 会按 browserslist 决定转哪些语法。如果同时开启 `useBuiltIns`，还会按使用情况引入 core-js。目标写成“上古浏览器全兼容”，产物会明显变大。

还要注意：如果 Babel 把 ESM 转成 CJS，后面的 Tree Shaking 可能失效。现代构建应尽量让打包器自己处理模块。

面试收束：Babel 解决的是“这份 JS 目标环境能不能跑”。它和类型检查、打包、压缩是不同工位，混在一起讲就会把兼容策略说乱。
