---
id: java-thread-create
title: 创建线程有哪些常见方式？
category: Java
hot: true
difficulty: easy
tags:
  - 线程
  - 基础
question: 请说明继承 Thread、实现 Runnable、实现 Callable 的差异，以及为什么更推荐把任务和线程分开。
answerFocus: Thread 是线程本身，Runnable 表示没有返回值的任务，Callable 可以返回结果并抛出异常。实际开发更常用线程池执行任务，而不是到处直接 new Thread。任务和线程分开后，更容易复用和限流。
followUps:
  - question: 调用 start 和直接调用 run 有什么区别？
    answer: start 才会真正启动新线程。直接调用 run 只是在当前线程里执行普通方法。
  - question: Callable 的结果怎么取？
    answer: 通常交给线程池提交，拿到 Future，再在合适时机 get 结果。要注意超时和异常处理。
---

常见写法：

- 继承 `Thread`，重写 `run`
- 实现 `Runnable`，交给 `Thread` 或线程池
- 实现 `Callable`，配合 `Future` 取返回值

更推荐后两种，因为 Java 只能单继承，任务本身也不该和线程绑死。

还要记住：

- 启动线程用 `start`
- 不要把耗时任务随手丢到新线程里不管数量
- 线上服务更常用线程池统一管理

面试时把“任务是什么”和“谁来执行”分开，答案会清楚很多。
