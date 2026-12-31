---
id: browser-websocket
title: WebSocket 适合什么场景？
category: 浏览器与网络
difficulty: medium
tags:
  - WebSocket
  - 实时
question: 请比较轮询、长轮询和 WebSocket，并说明什么时候值得上 WebSocket。
answerFocus: 轮询是客户端反复问服务器；长轮询是服务器有数据再返回。WebSocket 建立后可以双向推送，适合聊天、协作编辑、行情这类低延迟实时通信。普通查询接口不必上 WebSocket。
followUps:
  - question: WebSocket 断线后怎么重连？
    answer: 监听 close/error，按退避间隔重连，并在恢复后重新订阅或补拉断线期间的消息。还要限制重试次数，避免网络恢复前把服务打满。
  - question: 它和 SSE 有什么区别？
    answer: SSE 是服务器到浏览器的单向事件流，走普通 HTTP；WebSocket 是全双工，适合双方频繁互发。只需要推送时，SSE 更简单。
---

几种实时方案可以这样选：

- 短轮询：实现简单，但空请求多，延迟取决于间隔
- 长轮询：服务器挂起请求，有消息再返回，比短轮询省一些
- SSE：服务器向浏览器单向推送，适合通知和进度
- WebSocket：全双工，适合双方都频繁发消息

WebSocket 握手从 HTTP Upgrade 开始，之后走独立帧协议。生产环境还要处理心跳、断线重连、鉴权和扩容时的连接迁移。如果只是偶尔拉一次数据，继续用普通 HTTP 更简单。
