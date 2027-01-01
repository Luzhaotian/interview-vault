---
id: js-data-types
title: JavaScript 有哪些数据类型？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 类型
  - 基础
question: 请说明 JavaScript 的基本类型和引用类型，以及怎么判断它们。
answerFocus: 基本类型包括 undefined、null、boolean、number、bigint、string、symbol。对象、数组、函数属于引用类型。判断时不要只靠 typeof，null 和数组都需要额外判断。
followUps:
  - question: typeof null 为什么是 object？
    answer: 这是历史遗留行为。判断 null 应直接写 value === null。
  - question: 数组为什么 typeof 也是 object？
    answer: 数组是对象的一种。判断数组应使用 Array.isArray。
---

基本类型按值访问，赋值时复制的是值本身。引用类型按引用访问，赋值时复制的是指向。

常见判断：

- `typeof` 能区分大部分基本类型
- `null` 要用 `=== null`
- 数组用 `Array.isArray`

面试时先列类型，再讲判断陷阱，最后补一句：不要用 `typeof` 判断数组。
