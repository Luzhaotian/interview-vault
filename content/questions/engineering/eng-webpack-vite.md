---
id: eng-webpack-vite
title: Webpack 和 Vite 有什么区别？
category: 全站工程化
hot: true
difficulty: medium
tags:
  - Webpack
  - Vite
question: 请比较 Webpack 和 Vite 在开发和生产阶段的差别。
answerFocus: Webpack 开发和生产都走打包。Vite 开发时用原生 ESM 按需编译，生产环境再用 Rollup 打包。所以 Vite 冷启动和热更新通常更快。
followUps:
  - question: Vite 生产环境为什么还要打包？
    answer: 上线后如果仍按模块逐个请求，网络往返会很多。生产构建需要合并、拆包和压缩。
  - question: 什么项目还适合继续用 Webpack？
    answer: 已有复杂 Webpack 插件链、特殊打包需求，或迁移成本明显高于收益时，可以继续用。新项目通常优先 Vite。
---

Webpack 的核心是把模块打成 bundle。开发时改一个文件，也往往要重新构建相关图，项目一大就慢。

Vite 开发时让浏览器直接请求 ESM，只编译当前用到的模块；依赖则先预构建。所以启动快，热更新也更轻。

生产阶段 Vite 仍然打包，只是换成 Rollup。比较两者时，要分开讲开发体验和生产产物，不要只说“Vite 全面替代 Webpack”。
