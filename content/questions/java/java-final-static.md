---
id: java-final-static
title: final 和 static 分别做什么？
category: Java
hot: true
difficulty: medium
tags:
  - final
  - static
  - 基础
question: 请说明 final 和 static 用在变量、方法、类上分别意味着什么，并讲清 final 引用、静态初始化顺序，以及 final 和可见性的关系。
answerFocus: final 表示不能再改：变量不能重新赋值，方法不能被重写，类不能被继承。final 修饰引用时，锁的是引用本身不能再指向别的对象，对象内部字段仍可能被改。static 表示属于类，不属于某个实例，静态方法不能直接访问实例成员。类初始化时会执行静态变量赋值和静态代码块，顺序按代码书写顺序。final 字段在构造完成后对其他线程可见，这是 JMM 里安全发布不可变对象的基础之一。
followUps:
  - question: final 修饰引用变量后，对象内容还能改吗？
    answer: 能。final 锁的是引用不能再指向别的对象。如果对象本身可变，内部字段仍可能被修改。
      真正的不可变对象还要求字段也不可变，并且不把内部可变引用泄漏出去。
  - question: 静态方法为什么不能直接访问实例字段？
    answer: 静态方法属于类，调用时不一定存在当前对象，也没有 this。实例字段必须通过具体对象访问。
      静态代码块和静态变量在类初始化阶段执行，这时实例通常还不存在。
  - question: 接口里的变量为什么能直接当常量用？
    answer:
      接口字段默认就是 public static final，所以看起来像常量。它属于接口本身，不是某个实现对象。
      注意如果常量是可变对象引用，final 只保证引用不变，对象内容仍可能被改。
---

`final` 的三种用法：

- 变量：只能赋值一次。实例 final 字段必须在构造结束前赋值
- 方法：子类不能重写，但仍可重载
- 类：不能被继承，例如 `String`

`static` 的常见用法：

- 静态变量：整个类一份
- 静态方法：通过类名调用，没有 `this`
- 静态代码块：类初始化时执行
- 静态内部类：不持有外部类实例

```java
public class Config {
    public static final int MAX = 100;
    private static final List<String> NAMES = new ArrayList<>();
}
```

`NAMES` 是 final 引用，但 `NAMES.add("x")` 仍然合法，因为改的是列表内容。如果要当常量集合，应使用不可变列表。

初始化顺序面试也常问：父类静态 → 子类静态 → 父类实例字段和代码块 → 父类构造 → 子类实例字段和代码块 → 子类构造。静态内容只初始化一次。

`final` 和并发：正确构造的对象，其 final 字段在构造函数结束后，其他线程不用额外同步也能看到正确值。前提是构造期间没有把 `this` 逸出。

面试收束：final 管能不能改，static 管属不属于对象。引用 final 不等于对象不可变，这一点一定要补上。
