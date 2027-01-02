---
id: browser-cookie
title: Cookie 的关键属性有哪些？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - Cookie
  - 安全
question: 请说明 Cookie 的 Domain、Path、Expires、Max-Age、HttpOnly、Secure、SameSite 分别做什么，以及登录态场景下怎么配。
answerFocus: Domain 和 Path 决定哪些请求会带上 Cookie。Expires 和 Max-Age 决定寿命。HttpOnly 禁止脚本读取，Secure 要求 HTTPS，SameSite 限制跨站携带。登录 Cookie 通常设 HttpOnly、Secure，并按站点关系选择 Lax 或 None+Secure。SameSite=None 必须同时 Secure。前端读不到 HttpOnly Cookie，这是故意的。
followUps:
  - question: SameSite=Lax、Strict、None 怎么选？
    answer: Strict 最严，跨站几乎不带。Lax 允许部分顶级导航的 GET 带上，适合大多数登录态。None 允许跨站请求携带，必须配 Secure，常用于确实需要跨站的嵌入场景。
  - question: 为什么前端设置不了 HttpOnly？
    answer: HttpOnly 的意义就是不让脚本读写。它只能由服务器通过 Set-Cookie 设置。前端 document.cookie 看不到这类 Cookie。
  - question: Cookie 太多或太大有什么问题？
    answer: 浏览器对数量和大小有限制，超了会丢。更实际的问题是每个请求都会带上，体积大就浪费带宽。登录态 Cookie 应尽量小，静态资源域名也可以考虑不带业务 Cookie。
---

Cookie 是浏览器按规则保存、并在匹配请求时自动带上的小段数据。

关键属性：

- `Domain`：哪些主机可用。不设则默认当前主机，设父域可让子域共享
- `Path`：哪些路径可用
- `Expires` / `Max-Age`：过期时间。都不设时，通常是会话 Cookie
- `HttpOnly`：禁止 JS 读取
- `Secure`：只在 HTTPS 发送
- `SameSite`：跨站请求是否携带

登录态常见配置：

```http
Set-Cookie: sid=abc; Path=/; HttpOnly; Secure; SameSite=Lax
```

如果前端和接口跨站，且必须带 Cookie，才考虑 `SameSite=None; Secure`，同时把 CORS 和 CSRF 一起设计好。

注意：

- 不要把敏感信息明文塞进可被 JS 读取的 Cookie
- 退出登录时要让服务端清 Cookie，路径和域必须匹配
- 第三方 Cookie 正在被浏览器进一步限制，跨站方案不能再默认依赖它
