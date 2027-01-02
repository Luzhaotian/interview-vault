---
id: java-synchronized
title: synchronized 和 ReentrantLock 怎么选？
category: Java
hot: true
difficulty: hard
tags:
  - synchronized
  - 锁
  - 并发
question: 请说明 synchronized 锁的是什么、锁升级过程，以及它和 ReentrantLock 在可中断、超时、公平性和条件队列上的差异。
answerFocus: synchronized 锁实例方法时锁的是当前对象，锁静态方法时锁的是 Class 对象，也可以显式锁某个对象。它由 JVM 自动加锁解锁，可重入。HotSpot 里会从偏向锁、轻量级锁升级到重量级锁，竞争激烈时会挂起线程。ReentrantLock 基于 AQS，必须在 finally 里 unlock，但支持可中断、可超时、公平锁和多个 Condition。没有特殊需求时先用 synchronized；需要更灵活的锁控制时再用 ReentrantLock。
followUps:
  - question: ReentrantLock 为什么一定要在 finally 里 unlock？
    answer:
      如果中间抛异常而没有释放锁，其他线程会一直等下去。finally 能保证正常路径和异常路径都解锁。
      lock 要写在 try 前面还是后面要小心，通常是 lock 之后立刻 try，避免 lock 成功前就进 try 造成误 unlock。
  - question: synchronized 会发生锁升级吗？
    answer:
      HotSpot 中，无竞争时可能先偏向锁，同一线程再次进入成本很低。出现竞争后升级为轻量级锁，用 CAS 抢。
      再竞争激烈或膨胀后变成重量级锁，抢不到的线程会阻塞。JDK 15 之后偏向锁默认策略有调整，面试里讲清“从低开销到重量级”即可。
  - question: wait 和 notify 为什么必须在 synchronized 里？
    answer:
      wait、notify、notifyAll 操作的是对象监视器。不持有该对象的锁就调用，会抛 IllegalMonitorStateException。
      wait 会释放锁并进入等待，被唤醒后要重新抢锁。这和 ReentrantLock 配 Condition 的 await/signal 是对应关系。
---

`synchronized` 的锁对象：

- 实例方法：`this`
- 静态方法：当前类的 `Class` 对象
- 同步代码块：括号里的那个对象

它可重入：同一线程可以再次进入自己已经持有的锁，避免自己把自己锁死。退出方法或代码块时自动释放，包括抛异常的路径。

```java
public synchronized void inc() {
    count++;
}

public void incBlock() {
    synchronized (this) {
        count++;
    }
}
```

`ReentrantLock`：

- 必须手动 `lock` / `unlock`
- `tryLock` 可超时
- `lockInterruptibly` 可响应中断
- 可选择公平或非公平，默认非公平
- 可配合多个 `Condition`，实现类似多个等待队列

选择建议：默认先用 `synchronized`，写法简单，也不会忘了解锁。只有需要超时、中断、公平性或多条件等待时，再上 `ReentrantLock`。无论用哪一种，临界区都尽量短，避免在锁里做远程调用。

`synchronized` 是非公平的，不保证等待最久的线程先拿到锁。不要靠它做公平调度。

面试收束：先讲锁的是谁、可重入和自动释放，再讲锁升级，最后对比 ReentrantLock 多出来的能力。
