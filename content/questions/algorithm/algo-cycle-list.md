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
answerFocus: 用快慢指针：慢指针每次走一步，快指针每次走两步。如果有环，两者一定会相遇；如果快指针走到空，就没有环。时间复杂度 O(n)，空间复杂度 O(1)。也可以用哈希表记录访问过的节点，但要额外空间。如果还要找环入口，相遇后把其中一个指针放回头节点，两者再同步走，再次相遇处就是入口。面试时要能处理空链表、单节点自环和无环链表。
followUps:
  - question: 如果还要找到环的入口呢？
    answer: 相遇后，把其中一个指针放回头节点，然后两者都每次走一步，再次相遇的位置就是入口。这依赖环长和入口前距离的数量关系，面试里能讲清结论即可，最好也能写出代码。
  - question: 用哈希表也能做吗？
    answer: 能。遍历时把访问过的节点放进集合，再次遇到同一节点就说明有环。代价是额外空间 O(n)。快慢指针的优势是常数空间。
  - question: 为什么快指针一次走两步就能保证相遇？
    answer: 进入环后，快指针相对慢指针每次多走一步，距离会逐步缩小，最终一定会碰上。不会出现永远追不上的情况。无环时快指针会先到达末尾。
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

找入口：

```js
function detectCycle(head) {
  let slow = head
  let fast = head
  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
    if (slow === fast) {
      let ptr = head
      while (ptr !== slow) {
        ptr = ptr.next
        slow = slow.next
      }
      return ptr
    }
  }
  return null
}
```

边界：

- 空链表、单节点无环，返回 false
- 单节点指向自己，算有环
- 循环条件必须先保证 `fast` 和 `fast.next` 存在，否则会读空指针

复杂度：时间和链表长度成正比，`O(n)`；快慢指针额外空间 `O(1)`。

面试收束：判环用快慢指针，找入口再让一头回到起点。先保证指针安全移动，再谈相遇。
