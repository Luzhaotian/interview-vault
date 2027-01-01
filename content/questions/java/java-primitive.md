---
id: java-primitive
title: 基本类型和包装类型有什么区别？
category: Java
hot: true
difficulty: easy
tags:
  - 包装类型
  - 基础
question: 请说明 Java 基本类型和包装类型的差异，以及自动装箱拆箱要注意什么。
answerFocus: 基本类型直接存值，不能为 null。包装类型是对象，可以为 null，也能放进泛型集合。自动装箱拆箱方便书写，但频繁装箱有开销，包装类型比较内容时要用 equals，还要小心 null 拆箱。
followUps:
  - question: Integer 用 == 比较靠谱吗？
    answer: 不靠谱。缓存范围内的小整数可能碰巧相等，超出范围后 == 比较的是对象引用。内容比较用 equals。
  - question: 为什么 List 里不能直接放 int？
    answer: 泛型参数必须是引用类型。集合里要放整数时，实际放入的是 Integer。
---

Java 有 8 种基本类型，比如 `int`、`long`、`boolean`。对应的包装类型是 `Integer`、`Long`、`Boolean` 等。

差别：

- 基本类型不是对象，默认值是 0 或 false
- 包装类型是对象，可以为 `null`
- 集合和泛型使用包装类型

自动装箱就是把 `int` 变成 `Integer`，拆箱则反过来。方便，但要注意：

- `null` 的包装类型拆箱会空指针
- 包装类型比较内容用 `equals`
- 循环里大量装箱会增加开销

面试时把“集合里为什么是 Integer”和“== 比较陷阱”讲出来，就比较完整。
