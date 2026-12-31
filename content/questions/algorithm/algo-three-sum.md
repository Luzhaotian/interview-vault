---
id: algo-three-sum
title: 三数之和怎么做？
category: 算法
hot: true
difficulty: medium
tags:
  - 双指针
  - 排序
  - 数组
question: 给定整数数组，找出所有和为 0 且不重复的三元组。请说明思路和复杂度。
answerFocus: 先排序，枚举第一个数，再用左右双指针找另外两个数。遇到重复值要跳过，避免结果重复。时间复杂度 O(n^2)，额外空间主要来自排序。
followUps:
  - question: 为什么排序后可以用双指针？
    answer: 固定一个数后，另外两数之和随指针移动单调变化：和小了就左指针右移，和大了就右指针左移。
  - question: 如果改成最接近目标值的三数之和呢？
    answer: 同样排序加双指针，但不再只收集等于目标的组合，而是持续更新与目标和差值最小的那组。
---

先排序，再固定一个数，把问题收成两数之和：

```js
function threeSum(nums) {
  nums.sort((a, b) => a - b)
  const result = []
  for (let i = 0; i < nums.length - 2; i += 1) {
    if (i > 0 && nums[i] === nums[i - 1]) continue
    let left = i + 1
    let right = nums.length - 1
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right]
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]])
        while (left < right && nums[left] === nums[left + 1]) left += 1
        while (left < right && nums[right] === nums[right - 1]) right -= 1
        left += 1
        right -= 1
      } else if (sum < 0) left += 1
      else right -= 1
    }
  }
  return result
}
```

排序后，和偏小就左指针右移，偏大就右指针左移。跳过相同值是为了去重。面试时先讲清 `O(n^2)`，再说明为什么不能直接三层循环。
