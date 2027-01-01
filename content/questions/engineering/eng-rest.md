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
question: 请用简单例子说明 REST 风格接口通常怎么设计。
answerFocus: REST 把业务看成资源，用 URL 表示资源，用 HTTP 方法表示动作。例如用 GET 读取题目，用 POST 创建记录。关键是路径、方法和状态码要一致、可预期。
followUps:
  - question: 为什么不把所有操作都做成 POST？
    answer: 全用 POST 也能跑，但缓存、语义和排查都会变差。方法和资源分开后，接口更好理解。
  - question: URL 里应该放动词还是名词？
    answer: 更常见的是名词表示资源，动作交给 HTTP 方法。例如 /questions/1，而不是 /getQuestion。
---

一个简单例子：

- `GET /questions` 列出题目
- `GET /questions/js-closure` 读取一道题
- `POST /progress` 提交练习结果

设计时注意：

- 路径表达资源
- 方法表达动作
- 成功失败用合适状态码
- 错误信息让调用方能处理

面试时不必争论是否“绝对 REST”，先讲清一致性和可预期。
