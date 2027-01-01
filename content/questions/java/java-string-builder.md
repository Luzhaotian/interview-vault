---
id: java-string-builder
title: String、StringBuilder、StringBuffer 怎么选？
category: Java
hot: true
difficulty: easy
tags:
  - String
  - StringBuilder
  - 基础
question: 请比较 String、StringBuilder、StringBuffer 的可变性和线程安全，并说明常见使用场景。
answerFocus: String 不可变，适合少量固定文本。StringBuilder 可变且性能更好，适合单线程频繁拼接。StringBuffer 也可变，方法带同步，适合需要线程安全的拼接。大多数业务拼接用 StringBuilder 即可。
followUps:
  - question: 为什么说循环里用 String 拼接效率差？
    answer: 每次拼接都可能产生新字符串对象，循环次数一多，临时对象会明显增加。
  - question: 现在还需要优先使用 StringBuffer 吗？
    answer: 多数单线程拼接不需要。只有多个线程同时改同一个拼接器时，才需要同步版本或其他并发方案。
---

三者差别主要在两点：能不能改，安不安全。

- `String`：不可变，改内容就换新对象
- `StringBuilder`：可变，不同步，单线程拼接常用
- `StringBuffer`：可变，方法同步，线程安全但通常更慢

选择建议：

- 少量拼接、做常量或当键：`String`
- 循环、动态组装 SQL 或报文：`StringBuilder`
- 确认有共享并发修改：再考虑 `StringBuffer`

面试时不要只背“一个可变一个不可变”，把使用场景说出来更完整。
