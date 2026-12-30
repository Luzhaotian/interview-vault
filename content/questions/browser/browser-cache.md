---
id: browser-cache
title: 强缓存和协商缓存有什么区别？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - HTTP
  - 缓存
question: 请说明强缓存、协商缓存的判断流程，以及常用响应头。
answerFocus: 强缓存命中时浏览器直接用本地副本，不发请求；过期后再带条件头询问服务器，未修改则返回 304。
followUps:
  - Cache-Control 和 Expires 哪个优先级更高？
  - 为什么静态资源常用 hash 文件名？
---

流程可以这样讲：

1. 先看 `Cache-Control` / `Expires`，没过期就是强缓存，状态通常表现为 200 from cache
2. 过期后发起协商：带上 `If-None-Match` 或 `If-Modified-Since`
3. 资源没变返回 304，变了返回 200 和新内容

`Cache-Control` 优先于 `Expires`。带 hash 的静态资源可以设很长的 `max-age`，HTML 则通常协商缓存或较短缓存，保证发版后能拿到新入口。
