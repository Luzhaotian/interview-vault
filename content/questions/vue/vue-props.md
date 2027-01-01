---
id: vue-props
title: Vue 里 props 是什么？
category: Vue
hot: true
difficulty: easy
tags:
  - props
  - 组件
  - 基础
question: 请说明 Vue 组件为什么要用 props，以及子组件能不能直接修改 props。
answerFocus: props 是父组件传给子组件的输入。子组件应读取 props，不应直接改它。需要变化时，通过事件通知父组件更新后再传下来。
followUps:
  - question: 为什么不建议在子组件里直接改 props？
    answer: 数据来源会变乱，父组件也不知道值被谁改过。单向数据流要求修改发生在持有这份数据的地方。
  - question: props 可以传函数或对象吗？
    answer: 可以。对象和数组仍是引用传递，子组件改内部字段时，父组件的数据也可能一起变，这一点要特别小心。
---

可以把 props 理解成组件的参数。父组件决定传入题目、开关、列表，子组件按这些输入渲染。

基本约定：

- 父组件通过属性把数据传下来
- 子组件声明自己接收哪些 props
- 子组件不要直接给 props 重新赋值
- 需要改数据时，用事件把新值传回父组件

如果只是根据 props 算出展示文案，用 computed 更合适，不必再存一份本地状态。

面试时先讲“输入从哪来”，再讲“为什么不能随便改”，最后补一句对象 props 仍可能被间接改到。
