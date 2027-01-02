---
id: algo-max-subarray
title: 最大子数组和怎么做？
category: 算法
hot: true
difficulty: medium
tags:
  - 动态规划
  - 数组
question: 给定一个整数数组，求连续子数组的最大和。请说明 Kadane 算法。
answerFocus: 扫描数组时维护“以当前元素结尾的最大和”。如果前面的和已经是负数，就从当前元素重新开始。全程记录全局最大值，时间复杂度 O(n)，空间复杂度 O(1)。全是负数时不能把答案初始化成 0，否则会错成空数组。面试时还要能返回起止下标，并说明子数组必须连续，不能和子序列混为一谈。
followUps:
  - question: 如果还要返回子数组起止下标呢？
    answer: 在 Kadane 更新当前和时记录候选起点，一旦刷新全局最大和，就同步记下起止下标。重新开始一段时，把候选起点改成当前位置。
  - question: 全是负数时应该返回什么？
    answer: 按常见题意应返回最大的那个负数，也就是最不亏的一段。不要初始化成 0，否则会错成空数组。循环从第一个元素开始更新最大值。
  - question: 这题和最大子序列和有什么不同？
    answer: 子数组必须连续，Kadane 才能靠“接上一段或重开一段”做。子序列可以跳过元素，负数通常直接不选，除非题目要求非空。两者状态定义不同。
---

关键观察：如果当前前缀和已经小于 0，它对后面只会拖累，不如丢掉。

```js
function maxSubArray(nums) {
  let curr = nums[0]
  let best = nums[0]
  for (let i = 1; i < nums.length; i += 1) {
    curr = Math.max(nums[i], curr + nums[i])
    best = Math.max(best, curr)
  }
  return best
}
```

带下标的写法：

```js
function maxSubArrayRange(nums) {
  let curr = nums[0]
  let best = nums[0]
  let start = 0
  let bestStart = 0
  let bestEnd = 0

  for (let i = 1; i < nums.length; i += 1) {
    if (curr < 0) {
      curr = nums[i]
      start = i
    } else {
      curr += nums[i]
    }
    if (curr > best) {
      best = curr
      bestStart = start
      bestEnd = i
    }
  }

  return { sum: best, start: bestStart, end: bestEnd }
}
```

边界：空数组要按题目约定处理，常见实现假设至少有一个元素。单元素数组答案就是它自己。

复杂度：一遍扫描，时间 `O(n)`，额外空间 `O(1)`。

面试收束：Kadane 维护以当前位置结尾的最大和。负数前缀丢掉，全局最大值单独记，初始化不要写成 0。
