---
id: algo-union-find
title: 并查集解决什么问题？
category: 算法
hot: true
difficulty: medium
tags:
  - 并查集
  - 图
question: 请说明并查集的查找、合并和路径压缩，并说明它适合哪些连通性问题。
answerFocus: 并查集维护若干不相交集合，支持查某个元素属于哪个集合，以及把两个集合合并。查找时做路径压缩，合并时按秩或按大小挂接，均摊复杂度接近 O(1)。它适合动态连通性、岛屿合并、判断图是否成环、账户合并这类“是否同一组”的问题。不适合需要最短路或具体路径的场景。面试时要能手写 find 和 union，并处理自己和自己合并、以及合并后集合数量怎么减。
followUps:
  - question: 路径压缩和按秩合并分别做什么？
    answer: 路径压缩让查找过的节点直接挂到根上，下次查找更快。按秩合并让矮树挂到高树下，避免退化成链表。两者一起用，操作才接近常数。
  - question: 并查集怎么判断无向图有没有环？
    answer: 遍历每条边，如果两端已经在同一集合，再连这条边就会成环。否则把两端合并。适合离线判断连通和环，不直接给出环上的具体路径。
  - question: 岛屿数量能用并查集做吗？
    answer: 能。把每个陆地格子当成节点，相邻陆地合并，最后统计根节点数量。网格题 DFS/BFS 更直观，但动态加陆地或合并岛屿时，并查集更合适。
---

核心就是两个操作：

```js
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i)
    this.rank = Array(n).fill(0)
    this.count = n
  }

  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x])
    return this.parent[x]
  }

  union(a, b) {
    const ra = this.find(a)
    const rb = this.find(b)
    if (ra === rb) return false
    if (this.rank[ra] < this.rank[rb]) this.parent[ra] = rb
    else if (this.rank[ra] > this.rank[rb]) this.parent[rb] = ra
    else {
      this.parent[rb] = ra
      this.rank[ra] += 1
    }
    this.count -= 1
    return true
  }
}
```

用它做“朋友圈”或连通分量计数：

```js
function countComponents(n, edges) {
  const uf = new UnionFind(n)
  for (const [a, b] of edges) uf.union(a, b)
  return uf.count
}
```

判断无向图是否有环：

```js
function hasCycle(n, edges) {
  const uf = new UnionFind(n)
  for (const [a, b] of edges) {
    if (!uf.union(a, b)) return true
  }
  return false
}
```

边界：

- `n = 0` 时集合数为 0
- 没有边时，每个点各自成一组
- 重复合并同一对节点，第二次应返回 false
- 节点编号如果不是 `0..n-1`，要先映射

复杂度：在路径压缩和按秩合并下，单次操作均摊接近常数，m 次操作可按近似 `O(m)` 理解。

面试收束：并查集回答“现在是不是一家”。会写压缩查找和合并，就能覆盖连通性、成环和集合计数。
