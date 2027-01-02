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
answerFocus: 构建产物要放到正确的公共路径，带 hash 的静态资源可以长缓存，HTML 不能长期强缓存。history 路由需要服务器把未知路径回退到 index.html，否则刷新子路由会 404。部署前要确认资源都已上传，再切换入口，避免新 HTML 指向还不存在的文件。还要配好 HTTPS、压缩和基本安全头。面试时要能讲清 hash 路由为什么不容易 404，以及公共路径配错时页面为什么白屏。
followUps:
  - question: 为什么刷新子路由会 404？
    answer: 浏览器会向服务器请求这个真实路径。服务器如果没有对应文件，又没有回退到 index.html，就会直接 404。前端路由只在页面已经加载后的客户端跳转里生效。
  - question: 为什么 index.html 不能配很长的强缓存？
    answer: 它负责指向最新的 JS/CSS。HTML 一直用旧缓存时，用户可能迟迟拿不到新版本，还可能去请求已经被删掉的旧资源。
  - question: 公共路径配错会出现什么现象？
    answer: 页面能打开 HTML，但 JS/CSS 请求到错误路径，结果白屏或样式全丢。部署到子目录时尤其常见，构建时的 base 和服务器路径必须一致。
---

单页应用部署时，至少要处理三件事：

1. 把 `dist` 放到正确目录，并保证 `base` 路径正确
2. 静态资源长缓存，HTML 短缓存或协商缓存
3. history 模式把未知前端路由回退到 `index.html`

Nginx 示意：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}

location /assets/ {
  add_header Cache-Control "public, max-age=31536000, immutable";
}
```

注意不要把接口路径也回退到 `index.html`。`/api` 应反代到后端，否则前端会拿到一份 HTML，JSON 解析失败。

发版顺序建议：

1. 先上传新的 hash 资源
2. 再替换 `index.html`
3. 旧资源保留一段时间，照顾还没刷新的用户

另外还要确认：

- HTTPS 已开启，Cookie 的 Secure 才能正常工作
- gzip 或 brotli 已开
- Source Map 没有被公开到站点目录
- 健康检查或至少能访问首页

面试收束：SPA 部署的关键是路由回退和缓存分层。资源可以久缓存，入口必须能及时更新，刷新子路由必须回到前端应用。
