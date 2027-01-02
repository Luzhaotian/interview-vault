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
answerFocus: 用哈希表做 O(1) 查找，用双向链表维护使用顺序。访问或写入后把节点移到头部，容量满时淘汰尾部节点。get 未命中返回 -1，put 已存在时要更新值并刷新顺序。JavaScript 也可以用 Map 的插入顺序近似实现：先删再重新 set，就能把 key 变成最新。面试时最好还能讲出双向链表方案，证明理解 O(1) 的来源，并处理 capacity 为 0 或 1 的边界。
followUps:
  - question: 为什么不能只用数组？
    answer: LRU 要在 O(1) 内完成查找和“把节点挪到最近使用”。数组查找或搬移都是线性的，撑不住这个复杂度。必须哈希定位，再常数时间改顺序。
  - question: LFU 和 LRU 有什么区别？
    answer: LRU 淘汰最久未使用的；LFU 淘汰使用次数最少的，次数相同再看时间。LFU 更在意频率，实现也通常更复杂。
  - question: 为什么链表必须是双向的？
    answer: 淘汰或移动节点时，要在 O(1) 内把它从中间摘掉。单向链表找前驱需要遍历，做不到常数时间。双向链表加上哈希表保存节点引用，才能两边都快。
---

LRU 淘汰最久未使用的数据。要同时做到快速查找和快速调整顺序：

- `Map`：key 到节点
- 双向链表：头部最新，尾部最旧

```js
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity
    this.map = new Map()
  }

  get(key) {
    if (!this.map.has(key)) return -1
    const value = this.map.get(key)
    this.map.delete(key)
    this.map.set(key, value)
    return value
  }

  put(key, value) {
    if (this.map.has(key)) this.map.delete(key)
    this.map.set(key, value)
    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value
      this.map.delete(oldest)
    }
  }
}
```

这是利用 JS `Map` 插入顺序的写法，面试里可以先写它，再补双向链表版本说明真正的 O(1) 移动。

边界：

- `get` 未命中返回 `-1`
- 更新已有 key 不算新增，不应误淘汰
- `capacity = 1` 时，每次放入新 key 都要丢掉旧的

复杂度：`get` 和 `put` 都是平均 `O(1)`。

面试收束：LRU = 哈希表定位 + 有序结构淘汰。能讲清刷新顺序和容量满时删谁，代码就有了骨架。
