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
answerFocus: 最大深度等于左右子树最大深度的较大值再加一。空树深度为 0。递归和层序遍历都能做。
followUps:
  - question: 最小深度怎么求？
    answer: 不能简单套最大深度。如果一边为空，最小深度要看另一边；只有左右都存在时，才取较小值再加一。
  - question: 层序遍历怎么得到深度？
    answer: 按层往下走，每处理完一层深度加一。队列清空时的层数就是最大深度。
---

递归写法最直接：

```js
function maxDepth(root) {
  if (!root) return 0
  return Math.max(maxDepth(root.left), maxDepth(root.right)) + 1
}
```

它的含义是：当前节点的深度，取决于更深的那一侧子树。空节点返回 0，叶子节点返回 1。

如果面试官不想看递归，也可以改成层序遍历，一层一层数下去。
