---
id: eng-json
title: JSON 是什么？前后端为什么常用它？
category: 全站工程化
difficulty: easy
tags:
  - JSON
  - 基础
question: 请说明 JSON 的基本结构和常见用途，以及前后端交换数据时有哪些容易踩的坑。
answerFocus: JSON 是跨语言的文本数据格式，用对象、数组、字符串、数字、布尔和 null 表达结构化数据。前后端常用它交换数据，因为人能读，机器也好解析。它只负责数据形状，不负责权限、校验和类型安全。数字精度、日期、undefined、键名引号和 Content-Type 都是常见坑。面试时要能讲清 JSON.parse 失败怎么处理，以及为什么不能把 JSON 文本直接当可信对象用。
followUps:
  - question: JSON 里能写注释吗？
    answer: 标准 JSON 不能写注释，也不能有尾逗号。配置文件如果需要注释，要用 JSONC、YAML 或额外约定，不能假设 JSON.parse 会忽略这些内容。面试里把带注释的配置直接当 JSON 解析，是常见错误。
  - question: 为什么接口返回了字符串，前端还要 JSON.parse？
    answer: 如果拿到的是 JSON 文本，就要先解析成对象。很多请求库在 Content-Type 为 application/json 时已经自动做了这一步。解析失败要当错误处理，不能把原始字符串继续当对象取字段。
  - question: JSON 数字有什么精度问题？
    answer: JSON 数字没有单独的整数类型，JavaScript 里超过 Number.MAX_SAFE_INTEGER 的整数会丢精度。后端如果把大整数 id 当 number 返回，前端可能对不上。这类字段更稳妥的做法是用字符串传递。
---

JSON 看起来像 JavaScript 对象字面量，但它是跨语言的数据格式，不是 JS 语法的完整子集。

常见规则：

- 键必须是双引号字符串
- 值可以是对象、数组、字符串、数字、布尔或 `null`
- 不能有函数、`undefined`、`NaN`、`Infinity`
- 不能写注释和尾逗号

前后端交换时，通常这样走：

```js
const res = await fetch('/api/questions/1', {
  headers: { Accept: 'application/json' },
})
if (!res.ok) throw new Error('request failed')
const data = await res.json()
```

`res.json()` 内部就是读文本再解析。失败时要捕获，并给用户可理解的错误，而不是让页面读 `undefined.title`。

容易踩的坑：

- 日期没有标准类型，通常约定 ISO 字符串
- `JSON.stringify` 会丢掉 `undefined` 和函数
- 循环引用会直接抛错
- 把用户输入拼进 JSON 文本，可能破坏结构
- 解析后仍要做字段校验，JSON 合法不等于业务合法

面试收束：JSON 是数据交换格式。会写对象不够，还要知道解析失败、精度、空值和校验这些工程细节。
