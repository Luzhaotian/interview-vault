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
  - question: DeepReadonly 和它有什么相似之处？
    answer: 两者都是递归映射：DeepPartial 把每层属性变成可选，DeepReadonly 把每层属性变成只读。实现上都要处理对象、数组和终止条件。
  - question: 遇到联合类型时要注意什么？
    answer: 递归工具类型碰到联合时可能被分发，结果变成每个成员各自变换后再联合。若要保持整体结构，需要先避免分发。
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
