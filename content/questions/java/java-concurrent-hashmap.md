---
id: java-concurrent-hashmap
title: ConcurrentHashMap 是怎么保证并发安全的？
category: Java
hot: true
difficulty: hard
tags:
  - ConcurrentHashMap
  - 并发
  - CAS
question: 请对比 JDK 7 和 JDK 8 的 ConcurrentHashMap 实现，说明锁粒度、扩容和为什么不允许 null。
answerFocus: JDK 7 用 Segment 分段锁，默认 16 段，段内类似 HashMap，并发度受段数限制。JDK 8 取消 Segment，改为 Node 数组加 CAS 和 synchronized 锁桶头节点，冲突少时几乎无锁。读操作大多不加锁，靠 volatile 保证可见性。它不允许 null key 和 null value，因为并发下无法可靠区分“键不存在”和“值就是 null”。扩容时会协助迁移，不是整表一把锁。
followUps:
  - question: 为什么 ConcurrentHashMap 不允许 null？
    answer:
      HashMap 里 get 返回 null 时，还能再用 containsKey 判断键在不在。并发环境里这两步之间结构可能已经变了，null 到底表示缺失还是值为 null 无法可靠判断。
      Doug Lea 的选择是直接禁止 null，让语义更清楚。Hashtable 不允许 null 也有历史原因，但实现动机不完全相同。
  - question: JDK 8 的 get 为什么通常不用加锁？
    answer:
      Node 的 val 和 next 用 volatile 修饰，写入对后续读取可见。get 按 hash 找到桶后沿链表或树读即可。
      只有遇到 ForwardingNode 表示正在扩容时，才会跟着去新表查找。所以读多写少时性能很好，但这不等于弱一致性读能替代业务校验。
  - question: ConcurrentHashMap 的 size 是精确的吗？
    answer:
      不是简单加锁数一遍。JDK 8 用 baseCount 加 CounterCell 分散热点，统计时把这些值加起来，结果是估计值。
      mappingCount 和 size 在并发更新时都可能不是瞬时精确快照。需要精确计数时，不能把它当同步计数器。
---

先按版本拆开讲，不要混成一句“它是线程安全的 HashMap”。

**JDK 7：分段锁**

- 内部是 `Segment[]`，默认 16 段
- 每个 Segment 继承 `ReentrantLock`，段内是 HashEntry 数组
- 不同段可以并行写，同一段内的写要抢同一把锁
- 并发度等于段数，热点落在同一段时仍会排队

**JDK 8：CAS + synchronized**

- 结构回到和 HashMap 类似的 Node 数组，链表过长同样树化
- 桶为空时用 CAS 放入新节点
- 桶不为空时，`synchronized` 锁住该桶的头节点，再在桶内插入或更新
- 读操作基本不加锁，依赖 volatile

锁粒度从“一段”缩小到“一个桶”，冲突分散时并发更好。`synchronized` 在 JDK 6 之后有偏向锁、轻量级锁优化，所以这里没有继续用 `ReentrantLock`。

扩容时，线程会分配新数组，并按桶迁移。其他写线程如果碰到正在迁移的桶，会帮助一起搬，而不是干等一把全局锁。迁移完成后，旧表对应位置放 `ForwardingNode`，读请求看到它就去新表。

```java
ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
map.put("a", 1);      // 不允许 null
map.get("a");
map.size();           // 并发下是估计值
```

和另外两种 Map 对比：

- `HashMap`：不加锁，允许一个 null key，单线程用
- `Hashtable`：方法级 synchronized，不允许 null，并发差
- `ConcurrentHashMap`：面向并发，不允许 null，锁粒度细

面试收束：先画 JDK7 Segment 和 JDK8 CAS+synchronized 的差别，再讲 null、get 不加锁、size 不精确这三个坑。
