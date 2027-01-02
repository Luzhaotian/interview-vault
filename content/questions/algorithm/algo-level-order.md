---
id: algo-level-order
title: 二叉树层序遍历怎么做？
category: 算法
hot: true
difficulty: medium
tags:
  - 二叉树
  - 队列
question: 请说明二叉树层序遍历的做法，以及如何按层收集结果。
answerFocus: 用队列做广度优先遍历。每次先记录当前队列长度，这一层有多少节点就处理多少个，再把子节点入队。时间复杂度 O(n)，空间复杂度最坏 O(n)。按层收集时不要把下一层节点算进当前层。面试时还要能改成锯齿形遍历，并说明层序和递归前序的访问顺序不同。
followUps:
  - question: 如何按锯齿形一层从左到右、一层从右到左？
    answer: 仍按层遍历，奇数层或偶数层把当前层结果反转后再收集。也可以用双端队列按层方向插入。关键是层与层之间方向交替，同一层内部顺序要稳定。
  - question: 层序遍历和递归前序有什么不同？
    answer: 层序按深度一层层走，通常用队列；前序是根左右，递归或栈按深度优先。访问顺序和适用问题都不同。求最短层数、按层输出时用层序更直接。
  - question: 为什么每一层开始时要先记下 queue.length？
    answer: 处理当前层时会不断把下一层节点推进队列。如果不先记下长度，循环条件会把新入队的节点也算进当前层。这个 size 就是“这一层还剩几个”。
---

层序遍历按深度一层层访问，适合用队列：

1. 根节点入队
2. 记录当前层节点数
3. 依次出队、收集值、把左右孩子入队
4. 当前层处理完，进入下一层

```js
function levelOrder(root) {
  if (!root) return []
  const result = []
  const queue = [root]

  while (queue.length) {
    const size = queue.length
    const level = []
    for (let i = 0; i < size; i += 1) {
      const node = queue.shift()
      level.push(node.val)
      if (node.left) queue.push(node.left)
      if (node.right) queue.push(node.right)
    }
    result.push(level)
  }

  return result
}
```

边界：空树返回空数组；只有根节点返回 `[[root.val]]`。

复杂度：每个节点入队出队一次，时间 `O(n)`。队列里最多同时存在一层的节点，最坏接近 `O(n)`。

面试收束：层序就是 BFS 加按层切分。先记 `size`，再处理当前层，是这题最关键的细节。
