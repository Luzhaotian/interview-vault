---
id: ts-pick-omit
title: Pick、Omit、Record 怎么用？
category: TypeScript
hot: true
difficulty: easy
tags:
  - Pick
  - Omit
  - Record
question: 请说明 Pick、Omit、Record 分别解决什么问题。
answerFocus: Pick 从已有类型里挑出部分属性，Omit 去掉部分属性，Record 用一组键快速构造对象类型。它们都是在复用类型，而不是重新手写一遍。
followUps:
  - question: Omit 和 Exclude 有什么不同？
    answer: Omit 作用在对象类型的属性上；Exclude 作用在联合类型成员上。一个删字段，一个删联合成员。
  - question: Record<string, User> 有什么注意点？
    answer: 它表示任意字符串键都对应 User。读取时编译器会认为一定有值，运行时却可能是 undefined。
---

这三个工具类型都很常用：

```ts
type UserPreview = Pick<User, 'id' | 'name'>
type UserWithoutPassword = Omit<User, 'password'>
type UserMap = Record<string, User>
```

`Pick` 适合做展示模型，`Omit` 适合去掉敏感字段或创建时不需要的字段，`Record` 适合字典和映射表。

它们的价值是：源类型一改，派生类型跟着变，减少手写重复结构。
