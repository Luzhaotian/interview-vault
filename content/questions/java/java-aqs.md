---
id: java-aqs
title: AQS 是什么？它怎么实现锁？
category: Java
hot: true
difficulty: hard
tags:
  - AQS
  - 锁
  - 并发
question: 请说明 AbstractQueuedSynchronizer 的 state、CLH 队列和独占/共享模式，以及 ReentrantLock、Semaphore、CountDownLatch 如何建立在它之上。
answerFocus: AQS 是 JUC 锁和同步器的基础框架。它用一个 volatile int state 表示同步状态，用 FIFO 的 CLH 变体队列管理抢不到锁的线程。线程先 CAS 修改 state，失败后进入队列并 park；释放时 unpark 后继节点。独占模式同一时刻只允许一个线程持有，ReentrantLock 就是这样；共享模式允许一组线程同时通过，Semaphore 和 CountDownLatch 属于这类。ReentrantLock 用 state 记录重入次数，0 表示未锁定。公平锁会检查队列里是否还有前驱，非公平锁允许插队，吞吐通常更高。
followUps:
  - question: AQS 队列里的线程是怎么阻塞和唤醒的？
    answer:
      抢锁失败后，线程被包装成 Node 入队。如果前驱已经准备好让它等待，它会 LockSupport.park 挂起。
      释放锁时修改 state，再 unpark 后继节点。被唤醒后还要重新竞争，不是一醒来就一定拿到锁。
  - question: 公平锁和非公平锁在 AQS 里差在哪里？
    answer: 公平锁在尝试获取时会先看队列里是否有前驱节点，有人排队就老老实实去排队。
      非公平锁一上来就 CAS 抢，抢到就走，不管别人是不是已经等了很久。非公平能减少唤醒开销，所以 ReentrantLock 默认非公平。
  - question: CountDownLatch 和 CyclicBarrier 有什么区别？
    answer: CountDownLatch 是一组线程等待计数减到 0，计数不能重置，基于 AQS 共享模式。
      CyclicBarrier 是一组线程互相等到齐，到齐后可以循环再用。一个是等人到齐再出发，一个是等任务计数完成。
---

AQS 把“同步状态怎么变”和“排队怎么等”拆开。具体锁只需要实现：

- 独占：`tryAcquire` / `tryRelease`
- 共享：`tryAcquireShared` / `tryReleaseShared`
- 条件是否独占：`isHeldExclusively`

核心结构：

```text
state: 0 未锁定，>0 表示持有或重入次数
CLH 队列: head -> node -> node -> tail
```

获取独占锁的简化流程：

1. `tryAcquire`，成功就进入临界区
2. 失败则创建节点入队
3. 如果前驱是 head，再试一次；否则 park
4. 被唤醒后继续竞争

`ReentrantLock`：

- `state == 0` 表示未锁定
- 同一线程再次获取，`state` 加一
- 释放时减一，减到 0 才真正释放并唤醒后继

`Semaphore` 把 `state` 当许可证数量。`CountDownLatch` 把 `state` 当剩余计数，减到 0 时唤醒所有等待者。

`Condition` 也建立在 AQS 上：`await` 会释放锁并进入条件队列，`signal` 再把节点转回同步队列重新抢锁。

面试收束：AQS 就是 state 加等待队列。先讲 CAS 抢状态、失败入队 park、释放后 unpark，再举 ReentrantLock 的重入计数。
