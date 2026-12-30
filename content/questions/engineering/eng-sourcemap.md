---
id: eng-sourcemap
title: Source Map 是做什么的？
category: 前端工程化
difficulty: easy
tags:
  - Source Map
  - 调试
question: 为什么生产环境的报错需要 Source Map？使用时要注意什么？
answerFocus: Source Map 把打包压缩后的代码位置映射回源码，方便定位报错。生产环境可以上传到监控平台，但不要把完整 map 公开挂在站点上，以免源码泄露。
followUps:
  - hidden source map 是什么？
  - 没有 Source Map 时线上报错会怎样？
---

构建后的代码被压缩、合并，堆栈里只剩 `index-xxx.js:1:2345` 这种位置。Source Map 记录了它和原始文件、行号、变量名的对应关系，浏览器或监控平台才能还原到 `QuestionPage.tsx` 某一行。

使用建议：

- 开发环境打开，方便调试
- 生产环境把 map 上传到错误监控，而不是随静态资源一起公开
- 发布后确认 map 版本和线上 JS 文件一一对应

面试可以补一句：没有 Source Map 时，线上问题只能对着压缩代码猜，修复会慢很多。
