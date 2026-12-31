---
id: ts-mapped
title: 映射类型是什么？
category: TypeScript
difficulty: medium
tags:
  - 映射类型
  - 工具类型
question: 请说明映射类型的写法，以及 Partial、Readonly 这类工具类型和它的关系。
answerFocus: 映射类型按已有键生成新对象类型，可以批量改成可选、只读或换成新的值类型。Partial、Required、Readonly、Pick 都可以看成映射类型的封装。
followUps:
  - question: 怎么在映射时去掉 readonly 或可选标记？
    answer: 用 -readonly 和 -? 修饰符。例如 { -readonly [K in keyof T]-?: T[K] } 会得到可写且必填的版本。
  - question: key remapping 能做什么？
    answer: 通过 as 子句重命名或过滤键，比如只保留字符串键、给键加前缀，或把某些键映射成 never 从而删掉。
---

映射类型的核心是遍历键：

```ts
type Optional<T> = {
  [K in keyof T]?: T[K]
}
```

这就是 `Partial<T>` 的思路。`Readonly<T>` 则是给每个属性加上 `readonly`。

还可以改值类型：

```ts
type Flags<T> = {
  [K in keyof T]: boolean
}
```

进阶写法可以用 `as` 重映射键名，比如把 `name` 变成 `getName`。面试时先把 `keyof` + `in` 讲清楚，再说明工具类型大多是这些模式的标准库版本。
