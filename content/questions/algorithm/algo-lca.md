---
id: algo-lca
title: 二叉树最近公共祖先怎么求？
category: 算法
hot: true
difficulty: medium
tags:
  - 二叉树
  - 递归
question: 给定二叉树和两个节点，请找出它们的最近公共祖先。
answerFocus: 递归遍历左右子树。如果当前节点就是其中一个目标，或左右两边分别找到了目标，当前节点就是最近公共祖先。
followUps:
  - question: 如果是二叉搜索树，能怎么简化？
    answer: 利用大小关系往一边走。两个值分别落在当前节点两侧时，当前节点就是答案。
  - question: 如果节点带父指针呢？
    answer: 可以先把其中一个节点到根的路径放进集合，再让另一个节点向上走，第一次遇到的公共节点就是答案。
---

普通二叉树可以后序遍历：

```js
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root
  const left = lowestCommonAncestor(root.left, p, q)
  const right = lowestCommonAncestor(root.right, p, q)
  if (left && right) return root
  return left || right
}
```

左右都找到，说明分叉点就是最近公共祖先。如果只有一边有结果，就把那边的结果继续向上传。
