---
id: algo-cycle-list
title: 如何判断链表有环？
category: 算法
hot: true
difficulty: easy
tags:
  - 链表
  - 快慢指针
question: 给定一个链表，请判断它是否有环，并说明为什么快慢指针可行。
answerFocus: 用快慢指针：慢指针每次走一步，快指针每次走两步。如果有环，两者一定会相遇；如果快指针走到空，就没有环。
followUps:
  - question: 如果还要找到环的入口呢？
    answer: 相遇后，把其中一个指针放回头节点，然后两者都每次走一步，再次相遇的位置就是入口。
  - question: 用哈希表也能做吗？
    answer: 能。遍历时把访问过的节点放进集合，再次遇到同一节点就说明有环。代价是额外空间。
---

快慢指针是这题的标准做法：

```js
function hasCycle(head) {
  let slow = head
  let fast = head
  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
    if (slow === fast) return true
  }
  return false
}
```

有环时，快指针会在环里追上慢指针。没有环时，快指针会先到达末尾。时间复杂度 `O(n)`，空间复杂度 `O(1)`。
