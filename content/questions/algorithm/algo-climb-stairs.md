---
id: algo-climb-stairs
title: 爬楼梯怎么用动态规划做？
category: 算法
difficulty: easy
tags:
  - 动态规划
question: 每次可以爬 1 或 2 阶，到第 n 阶有多少种走法？请说明状态转移。
answerFocus: 到第 n 阶的最后一步只能来自 n-1 或 n-2，所以 dp[n] = dp[n-1] + dp[n-2]。这就是斐波那契。可以用滚动变量把空间降到 O(1)。时间复杂度 O(n)。初始值通常是 dp[0] = 1 或直接设 dp[1] = 1、dp[2] = 2，前后要一致。面试时还要能处理 n 为 0 或 1 的边界，以及一次可以爬 1、2、3 阶的变体。
followUps:
  - question: 如果一次可以爬 1、2、3 阶呢？
    answer: 状态仍是到第 n 阶的方法数，转移改成 dp[n] = dp[n-1] + dp[n-2] + dp[n-3]。注意 n 小于 3 时的初始值要单独写对。
  - question: 为什么这题适合讲清最优子结构？
    answer: 到第 n 阶只能从 n-1 或 n-2 过来，大问题的方案数完全由更小子问题决定，没有后效性。先定义状态，再写转移，是动态规划题的标准开口。
  - question: 为什么可以用两个变量滚动？
    answer: 计算 dp[n] 只依赖前两项，更早的值用不到。用两个变量保存前两项，就能把空间从 O(n) 降到 O(1)。如果还要输出路径，就不能这么压。
---

定义 `dp[i]` 为到达第 `i` 阶的方法数。最后一步只有两种：

- 从 `i-1` 再爬 1 阶
- 从 `i-2` 再爬 2 阶

```js
function climbStairs(n) {
  if (n <= 2) return n
  let prev2 = 1
  let prev1 = 2
  for (let i = 3; i <= n; i += 1) {
    const curr = prev1 + prev2
    prev2 = prev1
    prev1 = curr
  }
  return prev1
}
```

如果保留数组，更方便讲状态：

```js
function climbStairsDp(n) {
  if (n <= 1) return 1
  const dp = Array(n + 1).fill(0)
  dp[1] = 1
  dp[2] = 2
  for (let i = 3; i <= n; i += 1) {
    dp[i] = dp[i - 1] + dp[i - 2]
  }
  return dp[n]
}
```

边界：有的题目把 `n = 0` 视为 1 种，即不动；常见面试题 `n` 从 1 开始，`climbStairs(1) = 1`，`climbStairs(2) = 2`。先确认定义再写初始值。

复杂度：循环 n 次，时间 `O(n)`；滚动变量空间 `O(1)`。

面试收束：爬楼梯是最基础的一维 DP。先说最后一步从哪来，再写转移和初始值。
