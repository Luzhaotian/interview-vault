---
id: java-thread-pool
title: 线程池的核心参数有哪些？
category: Java
hot: true
difficulty: medium
tags:
  - 线程池
  - 并发
question: 请说明 ThreadPoolExecutor 的核心参数，以及任务提交后大概怎么流转。
answerFocus: 核心参数包括核心线程数、最大线程数、空闲存活时间、工作队列和拒绝策略。任务通常先交给核心线程，再进入队列，队列满了才扩到最大线程数，还不行就触发拒绝策略。参数要按任务是 CPU 密集还是 IO 密集来估，不能只抄默认值。
followUps:
  - question: 为什么不建议直接使用 Executors 创建无界队列线程池？
    answer: 有的工厂方法队列无界或线程数可无限增长，任务一多可能把内存或线程数撑爆。生产上更常见的是显式构造 ThreadPoolExecutor。
  - question: 拒绝策略有哪些常见选择？
    answer: 可以抛异常、由提交者自己跑、丢弃新任务或丢弃最旧任务。要按业务能不能丢、能不能同步降级来选。
---

`ThreadPoolExecutor` 常见参数：

- `corePoolSize`：核心线程数
- `maximumPoolSize`：最大线程数
- `keepAliveTime`：非核心线程空闲多久回收
- `workQueue`：排队队列
- `handler`：拒绝策略
- 线程工厂：命名线程、设置是否守护线程

大致流程：核心线程有空就执行；否则进队列；队列满了再创建非核心线程；还处理不了就拒绝。

面试时再补一句估算思路：CPU 密集任务线程数接近核数，IO 密集任务可以适当更多，但都要结合队列和下游承受能力，并给线程起有意义的名字，方便排查。
