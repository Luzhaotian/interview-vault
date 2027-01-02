---
id: java-primitive
title: 基本类型和包装类型有什么区别？
category: Java
hot: true
difficulty: easy
tags:
  - 包装类型
  - 装箱
  - 基础
question: 请说明 Java 8 种基本类型和对应包装类型的差异，以及自动装箱拆箱、Integer 缓存和 null 拆箱分别有哪些坑。
answerFocus: 基本类型直接存值，局部变量在栈上，不能为 null，有默认零值的是字段而不是局部变量。包装类型是对象，可以为 null，能放进泛型集合。自动装箱调用 valueOf，Integer 在 -128 到 127 会走缓存，所以这个范围内 == 可能碰巧为 true，超出后比的是引用。包装类型比较内容用 equals。null 的包装类型一旦拆箱会 NullPointerException，这在三元表达式和集合取值时很常见。
followUps:
  - question: Integer 用 == 比较靠谱吗？
    answer: 不靠谱。-128 到 127 可能因为缓存返回同一对象，超出范围后 == 比较的是引用。
      内容比较用 equals。如果两边都可能是 null，用 Objects.equals。
  - question: 为什么 List 里不能直接放 int？
    answer:
      泛型参数必须是引用类型，不能是基本类型。List<Integer> 里实际放入的是 Integer，读写时发生装箱拆箱。
      大量循环装箱会增加分配。热点数值计算更适合基本类型数组或专门的原始类型集合。
  - question: Integer a = null; int b = a; 会发生什么？
    answer:
      拆箱相当于 a.intValue()，a 为 null 就空指针。数据库字段、Map.get、JSON 反序列化都可能给出 null 包装类型。
      业务上要先判空，或明确用基本类型并约定缺省值。
---

8 种基本类型：`byte`、`short`、`int`、`long`、`float`、`double`、`char`、`boolean`。对应包装类型是 `Byte`、`Short`、`Integer` 等。

差别：

- 基本类型不是对象，不能调用方法，不能作为泛型参数
- 包装类型是对象，可以为 `null`，可以放进集合
- 字段场景下，基本类型有默认值，包装类型默认是 `null`
- 局部变量无论哪种都必须先赋值才能用

自动装箱拆箱：

```java
Integer x = 10;     // Integer.valueOf(10)
int y = x;          // x.intValue()
```

`Integer.valueOf` 对 -128 到 127 使用缓存：

```java
Integer a = 127;
Integer b = 127;
a == b; // true，通常命中缓存

Integer c = 128;
Integer d = 128;
c == d; // false，通常是两个对象
```

缓存上界可以通过 `-XX:AutoBoxCacheMax` 调整，面试里记住默认 127 即可。`Long`、`Short`、`Byte` 也有类似缓存，`Float` 和 `Double` 没有这种小范围缓存。

常见坑：

- 包装类型用 `==`
- `null` 拆箱
- `Map<String, Integer>` 取出后直接参与运算
- 循环里把 `int` 放进 `List<Integer>` 造成大量装箱

面试收束：集合和泛型逼你用包装类型，比较和拆箱时再把它当对象来防 null。数值内容比较用 equals，不要用 ==。
