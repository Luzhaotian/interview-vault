---
id: browser-xss-csrf
title: XSS 和 CSRF 有什么区别？怎么防？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - XSS
  - CSRF
  - 安全
question: 请分别说明 XSS 和 CSRF 的攻击方式、危害和防护手段，并解释为什么只靠 CORS 不够。
answerFocus: XSS 是把恶意脚本注入页面，脚本能读 Cookie、改 DOM、代用户发请求。防护核心是按上下文转义、避免不可信 HTML、CSP、HttpOnly Cookie。CSRF 是借用用户已登录身份，让浏览器自动带 Cookie 发出伪造请求。防护靠 SameSite Cookie、CSRF Token、校验 Origin/Referer，关键操作用非简单请求或二次确认。CORS 限制的是读响应，挡不住请求发出。
followUps:
  - question: HttpOnly Cookie 能防 XSS 吗？
    answer: 它能降低脚本直接读走 Cookie 的风险，但不能阻止 XSS 脚本以用户身份发请求、改页面、偷页面上的数据。XSS 仍要从输入输出和 CSP 上防。
  - question: SameSite Cookie 能完全防住 CSRF 吗？
    answer: 不能完全。SameSite=Lax 能挡住大部分跨站 POST，但部分顶级导航和旧浏览器仍有缺口。关键接口仍应校验 Token 或 Origin。
  - question: 存储型和反射型 XSS 有什么差别？
    answer: 反射型通常藏在链接参数里，要点开才会触发。存储型会进数据库或评论区，别人打开页面就会中招，危害更大。还有 DOM 型，问题出在前端把不可信数据写进危险 API。
---

两者都和浏览器安全有关，但攻击路径不同。

XSS：攻击者让受害者页面执行了恶意脚本。

- 存储型：恶意内容被存起来，别人访问就执行
- 反射型：恶意内容在 URL 或表单里，服务器原样回显
- DOM 型：前端用 `innerHTML`、`document.write`、`eval` 处理了不可信数据

危害：偷非 HttpOnly 的 Cookie 和本地存储、改页面钓鱼、以用户身份调接口。

防护：

- 按上下文转义：HTML、属性、JS、URL 规则不同
- 默认用 `textContent`，必须渲染富文本时做白名单消毒
- CSP 限制脚本来源和内联脚本
- Cookie 加 `HttpOnly`、`Secure`、合适的 `SameSite`
- 不要把 token 明文塞进可被脚本读取的位置，除非有完整 XSS 防护

CSRF：用户已登录 A 站，又打开恶意页。恶意页让浏览器向 A 站发请求，浏览器自动带上 A 站 Cookie。

防护：

- Cookie 设置 `SameSite=Lax` 或 `Strict`
- 服务端校验 CSRF Token
- 校验 `Origin` / `Referer`
- 关键操作用自定义头或 JSON，迫使浏览器走预检；但仍不能替代 Token
- 改状态不要用 GET

CORS 和这两者的关系：

- CORS 不防 XSS，脚本一旦跑起来，同源请求不受 CORS 限制
- CORS 不防 CSRF，因为请求可以发出，只是恶意页读不到响应；很多 CSRF 并不需要读响应
