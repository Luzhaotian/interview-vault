---
id: algo-merge-lists
title: 如何合并两个有序链表？
category: 算法
hot: true
difficulty: easy
tags:
  - 链表
  - 双指针
question: 给定两个升序链表，请合并成一个新的升序链表，并说明复杂度。
answerFocus: 用哑节点和两个指针依次取较小节点接上。时间复杂度 O(m+n)，空间复杂度 O(1) 额外指针。
followUps:
  - question: 如果要合并 K 个有序链表呢？
    answer: 可以用优先队列每次取出当前最小节点，复杂度是 O(N log K)；也可以分治两两合并。
  - question: 为什么常用哑节点？
    answer: 哑节点让头节点不必单独处理，最后返回 dummy.next 即可。
---

两个链表都已有序，只需每次选择当前较小的节点接到结果后面：

```js
function mergeTwoLists(a, b) {
  const dummy = { next: null }
  let tail = dummy
  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a
      a = a.next
    } else {
      tail.next = b
      b = b.next
    }
    tail = tail.next
  }
  tail.next = a || b
  return dummy.next
}
```

面试时先讲清双指针，再补充 K 路合并。
