---
id: browser-websocket
title: WebSocket 适合什么场景？
category: 浏览器与网络
difficulty: medium
tags:
  - WebSocket
  - 实时通信
question: 请说明 WebSocket 和 HTTP 轮询、SSE 的差别，以及它的握手过程和适用场景。
answerFocus: WebSocket 先通过 HTTP Upgrade 握手，之后在同一条连接上全双工通信，服务端可以主动推消息。适合聊天、协同编辑、实时行情、游戏状态。HTTP 轮询实现简单但延迟和开销大。SSE 是服务端到客户端的单向推送，基于 HTTP，适合通知和进度。只需要服务端推、不需要客户端频繁上行时，SSE 往往更简单。
followUps:
  - question: WebSocket 握手为什么还能带 Cookie？
    answer: 握手本身是一次 HTTP 请求，浏览器会按 Cookie 规则带上。服务端要在握手阶段做鉴权，不能等连接建立后再假设身份安全。
  - question: WebSocket 断线后怎么办？
    answer: 前端要监听 close/error，做心跳检测，并按退避策略重连。重连后要重新订阅和补齐断线期间的状态，不能只把连接拉起来。
  - question: 什么时候不该上 WebSocket？
    answer: 普通查询、表单提交、低频通知，用 HTTP 或 SSE 更简单。WebSocket 要自己处理心跳、重连、扩容和代理兼容，成本更高。
---

HTTP 是请求-响应。客户端不发请求，服务器通常不能主动把新消息送过来。实时需求常见三种做法：

- 短轮询：定时发 HTTP 请求
- 长轮询：服务器 hold 住请求，有消息再返回
- SSE：服务器单向推送事件流
- WebSocket：双向长连接

握手大致是：

```http
GET /chat HTTP/1.1
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: ...
```

服务器回 `101 Switching Protocols` 后，连接升级，后续走 WebSocket 帧。

适合：

- 聊天、客服
- 协同编辑光标和内容
- 实时仪表盘、行情
- 需要客户端频繁上报的互动

不适合：

- 普通列表查询
- 偶发通知，SSE 或轮询就够
- 对代理、网关、负载均衡不友好又没有运维准备的环境

工程上还要考虑：心跳保活、鉴权、消息序号、断线重连、幂等处理。面试时把“全双工、握手升级、和 SSE 怎么选”讲清即可。
