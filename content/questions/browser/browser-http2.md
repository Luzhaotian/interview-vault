---
id: browser-http2
title: HTTP/2 比 HTTP/1.1 好在哪？
category: 浏览器与网络
difficulty: medium
tags:
  - HTTP
  - HTTP/2
question: 请说明 HTTP/2 的多路复用、头部压缩和服务器推送，以及它解决了 HTTP/1.1 的哪些问题。
answerFocus: HTTP/1.1 同一连接上请求容易排队，头部也重复发送。HTTP/2 用二进制分帧在一条连接上并行传输多个请求，并用 HPACK 压缩头部，减少延迟和重复开销。
followUps:
  - question: HTTP/2 还有队头阻塞吗？
    answer: HTTP/2 在应用层做了多路复用，缓解了 HTTP/1.1 的队头阻塞；但底层仍常跑在一条 TCP 上，丢包时整条连接仍可能被堵住。
  - question: 为什么现在很多站点不再强调域名拆分？
    answer: HTTP/2 多路复用后，同一连接可以并行传多个资源，域名拆分的收益下降，还会增加 DNS 和连接成本。
---

HTTP/1.1 虽然可以 keep-alive，但同一连接上响应仍要按顺序回来，前面的请求慢，后面的也会被堵住。浏览器只好开多条连接，并做域名拆分。

HTTP/2 的关键变化：

- 二进制分帧，多个请求复用同一条连接
- 头部压缩，减少重复的 cookie 和 UA
- 可以设置流优先级

它没有完全消灭队头阻塞：TCP 丢包时，同一连接上的所有流仍会受影响。HTTP/3 改用 QUIC，就是为了继续解决这个问题。对前端来说，HTTP/2 之后更合理的是合并连接、合理拆包，而不是盲目把资源拆到很多域名。
