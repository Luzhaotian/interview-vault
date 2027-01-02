---
id: algo-tree-depth
title: 二叉树最大深度怎么求？
category: 算法
hot: true
difficulty: easy
tags:
  - 二叉树
  - 递归
question: 给定一棵二叉树，请求它的最大深度。
answerFocus: 最大深度等于左右子树最大深度的较大值再加一。空树深度为 0。递归时间复杂度 O(n)，空间复杂度是递归栈深度，最坏 O(n)。层序遍历也能做，每处理完一层深度加一。最小深度不能简单套最大深度公式，一边为空时要看另一边。面试时要先问深度是按节点数还是边数，常见定义是根到最远叶子的节点数。
followUps:
  - question: 最小深度怎么求？
    answer: 不能简单套最大深度。如果一边为空，最小深度要看另一边；只有左右都存在时，才取较小值再加一。否则会把单边缺失误判成深度 1。
  - question: 层序遍历怎么得到深度？
    answer: 按层往下走，每处理完一层深度加一。队列清空时的层数就是最大深度。这种写法不依赖递归，树很深时更不容易爆栈。
  - question: 递归求深度的空间复杂度为什么不是 O(1)？
    answer: 递归调用会占用栈。平衡树大约是 O(log n)，退化成链表时是 O(n)。即便没有额外数组，也要把调用栈算进去。
---

递归写法最直接：

```js
function maxDepth(root) {
  if (!root) return 0
  return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1
}
```

层序写法：

```js
function maxDepthBfs(root) {
  if (!root) return 0
  const queue = [root]
  let depth = 0
  while (queue.length) {
    const size = queue.length
    depth += 1
    for (let i = 0; i < size; i += 1) {
      const node = queue.shift()
      if (node.left) queue.push(node.left)
      if (node.right) queue.push(node.right)
    }
  }
  return depth
}
```

最小深度要单独处理空边：

```js
function minDepth(root) {
  if (!root) return 0
  if (!root.left) return minDepth(root.right) + 1
  if (!root.right) return minDepth(root.left) + 1
  return Math.min(minDepth(root.left), minDepth(root.right)) + 1
}
```

边界：空树返回 0；只有根节点返回 1。

复杂度：每个节点访问一次，时间 `O(n)`。

面试收束：最大深度是左右较大值加一。最小深度遇到单边空节点时要走另一边，这是最常被追问的坑。
