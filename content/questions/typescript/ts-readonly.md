---
id: ts-readonly
title: readonly 有什么用？
category: TypeScript
hot: true
difficulty: easy
tags:
  - readonly
  - 基础
question: 请说明 readonly 在属性和数组上的作用，以及它能防住什么、防不住什么。
answerFocus: readonly 防止重新赋值或通过该引用修改。它是编译期约束，主要避免意外改数据。深层对象如果只读了第一层，里面的属性仍可能被改。
followUps:
  - question: readonly 数组还能 push 吗？
    answer: 不能通过这个只读引用 push。需要修改时应使用普通数组，或先复制。
  - question: readonly 能代替 Object.freeze 吗？
    answer: 不能完全代替。readonly 编译后会消失，运行时仍要靠冻结或不可变写法。
---

`readonly` 适合这些地方：

- 配置对象不该被改
- 函数参数只读取，不修改
- 对外暴露的数据只允许看

它让“这里不该改”变成编译错误，比口头约定更可靠。但它不是运行时安全机制。接口返回的数据如果进了 JS 调用方，仍然可能被改。
