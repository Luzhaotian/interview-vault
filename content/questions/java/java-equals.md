---
id: java-equals
title: == 和 equals 有什么区别？
category: Java
hot: true
difficulty: easy
tags:
  - equals
  - 基础
question: 请说明 Java 里 == 和 equals 分别比较什么，以及比较字符串时要注意什么。
answerFocus: == 比较基本类型的值，或比较引用是否指向同一个对象。equals 默认也是比较引用，但 String 等类重写后会比较内容。业务上判断内容是否相同，应优先用 equals，并注意空指针。
followUps:
  - question: 为什么比较字符串不要优先用 ==？
    answer: 因为 == 看的是不是同一个对象。两个内容相同的字符串，不一定是同一个对象。
  - question: 调用 equals 时为什么要把常量放前面？
    answer: 例如 `"ok".equals(input)`。这样 input 为 null 时不会空指针，结果是 false。
---

基本规则：

- 基本类型用 `==` 比较值
- 引用类型用 `==` 比较是不是同一个对象
- `equals` 用来按类自己的规则比较内容

`Object` 默认的 `equals` 就是比较引用。`String`、包装类等重写了它，所以 `"ab".equals(new String("ab"))` 为 true。

面试时举一个例子即可：两个 `new String("hi")` 用 `==` 通常是 false，用 `equals` 是 true。最后提醒：重写 `equals` 时通常也要重写 `hashCode`。
