---
id: java-thread-pool
title: 线程池的核心参数有哪些？
category: Java
hot: true
difficulty: hard
tags:
  - 线程池
  - 并发
question: 请说明 ThreadPoolExecutor 的核心参数、任务提交后的流转顺序，以及为什么不建议用 Executors 创建线程池。
answerFocus: 核心参数包括 corePoolSize、maximumPoolSize、keepAliveTime、workQueue、threadFactory 和拒绝策略。任务通常先交给核心线程，核心线程满了才进队列，队列满了才扩到最大线程数，还不行就触发拒绝策略。这个顺序和很多人以为的“先扩线程再排队”不同，所以无界队列时 maximumPoolSize 几乎用不上。CPU 密集线程数接近核数，IO 密集可以更多，但要结合队列和下游能力估算。Executors 的部分工厂方法使用无界队列或可无限创建线程，容易把内存或线程数撑爆，生产上应显式构造 ThreadPoolExecutor。
followUps:
  - question: 为什么不建议直接使用 Executors 创建线程池？
    answer:
      newFixedThreadPool 和 newSingleThreadExecutor 用的是无界 LinkedBlockingQueue，任务堆积时内存会涨。
      newCachedThreadPool 的最大线程数几乎无限，请求一多可能创建大量线程。生产上按业务显式设置队列长度、线程数和拒绝策略，并给线程命名。
  - question: 拒绝策略有哪些常见选择？
    answer:
      AbortPolicy 抛异常，CallerRunsPolicy 由提交者自己跑，DiscardPolicy 丢弃新任务，DiscardOldestPolicy 丢弃队头最旧任务再尝试提交。
      要按业务能不能丢、能不能同步降级来选。CallerRuns 会把压力传回提交线程，有时能起到反压作用。
  - question: 核心线程会超时回收吗？
    answer:
      默认不会。只有设置 allowCoreThreadTimeOut(true) 后，核心线程空闲超过 keepAliveTime 也会被回收。
      非核心线程默认就会按 keepAliveTime 回收。这个开关常被追问。
---

`ThreadPoolExecutor` 参数：

- `corePoolSize`：核心线程数
- `maximumPoolSize`：最大线程数
- `keepAliveTime`：空闲存活时间
- `workQueue`：排队队列
- `threadFactory`：命名线程、设置守护线程、处理未捕获异常
- `handler`：拒绝策略

提交后的流转：

1. 当前线程数小于 `corePoolSize`，创建核心线程执行
2. 否则尝试放入队列
3. 队列满了，且线程数小于 `maximumPoolSize`，创建非核心线程
4. 还处理不了，走拒绝策略

注意：不是“核心线程忙就立刻创建到最大线程”。如果队列是无界的，任务会一直排队，线程数停在核心线程数。这是 `newFixedThreadPool` 的隐患。

```java
new ThreadPoolExecutor(
    8, 16, 60, TimeUnit.SECONDS,
    new ArrayBlockingQueue<>(1000),
    namedFactory,
    new ThreadPoolExecutor.CallerRunsPolicy()
);
```

估算思路：

- CPU 密集：线程数接近 CPU 核数，或核数 + 1
- IO 密集：可以更多，因为线程大部分时间在等
- 还要看下游数据库、HTTP 连接池能承受多少并发
- 队列长度是缓冲，不是无限仓库

线程池状态：RUNNING、SHUTDOWN、STOP、TIDYING、TERMINATED。`shutdown` 不再接新任务，但会做完已提交任务；`shutdownNow` 尝试中断正在执行的任务。

面试收束：先讲清“核心线程 → 队列 → 非核心线程 → 拒绝”这个顺序，再讲 Executors 的坑和参数估算。
