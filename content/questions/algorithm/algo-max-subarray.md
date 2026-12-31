---
id: algo-max-subarray
title: 最大子数组和怎么做？
category: 算法
difficulty: medium
tags:
  - 动态规划
  - 数组
question: 给定一个整数数组，求连续子数组的最大和。请说明 Kadane 算法。
answerFocus: 扫描数组时维护“以当前元素结尾的最大和”。如果前面的和已经是负数，就从当前元素重新开始。全程记录全局最大值，时间复杂度 O(n)。
followUps:
  - question: 如果还要返回子数组起止下标呢？
    answer: 在 Kadane 更新当前和时记录候选起点，一旦刷新全局最大和，就同步记下起止下标。
  - question: 全是负数时应该返回什么？
    answer: 按常见题意应返回最大的那个负数，也就是最不亏的一段。不要初始化成 0，否则会错成空数组。
---

关键观察：如果当前前缀和已经小于 0，它对后面只会拖累，不如丢掉。

```js
function maxSubArray(nums) {
  let best = nums[0]
  let current = nums[0]
  for (let i = 1; i < nums.length; i += 1) {
    current = Math.max(nums[i], current + nums[i])
    best = Math.max(best, current)
  }
  return best
}
```

这也是动态规划：`dp[i] = max(nums[i], dp[i-1] + nums[i])`。如果题目要求返回区间，就在 `current` 重新从 `nums[i]` 开始时更新起点，在 `best` 变大时记录终点。
