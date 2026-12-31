---
id: browser-dns
title: DNS 解析过程是怎样的？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - DNS
  - 网络
question: 请说明浏览器访问一个域名时，DNS 通常怎么查到 IP。
answerFocus: 先查浏览器、系统和本地解析器缓存；没有命中时，再由递归解析器依次询问根域名、顶级域和权威域名服务器。
followUps:
  - question: 为什么改了 DNS 记录不会立刻全球生效？
    answer: 各地缓存会按 TTL 继续使用旧记录。TTL 没过期前，不同地区看到的结果可能不一致。
  - question: DNS 查询一般用 UDP 还是 TCP？
    answer: 常规查询多用 UDP。响应过大或区域传送时会改用 TCP。
---

一次常见解析路径是：

1. 浏览器缓存
2. 操作系统缓存和 hosts
3. 本地 DNS 递归解析器
4. 根服务器、顶级域服务器、权威服务器

解析器拿到 IP 后返回给客户端，并按 TTL 缓存。页面后续请求同一域名时，通常不必再走完整链路。

前端优化里，`preconnect` 和减少域名数量，本质上也是在减少 DNS 和连接成本。
