---
id: java-string
title: 为什么 String 是不可变的？
category: Java
hot: true
difficulty: medium
tags:
  - String
  - 不可变
  - 基础
question: 请说明 String 不可变的含义和实现方式，这样设计的好处，以及它和常量池、HashMap 键、线程安全的关系。
answerFocus: String 内部用 private final 数组保存字符，JDK 9 之后是 byte 数组加编码标记。对象创建后内容不能改，任何“修改”都会得到新对象。不可变让字符串可以安全共享、适合做 HashMap 键和常量池复用，也让哈希值可以缓存。String 被声明为 final，是为了防止子类破坏不可变约定。频繁拼接不要在循环里用 +，应改用 StringBuilder。
followUps:
  - question: String s = "a"; s = s + "b"; 原来的对象变了吗？
    answer: 没有。s 指向了新的字符串对象，原来的 "a" 还在，只是变量改了指向。
      如果原来的 "a" 还被常量池或其他引用握着，它不会立刻消失。
  - question: 为什么 String 适合作为 HashMap 的键？
    answer:
      不可变意味着放入后哈希值不会变，不会出现“放进去却找不到”的问题。String 也重写了 equals 和 hashCode，并缓存 hash。
      如果键是可变对象，放入后再改字段，桶位置就对不上了。
  - question: intern 是做什么的？
    answer: intern 会把字符串放入常量池，如果池里已有 equals 相等的字符串，就返回池中那个引用。
      JDK 7 之后常量池在堆上，滥用 intern 会把大量字符串留在堆里，要按场景使用。
---

`String` 不可变，首先是实现上锁死了修改入口：

- 类是 `final`，不能被继承后改行为
- 内部数组是 `private final`
- 没有对外提供改字符的方法
- `substring`、`concat`、`replace`、`+` 都返回新对象

JDK 8 以前内部是 `char[]`；JDK 9 起改成 `byte[]` 加 `coder`，Latin-1 能省一半空间，对调用方仍然表现为不可变字符串。

这样设计的好处：

- 可以安全地在多处共享，不必防御性拷贝
- 适合作为 HashMap / HashSet 的键
- 哈希值可缓存，字符串比较和哈希更便宜
- 常量池能复用字面量
- 作为类名、路径、网络参数时，不容易被中途改掉

```java
String s = "ab";
s.concat("c");
// s 仍是 "ab"

String t = s + "c";
// t 是新对象 "abc"
```

注意 `+` 不是完全不能用。少量、编译期能确定的拼接，编译器会优化。循环里反复 `s = s + x` 会产生大量临时对象，这时用 `StringBuilder`。

面试收束：不可变是实现约束加设计选择。好处落在共享、哈希稳定和常量池；代价是频繁修改要换 StringBuilder。
