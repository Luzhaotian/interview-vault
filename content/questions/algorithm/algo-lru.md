---
id: algo-lru
title: 如何实现 LRU 缓存？
category: 算法
hot: true
difficulty: medium
tags:
  - LRU
  - 哈希表
  - 链表
question: 请设计一个 get 和 put 都是 O(1) 的 LRU 缓存，并说明数据结构选择。
answerFocus: 用哈希表做 O(1) 查找，用双向链表维护使用顺序。访问或写入后把节点移到头部，容量满时淘汰尾部节点。
followUps:
  - 为什么不能只用数组？
  - LFU 和 LRU 有什么区别？
---

LRU 淘汰最久未使用的数据。要同时做到快速查找和快速调整顺序：

- `Map`：key 到节点
- 双向链表：头部最新，尾部最旧

`get` 命中后把节点移到头部；`put` 更新或插入后也移到头部，超出容量就删尾节点，并从 Map 里去掉对应 key。

JavaScript 里也可以用 `Map` 的插入顺序近似实现：先删再重新 set，就能把 key 变成最新。面试时最好还能讲出双向链表方案，证明你理解 O(1) 的来源。
