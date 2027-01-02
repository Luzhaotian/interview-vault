---
id: eng-https-deploy
title: 前端项目上 HTTPS 时部署要注意什么？
category: 全站工程化
hot: true
difficulty: medium
tags:
  - HTTPS
  - 部署
  - Cookie
question: 前端站点上线 HTTPS 时，证书、跳转、Cookie 和混合内容分别要注意什么？
answerFocus: 生产站点应全站 HTTPS，HTTP 请求跳到 HTTPS，证书覆盖实际域名并在到期前续期。登录 Cookie 要配 Secure，必要时再配 HttpOnly 和 SameSite，否则会话可能在不安全连接上被带走。页面已经是 HTTPS 时，脚本、接口和图片如果还走 HTTP，就会变成混合内容，浏览器可能直接拦截。反向代理终止 TLS 后，后端要能识别原始协议，否则跳转和绝对链接会生成 http 地址。面试时要能讲清证书链、HSTS 的作用，以及本地开发证书和线上证书不要混用同一套假设。
followUps:
  - question: 为什么只给首页上 HTTPS 不够？
    answer: 登录、接口、静态资源和回调地址只要还有 HTTP，就可能被降级或被浏览器当混合内容拦截。会话 Cookie 如果没加 Secure，也可能在残留的 HTTP 请求里被带出去。上线要以整站和整条回调链路为单位检查。
  - question: 反向代理后面为什么还会生成 http 链接？
    answer: 应用如果只看到代理转进来的内部 HTTP，就会以为用户也是 HTTP 访问。需要信任并读取 X-Forwarded-Proto，或在代理层统一改写。否则登录跳转、支付回调和绝对资源地址都会错。
  - question: HSTS 解决什么问题？有什么风险？
    answer: HSTS 让浏览器在一段时间内只通过 HTTPS 访问该域名，减少首次之后的降级风险。配错域名或包含子域时，可能把还没准备好 HTTPS 的子站也锁死。通常先短时间验证，再逐步加长和扩大范围。
---

这题关注的是上线部署，不是把 TLS 握手再讲一遍。握手细节属于网络基础，这里要保证站点真正以 HTTPS 被用户用起来。

上线检查清单：

1. 证书覆盖主域名和实际使用的子域，链完整
2. HTTP 自动 301/308 到 HTTPS
3. 证书到期监控和自动续期
4. 静态资源、接口、WebSocket 都走 HTTPS/WSS
5. Cookie 设置 `Secure`，登录 Cookie 再加 `HttpOnly`
6. 代理正确传递原始协议和主机名

混合内容是常见故障。页面在 `https://example.com`，却请求 `http://api.example.com`，浏览器会拦截或告警。发版后如果接口域名配错，表现往往是“页面出来了，数据全挂”。

Cookie 和前端路由也受影响：

- 本地 `http://localhost` 可以开发，但预发就要按线上属性验证登录
- `SameSite=None` 的跨站 Cookie 必须同时 `Secure`
- Service Worker 和部分浏览器能力只在安全上下文可用

部署时还要避免把私钥提交进仓库，证书文件权限要收紧。回滚时确认旧版本同样支持 HTTPS，不要回滚到只会吐 HTTP 的配置。

面试收束：HTTPS 部署要同时看证书、跳转、Cookie、混合内容和代理头。用户地址栏是锁，不代表整条前端链路都已经安全可用。
