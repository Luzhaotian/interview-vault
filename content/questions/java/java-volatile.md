---
id: java-volatile
title: volatile 能保证什么？
category: Java
hot: true
difficulty: hard
tags:
  - volatile
  - JMM
  - 并发
question: 请说明 volatile 的可见性、有序性和内存屏障作用，以及它为什么不能保证 i++ 这类复合操作的原子性。
answerFocus: volatile 保证一个线程写入后，其他线程能及时看到新值，这是可见性。它还会禁止部分指令重排，写 volatile 之前的操作不能排到写之后，读 volatile 之后的操作不能排到读之前。实现上依赖内存屏障，并和 happens-before 规则对应。volatile 不保证复合操作的原子性，i++ 仍是读改写三步。它适合一写多读的状态标志，不适合计数和先检查再修改。双重检查锁里的单例字段必须是 volatile，否则可能看到未初始化完的对象。
followUps:
  - question: volatile 能让 i++ 变成线程安全吗？
    answer:
      不能。i++ 包含读、加一、写回，中间可能被其他线程插入。两个线程可能读到同一个旧值，最后只加了一次。
      计数要用 AtomicInteger 或加锁。volatile 只保证每次读写看到的是最新值，不保证这三步不被打断。
  - question: 什么场景适合只用 volatile？
    answer:
      一个线程写状态标志，其他线程反复读取这个标志，例如停止开关、配置版本号。写操作本身必须是一次简单赋值。
      如果更新依赖当前值，或者要同时改多个字段并保持不变量，就不能只用 volatile。
  - question: 双重检查锁为什么要给 instance 加 volatile？
    answer:
      new 对象不是原子的，可能先分配内存、再赋值引用、最后才执行构造。没有 volatile 时，其他线程可能看到 instance 非空，但对象还没初始化完。
      volatile 写会禁止这种重排，保证构造完成 happens-before 后续读取。
---

`volatile` 主要做两件事：

- **可见性**：写之后，后续读能看到最新值，不会一直读自己工作内存里的旧值
- **有序性**：禁止部分重排序，常用于安全发布

它不保证复合操作原子性：

```java
volatile int count;
count++; // 仍然不安全
```

适合的例子：

```java
volatile boolean running = true;

void stop() { running = false; }

void loop() {
    while (running) {
        doWork();
    }
}
```

JMM 里，对 volatile 变量的写 happens-before 后续对同一变量的读。写之前的普通写，也会对读到这个 volatile 的线程可见。这就是“用 volatile 发布对象”的原理。

内存屏障可以记一个简化模型：volatile 写前插释放屏障，写后插存储屏障；volatile 读后插加载和获取屏障。面试不必背每一种屏障名字，但要能说出它禁止的是哪类重排。

和锁对比：锁也能保证可见性和原子性，还保护临界区。volatile 更轻，但能力更窄。

面试收束：volatile 管看见和顺序，不管一组操作不被打断。能讲 i++ 和双重检查锁，这题就完整了。
