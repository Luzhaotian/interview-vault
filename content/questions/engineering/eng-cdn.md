---
id: eng-cdn
title: CDN 和压缩分别解决什么问题？
category: 全站工程化
hot: true
difficulty: easy
tags:
  - CDN
  - gzip
  - brotli
question: 请说明静态资源为什么常配合 CDN，以及 gzip、brotli 压缩起什么作用。
answerFocus: CDN 把静态资源缓存在离用户更近的节点，减少跨地域延迟。gzip 和 brotli 减小文本资源体积。两者一个解决距离，一个解决体积。
followUps:
  - question: 为什么 HTML 和接口也要考虑缓存策略？
    answer: CDN 只加速“能被缓存的内容”。HTML 如果缓存太久，用户可能一直拿到旧入口；接口则通常按业务决定是否缓存。
  - question: brotli 一定比 gzip 好吗？
    answer: 同样文本上 brotli 往往压得更小，但还要看浏览器和服务器是否支持。通常两者都开，由协商决定用哪种。
---

前端上线后，静态资源通常会同时做两件事：

- 放到 CDN，让用户就近下载 JS、CSS、图片
- 开启 gzip 或 brotli，减小文本体积

CDN 解决的是网络距离和源站压力。压缩解决的是传输字节数。图片、字体也可以走 CDN，但不一定再用 gzip，因为它们本身已经是压缩格式。

面试时可以把“近一点”和“小一点”分开讲。
