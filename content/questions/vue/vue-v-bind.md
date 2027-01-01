---
id: vue-v-bind
title: v-bind 和插值表达式有什么区别？
category: Vue
hot: true
difficulty: easy
tags:
  - 模板
  - 基础
question: 请说明 Vue 模板里 {{ }} 和 v-bind 分别用在什么地方。
answerFocus: 插值用来把数据显示成文本。v-bind 用来把数据绑到属性上，比如 id、class、disabled。属性绑定不能靠双花括号直接写进标签属性。
followUps:
  - question: v-bind:href 可以缩写成什么？
    answer: 可以写成 :href。
  - question: class 绑定为什么常用对象或数组？
    answer: 因为经常要按条件开关多个类名，对象和数组比手写字符串拼接更清楚。
---

`{{ title }}` 适合出现在标签中间，作为文本。

`:disabled="loading"` 适合绑定属性。属性值是动态的，就该用绑定，而不是写死。

常见用途：

- 动态链接
- 动态 class 和 style
- 把 props 传给子组件

面试时顺手说出缩写 `:`，并提醒：绑定的是表达式结果，不是字符串拼接。
