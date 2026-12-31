---
id: eng-render-modes
title: CSR、SSR、SSG 怎么选？
category: 前端工程化
hot: true
difficulty: medium
tags:
  - SSR
  - SSG
  - 渲染
question: 请比较客户端渲染、服务端渲染和静态生成的差异，以及各自适合什么业务。
answerFocus: CSR 首屏依赖 JS，交互灵活。SSR 每次请求在服务端出 HTML，利于首屏和 SEO。SSG 在构建期生成页面，适合内容稳定、可缓存的站点。很多项目会按路由混用。
followUps:
  - question: SSR 一定比 CSR 更快吗？
    answer: 不一定。SSR 往往更快看到首屏内容，但服务器压力、数据请求和后续水合都可能成为瓶颈。交互复杂的后台页有时 CSR 更合适。
  - question: 水合失败通常是什么原因？
    answer: 服务端 HTML 和客户端首次渲染结果不一致最常见，比如用了随机数、时间、仅浏览器才有的 API，或非法 HTML 被浏览器改写。
---

三种方式的差别在“HTML 什么时候生成”：

- CSR：浏览器下载 JS 后渲染。开发简单，适合强交互后台；首屏和 SEO 通常更弱。
- SSR：每次请求由服务器生成 HTML，再在浏览器水合。适合要快看到内容、又依赖最新数据的页面。
- SSG：构建时生成静态 HTML，适合文档、营销页、内容不频繁变的站点。

选择时看三点：内容是否因人而异、更新有多频繁、首屏和 SEO 有多重要。后台系统常用 CSR；商品详情可能 SSR；博客常用 SSG。同一站点也可以首页 SSG、搜索页 SSR、工作台 CSR。

SSR 的首字节不一定更快，服务器慢或数据请求串行时，反而会拖累。上了 SSR，还要处理水合不一致和缓存策略。
