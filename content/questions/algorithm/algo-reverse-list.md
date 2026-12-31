---
id: algo-reverse-list
title: 如何反转链表？
category: 算法
hot: true
difficulty: easy
tags:
  - 链表
question: 请分别说明迭代和递归反转单链表的思路，并给出复杂度。
answerFocus: 迭代时用 prev、curr、next 三个指针逐个掉头；递归先反转后面的子链表，再把当前节点接到后面。两种做法时间都是 O(n)，迭代空间 O(1)，递归空间 O(n)。
followUps:
  - question: 如何反转链表的某一段？
    answer: 先走到反转起点的前驱，再对区间做头插或迭代反转，最后把前驱、反转后的头尾重新接上。
  - question: 为什么改指针前要先保存 next？
    answer: 当前节点的 next 一旦改成指向前驱，就找不到原来的后继了。必须先把后继存下来，才能继续往后走。
---

迭代写法记住三步：

1. 先保存 `curr.next`
2. 让 `curr.next` 指向 `prev`
3. `prev` 和 `curr` 一起向前走

最后 `prev` 就是新头节点。改指针前一定要先存下一个节点，否则链会断。

递归则是先走到尾部，回来时让下一个节点指向自己，再把自己的 next 清空。面试优先写迭代，因为它更不容易栈溢出，也更容易讲清楚。
