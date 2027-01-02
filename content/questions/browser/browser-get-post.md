---
id: browser-get-post
title: GET 和 POST 有什么区别？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - HTTP
  - GET
  - POST
question: 请从语义、参数位置、缓存、幂等、安全和书签几个方面比较 GET 和 POST，并纠正“GET 不安全、POST 安全”这类说法。
answerFocus: GET 用来获取资源，参数通常在 URL 上，可被缓存和收藏，语义上应是安全且幂等的。POST 用来提交数据，参数通常在正文里，默认不按 GET 那样缓存。POST 并不自动加密，HTTP 下两者都是明文；真正的传输安全靠 HTTPS。GET 参数会出现在地址栏、历史和日志里，敏感信息不要放查询串。
followUps:
  - question: GET 请求一定没有 body 吗？
    answer: 规范没有绝对禁止，但很多服务器、代理和缓存不会按你期望处理 GET body。实际项目里获取资源仍把参数放 URL 或头里。
  - question: 什么是幂等？POST 幂等吗？
    answer: 幂等指同样请求做一次和做多次，对服务器资源的影响相同。GET、PUT、DELETE 通常按幂等设计。POST 常用来创建，重复提交可能产生多条记录，所以默认不视为幂等。
  - question: 为什么刷新页面时 POST 可能提示重新提交？
    answer: 浏览器知道重复 POST 可能再次提交表单。GET 刷新通常只是重新获取。提交成功后重定向到 GET 结果页，就是为了避免这个问题。
---

不要把差别说成“一个参数在 URL，一个在 body”就结束。更完整的比较是：

- 语义：GET 获取，POST 提交处理
- 参数：GET 多在查询串；POST 多在 body，也可以同时有查询串
- 缓存：GET 更容易被浏览器和 CDN 缓存
- 书签和历史：GET URL 会被留下
- 长度：URL 有长度限制，body 通常更能放大数据
- 幂等：GET 应幂等，POST 通常不幂等
- 安全：两者在 HTTP 下都明文；HTTPS 才保护传输

常见误区：

- POST 并不比 GET 更加密
- GET 也能改数据，只是违反语义，容易被预取、缓存、爬虫误伤
- 敏感信息放 GET，会进日志、Referer、浏览器历史

实际建议：

- 查询、筛选、详情用 GET
- 创建、提交、登录用 POST
- 登录密码绝不能放查询串
- 表单提交成功后用重定向，避免刷新重复 POST
