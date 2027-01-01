---
id: java-synchronized
title: synchronized 和 ReentrantLock 怎么选？
category: Java
hot: true
difficulty: medium
tags:
  - synchronized
  - 锁
  - 并发
question: 请比较 synchronized 和 ReentrantLock 的用法与能力差异。
answerFocus: synchronized 写法简单，由 JVM 自动加锁解锁，适合大多数互斥场景。ReentrantLock 需要手动 unlock，但支持可中断、可超时、公平锁和多个条件队列。没有特殊需求时先用 synchronized；需要更灵活的锁控制时再用 ReentrantLock。
followUps:
  - question: ReentrantLock 为什么一定要在 finally 里 unlock？
    answer: 如果中间抛异常而没有释放锁，其他线程会一直等下去。finally 能保证正常路径和异常路径都解锁。
  - question: synchronized 锁的是什么？
    answer: 锁实例方法时，锁的是当前对象；锁静态方法时，锁的是对应的 Class 对象；也可以显式锁某个对象。
---

`synchronized`：

- 语法简单
- 退出代码块或方法时自动释放
- 适合保护一段临界区

`ReentrantLock`：

- 必须手动 `lock` / `unlock`
- 可尝试超时获取
- 可响应中断
- 可选择公平或非公平
- 可配合多个 `Condition`

选择建议：默认先用 `synchronized`。只有需要超时、中断、公平性或多条件等待时，再上 `ReentrantLock`。无论用哪一种，临界区都尽量短，避免在锁里做远程调用。
