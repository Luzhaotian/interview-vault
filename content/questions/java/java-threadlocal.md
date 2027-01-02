---
id: java-threadlocal
title: ThreadLocal 的原理和内存泄漏是什么？
category: Java
hot: true
difficulty: hard
tags:
  - ThreadLocal
  - 内存泄漏
  - 并发
question: 请说明 ThreadLocal 如何做到线程隔离，ThreadLocalMap 的 key 为什么是弱引用，以及线程池场景下为什么必须 remove。
answerFocus: ThreadLocal 让每个线程拥有自己的变量副本，常用于保存用户上下文、SimpleDateFormat 或数据库连接这类不希望共享的状态。数据并不存在 ThreadLocal 对象里，而是存在当前线程的 ThreadLocalMap 中。Map 的 key 是 ThreadLocal 的弱引用，value 是强引用。当 ThreadLocal 对象没有强引用后，key 可能被 GC 掉，但 value 还挂在线程上，形成 key 为 null 的脏条目。线程池里的线程会复用，如果不在 finally 里 remove，value 会一直留到线程结束，既可能泄漏，也可能把上一个请求的上下文串到下一个请求。
followUps:
  - question: ThreadLocal 的 key 为什么要用弱引用？
    answer:
      如果 key 是强引用，只要线程还活着，即使业务代码已经不再使用这个 ThreadLocal，条目也无法被回收。
      弱引用让 ThreadLocal 对象本身可以先被回收。但这只解决了 key，value 仍要靠 get、set、remove 时清理，或者线程结束。
  - question: 为什么线程池场景更容易泄漏？
    answer:
      普通请求线程结束后，Thread 对象和它的 ThreadLocalMap 都可以一起回收。线程池里的核心线程会一直活着。
      如果不 remove，value 会跟着这条线程一直存活。正确写法是 try/finally，在 finally 中 remove。
  - question: InheritableThreadLocal 能解决什么问题？
    answer: 它可以在创建子线程时，把父线程的值拷贝过去，适合父子线程传递上下文。
      线程池里的工作线程通常不是在提交任务时新建的，所以 InheritableThreadLocal 不能自动覆盖线程池传递。这种场景要用任务包装或专门的上下文传递方案。
---

用法很简单：

```java
private static final ThreadLocal<User> USER = new ThreadLocal<>();

void handle(User user) {
    USER.set(user);
    try {
        service();
    } finally {
        USER.remove();
    }
}
```

内部结构：

- 每个 `Thread` 有一个 `ThreadLocalMap`
- `ThreadLocal.set` 以自己为 key，把值放进当前线程的 Map
- `get` 也是从当前线程的 Map 里取
- 所以不同线程互不影响

`ThreadLocalMap` 用开放寻址解决冲突，不是链表法。条目是 `Entry extends WeakReference<ThreadLocal<?>>`，value 是强引用。

泄漏路径：

1. `ThreadLocal` 对象不再被业务强引用
2. GC 把弱引用 key 清掉，Entry 的 key 变成 null
3. value 仍被 Entry 强引用，线程又一直活着
4. 脏条目要等到后续 get/set 探测时才可能被清理

`remove` 会直接删掉当前 key 对应条目，这是线程池场景的必做动作。只靠弱引用不够。

面试收束：隔离靠的是“值放在线程自己的 Map 里”。泄漏的关键是线程池复用 + value 强引用。回答时一定要落到 finally remove。
