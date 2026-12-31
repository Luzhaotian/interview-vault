---
id: eng-babel
title: Babel 在前端工程里做什么？
category: 前端工程化
difficulty: easy
tags:
  - Babel
  - 编译
  - 兼容
question: 请说明 Babel 的主要职责，以及它和 TypeScript 编译、打包工具的分工。
answerFocus: Babel 把新语法或 JSX 转成目标环境能运行的 JavaScript，也可按需注入 polyfill。TypeScript 负责类型检查和类型擦除，Vite/webpack 负责依赖打包。现代项目里三者经常一起出现，但职责不同。
followUps:
  - question: browserslist 如何影响 Babel 输出？
    answer: browserslist 告诉工具要兼容哪些浏览器。目标越旧，Babel 需要转换的语法和补的能力就越多，产物也更大。
  - question: 为什么有了 Babel 还可能需要 core-js？
    answer: Babel 主要转换语法，像 Promise、Array.includes 这类新 API 并不会自动出现。core-js 负责按需补这些运行时能力。
---

Babel 是 JavaScript 编译器，主要做语法转换：

- 把新语法转成旧环境能跑的代码，比如可选链、class
- 转换 JSX、装饰器等非标准或扩展语法
- 配合插件按目标浏览器注入所需 helper

它不负责类型检查。TypeScript 先保证类型正确，再输出 JS；如果目标环境还不够新，可以再交给 Babel 或打包器的目标配置继续降级。Vite、webpack 负责把模块打成浏览器可加载的资源。

`browserslist` 决定要兼容哪些环境。语法转换不等于 API 补齐：`Promise`、`Array.prototype.includes` 这类能力要靠 `core-js` 等 polyfill。目标环境已经足够新时，不必把所有代码都降到很旧的语法。
