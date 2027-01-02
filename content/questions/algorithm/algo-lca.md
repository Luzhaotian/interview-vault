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
answerFocus: 递归遍历左右子树。如果当前节点就是其中一个目标，或左右两边分别找到了目标，当前节点就是最近公共祖先。时间复杂度 O(n)，因为最坏要访问整棵树。如果是二叉搜索树，可以利用大小关系往一边走。如果节点带父指针，可以先把一条到根的路径放进集合，再让另一个节点向上走。面试时要处理两个节点相同、其中一个是另一个祖先的情况。
followUps:
  - question: 如果是二叉搜索树，能怎么简化？
    answer: 利用大小关系往一边走。两个值分别落在当前节点两侧时，当前节点就是答案。都比当前值小就走左边，都大就走右边。这样平均可以不到整树遍历。
  - question: 如果节点带父指针呢？
    answer: 可以先把其中一个节点到根的路径放进集合，再让另一个节点向上走，第一次遇到的公共节点就是答案。这类似求两条链表的交点。
  - question: 如果一个节点是另一个的祖先呢？
    answer: 按常见定义，祖先节点本身也可以是最近公共祖先。递归时一旦遇到其中一个目标就可以返回它，不必要求两个节点都在它的不同子树里。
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

含义：

- 左右都找到了，当前节点就是分叉点
- 只在一边找到，就把那一边的结果向上返回
- 当前节点本身是目标，也直接返回

BST 版本：

```js
function lowestCommonAncestorBst(root, p, q) {
  let node = root
  while (node) {
    if (p.val < node.val && q.val < node.val) node = node.left
    else if (p.val > node.val && q.val > node.val) node = node.right
    else return node
  }
  return null
}
```

边界：`p` 和 `q` 相同，答案就是它自己；题目通常保证两个节点都在树中。

复杂度：普通二叉树时间 `O(n)`，递归空间最坏 `O(n)`。

面试收束：LCA 看左右是否分别命中。普通树靠递归回传，BST 靠大小关系，带父指针就改走祖先链。
