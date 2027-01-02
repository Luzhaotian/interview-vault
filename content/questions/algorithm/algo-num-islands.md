---
id: algo-num-islands
title: 岛屿数量怎么求？
category: 算法
hot: true
difficulty: medium
tags:
  - DFS
  - BFS
  - 网格
question: 给定由 1 和 0 组成的网格，上下左右相连的 1 算同一座岛，求岛屿数量。
answerFocus: 遍历网格，遇到尚未访问的陆地就计数加一，并用 DFS 或 BFS 把整座岛标记掉。每个格子最多访问一次，时间复杂度与网格大小成正比。DFS 写法短，BFS 更不容易因为深递归爆栈。访问过的陆地要标记，避免重复计算。面试时还要能改成求最大岛屿面积，并处理空网格、全是水和斜向不算连通的约定。
followUps:
  - question: DFS 和 BFS 在这题里有什么差别？
    answer: 都能把连通的陆地淹掉并计数，结果一样。DFS 写法短，BFS 更不容易因为深递归爆栈。网格很大时，面试里主动提一句递归深度风险会更稳。
  - question: 如果要求最大岛屿面积呢？
    answer: 遍历时对每座岛做一次搜索，过程中累计格子数，最后取最大值。访问过的陆地要标记，避免重复计算。思路仍是“发现新岛再淹掉整座岛”。
  - question: 为什么对角线相连通常不算同一座岛？
    answer: 常见题意只认上下左右四个方向。斜向相连要按八方向，答案会变。动手前先确认连通定义，避免写对了搜索却用错邻居。
---

把网格看成图。每发现一块还没访问过的陆地，就说明找到一座新岛，然后把与它连通的陆地全部标记：

```js
function numIslands(grid) {
  if (!grid.length || !grid[0].length) return 0
  const rows = grid.length
  const cols = grid[0].length
  let count = 0

  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== '1') return
    grid[r][c] = '0'
    dfs(r + 1, c)
    dfs(r - 1, c)
    dfs(r, c + 1)
    dfs(r, c - 1)
  }

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (grid[r][c] === '1') {
        count += 1
        dfs(r, c)
      }
    }
  }

  return count
}
```

注意题目里格子经常是字符 `'1'` / `'0'`，不要和数字 1 混用。如果不允许改原网格，就另开 visited。

边界：空网格返回 0；全是水返回 0；全是陆地返回 1。

复杂度：每个格子常数次访问，时间 `O(mn)`。DFS 最坏栈深 `O(mn)`。

面试收束：岛屿数量就是网格连通块计数。遇到新陆地加一，再把整座岛标记掉。
