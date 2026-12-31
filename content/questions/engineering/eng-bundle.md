---
id: eng-bundle
title: 前端如何做包体积优化？
category: 前端工程化
hot: true
difficulty: medium
tags:
  - 性能
  - 打包
question: 请给出几种常见的前端包体积优化手段，并说明各自适用场景。
answerFocus: 先分析产物构成，再做路由懒加载、按需引入、压缩、去重复依赖和拆分 vendor。优化要基于体积报告，而不是盲目加插件。
followUps:
  - question: tree shaking 生效需要什么条件？
    answer: 代码要是静态 ESM，副作用可分析，压缩阶段还得真正删掉未使用导出。CommonJS 和带副作用的模块很难摇干净。
  - question: 如何判断一个依赖该不该拆出去？
    answer: 看它是否体积大、变更少、被多个入口复用。长期缓存友好、又不阻塞首屏的库，更适合拆成独立 chunk。
---

常见手段：

- 路由和重型组件动态导入
- UI 库、工具库按需引入
- 图片压缩，优先现代格式
- 用分析工具找出体积大户和重复依赖
- 合理拆分缓存稳定的第三方包

`tree shaking` 依赖 ESM 静态结构。如果库只提供 CommonJS，或代码有副作用标记不当，摇树效果会变差。优化前先看 bundle 报告，找到真正大的模块。
