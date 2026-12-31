---
id: ts-union-intersection
title: 联合类型和交叉类型有什么区别？
category: TypeScript
hot: true
difficulty: easy
tags:
  - 联合类型
  - 交叉类型
question: 请说明 A | B 和 A & B 分别表示什么，访问属性和赋值时有何不同。
answerFocus: 联合类型表示值是其中一种，只能安全访问共有成员。交叉类型表示同时满足所有类型，成员会合并。给联合类型赋值时，值只要符合其中一个分支即可。
followUps:
  - question: 为什么联合类型不能直接访问独有属性？
    answer: 值可能是联合中的任意一个成员，编译器只能允许所有成员都具备的属性。要先收窄，才能访问某个分支的独有字段。
  - question: 交叉两个不兼容的原始类型会得到什么？
    answer: 会得到 never。比如 string & number 没有任何值能同时满足两边。
---

联合类型 `A | B` 表示“是 A 或是 B”。使用时只能直接访问两边都有的成员，访问独有成员前要先收窄，比如 `typeof`、`in` 或判别字段。

交叉类型 `A & B` 表示“同时是 A 和 B”，常用来合并对象类型：

```ts
type Named = { name: string }
type Aged = { age: number }
type Person = Named & Aged
```

赋值方向也不同：把值赋给 `A | B`，只要符合其中一个即可；赋给 `A & B`，必须同时满足两边。两个不兼容的原始类型交叉，比如 `string & number`，会得到 `never`。
