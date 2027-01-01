---
id: java-string
title: 为什么 String 是不可变的？
category: Java
hot: true
difficulty: easy
tags:
  - String
  - 基础
question: 请说明 String 不可变的含义、这样设计的好处，以及频繁拼接时该怎么做。
answerFocus: String 对象创建后内容不能改。任何“修改”都会得到新对象。不可变让字符串可以安全共享、适合做缓存键，也更利于常量池。频繁拼接应使用 StringBuilder。
followUps:
  - question: String s = "a"; s = s + "b"; 原来的对象变了吗？
    answer: 没有。`s` 指向了新的字符串对象，原来的 `"a"` 还在，只是变量改了指向。
  - question: 字符串常量池解决什么问题？
    answer: 相同字面量可以复用，减少重复对象。它利用的正是字符串不可变、内容不会被改掉这一点。
---

`String` 内部保存字符内容，创建后不能再改这些内容。调用 `concat`、`substring` 或 `+`，得到的是新字符串。

这样设计的好处：

- 可以安全地在多处共享
- 适合作为 HashMap 的键
- 字符串常量池可以复用字面量
- 安全性更好，例如作为类名、网络地址时不容易被中途改掉

如果循环里反复 `+` 拼接，会产生很多临时对象。这种情况用 `StringBuilder`。多线程且确实要共享同一个拼接器时，再考虑 `StringBuffer`。
