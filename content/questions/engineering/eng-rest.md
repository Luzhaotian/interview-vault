---
id: eng-rest
title: 什么是 REST 接口？
category: 全站工程化
hot: true
difficulty: easy
tags:
  - REST
  - API
  - 基础
question: 请用例子说明 REST 风格接口通常怎么设计，以及状态码、幂等和版本该怎么约定。
answerFocus: REST 把业务看成资源，用 URL 表示资源，用 HTTP 方法表示动作。例如用 GET 读取题目，用 POST 创建记录，用 PATCH 做部分更新。路径更常见名词而不是动词，状态码要能区分成功、参数错误、未登录、无权限和不存在。GET、PUT、DELETE 通常应幂等，POST 创建不一定幂等，必要时要加幂等键。面试时要能讲清 REST 不是“返回 JSON 就算”，以及分页、过滤和错误体为什么也属于接口设计。
followUps:
  - question: 为什么不把所有操作都做成 POST？
    answer: 全用 POST 也能跑，但缓存、语义和排查都会变差。方法和资源分开后，接口更好理解，网关和监控也能按方法统计。有副作用的动作更应该用明确方法和权限，而不是藏在一个万能 POST 里。
  - question: URL 里应该放动词还是名词？
    answer: 更常见的是名词表示资源，动作交给 HTTP 方法。例如 /questions/1，而不是 /getQuestion。少数动作型接口可以用动词，但不要让整套 API 都变成远程过程调用的随意命名。
  - question: PUT 和 PATCH 有什么差别？
    answer: PUT 通常表示按提交内容整体替换资源，重复提交结果应一致。PATCH 表示部分更新，只改传来的字段。实际项目要在文档里写清语义，不要两个方法混用同一套“随便改几个字段”的实现。
---

一个简单例子：

- `GET /questions`：列出题目
- `GET /questions/12`：读取某一题
- `POST /questions`：创建题目
- `PATCH /questions/12`：更新部分字段
- `DELETE /questions/12`：删除题目

常见状态码：

- `200` 成功返回
- `201` 创建成功
- `204` 成功但无响应体
- `400` 参数不合法
- `401` 未登录
- `403` 已登录但无权限
- `404` 资源不存在
- `409` 冲突
- `429` 限流
- `500` 服务端错误

错误体也要稳定，例如 `{ "code": "QUESTION_NOT_FOUND", "requestId": "..." }`。前端和 Agent 都应按 code 分支，而不是解析一段随时会改的中文。

设计时还要约定：

- 分页用 `page/pageSize` 或 cursor
- 过滤条件放查询参数
- 时间用统一时区和格式
- 变更接口要考虑版本，避免静默改语义

面试收束：REST 的重点是资源和语义一致。能把路径、方法、状态码、幂等和错误体讲清楚，就比只说“前后端用 JSON 通信”更接近真实接口设计。
