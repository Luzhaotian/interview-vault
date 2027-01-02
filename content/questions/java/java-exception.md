---
id: java-exception
title: Exception 和 Error 有什么区别？
category: Java
hot: true
difficulty: medium
tags:
  - 异常
  - 基础
question: 请说明 Throwable、Error、Exception 的关系，受检异常和非受检异常怎么处理，以及 try-catch-finally、try-with-resources 和异常链要注意什么。
answerFocus: Error 和 Exception 都继承 Throwable。Error 通常表示 JVM 或系统层面的严重问题，例如 OutOfMemoryError、StackOverflowError，程序一般不该试图恢复。Exception 表示程序可以处理的异常；RuntimeException 及其子类是非受检异常，其他 Exception 多为受检异常，编译期要求捕获或声明抛出。不要用空 catch 吞掉异常，也不要直接 catch Throwable 后假装没事。资源释放优先用 try-with-resources；finally 里如果再抛异常，可能把前面的异常盖掉。
followUps:
  - question: 空指针属于受检异常吗？
    answer:
      不属于。NullPointerException 是 RuntimeException，编译器不强制捕获。它通常说明代码或数据有问题，应该修根因，而不是到处捕获。
      受检异常更常见于 IO、SQL 这类外部环境失败。
  - question: 为什么不建议直接 catch Exception 或 Throwable 后什么都不做？
    answer: 这样会把真正错误吞掉，后面更难排查。Error 被吃掉后，进程可能已经处于不可恢复状态。
      应记录日志，按能否恢复决定重试、转换还是继续抛出。捕获范围尽量具体。
  - question: try-with-resources 比 finally 关流好在哪里？
    answer:
      实现了 AutoCloseable 的资源会在离开 try 时自动关闭，即使中间抛了异常。关闭时如果也失败，关闭异常会作为 suppressed 挂到主异常上，不会把主异常弄丢。
      手写 finally 关流时，很容易在 close 失败后覆盖原来的业务异常。
---

继承关系：

```text
Throwable
├── Error                 通常不该恢复
└── Exception
    ├── RuntimeException  非受检
    └── 其他 Exception    受检，如 IOException、SQLException
```

处理建议：

- 能恢复的异常，捕获后给出明确结果或降级
- 不能处理的，继续抛出或转成带原因的业务异常
- 不要空 catch
- 不要用异常做正常控制流
- 对外接口可以把底层受检异常转成非受检，但要保留 cause

```java
try (InputStream in = Files.newInputStream(path)) {
    return read(in);
} catch (IOException e) {
    throw new UncheckedIOException("load config: " + path, e);
}
```

`finally` 几乎总会执行，除非进程被杀死或 `System.exit`。如果 `try` 和 `finally` 都抛异常，调用方看到的是 finally 里的那个，原来的会被抑制或丢失。所以资源关闭失败不要盖住主异常。

自定义异常时：业务失败用非受检更常见，避免污染整条调用链的 `throws`。需要调用方必须处理的外部环境问题，才考虑受检异常。

面试收束：先画分类，再讲受检与非受检。最后补一句：catch 要具体，资源用 try-with-resources，异常链不要丢 cause。
