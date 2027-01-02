---
id: browser-http3
title: HTTP/3 和 QUIC 解决了什么问题？
category: 浏览器与网络
difficulty: hard
tags:
  - HTTP/3
  - QUIC
question: 请说明 HTTP/3 为什么改用 QUIC，它和 HTTP/2 比主要好在哪里，以及前端需要关心什么。
answerFocus: HTTP/2 仍跑在 TCP 上，一个 TCP 包丢失会堵住同一连接上的所有流。HTTP/3 基于 QUIC，QUIC 跑在 UDP 上，把可靠传输和多路复用放到用户态，一个流丢包不影响其它流。QUIC 还把传输握手和 TLS 1.3 结合起来，连接建立更快，并支持连接迁移。前端通常不用手写 QUIC，但要知道协议升级、回退和 CDN 支持情况。
followUps:
  - question: QUIC 为什么基于 UDP？
    answer: 为了在用户态实现自己的可靠传输和多路复用，避免被 TCP 的队头阻塞和内核演进速度限制。UDP 本身不保证可靠，可靠性由 QUIC 补上。
  - question: HTTP/3 还需要三次握手吗？
    answer: 不再走传统 TCP 三次握手。QUIC 把传输握手和加密握手合并，通常 1-RTT，复访还可以更快。对用户来说，就是建连成本下降。
  - question: 网站上了 HTTP/3，前端代码要改吗？
    answer: 一般不用改业务代码。浏览器和服务器协商协议，失败会回退到 HTTP/2 或 HTTP/1.1。前端更该关心的是资源和接口本身的性能。
---

HTTP/2 已经解决了应用层队头阻塞，但底下的 TCP 仍是一条字节流。TCP 丢包时，后续字节都要等重传，HTTP/2 的多个流也会一起卡住。

HTTP/3 的变化：

- 传输层换成 QUIC
- QUIC 基于 UDP
- 每个流独立交付，一个流丢包不影响其它流
- 握手和 TLS 1.3 结合，减少往返
- 连接 ID 支持网络切换后迁移，比如 Wi-Fi 换蜂窝

前端视角：

- 浏览器自动协商，响应头或开发者工具能看到协议
- 弱网、高丢包环境下，HTTP/3 收益更明显
- 仍要做缓存、压缩、减少关键资源，协议升级不是万能

面试时对比：1.1 多连接，2 同连接多路复用但仍受 TCP 队头阻塞，3 用 QUIC 把这层阻塞再拆开。
