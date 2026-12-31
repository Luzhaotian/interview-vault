---
id: ts-conditional
title: 条件类型是什么？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 条件类型
  - 分布式
question: 请解释 T extends U ? X : Y 的含义，以及裸类型参数遇到联合类型时为什么会分发。
answerFocus: 条件类型按类型关系在两个分支里选一个。当检查的是裸类型参数且传入联合类型时，会对每个成员分别判断再合并结果，这就是分布式条件类型。用元组包一层可以关掉分发。
followUps:
  - question: Exclude 和 Extract 是怎么用条件类型实现的？
    answer: Exclude<T, U> 是 T extends U ? never : T；Extract<T, U> 是 T extends U ? T : never。联合类型会分发，从而滤掉或留下成员。
  - question: 怎样避免联合类型被自动分发？
    answer: 把检查的两边都包进元组，比如 [T] extends [U]。这样条件类型会把整个联合当成一个整体。
---

条件类型的写法是 `T extends U ? X : Y`：如果 `T` 能赋值给 `U`，结果是 `X`，否则是 `Y`。它常用来从类型里筛成员、改返回值，或配合 `infer` 取出内部类型。

当 `T` 是裸类型参数，并且传入联合类型时，条件类型会分发：

```ts
type ToArray<T> = T extends unknown ? T[] : never
type Result = ToArray<string | number> // string[] | number[]
```

如果写成 `[T] extends [unknown]`，就会把整个联合类型当作一个整体判断。`Exclude<T, U>`、`Extract<T, U>`、`NonNullable<T>` 都建立在分发之上。
