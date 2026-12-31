---
id: eng-deploy-history
title: 前端项目部署到服务器要注意什么？
category: 全站工程化
hot: true
difficulty: medium
tags:
  - 部署
  - history
  - Nginx
question: 请说明单页应用部署时，静态资源和前端路由分别要注意什么。
answerFocus: 构建产物要放到正确的公共路径，带 hash 的静态资源可以长缓存，HTML 不能长期强缓存。history 路由需要服务器把未知路径回退到 index.html。
followUps:
  - question: 为什么刷新子路由会 404？
    answer: 浏览器会向服务器请求这个真实路径。服务器如果没有对应文件，又没有回退到 index.html，就会直接 404。
  - question: 为什么 index.html 不能配很长的强缓存？
    answer: 它负责指向最新的 JS/CSS。HTML 一直用旧缓存时，用户可能迟迟拿不到新版本。
---

单页应用部署时，至少要处理三件事：

1. 静态资源路径要和 `base` 配置一致
2. 带内容 hash 的 JS/CSS 可以长期缓存
3. `index.html` 保持短缓存或协商缓存

如果用了 history 路由，Nginx 一类服务器还要加回退：找不到文件时返回 `index.html`，再由前端路由接管。

另外要确认接口代理、HTTPS 和缓存头，否则本地正常、线上白屏的情况很常见。
