---
id: java-cas
title: CAS 是什么？有哪些问题？
category: Java
hot: true
difficulty: hard
tags:
  - CAS
  - 原子类
  - 并发
question: 请说明 CAS 的比较并交换过程，它和锁的差异，以及 ABA 问题、自旋开销和 AtomicStampedReference 分别怎么理解。
answerFocus: CAS 是 Compare And Swap，先读出旧值，计算新值，再用原子指令比较内存值是否仍等于旧值，相等才写入。它是乐观并发，不需要把线程挂起，但失败后通常自旋重试。Java 里 Unsafe 和 VarHandle 提供 CAS，AtomicInteger、ConcurrentHashMap 的空桶插入都建立在这上面。CAS 只能保证单个变量的一次原子更新，不能直接保护一组字段的不变量。经典问题是 ABA：值从 A 变成 B 又变回 A，CAS 会以为没人动过。长时间自旋还会空耗 CPU。
followUps:
  - question: ABA 问题怎么解决？
    answer: 给值加上版本号或时间戳，比较时同时比较值和版本。AtomicStampedReference 就是这种做法。
      业务上如果 A 回到 A 语义没变，也可以不处理 ABA。要先判断 ABA 会不会破坏正确性。
  - question: CAS 一定比锁快吗？
    answer:
      不一定。竞争少时 CAS 避免了线程阻塞和切换，通常更快。竞争激烈时大量线程空转重试，CPU 会被打满，这时锁反而更合适。
      LongAdder 通过分散热点降低 CAS 冲突，适合高并发计数。
  - question: AtomicInteger 的 incrementAndGet 是怎么做的？
    answer: 循环读取当前值，计算加一后的新值，再 CAS 写回。失败就重读重试，直到成功。
      这就是乐观锁思路。它保证最终这次加一原子完成，但不保证中间没有别人也加过。
---

CAS 三要素：内存位置、预期旧值、新值。

```java
AtomicInteger count = new AtomicInteger();
count.incrementAndGet();
```

简化逻辑：

```text
do {
    old = get();
    next = old + 1;
} while (!cas(old, next));
```

和悲观锁对比：

- 锁：先占有，再修改，抢不到就阻塞
- CAS：先改，提交时看有没有被别人动过，失败就重试

CAS 的局限：

- **ABA**：值看起来没变，中间其实变过。栈、链表节点复用时尤其危险
- **自旋开销**：冲突高时浪费 CPU
- **只能保证一个变量**：`check-then-act` 如果涉及多个字段，仍要锁或把状态收成一个不可变对象再 CAS 替换

`AtomicStampedReference` 比较的是“引用 + 版本”。每次成功更新都把版本加一，即使引用回到原对象，版本也对不上。

`LongAdder` 在竞争激烈时把计数分散到多个 Cell，最后再求和，减少同一变量上的 CAS 失败。低竞争时它仍可能退回 base 更新。

面试收束：CAS 是乐观的原子更新。先讲比较并交换和自旋，再讲 ABA、单变量限制和高冲突下的成本。
