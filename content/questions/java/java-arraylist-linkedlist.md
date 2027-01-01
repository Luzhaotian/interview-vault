---
id: java-arraylist-linkedlist
title: ArrayList 和 LinkedList 怎么选？
category: Java
hot: true
difficulty: easy
tags:
  - ArrayList
  - LinkedList
  - 集合
question: 请比较 ArrayList 和 LinkedList 的底层结构、访问和插入删除差异，以及实际开发中怎么选。
answerFocus: ArrayList 基于动态数组，按下标访问快，中间插入删除可能要搬移元素。LinkedList 基于双向链表，按下标访问要顺着走，但在已定位节点处插入删除更直接。大多数随机访问和遍历场景优先 ArrayList。
followUps:
  - question: 为什么 ArrayList 中间插入不一定总是很慢？
    answer: 如果插入位置靠近末尾，搬移元素较少。真正昂贵的是在很前面插入，并且列表很长。
  - question: LinkedList 是不是只要插入就是 O(1)？
    answer: 只有已经拿到那个节点时，改指针才快。如果还要先按下标找到位置，查找本身可能是 O(n)。
---

`ArrayList`：

- 底层是数组
- `get(i)` 快
- 末尾追加通常很快
- 中间插入删除可能搬移后面元素
- 内存更紧凑

`LinkedList`：

- 底层是双向链表
- 按下标访问要遍历
- 头尾插入删除方便
- 每个节点都有额外指针开销

实际开发里，列表大多数操作是遍历和按下标读取，所以更常见的是 `ArrayList`。只有明确需要频繁在两端操作，或已经持有节点位置时，再考虑 `LinkedList`。
