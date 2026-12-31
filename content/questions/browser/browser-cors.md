---
id: browser-cors
title: 什么是跨域？CORS 怎么工作？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - CORS
  - 安全
question: 浏览器为什么限制跨域？简单请求和预检请求有什么区别？
answerFocus: 同源策略限制页面读取其他源的响应。CORS 由服务器通过响应头声明允许的源、方法和头部。非简单请求会先发 OPTIONS 预检。
followUps:
  - question: 为什么 CORS 不能防止 CSRF？
    answer: CORS 限制的是浏览器里脚本读跨域响应，不阻止浏览器自动带 Cookie 发出请求。CSRF 关心的是请求有没有被发出并产生副作用。
  - question: 开发环境代理解决的是什么问题？
    answer: 浏览器同源策略会拦住页面直接请求另一个源。开发服务器把 /api 转到真实后端，页面看起来仍是同源，从而避开本地跨域。
---

源由协议、域名、端口共同决定。跨域限制是浏览器行为，服务器之间请求不受这个限制。

简单请求通常是 GET/POST，且头部较常规，浏览器直接发请求，再检查响应里的 `Access-Control-Allow-Origin`。

带自定义头、PUT/DELETE，或 `Content-Type` 为 `application/json` 时，会先发 OPTIONS 预检，服务器同意后才发真正请求。

CORS 解决的是“能不能读响应”，不是身份认证。CSRF 仍要靠 SameSite Cookie、CSRF Token 等防护。本地代理是让浏览器以为在请求同源地址，真正跨域发生在开发服务器和后端之间。
