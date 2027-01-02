---
id: java-integer-cache
title: Integer 缓存是怎么回事？
category: Java
hot: true
difficulty: medium
tags:
  - Integer
  - 缓存
  - 装箱
question: 请说明 Integer 缓存的范围和实现，以及为什么包装类型比较不能依赖 ==。
answerFocus: Integer.valueOf 对默认 -128 到 127 的值会返回缓存中的同一对象，所以这个范围内自动装箱后再用 == 比较，常常碰巧为 true。超出这个范围时，valueOf 会 new 新对象，== 比的是引用，通常为 false。缓存上界可以通过 -XX:AutoBoxCacheMax 调整，下界固定是 -128。Long、Short、Byte、Character 也有类似缓存，Float 和 Double 没有这种小整数缓存。包装类型比较内容必须用 equals，不要把 == 的偶然结果当成语言规则。
followUps:
  - question: new Integer(127) 和 Integer.valueOf(127) 有什么不同？
    answer:
      valueOf 会走缓存，127 通常返回缓存对象。new Integer 每次都会创建新对象，所以即使是 127，和缓存对象用 == 也比较引用，结果为 false。
      JDK 9 之后 Integer 构造方法已废弃，装箱和 valueOf 才是常规路径。
  - question: 为什么缓存下界是 -128，上界默认 127？
    answer: byte 的范围就是 -128 到 127，这一段数值出现频率也很高，缓存成本低、命中收益大。
      上界可以调大，下界不能调。不要假设所有环境上界都一定是 127，但面试默认按 127 回答。
  - question: Integer 和 int 用 == 比较会发生什么？
    answer: 如果一边是包装类型、一边是基本类型，包装类型会先拆箱，然后比较数值，这时 == 比的是值。
      这又是一个坑：两边都是 Integer 时 == 比引用，一边是 int 时 == 比数值。所以更不要混着用 ==。
---

自动装箱会调用 `Integer.valueOf`，而不是 `new Integer`：

```java
Integer a = 127;
Integer b = 127;
System.out.println(a == b); // true，命中缓存

Integer c = 128;
Integer d = 128;
System.out.println(c == d); // false，通常是两个对象

System.out.println(c.equals(d)); // true
```

`IntegerCache` 在类加载时预先创建 -128 到上界的对象。`valueOf(i)` 如果落在这个范围，直接返回缓存实例。

容易一起考的组合：

- `Integer` 和 `int` 用 `==`：会拆箱，比的是值
- 两个 `Integer` 用 `==`：比的是引用
- `equals`：比的是值，但左边为 null 会空指针
- `new Integer(127) == Integer.valueOf(127)`：false

`Long` 缓存范围也是 -128 到 127。`Boolean` 缓存 TRUE 和 FALSE。`Float`、`Double` 没有这种缓存，装箱后 `==` 更不可靠。

面试收束：缓存只是 `valueOf` 的实现优化，不是包装类型相等的语义。业务比较一律 `equals` 或 `Objects.equals`。
