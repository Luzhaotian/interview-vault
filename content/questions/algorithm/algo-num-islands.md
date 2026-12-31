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
answerFocus: 遍历网格，遇到尚未访问的陆地就计数加一，并用 DFS 或 BFS 把整座岛标记掉。每个格子最多访问一次，时间复杂度与网格大小成正比。
followUps:
  - question: DFS 和 BFS 在这题里有什么差别？
    answer: 都能把连通的陆地淹掉并计数，结果一样。DFS 写法短，BFS 更不容易因为深递归爆栈。
  - question: 如果要求最大岛屿面积呢？
    answer: 遍历时对每座岛做一次搜索，过程中累计格子数，最后取最大值。访问过的陆地要标记，避免重复计算。
---

把网格看成图。每发现一块还没访问过的陆地，就说明找到一座新岛，然后把与它连通的陆地全部标记：

```js
function numIslands(grid) {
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

DFS 和 BFS 都能把整座岛走完。直接改原网格可以省掉访问数组；如果不能改输入，就另建 `visited`。最大岛屿面积是同一套遍历，只是把计数改成统计每座岛的格子数。
