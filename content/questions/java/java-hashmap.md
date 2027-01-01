---
id: java-hashmap
title: HashMap 的工作原理是什么？
category: Java
hot: true
difficulty: medium
tags:
  - HashMap
  - 集合
question: 请说明 HashMap 如何存取数据，以及扩容、哈希冲突大概怎么处理。
answerFocus: HashMap 用数组加链表或红黑树存数据。先根据 key 的 hash 定位桶，冲突时在桶内继续比较。元素数量超过阈值会扩容。它允许一个 null key，线程不安全。
followUps:
  - question: 为什么 HashMap 的容量常常是 2 的幂？
    answer: 因为定位桶时可以用位运算代替取模，分布和计算都更方便。扩容时容量也会按 2 倍增长。
  - question: 链表什么时候会转成红黑树？
    answer: 桶内节点过多且数组容量足够大时，会树化，避免极端冲突下查找退化成线性扫描。
---

一次 `put` 大致是：

1. 计算 key 的哈希
2. 定位到数组中的某个桶
3. 桶是空的就直接放
4. 桶里已有节点，就比较哈希和 equals
5. 相同 key 就覆盖，不同 key 就挂到链表或树上
6. 元素数量超过阈值后扩容，再重新分布

`get` 也是先定位桶，再在桶内查找。

面试时讲清“数组定位 + 冲突处理 + 扩容”三步。再补两点：允许一个 null key；多线程同时写要用 `ConcurrentHashMap`，不要直接共享普通 `HashMap`。
