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
question: 请比较 String、StringBuilder、StringBuffer 的可变性、线程安全和扩容方式，并说明循环拼接、编译器优化和共享场景下怎么选。
answerFocus: String 不可变，每次修改都产生新对象。StringBuilder 可变、方法不同步，单线程频繁拼接用它。StringBuffer 也可变，方法带 synchronized，适合确实被多线程共享修改的少数场景。StringBuilder 和 StringBuffer 底层都是可扩容数组，默认容量 16，不够时大约按 2 倍加 2 扩容。循环里用 String 做 + 会反复创建中间对象；少量拼接编译器可能优化成 StringBuilder，但循环里不要依赖这种优化。
followUps:
  - question: 为什么说循环里用 String 拼接效率差？
    answer:
      每次拼接都可能产生新字符串，并把前面的内容再拷一遍，循环次数一多，临时对象和拷贝成本都会上去。
      StringBuilder 在同一块缓冲区里追加，最后再 toString，中间对象少得多。
  - question: 现在还需要优先使用 StringBuffer 吗？
    answer:
      多数业务拼接发生在单线程方法里，用 StringBuilder 即可。StringBuffer 的同步有开销，而且方法级同步并不能自动保护你自己的复合逻辑。
      只有多个线程真的同时改同一个拼接器时，才考虑 StringBuffer，或者更好的做法是每个线程自己拼，最后再汇总。
  - question: StringBuilder 扩容时会发生什么？
    answer: 容量不够时会分配更大的数组并复制旧内容。可以在能预估长度时构造时指定容量，减少扩容拷贝。
      toString 会再生成一个新的 String 对象，这一步本身就会复制字符。
---

三者先按两点区分：能不能改，方法是否同步。

- `String`：不可变
- `StringBuilder`：可变，不同步，单线程首选
- `StringBuffer`：可变，方法 `synchronized`

```java
StringBuilder sb = new StringBuilder(64);
for (String part : parts) {
    sb.append(part);
}
String result = sb.toString();
```

`StringBuilder` 默认容量 16。`append` 时如果 `count + len` 超过当前容量，就扩容。HotSpot 里常见策略是 `newCapacity = old * 2 + 2`，再和所需最小容量取较大值。

选择建议：

- 常量、少量固定文本、当 Map 键：`String`
- 循环、动态组装 SQL、日志、报文：`StringBuilder`
- 确认同一个拼接器被多线程同时修改：再考虑 `StringBuffer`，或改成线程封闭

编译器优化要注意边界：`a + b + c` 这种表达式，javac 常常会改写成一次 `StringBuilder`。但下面这种循环，每次迭代仍可能新建拼接过程：

```java
String s = "";
for (int i = 0; i < n; i++) {
    s += i;
}
```

面试收束：可变性和同步分开讲。业务代码里默认 StringBuilder，不要无脑上 StringBuffer，也不要在循环里用 String 累加。
