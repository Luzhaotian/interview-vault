---
id: algo-lis
title: 最长递增子序列怎么求？
category: 算法
hot: true
difficulty: medium
tags:
  - 动态规划
  - 二分
question: 给定一个整数数组，请求最长严格递增子序列的长度。
answerFocus: 最直观的动态规划是：dp[i] 表示以 nums[i] 结尾的最长递增子序列长度，答案取最大值，时间复杂度 O(n^2)。更优做法是维护一个递增数组，并用二分更新，时间复杂度 O(n log n)。子序列可以不连续，但要保持原来的相对顺序，不能和子数组混为一谈。面试时要能处理空数组、全递减和有重复值的情况。如果还要输出具体序列，需要记录前驱下标。
followUps:
  - question: 子序列和子数组有什么区别？
    answer: 子数组必须连续，子序列可以不连续，但要保持原来的相对顺序。LIS 允许跳过元素，所以不能直接套最长递增子数组的扫描。
  - question: 如果还要输出具体序列呢？
    answer: 在动态规划时额外记录前驱下标，最后从最长结尾往回追溯。二分做法也能记路径，但面试里 O(n^2) DP 更容易把序列还原讲清楚。
  - question: 为什么维护的递增数组长度等于 LIS，却不一定是真实子序列？
    answer: 那个数组只是为了让“能接上的最小结尾”尽量小，方便后面的数接上来。它的长度是对的，内容可能不是原数组中某一段真实子序列。要输出序列必须另记前驱。
---

先分清：子序列不要求连续。

`O(n^2)` 动态规划：

```js
function lengthOfLIS(nums) {
  if (nums.length === 0) return 0
  const dp = Array(nums.length).fill(1)
  let best = 1
  for (let i = 0; i < nums.length; i += 1) {
    for (let j = 0; j < i; j += 1) {
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1)
    }
    best = Math.max(best, dp[i])
  }
  return best
}
```

`O(n log n)` 做法：维护 tails，`tails[k]` 表示长度为 `k+1` 的递增子序列的最小结尾。

```js
function lengthOfLISFast(nums) {
  const tails = []
  for (const num of nums) {
    let left = 0
    let right = tails.length
    while (left < right) {
      const mid = Math.floor((left + right) / 2)
      if (tails[mid] < num) left = mid + 1
      else right = mid
    }
    tails[left] = num
  }
  return tails.length
}
```

边界：空数组返回 0；严格递增时相等值不能接上，二分里要用 `tails[mid] < num`。

面试收束：LIS 先写 O(n^2) DP 讲清状态，再补二分优化。始终强调子序列不必连续。
