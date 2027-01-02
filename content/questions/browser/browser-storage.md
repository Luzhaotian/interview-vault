---
id: browser-storage
title: Cookie、localStorage、sessionStorage 有什么区别？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - Cookie
  - 存储
question: 请比较 Cookie、localStorage、sessionStorage 的容量、生命周期、是否随请求发送，以及各自适合存什么。
answerFocus: Cookie 容量小，通常几 KB，会按域和路径自动随请求发送，可设过期时间和 HttpOnly、Secure、SameSite。localStorage 容量更大，持久保存，只在浏览器端读写，同源页面共享。sessionStorage 也只在端上，但只对当前标签页会话有效，关掉标签通常就没了。登录态更适合 HttpOnly Cookie，不要把敏感 token 长期放在 localStorage。
followUps:
  - question: 为什么 token 不建议长期放 localStorage？
    answer: localStorage 能被页面脚本读取。一旦发生 XSS，token 容易被偷走。HttpOnly Cookie 脚本读不到，但仍要防 CSRF。具体方案要结合 XSS 和 CSRF 一起看。
  - question: sessionStorage 在新开标签页时还在吗？
    answer: 通常不在。它按标签页隔离。从页面里 target=_blank 打开的新页，有的浏览器会复制一份，但不能把它当成跨页共享存储。
  - question: Cookie 的 Domain 和 Path 有什么用？
    answer: 它们决定哪些请求会带上这个 Cookie。Domain 可设成父域让子域共享，Path 限制路径。设置不当会造成该带的不带，或不该共享的被共享。
---

三种存储的差别：

| 维度           | Cookie                     | localStorage     | sessionStorage |
| -------------- | -------------------------- | ---------------- | -------------- |
| 容量           | 约 4KB                     | 通常数 MB        | 通常数 MB      |
| 生命周期       | 可设过期，不设则多为会话级 | 持久，除非手动清 | 当前标签页会话 |
| 是否随请求发送 | 会                         | 不会             | 不会           |
| 作用域         | 域和路径                   | 同源             | 同源且同标签页 |
| 脚本可读       | 非 HttpOnly 可读           | 可读             | 可读           |

适合：

- Cookie：会话标识、需要随请求自动带上的少量状态
- localStorage：主题、草稿、不敏感的本地偏好
- sessionStorage：单次流程中的临时表单、当前页筛选条件

Cookie 关键属性：

- `HttpOnly`：禁止 JS 读取
- `Secure`：只在 HTTPS 发送
- `SameSite`：限制跨站携带，降低 CSRF
- `Expires` / `Max-Age`：过期时间

注意：

- 存储满了会抛错，写入前要考虑失败
- 隐私模式和用户清理会丢数据
- 不要把大 JSON、密钥、完整用户资料无脑塞进本地存储
- 跨标签同步可用 `storage` 事件，但 `sessionStorage` 不会这样共享
