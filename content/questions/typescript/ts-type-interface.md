---
id: ts-type-interface
title: type 和 interface 有什么区别？
category: TypeScript
hot: true
difficulty: easy
tags:
  - type
  - interface
question: type 和 interface 分别适合什么场景？它们在扩展和合并上有什么不同？
answerFocus: interface 可以声明合并，更适合描述对象形状和对外 API；type 能表达联合、交叉、映射等更灵活的类型运算。日常对象类型两者都能用，团队统一即可。
followUps:
  - 什么是声明合并？
  - 为什么联合类型通常用 type？
---

相同点：都能描述对象结构，也都能被 `extends` 或交叉类型扩展。

不同点：

- `interface` 可以同名重复声明并自动合并，适合给第三方库补类型
- `type` 不能合并，但可以写联合类型、元组、条件类型、映射类型
- 报错信息和扩展写法略有差别，但对业务代码通常不是决定因素

面试建议：对象模型和公共接口优先 `interface`；需要组合、变换类型时用 `type`。不要把选择说成绝对优劣。
