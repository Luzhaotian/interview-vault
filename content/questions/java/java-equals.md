---
id: java-equals
title: == 和 equals 有什么区别？
category: Java
hot: true
difficulty: easy
tags:
  - equals
  - 基础
question: 请说明 Java 里 == 和 equals 分别比较什么，重写 equals 时要遵守哪些约定，以及比较字符串和包装类型时有哪些坑。
answerFocus: == 比较基本类型的值，或比较两个引用是否指向同一个对象。Object 默认的 equals 也是比引用，String、Integer 等类重写后改成比内容。业务上判断内容是否相同要用 equals，并且要防 null。重写 equals 时必须同时重写 hashCode，还要满足自反、对称、传递、一致和非空。包装类型用 == 比较会踩到缓存范围，内容比较一律 equals。
followUps:
  - question: 为什么比较字符串不要优先用 ==？
    answer:
      == 看的是不是同一个对象。字面量可能进常量池所以碰巧相等，new String 或运行期拼接出来的对象通常不是同一个。
      内容比较用 equals。如果常量可能为 null，更稳妥的是 Objects.equals(a, b)。
  - question: 调用 equals 时为什么有人把常量放前面？
    answer: 例如 "ok".equals(input)。这样 input 为 null 时返回 false，不会空指针。
      这只是防御写法。更清晰的做法是先判断 null，或直接用 Objects.equals。
  - question: 重写 equals 时不重写 hashCode 会怎样？
    answer:
      两个 equals 为 true 的对象可能得到不同哈希，放进 HashMap 或 HashSet 后会进不同桶，表现为找不到或出现重复。
      这是集合题和对象题的交界，面试里经常连着问。
---

基本规则：

- 基本类型：`==` 比较值
- 引用类型：`==` 比较是不是同一个对象
- `equals`：按类自己的规则比较，默认仍是比引用

```java
String a = new String("hi");
String b = new String("hi");
a == b;       // false
a.equals(b);  // true
```

`Object.equals` 的约定：

- 自反：`x.equals(x)` 为 true
- 对称：`x.equals(y)` 与 `y.equals(x)` 一致
- 传递
- 一致：对象没改时多次调用结果不变
- 与 null 比较为 false

重写模板通常是：先判 `this == obj`，再判类型，再比关键字段。继承体系里如果子类加了字段，对称性很容易被破坏，这时更要用 `getClass()` 而不是 `instanceof`，或者干脆把值对象做成 final。

包装类型陷阱：

```java
Integer x = 127;
Integer y = 127;
x == y; // 常常是 true，因为 IntegerCache

Integer m = 128;
Integer n = 128;
m == n; // 常常是 false
```

所以 `Integer`、`Long` 比较内容用 `equals`，不要依赖 `==`。

面试收束：`==` 看身份，`equals` 看约定的相等。字符串、包装类型、HashMap 键，这三处最容易考。
