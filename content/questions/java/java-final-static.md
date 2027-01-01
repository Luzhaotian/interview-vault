---
id: java-final-static
title: final 和 static 分别做什么？
category: Java
hot: true
difficulty: easy
tags:
  - final
  - static
  - 基础
question: 请说明 final 和 static 用在变量、方法、类上分别意味着什么。
answerFocus: final 表示不能再改：变量不能重新赋值，方法不能被重写，类不能被继承。static 表示属于类本身，而不是某个对象。两者可以组合，比如静态常量。
followUps:
  - question: final 修饰引用变量后，对象内容还能改吗？
    answer: 能。final 锁的是引用不能再指向别的对象，对象内部字段仍可能被修改。
  - question: 静态方法为什么不能直接访问实例字段？
    answer: 因为静态方法属于类，调用时不一定存在当前对象。实例字段必须通过具体对象访问。
---

`final` 的常见用法：

- 变量：只能赋值一次
- 方法：子类不能重写
- 类：不能被继承，例如 `String`

`static` 的常见用法：

- 静态变量：整个类共享一份
- 静态方法：通过类名调用，不依赖具体对象
- 静态代码块：类加载时执行一次

组合例子：`public static final int MAX = 100;` 表示这是类级别的常量。

面试时把“final 管能不能改，static 管属不属于对象”分开讲。
