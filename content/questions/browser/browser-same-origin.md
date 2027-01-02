---
id: browser-same-origin
title: 什么是同源策略？它限制了什么？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - 同源策略
  - 安全
question: 请说明同源的判断条件，同源策略限制哪些行为，以及常见的跨源方案分别解决什么问题。
answerFocus: 协议、域名、端口都相同才是同源。同源策略主要限制脚本读取跨源响应、操作跨源 DOM，以及部分存储访问。它不阻止所有跨源请求发出，图片、脚本、样式的嵌入规则也不同。CORS 解决跨源读响应，代理解决开发环境同源，postMessage 解决窗口间通信，JSONP 是旧的脚本嵌入方案。
followUps:
  - question: 为什么 script 标签可以跨域，fetch 却不行？
    answer: 浏览器允许页面加载跨源脚本并执行，这是历史能力，也是 JSONP 和 XSS 供应链风险的来源。fetch/XHR 读取跨源响应则受同源策略和 CORS 约束。能加载不等于能按接口方式读响应内容。
  - question: 同源策略能防 CSRF 吗？
    answer: 不能。CSRF 利用的是浏览器自动带 Cookie 发请求。同源策略主要限制读，不阻止请求发出。
  - question: document.domain 现在还能随便用来跨子域吗？
    answer: 这是旧方案，限制多，现代浏览器也在收紧。跨子域通信更推荐明确的 CORS 或 postMessage，不要依赖修改 document.domain。
---

同源三要素：协议、域名、端口。任一不同就是跨源。

同源策略主要限制：

- 脚本读取跨源 AJAX/fetch 响应
- 直接操作跨源 iframe 的 DOM
- 部分本地存储和 Cookie 的跨源访问

它不完全限制：

- `<img>`、`<script>`、`<link>` 等标签加载跨源资源
- 表单跨源提交
- 请求发出本身

所以才会有这些方案：

- CORS：服务器声明谁可以读响应
- 开发代理 / 网关：让浏览器看到同源地址
- `postMessage`：跨窗口安全传消息
- WebSocket：也有自己的跨源握手规则
- JSONP：利用 script 不受同一套读限制，只适合旧的 GET 场景

面试时抓住：同源策略是浏览器行为，保护的是用户在当前页的数据；它不是服务器防火墙，也不是 CSRF 防护。
