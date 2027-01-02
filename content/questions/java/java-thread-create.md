---
id: java-thread-create
title: 创建线程有哪些常见方式？
category: Java
difficulty: easy
tags:
  - 线程
  - 基础
question: 请说明继承 Thread、实现 Runnable、实现 Callable 和线程池提交任务的差异，以及 start 与 run、Future 取结果时要注意什么。
answerFocus: Thread 是线程本身，Runnable 表示没有返回值的任务，Callable 可以返回结果并抛出异常。Java 只能单继承，所以更推荐把任务和线程分开，用 Runnable 或 Callable，而不是到处继承 Thread。真正启动新线程要调用 start，直接调用 run 只是在当前线程执行普通方法。生产代码通常把任务交给线程池，用 Future 或 CompletableFuture 取结果，并处理超时和异常。线程从创建到结束会经历 NEW、RUNNABLE、BLOCKED、WAITING、TIMED_WAITING、TERMINATED。
followUps:
  - question: 调用 start 和直接调用 run 有什么区别？
    answer:
      start 会让 JVM 启动新线程，再由新线程执行 run。直接调用 run 不会创建新线程，只是当前线程里的一次普通方法调用。
      同一个 Thread 对象也不能 start 两次，否则抛 IllegalThreadStateException。
  - question: Callable 的结果怎么取？
    answer: 交给线程池 submit 后拿到 Future，再在合适时机 get。get 会阻塞，最好带超时。
      任务里抛出的异常会被包成 ExecutionException，要看 getCause。不要在业务线程里无限期 get。
  - question: 为什么不建议业务里随手 new Thread？
    answer:
      线程创建和切换有成本，数量失控会把 CPU 和内存打满。线程池能复用线程、限制并发、统一命名和拒绝策略。
      临时异步任务也应该进池，而不是每个请求 new 一条线程。
---

常见写法：

```java
new Thread(() -> doWork()).start();

Future<Integer> future = executor.submit(() -> compute());
Integer value = future.get(1, TimeUnit.SECONDS);
```

- 继承 `Thread`，重写 `run`：任务和线程绑死，不推荐
- 实现 `Runnable`：无返回值任务
- 实现 `Callable`：有返回值，可抛异常
- 线程池：复用和限流的默认方式

线程状态：

- `NEW`：创建了还没 start
- `RUNNABLE`：可运行，包括正在跑和等 CPU
- `BLOCKED`：等 synchronized 锁
- `WAITING`：无限期等，如 `wait`、`join`、`park`
- `TIMED_WAITING`：带超时的等待
- `TERMINATED`：结束

`sleep` 不会释放已持有的锁，`wait` 会释放当前对象监视器。这两个经常一起问。

面试收束：任务和执行者分开。start 才是启动线程。线上用线程池，不要手工堆线程。
