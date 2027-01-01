---
id: java-concurrent-hashmap
title: HashMap、Hashtable、ConcurrentHashMap 有什么区别？
category: Java
hot: true
difficulty: medium
tags:
  - HashMap
  - ConcurrentHashMap
  - 并发
question: 请比较这三种 Map 在线程安全、null 值和锁粒度上的差异。
answerFocus: HashMap 线程不安全，允许一个 null key 和多个 null value。Hashtable 方法级同步，不允许 null，并发性能较差。ConcurrentHashMap 面向并发读取和分段或桶级更新，不允许 null，是并发场景下更常用的选择。
followUps:
  - question: 为什么 ConcurrentHashMap 不允许 null？
    answer: 并发时无法可靠区分“键不存在”和“值就是 null”。禁止 null 后，语义更清楚。
  - question: 多个线程同时读 HashMap 一定出事吗？
    answer: 如果完全没有写入，风险较小。但只要有并发写入，就可能丢数据、读到不一致结果，甚至出现结构异常。有并发写就应换并发容器。
---

可以按三列来记：

- `HashMap`：不加锁，允许 null，单线程或确定无并发写时使用
- `Hashtable`：几乎每个方法都同步，不允许 null，现在很少作为首选
- `ConcurrentHashMap`：为并发设计，读多写少时性能更好，不允许 null

`ConcurrentHashMap` 不是把整张表锁死。它让多数读操作尽量不互相堵住，更新时也尽量只锁住相关局部。

面试时不要只说“一个安全一个不安全”，把 null 约定和适用场景一起讲。
