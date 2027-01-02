---
id: algo-dp-knapsack
title: 0/1 背包怎么做？
category: 算法
hot: true
difficulty: medium
tags:
  - 动态规划
  - 背包
question: 每件物品只能选一次，在容量限制下怎样求最大价值？请说明状态转移和空间优化。
answerFocus: 0/1 背包定义 dp[i][w] 为前 i 件物品、容量 w 时的最大价值。对第 i 件，不选就沿用 dp[i-1][w]，选就要求 w >= weight[i]，并取 dp[i-1][w-weight[i]] + value[i]。可以压成一维，但容量必须从大到小遍历，否则同一件会被用多次。完全背包才从小到大。时间复杂度 O(nW)，空间可优化到 O(W)。面试时要处理容量为 0、物品比容量还重、以及恰好装满和不一定装满的差别。
followUps:
  - question: 为什么一维 0/1 背包要从大到小枚举容量？
    answer: 从小到大时，dp[w - weight] 可能已经用过当前物品，同一件会被选多次，变成完全背包。从大到小能保证转移来自上一轮尚未使用当前物品的状态。
  - question: 完全背包和 0/1 背包差在哪？
    answer: 完全背包每件物品可以选无限次，一维时容量从小到大枚举。0/1 每件最多一次，必须从大到小。状态定义可以很像，遍历方向决定语义。
  - question: 如果问的是能否恰好装满，而不是最大价值呢？
    answer: 把状态改成布尔值：dp[w] 表示能否凑出容量 w。转移是 dp[w] = dp[w] 或 dp[w - weight]。初始 dp[0] = true，其余为 false。
---

二维写法最容易讲清：

```js
function knapsack(weights, values, capacity) {
  const n = weights.length
  const dp = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0))

  for (let i = 1; i <= n; i += 1) {
    const weight = weights[i - 1]
    const value = values[i - 1]
    for (let w = 0; w <= capacity; w += 1) {
      dp[i][w] = dp[i - 1][w]
      if (w >= weight) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - weight] + value)
      }
    }
  }

  return dp[n][capacity]
}
```

一维优化：

```js
function knapsack1d(weights, values, capacity) {
  const dp = Array(capacity + 1).fill(0)
  for (let i = 0; i < weights.length; i += 1) {
    for (let w = capacity; w >= weights[i]; w -= 1) {
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i])
    }
  }
  return dp[capacity]
}
```

边界：

- 容量为 0，价值为 0
- 所有物品都超重，答案为 0
- 价值和重量数组长度必须一致
- 如果要求恰好装满，不能简单用最大价值的初始化，否则装不满的状态也会被算进去

复杂度：状态数 `n * W`，每个状态常数转移，时间 `O(nW)`。注意这是伪多项式，W 是容量数值，不是输入长度的线性函数。

面试收束：0/1 背包先写二维选或不选，再压成一维并从大到小扫容量。遍历方向写反，题意就变了。
