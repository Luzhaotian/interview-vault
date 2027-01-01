---
id: java-volatile
title: volatile 能保证什么？
category: Java
hot: true
difficulty: medium
tags:
  - volatile
  - 并发
question: 请说明 volatile 的可见性和有序性作用，以及它为什么不能替代锁。
answerFocus: volatile 保证一个线程修改后，其他线程能及时看到新值，并能禁止部分指令重排。它不保证复合操作的原子性，比如 i++。计数、先检查再修改这类操作，仍需要锁或原子类。
followUps:
  - question: volatile 能让 i++ 变成线程安全吗？
    answer: 不能。i++ 包含读、改、写三步，中间可能被其他线程插入。要用 AtomicInteger 或加锁。
  - question: 什么场景适合只用 volatile？
    answer: 一个线程写状态标志，其他线程反复读取这个标志，例如停止开关。这种单次读写可见的场景更合适。
---

`volatile` 主要做两件事：

- **可见性**：写之后，后续读能看到最新值
- **有序性**：禁止部分重排序，常和安全发布对象有关

它不保证复合操作原子性。下面这种写法仍然不安全：

```java
volatile int count;
count++;
```

适合 `volatile` 的例子：主线程把 `running` 设为 false，工作线程循环检查后退出。

面试时用一句话收束：volatile 管看见和顺序，不管一组操作不被打断。
