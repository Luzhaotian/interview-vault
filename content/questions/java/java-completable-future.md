---
id: java-completable-future
title: CompletableFuture 解决什么问题？
category: Java
hot: true
difficulty: hard
tags:
  - CompletableFuture
  - 异步
  - 并发
question: 请说明 CompletableFuture 相对 Future 的改进，thenApply、thenCompose、thenCombine 和异常处理分别怎么用，以及默认线程池有什么坑。
answerFocus: Future 只能阻塞 get 结果，不好做回调和多任务编排。CompletableFuture 可以在任务完成后自动执行后续动作，也能组合多个异步任务。thenApply 把结果映射成新值，类似同步的 map；thenCompose 用于下一步仍返回 CompletableFuture 的扁平化，避免嵌套。thenCombine 等两个独立任务都完成后合并结果。异常用 exceptionally 或 handle 处理，whenComplete 适合收尾但不改变结果语义。默认异步执行走 ForkJoinPool.commonPool，IO 密集任务不应长期占用这个公共池，生产上通常传入自定义 Executor。
followUps:
  - question: thenApply 和 thenCompose 有什么区别？
    answer:
      thenApply 的回调返回普通值，结果是 CompletableFuture<U>。thenCompose 的回调返回另一个 CompletableFuture，用来把两段异步串起来，避免出现 CompletableFuture<CompletableFuture<U>>。
      这和 Stream 里 map 与 flatMap 的关系类似。
  - question: exceptionally 和 handle 有什么区别？
    answer:
      exceptionally 只在异常时提供兜底值，成功时原样传递。handle 无论成功失败都会执行，能同时看到结果和异常，并返回新值。
      whenComplete 也能看到结果和异常，但它的返回值不会替换原来的结果，更适合记日志。
  - question: 为什么不建议长时间占用 commonPool？
    answer:
      commonPool 是整个进程共享的 ForkJoinPool，并行流也可能用它。如果在里面做阻塞 IO，公共池线程会被占满，其他异步任务也会被拖慢。
      IO 任务应放到单独的业务线程池，并用 thenApplyAsync 显式传入这个 Executor。
---

`Future.get` 的问题是：拿到结果之前只能等，也很难把多个异步步骤优雅串起来。`CompletableFuture` 补上了回调和组合。

```java
CompletableFuture<User> userFuture =
    CompletableFuture.supplyAsync(() -> loadUser(id), ioPool);

CompletableFuture<Order> orderFuture =
    userFuture.thenCompose(user -> loadOrders(user, ioPool));

CompletableFuture<View> viewFuture =
    orderFuture.thenCombine(loadConfigAsync(ioPool), View::new);

View view = viewFuture.orTimeout(2, TimeUnit.SECONDS).join();
```

常用方法：

- `supplyAsync` / `runAsync`：启动异步任务
- `thenApply`：同步或同线程风格的结果映射
- `thenApplyAsync`：后续动作丢到线程池
- `thenCompose`：串联另一个异步任务
- `thenCombine` / `allOf` / `anyOf`：组合多个任务
- `exceptionally` / `handle`：处理失败
- `orTimeout` / `completeOnTimeout`：超时

`allOf` 返回的是 `CompletableFuture<Void>`，每个子任务的结果要自己再取。任何一个失败，`allOf` 最终也会失败。

默认不带 Executor 的 `*Async` 方法使用 `ForkJoinPool.commonPool()`。CPU 计算可以，阻塞 IO 不行。回调如果没写 Async，可能在完成前一个任务的那个线程上直接执行，这一点也要心里有数。

面试收束：CompletableFuture 解决的是异步编排。讲清 thenApply/thenCompose、异常处理和自定义线程池，比背方法名更重要。
