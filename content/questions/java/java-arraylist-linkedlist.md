---
id: java-arraylist-linkedlist
title: ArrayList 和 LinkedList 怎么选？
category: Java
hot: true
difficulty: medium
tags:
  - ArrayList
  - LinkedList
  - 集合
question: 请比较 ArrayList 和 LinkedList 的底层结构、随机访问、插入删除和内存开销，并说明扩容、迭代器 fail-fast 以及实际开发中怎么选。
answerFocus: ArrayList 基于动态数组，按下标访问是 O(1)，末尾追加均摊很快，中间插入删除可能要搬移元素。默认容量 10，不够时大约扩成 1.5 倍。LinkedList 基于双向链表，按下标访问要顺着走，是 O(n)；只有已经拿到节点时，改指针才是 O(1)。每个节点都有前后指针开销，缓存局部性也更差。大多数随机访问、遍历和尾部追加场景优先 ArrayList。两者都是 fail-fast，遍历时结构性修改可能抛 ConcurrentModificationException。
followUps:
  - question: 为什么 ArrayList 中间插入不一定总是很慢？
    answer:
      插入要搬移插入点后面的元素。如果位置靠近末尾，搬移很少。真正昂贵的是在很前面插入，并且列表很长。
      批量在尾部追加时，ArrayList 通常仍然更快，因为内存连续。
  - question: LinkedList 是不是只要插入就是 O(1)？
    answer:
      只有已经拿到那个节点时，改前后指针才快。如果还要先按下标找到位置，查找本身是 O(n)，整体并没有优势。
      LinkedList 实现了 Deque，头尾操作方便，但这不等于任意位置插入都快。
  - question: ArrayList 扩容时做什么？
    answer:
      容量不够时分配更大的数组，把旧元素拷过去。默认大约扩到原来的 1.5 倍。能预估大小时，构造时指定容量或 ensureCapacity，减少拷贝。
      扩容是均摊成本，不是每次 add 都扩。
---

`ArrayList`：

- 底层 `Object[]`
- `get(i)`、`set(i)` 是 O(1)
- 尾部 `add` 均摊 O(1)
- 中间插入删除要 `System.arraycopy`
- 内存紧凑，CPU 缓存友好

`LinkedList`：

- 双向链表，节点含 prev、item、next
- `get(i)` 从两端走近的一头遍历，仍是 O(n)
- 头尾插入删除方便
- 每个元素额外指针开销，对象分散

```java
List<String> list = new ArrayList<>();
list.add("a");
list.get(0);
```

实际开发里，列表大多数操作是遍历和按下标读取，所以更常见的是 `ArrayList`。需要当队列或双端队列时，优先 `ArrayDeque`，而不是 `LinkedList`。

两者都不是线程安全的。多线程同时改，可能丢数据或抛异常。并发场景用 `CopyOnWriteArrayList` 或外部加锁，并想清楚读写比例。

迭代器 fail-fast：增强 for 遍历时如果直接 `list.remove`，可能抛 `ConcurrentModificationException`。应使用迭代器自己的 `remove`，或 `removeIf`。

面试收束：不要背“链表插入快”。先问有没有随机访问、插入前要不要先查找。多数业务列表选 ArrayList。
