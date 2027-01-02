---
id: browser-cors
title: 什么是跨域？CORS 怎么工作？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - CORS
  - 同源策略
question: 浏览器为什么限制跨域？简单请求和预检请求有什么区别？带 Cookie 时要注意什么？
answerFocus: 同源要求协议、域名、端口都相同。同源策略限制的是页面脚本读取其他源的响应，不是禁止请求发出。CORS 由服务器通过 Access-Control-Allow-Origin 等响应头声明允许谁读。非简单请求会先发 OPTIONS 预检。带 Cookie 时前端要 credentials，服务端不能再用 *，还要 Access-Control-Allow-Credentials。CORS 解决能不能读，挡不住 CSRF。
followUps:
  - question: 为什么 CORS 不能防止 CSRF？
    answer: CORS 限制的是浏览器里脚本读跨域响应，不阻止浏览器自动带 Cookie 发出请求。CSRF 关心的是请求有没有被发出并产生副作用，仍要靠 SameSite、CSRF Token、校验 Origin 等防护。
  - question: 开发环境代理解决的是什么问题？
    answer: 浏览器同源策略会拦住页面直接读另一个源的响应。开发服务器把 /api 转到真实后端，页面看起来仍是同源。真正的跨域发生在开发服务器和后端之间，而服务器之间不受浏览器 CORS 限制。
  - question: 哪些请求会触发预检？
    answer: 方法不是 GET/HEAD/POST，或者 Content-Type 不是那几种简单类型，或者带了自定义头，都会先 OPTIONS。application/json 的 POST 就会预检。预检结果可以被 Access-Control-Max-Age 缓存。
---

源 = 协议 + 域名 + 端口。`https://a.com` 和 `http://a.com`、`https://a.com:8080`、`https://b.a.com` 都不同源。

同源策略的核心是：脚本不能随意读取跨源响应，也不能随便操作跨源页面的 DOM。图片、脚本、样式这类嵌入不一定受同一套限制，所以才有 JSONP、也才有 XSS 风险面。

CORS 流程：

1. 浏览器发跨域请求时自动带 `Origin`
2. 服务器如果允许，回 `Access-Control-Allow-Origin`
3. 浏览器检查通过后，才把响应交给页面脚本

简单请求：GET/HEAD/POST，且头部较常规。浏览器直接发，再检查响应头。

预检请求：先发 `OPTIONS`，询问方法、头部是否允许。服务器同意后，才发真正请求。

带 Cookie 的跨域：

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
```

前端：

```js
fetch('https://api.example.com/user', { credentials: 'include' })
```

这时 `Allow-Origin` 不能写 `*`，必须回具体源。

其它常见头：

- `Access-Control-Allow-Methods`
- `Access-Control-Allow-Headers`
- `Access-Control-Expose-Headers`：默认脚本只能读简单响应头
- `Access-Control-Max-Age`

面试时把“限制的是读响应”“简单请求 vs 预检”“Cookie 不能配 *”“CORS 不等于 CSRF 防护”四点说清。
