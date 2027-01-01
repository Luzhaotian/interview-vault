---
id: java-exception
title: Exception 和 Error 有什么区别？
category: Java
hot: true
difficulty: easy
tags:
  - 异常
  - 基础
question: 请说明 Throwable、Error、Exception 的关系，以及受检异常和非受检异常怎么处理。
answerFocus: Error 和 Exception 都继承自 Throwable。Error 通常表示 JVM 或系统层面的严重问题，程序一般不该试图恢复。Exception 表示程序可以处理的异常。RuntimeException 属于非受检异常，其他 Exception 多为受检异常，编译期要求处理或声明抛出。
followUps:
  - question: 空指针属于受检异常吗？
    answer: 不属于。NullPointerException 是 RuntimeException，编译器不强制捕获。
  - question: 为什么不建议直接 catch Exception 或 Throwable 后什么都不做？
    answer: 这样会把真正错误吞掉，后面更难排查。应记录日志，并按能否恢复决定重试、转换还是继续抛出。
---

继承关系可以记成：

- `Throwable`
  - `Error`：如 `OutOfMemoryError`，通常很严重
  - `Exception`：程序可以处理的异常
    - `RuntimeException`：非受检异常
    - 其他如 `IOException`：受检异常

处理建议：

- 能恢复的异常，捕获后给出明确结果
- 不能处理的，继续抛出或转成业务异常
- 不要用空的 catch 把问题藏起来
- `finally` 或 try-with-resources 用来释放资源

面试时先画清分类，再讲“受检异常编译期就要面对，非受检异常更多是代码或数据问题”。
