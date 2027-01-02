---
id: browser-http-basic
title: HTTP 是什么？一次请求包含什么？
category: 浏览器与网络
difficulty: easy
tags:
  - HTTP
  - 请求
question: 请说明 HTTP 的基本特点，以及一次请求和响应分别包含哪些部分。
answerFocus: HTTP 是应用层协议，通常跑在 TCP 或 QUIC 上，本身无状态。一次请求包含方法、路径、版本、头部和可选正文。一次响应包含状态码、头部和正文。无状态靠 Cookie、Token、Session 在应用层补上。HTTP/1.1 默认持久连接，HTTP/2 进一步多路复用。
followUps:
  - question: HTTP 为什么说是无状态的？
    answer: 协议本身不记住上一次请求是谁发的。服务器要识别用户，必须靠 Cookie、Authorization 这类额外信息。无状态让服务更容易扩展，但也要求每次请求自己带上身份。
  - question: 请求头里常见哪些字段？
    answer: Host、User-Agent、Accept、Content-Type、Authorization、Cookie、Cache-Control、Origin 都很常见。面试能按“内容协商、身份、缓存、跨域”分类说即可。
  - question: HTTP 和 HTTPS 在报文结构上差很多吗？
    answer: 应用层看到的方法和状态码差不多。差别是 HTTPS 先建立 TLS，再在加密通道里传 HTTP 报文。
---

HTTP 用来在客户端和服务器之间传输超文本和其它资源。它的特点是：

- 应用层协议
- 请求-响应模型
- 无状态
- 可扩展，头部和内容类型都能协商

一次请求大致是：

```http
POST /api/login HTTP/1.1
Host: example.com
Content-Type: application/json
Content-Length: 27

{"user":"ada","pwd":"***"}
```

包含：请求行、头部、空行、正文。

一次响应大致是：

```http
HTTP/1.1 200 OK
Content-Type: application/json
Set-Cookie: sid=abc; HttpOnly

{"ok":true}
```

包含：状态行、头部、空行、正文。

常见方法：`GET` 取资源，`POST` 提交，`PUT`/`PATCH` 更新，`DELETE` 删除，`OPTIONS` 预检，`HEAD` 只要头部。

面试时把报文结构说清，再补无状态、持久连接、HTTPS 是加密通道这三点。
