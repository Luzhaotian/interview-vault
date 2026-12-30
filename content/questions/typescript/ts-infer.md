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
  - 分布式条件类型是什么？
  - infer 能用在协变位置以外吗？
---

`infer` 只能出现在 `extends` 的条件判断中，表示“如果能匹配这个结构，就把其中一部分类型取出来”。

```ts
type MyParameters<T> = T extends (...args: infer P) => unknown ? P : never
type MyReturnType<T> = T extends (...args: never[]) => infer R ? R : never

type Params = MyParameters<(id: string, retry: boolean) => void>
// [id: string, retry: boolean]
```

如果条件类型左边是裸类型参数，遇到联合类型会自动分发，这就是分布式条件类型。面试里能讲清 `infer` 的匹配过程和一两个工具类型实现，通常就够了。
