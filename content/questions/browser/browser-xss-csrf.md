---
id: browser-xss-csrf
title: XSS 和 CSRF 有什么区别？怎么防？
category: 浏览器与网络
difficulty: medium
tags:
  - XSS
  - CSRF
  - 安全
question: 请分别说明 XSS 和 CSRF 的攻击方式，以及前端和后端各自的防护重点。
answerFocus: XSS 是把恶意脚本注入页面并执行；CSRF 是借用用户已登录身份伪造请求。防 XSS 靠转义、CSP 和避免危险 HTML；防 CSRF 靠 SameSite、CSRF Token 和校验来源。
followUps:
  - question: 为什么有了 CORS 仍可能被 CSRF？
    answer: CORS 管的是脚本能不能读响应，表单或简单请求仍可能带着 Cookie 打到目标站。防护要靠 CSRF Token、SameSite 和校验来源。
  - question: dangerouslySetInnerHTML 要注意什么？
    answer: 它会把字符串直接当 HTML 插入，必须先消毒，不能拼接用户输入。能用文本节点就不要走这条接口。
---

XSS：攻击者让页面执行了不该执行的脚本，进而偷 Cookie、改页面、发请求。防护包括对输出做转义、谨慎插入 HTML、设置 CSP，以及给 Cookie 加 `HttpOnly`。

CSRF：用户已登录 A 站，又打开恶意页面，浏览器自动带上 A 站 Cookie 发出请求。防护包括：

- Cookie 设置 `SameSite`
- 关键请求校验 CSRF Token
- 检查 `Origin` / `Referer`
- 敏感操作不要只靠 GET

两者常一起出现，但本质不同：XSS 是脚本执行问题，CSRF 是身份被借用问题。CORS 限制的是读响应，不阻止简单请求发出去，所以不能单靠 CORS 防 CSRF。
