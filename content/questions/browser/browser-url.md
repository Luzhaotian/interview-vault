---
id: browser-url
title: 从输入 URL 到页面展示发生了什么？
category: 浏览器与网络
hot: true
difficulty: hard
tags:
  - 浏览器
  - 网络
  - 渲染
question: 请按顺序说明从输入 URL 到页面渲染的关键步骤，并展开 DNS、连接复用、缓存、解析阻塞和关键渲染路径。
answerFocus: 浏览器先解析 URL，查缓存和 DNS，再建立 TCP，HTTPS 还要 TLS。随后发 HTTP 请求，拿到 HTML 后边解析边构建 DOM。CSS 会形成 CSSOM，和 DOM 合成渲染树，再布局、绘制、合成。同步脚本会暂停 HTML 解析，CSS 会阻塞渲染树构建。面试时按主线讲，并能主动展开缓存命中、连接复用和阻塞点。
followUps:
  - question: DNS 查询一般会经过哪几层缓存？
    answer: 通常先看浏览器缓存、系统缓存和 hosts，再问本地 DNS 递归解析器。解析器还可能用自己的缓存，否则再逐级问根、顶级域和权威服务器。拿到 IP 后才会进入连接阶段。
  - question: 为什么 CSS 和 JS 会阻塞渲染？
    answer: 渲染树需要 CSSOM，CSS 没到齐就不敢画。同步 JS 可能改 DOM 或 CSSOM，浏览器必须等它执行完才继续解析。所以关键 CSS 要尽快到，脚本常用 defer 或放到合适位置。
  - question: 已经有 HTTP 缓存时，这条链路会少哪些步骤？
    answer: 强缓存命中时可能根本不发请求，直接用本地副本。协商缓存仍要发请求，但服务器可以只回 304。DNS、TCP、TLS 也可能因为缓存或连接复用被跳过或缩短。
---

先按主线回答，再按面试官兴趣往下钻。

1. 解析 URL：协议、域名、端口、路径、查询参数。若是 HTTPS 且只有域名，默认 443。
2. 查缓存：内存缓存、磁盘缓存、Service Worker。强缓存命中可直接用本地资源。
3. DNS：域名解析成 IP。有缓存就跳过递归查询。
4. 建立连接：TCP 三次握手；HTTPS 再做 TLS，校验证书并协商会话密钥。HTTP/2、HTTP/3 还会复用连接或走 QUIC。
5. 发送 HTTP 请求：带上方法、路径、Cookie、缓存条件头等。
6. 服务器返回 HTML。浏览器边下载边解析，构建 DOM。
7. 遇到 CSS 下载并构建 CSSOM；遇到同步脚本则暂停解析去下载执行。
8. DOM + CSSOM 生成渲染树，排除 `display: none` 这类不渲染节点。
9. 布局计算几何信息，绘制像素，必要时分层合成，最后显示到屏幕。

关键阻塞点：

- CSS 阻塞渲染，不阻塞 HTML 解析本身，但会挡住首次绘制
- 同步 JS 阻塞解析，因为它可能 `document.write` 或改 DOM
- `defer` 脚本延迟到文档解析完再按顺序执行
- `async` 脚本下载完就执行，顺序不保证

还可以补性能点：DNS 预解析、preconnect、preload 关键 CSS/字体、减少关键路径上的同步脚本、HTML 尽快返回以便提前发现后续资源。

面试收束：先保证顺序对，再挑缓存、握手、阻塞渲染三个点展开，比把每个 RFC 细节一次倒完更像真实回答。
