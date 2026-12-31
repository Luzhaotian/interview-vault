---
id: browser-url
title: 从输入 URL 到页面展示发生了什么？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - 浏览器
  - 网络
question: 请按顺序说明从输入 URL 到页面渲染的关键步骤。
answerFocus: 先解析 URL 并查找缓存和 DNS，再建立 TCP/TLS 连接、发送 HTTP 请求。浏览器拿到 HTML 后构建 DOM/CSSOM，生成渲染树，完成布局和绘制。
followUps:
  - question: DNS 查询一般会经过哪几层缓存？
    answer: 通常先看浏览器缓存、系统缓存和 hosts，再问本地 DNS 递归解析器；解析器还可能用自己的缓存，否则再逐级问根、顶级域和权威服务器。
  - question: 为什么 CSS 和 JS 会阻塞渲染？
    answer: CSS 会阻塞渲染树构建，同步 JS 可能改 DOM/CSSOM，浏览器必须等它们处理完才敢继续画。所以关键 CSS 和脚本顺序很重要。
---

可以按这条主线回答：

1. 解析 URL，决定走缓存还是发起请求
2. DNS 把域名解析成 IP
3. 建立 TCP 连接；HTTPS 还要做 TLS 握手
4. 发送 HTTP 请求，服务器返回 HTML
5. 浏览器解析 HTML 构建 DOM，解析 CSS 构建 CSSOM，合成渲染树
6. 布局计算几何信息，绘制像素，必要时合成图层

过程中如果遇到同步脚本，HTML 解析会暂停；CSS 没准备好时，渲染也会等待。面试不必把每个细节一次讲完，但顺序要清楚，并能指出缓存、连接复用、阻塞渲染这几个关键点。
