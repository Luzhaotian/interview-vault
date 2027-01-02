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
answerFocus: 用哑节点和两个指针依次取较小节点接上。某一条链走完后，把另一条剩余部分直接接上。时间复杂度 O(m+n)，额外空间 O(1)，如果复用原节点就不新建节点。哑节点让头节点不必单独处理，最后返回 dummy.next。面试时还要能扩展到合并 K 个有序链表，并处理其中一条为空的边界。
followUps:
  - question: 如果要合并 K 个有序链表呢？
    answer: 可以用优先队列每次取出当前最小节点，复杂度是 O(N log K)；也可以分治两两合并。K 不大时，反复合并两条也能做，但更慢。
  - question: 为什么常用哑节点？
    answer: 哑节点让头节点不必单独处理，最后返回 dummy.next 即可。否则每次插入新头都要判断结果链是否为空，代码更容易漏。
  - question: 合并时相等节点先接哪边？
    answer: 通常先接左边或按题目稳定性要求处理。只要每次取较小值，最终仍然有序。若题目要求稳定，相等时保持原列表相对顺序即可。
---

两个链表都已有序，只需每次选择当前较小的节点接到结果后面：

```js
function mergeTwoLists(list1, list2) {
  const dummy = { val: 0, next: null }
  let tail = dummy
  let a = list1
  let b = list2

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

边界：

- 其中一条为空，直接返回另一条
- 两条都为空，返回空
- 有重复值时，按 `<=` 稳定地先取第一条也可以

复杂度：每个节点只被接一次，时间 `O(m+n)`；只用指针，额外空间 `O(1)`。

面试收束：合并有序链表就是双指针扫两遍输入。哑节点简化头处理，剩余段直接拼接。
