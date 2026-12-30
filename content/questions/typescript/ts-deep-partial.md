---
id: ts-deep-partial
title: 如何实现 DeepPartial？
category: TypeScript
difficulty: hard
tags:
  - 工具类型
  - 递归
  - 映射类型
question: 请手写一个 DeepPartial，把对象及其嵌套对象的属性都变成可选，并说明数组和函数要怎么处理。
answerFocus: 用映射类型把当前层属性变成可选，再对属性值递归。数组要映射到元素类型，函数和原始类型直接返回，避免把函数也拆开。
followUps:
  - DeepReadonly 和它有什么相似之处？
  - 遇到联合类型时要注意什么？
---

`Partial<T>` 只处理第一层。`DeepPartial<T>` 需要递归：

```ts
type DeepPartial<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends Array<infer U>
    ? Array<DeepPartial<U>>
    : T extends object
      ? { [K in keyof T]?: DeepPartial<T[K]> }
      : T
```

要点：

- 函数保持原样，否则参数和返回值会被错误改写
- 数组递归到元素，而不是把数组当成普通对象
- 原始类型直接返回

如果 `T` 是联合类型，条件类型会分发，每个分支各自变成 DeepPartial。面试时先写出对象递归，再补上数组和函数的边界。
