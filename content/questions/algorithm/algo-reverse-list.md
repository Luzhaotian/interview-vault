---
id: algo-reverse-list
title: 如何反转链表？
category: 算法
hot: true
difficulty: easy
tags:
  - 链表
question: 请分别说明迭代和递归反转单链表的思路，并给出复杂度。
answerFocus: 迭代时用 prev、curr、next 三个指针逐个掉头；递归先反转后面的子链表，再把当前节点接到后面。两种做法时间都是 O(n)，迭代空间 O(1)，递归空间 O(n)。改指针前必须先保存 next，否则找不到原来的后继。面试时还要能处理空链表、单节点，以及反转其中一段的变体。
followUps:
  - question: 如何反转链表的某一段？
    answer: 先走到反转起点的前驱，再对区间做头插或迭代反转，最后把前驱、反转后的头尾重新接上。常用哑节点处理从头开始反转的情况。
  - question: 为什么改指针前要先保存 next？
    answer: 当前节点的 next 一旦改成指向前驱，就找不到原来的后继了。必须先把后继存下来，才能继续往后走。这是链表题最常见的断链原因。
  - question: 递归反转的终止条件是什么？
    answer: 当前节点为空，或当前节点已经是尾节点时返回。回溯时让 head.next.next = head，再把 head.next 置空，避免成环。链表很长时递归可能爆栈，面试里要主动提一句。
---

迭代写法记住三步：先保存 `curr.next`，再掉头，再整体向前。

```js
function reverseList(head) {
  let prev = null
  let curr = head
  while (curr) {
    const next = curr.next
    curr.next = prev
    prev = curr
    curr = next
  }
  return prev
}
```

递归写法：

```js
function reverseListRecursive(head) {
  if (!head || !head.next) return head
  const newHead = reverseListRecursive(head.next)
  head.next.next = head
  head.next = null
  return newHead
}
```

边界：

- `head` 为空，直接返回空
- 只有一个节点，反转后还是它自己
- 不要丢失原头节点之后的链

复杂度：都要走完 n 个节点，时间 `O(n)`。迭代只用几个指针，空间 `O(1)`；递归调用栈是 `O(n)`。

面试收束：迭代靠三指针，递归靠先反转后半段再接头。能当场画出指针变化，比背代码更重要。
