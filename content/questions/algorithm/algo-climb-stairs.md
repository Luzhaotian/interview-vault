---
id: algo-climb-stairs
title: 爬楼梯怎么用动态规划做？
category: 算法
difficulty: easy
tags:
  - 动态规划
question: 每次可以爬 1 或 2 阶，到第 n 阶有多少种走法？请说明状态转移。
answerFocus: 到第 n 阶的最后一步只能来自 n-1 或 n-2，所以 dp[n] = dp[n-1] + dp[n-2]。这就是斐波那契。可以用滚动变量把空间降到 O(1)。
followUps:
  - question: 如果一次可以爬 1、2、3 阶呢？
    answer: 状态仍是到第 n 阶的方法数，转移改成 dp[n] = dp[n-1] + dp[n-2] + dp[n-3]。注意 n 小于 3 时的初始值。
  - question: 为什么这题适合讲清最优子结构？
    answer: 到第 n 阶只能从 n-1 或 n-2 过来，大问题的最优/方案数完全由更小子问题决定，没有后效性。
---

定义 `dp[i]` 为到达第 `i` 阶的方法数。最后一步只有两种：

- 从 `i-1` 再爬 1 阶
- 从 `i-2` 再爬 2 阶

所以：

```js
function climbStairs(n) {
  if (n <= 2) return n
  let prev2 = 1
  let prev1 = 2
  for (let i = 3; i <= n; i += 1) {
    const current = prev1 + prev2
    prev2 = prev1
    prev1 = current
  }
  return prev1
}
```

时间复杂度 `O(n)`，空间 `O(1)`。面试时先写出递归会重复计算，再引出记忆化或递推。
