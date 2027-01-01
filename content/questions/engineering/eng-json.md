---
id: eng-json
title: JSON 是什么？前后端为什么常用它？
category: 全站工程化
hot: true
difficulty: easy
tags:
  - JSON
  - 基础
question: 请说明 JSON 的基本结构和常见用途。
answerFocus: JSON 是一种文本数据格式，用对象、数组、字符串、数字、布尔和 null 表达结构化数据。前后端常用它交换数据，因为人能读，机器也好解析。
followUps:
  - question: JSON 里能写注释吗？
    answer: 标准 JSON 不能写注释。配置文件如果需要注释，要用别的格式或额外约定。
  - question: 为什么接口返回了字符串，前端还要 JSON.parse？
    answer: 如果拿到的是 JSON 文本，就要先解析成对象。很多请求库已经自动做了这一步。
---

JSON 看起来像 JavaScript 对象，但它是跨语言的数据格式。

常见规则：

- 键必须是双引号字符串
- 值可以是对象、数组或基本类型
- 不能有函数和 undefined

前端发给后端、后端返回列表，都很常用 JSON。面试时提醒：它只负责数据形状，不负责权限和校验。
