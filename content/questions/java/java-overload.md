---
id: java-overload
title: 重载和重写有什么区别？
category: Java
hot: true
difficulty: easy
tags:
  - 重载
  - 重写
  - 多态
question: 请说明方法重载和方法重写的差异，编译期和运行期分别如何选择方法，以及重写时的访问权限、返回值和异常规则。
answerFocus: 重载是同一个类或继承体系里方法名相同、参数列表不同，编译器按静态类型和参数匹配选择，属于编译期多态。重写是子类按相同签名替换父类可访问的实例方法，运行期按实际对象类型分派，属于运行期多态。重写不能降低访问权限，返回值可以是原类型的子类型，抛出的受检异常不能更宽。静态方法不能重写，只能隐藏；private 方法对子类不可见，也不能构成重写。
followUps:
  - question: 只有返回值不同，能构成重载吗？
    answer:
      不能。重载看方法名和参数列表，不看返回值。两个方法如果参数完全一样、只有返回值不同，编译器无法区分调用。
      重写时返回值可以协变，那是另一件事。
  - question: 静态方法能被重写吗？
    answer:
      不能按实例方法那样重写。子类可以再声明一个同名静态方法，这叫隐藏。调用看的是引用的静态类型，不是对象的实际类型。
      所以 Parent p = new Child(); p.staticMethod() 走的是 Parent 的版本。
  - question: 重载时传入 null，为什么可能编译失败？
    answer:
      null 可以匹配多个引用类型参数。如果同时存在 overload(String) 和 overload(Integer)，编译器无法唯一确定，就会报错。
      这时需要显式转型，或者避免这种容易歧义的重载。
---

**重载 Overload**：方法名相同，参数个数、类型或顺序不同。发生在编译期。

**重写 Override**：子类重写父类实例方法，方法名、参数列表一致。发生在运行期，靠虚方法表按实际对象分派。

```java
class Parent {
    void show(String s) {}
    void show(Object o) {}
}

class Child extends Parent {
    @Override
    void show(String s) {}
}

Parent p = new Child();
p.show("hi"); // 编译期选 show(String)，运行期走 Child.show
```

重写规则：

- 方法签名一致
- 访问权限不能更严，例如父类 `protected`，子类不能改成 `private`
- 返回值可以协变
- 受检异常不能比父类更宽
- `@Override` 建议写上，让编译器帮你检查是不是真的重写了

容易混的点：

- 重载看参数，重写看继承和运行期对象
- `private`、`static`、`final` 方法不能重写
- 构造方法可以重载，不能重写

面试收束：重载是编译期选签名，重写是运行期选实现。能举出 `Parent p = new Child()` 的例子，答案就落地了。
