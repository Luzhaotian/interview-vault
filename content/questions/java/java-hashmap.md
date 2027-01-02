---
id: java-hashmap
title: HashMap 的工作原理是什么？
category: Java
hot: true
difficulty: hard
tags:
  - HashMap
  - 集合
  - 哈希
question: 请说明 HashMap 的 put/get 流程，以及扰动函数、负载因子、树化和扩容分别解决什么问题。并对比 JDK 7 与 JDK 8 的实现差异。
answerFocus: HashMap 用数组加链表或红黑树存数据。put 时先对 key 的 hashCode 做扰动，再用 (n-1)&hash 定位桶；冲突时在桶内用 equals 比较。负载因子默认 0.75，元素数超过 capacity*loadFactor 就按 2 倍扩容。链表长度到 8 且容量至少 64 才树化，退化到 6 再转回链表。JDK 7 头插在并发扩容时可能成环，JDK 8 改成尾插，但仍不是线程安全的。
followUps:
  - question: 为什么容量必须是 2 的幂？
    answer:
      定位桶用 (n-1) & hash，等价于对 2 的幂取模，比除法快。扩容时容量翻倍，节点要么留在原下标，要么搬到原下标加旧容量，不必重新做完整取模。
      如果初始容量不是 2 的幂，构造时会向上取到最近的 2 的幂。
  - question: 为什么树化阈值是 8，退化阈值是 6？
    answer:
      在哈希比较均匀时，桶内节点数达到 8 的概率极低。设成 8 是为了极端冲突时避免链表退化成 O(n)。
      退化阈值设成 6 而不是 7，是为了避免节点数在 7 和 8 附近来回时频繁树化和反树化。容量小于 64 时优先扩容，而不是急着树化。
  - question: HashMap 线程不安全具体会出什么问题？
    answer: 并发 put 可能丢数据、覆盖节点。JDK 7 并发扩容时头插还可能把链表弄成环，get 时死循环。
      JDK 8 改成尾插，成环风险下降，但多线程写仍然可能丢数据和读到不一致结构。并发场景要用 ConcurrentHashMap。
---

先把一次 `put` 讲完整：

1. 计算 `hash = hash(key)`。`hash` 会把 `hashCode` 的高 16 位异或到低 16 位，这就是扰动，避免高位变化在容量较小时完全用不上。
2. 用 `(n - 1) & hash` 找到桶。`n` 必须是 2 的幂，这一步才能代替取模。
3. 桶为空就直接放入。桶内已有节点，就先比 hash，再比 `==` 或 `equals`。
4. 相同 key 覆盖 value；不同 key 挂到链表末尾，或进入红黑树。
5. 插入后如果 `size > threshold`，扩容为原来的 2 倍并重新分布。

`get` 同样先定位桶，再沿链表或树查找。允许一个 `null` key，它固定放在 0 号桶。

默认参数面试里常被追问：

- 默认容量 16
- 默认负载因子 0.75，阈值 `threshold = capacity * loadFactor`
- 链表长度达到 8 且数组长度至少 64，才树化
- 树节点数降到 6，转回链表

负载因子 0.75 是时间和空间的折中：太小浪费数组，太大冲突变多。树化的前提是容量足够，否则优先扩容打散冲突。

扩容时，JDK 8 用 `hash & oldCap` 判断节点去向：结果为 0 留在原下标，为 1 搬到 `原下标 + oldCap`。这样一条链表会拆成两条，不必对每个节点重新完整哈希。

JDK 7 和 JDK 8 的关键差异：

- JDK 7 数组加链表，冲突后头插；JDK 8 尾插，链表过长转红黑树
- JDK 7 扩容可能因头插成环；JDK 8 用高低位拆链，结构更稳，但仍非并发安全
- JDK 8 的 `hash` 扰动更简洁，树节点用 `TreeNode`

```java
static final int hash(Object key) {
    int h;
    return (key == null) ? 0 : (h = key.hashCode()) ^ (h >>> 16);
}
```

面试收束：先讲扰动、定位、冲突、扩容四步，再补 0.75、8/6、2 的幂和 JDK7/8 差异。最后强调 HashMap 不能当并发容器。
