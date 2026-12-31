---
id: ts-tuple
title: 元组和数组类型有什么区别？
category: TypeScript
hot: true
difficulty: easy
tags:
  - 元组
  - 数组
question: 请说明元组类型的用途，以及它和普通数组类型的差别。
answerFocus: 元组固定长度和每个位置的类型，适合表示坐标、返回值对、useState 这种结构。普通数组只约束元素类型，不约束长度。
followUps:
  - question: 为什么 as const 能把数组收成元组？
    answer: as const 会把数组收成只读元组，并把元素收成字面量类型，长度和位置信息都会保留下来。
  - question: 可选元素和剩余元素怎么写？
    answer: 可选位置写成 [string, number?]，剩余元素写成 [string, ...number[]]，表示后面可以跟任意多个 number。
---

`string[]` 表示任意长度的字符串数组。`[string, number]` 是元组，第一个必须是 string，第二个必须是 number。

元组适合：

- 函数返回一对值
- React 的 `[state, setState]`
- 坐标、范围这种位置有固定含义的数据

如果只是“一串同类数据”，用数组更自然。需要按位置表达不同含义时，再用元组。
