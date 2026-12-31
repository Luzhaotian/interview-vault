---
id: browser-get-post
title: GET 和 POST 有什么区别？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - GET
  - POST
  - HTTP
question: 请从语义、参数位置、缓存和幂等性说明 GET 与 POST 的差别。
answerFocus: GET 用来获取资源，参数通常在 URL 上，可缓存，也更强调幂等。POST 用来提交数据，参数通常在请求体里，默认不按 GET 那样缓存。安全不能只靠“改成 POST”。
followUps:
  - question: GET 请求为什么不适合放密码？
    answer: 参数会出现在 URL、历史记录、日志和 Referer 里，容易泄露。
  - question: POST 一定比 GET 安全吗？
    answer: 不是。HTTPS 才保护传输过程。POST 只是语义和参数位置不同，明文 HTTP 下一样能被看到。
---

HTTP 方法首先是语义：

- `GET`：读取资源，同样的请求做多次，结果应保持一致
- `POST`：提交数据，常常会创建或触发服务端变化

常见差别还有：

- GET 参数暴露在 URL，长度也更容易受限制
- GET 更容易被缓存
- 表单刷新时，POST 可能提示重复提交

面试时不要只背“GET 参数在地址栏，POST 在 body”，还要补上语义、缓存和安全边界。
