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
answerFocus: 最直观的动态规划是：dp[i] 表示以 nums[i] 结尾的最长递增子序列长度，答案取最大值。更优的做法是维护递增数组，并用二分更新。
followUps:
  - question: 子序列和子数组有什么区别？
    answer: 子数组必须连续，子序列可以不连续，但要保持原来的相对顺序。
  - question: 如果还要输出具体序列呢？
    answer: 在动态规划时额外记录前驱下标，最后从最长结尾往回追溯。
---

先分清：子序列不要求连续。

`O(n^2)` 的动态规划很好讲：

```js
function lengthOfLIS(nums) {
  const dp = Array(nums.length).fill(1)
  let ans = 1
  for (let i = 0; i < nums.length; i += 1) {
    for (let j = 0; j < i; j += 1) {
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1)
    }
    ans = Math.max(ans, dp[i])
  }
  return ans
}
```

如果面试官追问优化，再讲维护一个递增尾巴数组，并用二分把复杂度降到 `O(n log n)`。
