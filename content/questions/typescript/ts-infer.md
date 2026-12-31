---
id: ts-infer
title: infer 是做什么的？
category: TypeScript
hot: true
difficulty: hard
tags:
  - infer
  - 条件类型
question: 请解释条件类型中的 infer，并手写一个获取函数参数类型的工具类型。
answerFocus: infer 用在条件类型里声明待推断的类型变量，常用于从函数、Promise、数组中拆出内部类型。
followUps:
  - question: 分布式条件类型是什么？
    answer: 当条件类型的检查目标是裸类型参数，且该参数是联合类型时，会对每个成员分别计算再合并。这就是分发。
  - question: infer 能用在协变位置以外吗？
    answer: infer 主要出现在条件类型的 extends 子句里，用来从函数、元组、Promise 等结构中抽出类型。它不是任意位置都能声明的通用变量。
---

`infer` 只能出现在 `extends` 的条件判断中，表示“如果能匹配这个结构，就把其中一部分类型取出来”。

```ts
type MyParameters<T> = T extends (...args: infer P) => unknown ? P : never
type MyReturnType<T> = T extends (...args: never[]) => infer R ? R : never

type Params = MyParameters<(id: string, retry: boolean) => void>
// [id: string, retry: boolean]
```

如果条件类型左边是裸类型参数，遇到联合类型会自动分发，这就是分布式条件类型。面试里能讲清 `infer` 的匹配过程和一两个工具类型实现，通常就够了。
