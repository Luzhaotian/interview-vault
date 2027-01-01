---
id: browser-http-basic
title: HTTP 是什么？一次请求包含什么？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - HTTP
  - 基础
question: 请说明 HTTP 的基本作用，以及请求和响应里通常有哪些部分。
answerFocus: HTTP 是浏览器和服务器交换数据的协议。请求通常包括方法、路径、头和可选正文；响应包括状态码、头和正文。先把这几部分说清，再谈缓存、跨域和 HTTPS。
followUps:
  - question: 状态码 200 和 404 分别表示什么？
    answer: 200 表示成功，404 表示资源不存在。状态码用来让客户端快速判断结果类型。
  - question: 请求头和请求体有什么不同？
    answer: 头里放类型、身份、缓存等元信息，体里放真正提交的数据。
---

打开一个接口时，浏览器会发出请求，服务器返回响应。

请求里常见：

- 方法：GET、POST 等
- URL
- Header，例如 `Content-Type`、`Authorization`
- Body，POST 时常见 JSON

响应里常见状态码、Header 和 Body。

面试时先建立这个骨架。后面的缓存、跨域、HTTPS 都是在这套请求响应上附加的规则。
