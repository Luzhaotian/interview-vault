---
id: eng-sourcemap
title: Source Map 是做什么的？
category: 全站工程化
difficulty: easy
tags:
  - Source Map
  - 调试
question: 为什么生产环境的报错需要 Source Map？使用时要注意什么？
answerFocus: Source Map 把打包压缩后的代码位置映射回源码文件、行号和变量名，方便定位报错。生产环境可以生成并上传到监控平台，但不要把完整 map 公开挂在站点上，以免源码泄露。hidden source map 可以生成映射却不在产物里写 sourceMappingURL，降低被直接下载的风险。没有 Source Map 时，线上堆栈只剩压缩后的文件名和行列，排查会明显变慢。面试时要能讲清上传时机、版本对应关系和 map 与发布版本必须对齐。
followUps:
  - question: hidden source map 是什么？
    answer: 生成 Source Map 但不在产物里写 sourceMappingURL，浏览器默认加载不到。方便内部还原堆栈，又避免把映射文件直接暴露给所有人。它降低的是直接暴露风险，监控平台仍要按权限保管 map。
  - question: 没有 Source Map 时线上报错会怎样？
    answer: 你只能看到压缩后的文件名、行列和变量名，很难对应回业务代码。排查时间会明显变长，也更容易修错地方。压缩级别越高，这个问题越明显。
  - question: Source Map 对得上却还原错了，常见原因是什么？
    answer: 最常见是 map 和当前线上 JS 不是同一次构建，发版后没上传新 map，或 CDN 仍在用旧文件。也可能是多层打包、eval 模式 map 质量差。还原前先核对发布版本和文件 hash。
---

构建后的代码被压缩、合并，堆栈里只剩 `index-xxx.js:1:2345` 这种位置。Source Map 记录了它和原始文件、行号、变量名的对应关系，浏览器或监控平台才能还原到 `QuestionPage.tsx` 某一行。

使用建议：

- 开发环境用高质量 map，方便调试
- 生产构建生成 map，上传到错误监控
- 静态站点目录不要公开 `.map` 文件
- 每次发版都上传对应版本的 map
- 保留发布版本号，还原时按版本取 map

监控还原失败时，先查三件事：这次发布有没有上传、文件 hash 是否一致、堆栈里的脚本地址是否被 CDN 改写。很多“Source Map 没用”其实是版本对不上。

面试收束：Source Map 是生产排障的基础设施。它要能还原，也要被妥善保管，并且和每一次发布严格对应。
