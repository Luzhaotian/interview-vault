---
id: browser-storage
title: Cookie、localStorage、sessionStorage 有什么区别？
category: 浏览器与网络
difficulty: easy
tags:
  - 存储
  - Cookie
question: 请比较这三种浏览器存储的容量、生命周期和发送方式，并说明各自适用场景。
answerFocus: Cookie 会随请求发给服务器，适合会话标识；localStorage 持久保存在本地；sessionStorage 只在当前标签页会话内有效。敏感 token 更要考虑 XSS 和 CSRF 风险。
followUps:
  - question: 为什么说把 token 放 localStorage 要防 XSS？
    answer: localStorage 能被页面脚本读取。一旦发生 XSS，攻击者就能偷走 token 并冒充用户。
  - question: Cookie 的 HttpOnly 和 SameSite 分别解决什么？
    answer: HttpOnly 让脚本读不到 Cookie，降低 XSS 偷登录态的风险；SameSite 限制跨站请求带上 Cookie，降低 CSRF 风险。
---

- Cookie：容量小，可设置过期时间，默认会随同域请求发送。适合登录态，但要用 `HttpOnly`、`Secure`、`SameSite` 降低风险。
- `localStorage`：容量更大，除非手动清除否则一直在，不自动发给服务器。适合主题、草稿、本地进度。
- `sessionStorage`：用法类似 localStorage，但只对当前标签页有效，关掉就没了。

这个题库的练习进度就适合放本地存储，因为它不需要服务器同步。面试时不要只背容量数字，要讲清“会不会发给服务器”和“能活多久”。
