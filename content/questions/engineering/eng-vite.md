---
id: eng-vite
title: Vite 为什么比传统打包更快？
category: 前端工程化
hot: true
difficulty: medium
tags:
  - Vite
  - 构建
question: 请说明 Vite 开发服务器和生产构建的差异，以及它快在哪里。
answerFocus: 开发时 Vite 用原生 ESM 按需编译，不必先打包整个应用。生产环境再用 Rollup 打包，保证兼容性和加载性能。
followUps:
  - 依赖预构建解决什么问题？
  - 为什么生产环境不能直接用开发时的 ESM 方案？
---

传统打包器启动时要先构建整个依赖图，项目越大越慢。Vite 开发阶段让浏览器直接请求 ESM 模块，改哪个文件就重新编译哪个文件。

它还会用 esbuild 预构建第三方依赖，把 CommonJS 转成 ESM，并合并零散模块，减少请求数。

生产环境仍要打包，因为浏览器直接加载大量源模块会有请求瀑布，也还要做压缩、代码分割和兼容处理。
