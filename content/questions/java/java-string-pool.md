---
id: java-string-pool
title: 字符串常量池是怎么工作的？
category: Java
hot: true
difficulty: hard
tags:
  - String
  - 常量池
  - intern
question: 请说明字符串常量池存放什么，字面量、new String、编译期拼接和 intern 分别会不会进池，以及 JDK 6 和 JDK 7 之后常量池位置的差异。
answerFocus: 字符串常量池用来复用内容相同的字符串。字面量 "abc" 会进入常量池，相同字面量通常指向同一个对象。new String("abc") 会在堆上再创建一个新对象，它的内容可以和池中对象相同，但引用不同。编译期能确定的字面量拼接，例如 "a" + "b"，编译器会直接优化成 "ab" 并进池；运行期变量拼接通常生成新对象，不一定进池。intern 会尝试把字符串放入常量池，如果池中已有 equals 相等的对象，就返回池中引用。JDK 6 常量池在永久代，JDK 7 之后移到堆上，intern 的行为和内存风险也随之变化。
followUps:
  - question: new String("abc") 创建了几个对象？
    answer:
      如果 "abc" 还不在常量池，通常会先在池中放入字面量对象，再在堆上 new 一个新的 String 对象，所以常说可能是两个。
      如果池里已经有 "abc"，就只在堆上新建一个。这两个对象 equals 为 true，== 为 false。
  - question: String s = new String("a") + new String("b") 之后 intern 会怎样？
    answer:
      这句会在堆上得到 "ab"。如果常量池里还没有 "ab"，JDK 7 之后 intern 可能直接把这个堆上对象的引用放进池里，而不一定再复制一份。
      然后再用字面量 "ab" 比较时，可能和 s.intern() 是同一个引用。这是经典面试题，要结合版本讲。
  - question: 为什么不建议到处 intern？
    answer: intern 能复用字符串，但常量池和堆上的字符串如果生命周期很长，会把大量文本留下来。
      适合重复度高、生命周期长的有限字典，不适合把所有请求参数都 intern。
---

先分清三种创建方式：

```java
String a = "abc";
String b = "abc";
String c = new String("abc");

a == b;      // true，都指向池中对象
a == c;      // false
a.equals(c); // true
```

拼接规则：

- `"a" + "b"`：编译期折叠成 `"ab"`，进池
- `final String x = "a"; x + "b"`：x 是编译期常量，也可能折叠
- `String x = "a"; x + "b"`：运行期拼接，通常得到堆上新对象

`intern`：

```java
String s = new String("ab");
String t = s.intern();
// t 是池中的 "ab"
```

版本差异：

- JDK 6：字符串常量池在永久代，`intern` 发现池中没有时，会复制一份进永久代
- JDK 7 起：常量池在堆上，`intern` 可以记录堆上已有对象的引用，减少复制

还要区分 class 文件里的常量池和运行时常量池。前者是字节码结构，后者是类加载后在方法区/堆相关区域中的运行时表示。字符串常量池是运行期用来去重字符串的那一份。

面试收束：字面量进池，new 出来的是新对象，编译期拼接和运行期拼接结果不同。intern 能返回池中引用，但要讲清版本和内存代价。
