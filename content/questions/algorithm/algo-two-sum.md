---
id: algo-two-sum
title: 两数之和怎么做？
category: 算法
hot: true
difficulty: easy
tags:
  - 哈希表
  - 数组
question: 给定整数数组和目标值，找出和为目标值的两个下标。请说明最优思路和复杂度。
answerFocus: 用哈希表记录已经遍历过的值和对应下标。对当前值 x，查找 target - x 是否出现过。时间复杂度 O(n)，空间复杂度 O(n)。
followUps:
  - question: 如果数组有序，还能怎么做？
    answer: 用左右双指针：和小于目标就左指针右移，和大于目标就右指针左移。有序把查找变成线性扫描。
  - question: 如果要返回所有不重复组合呢？
    answer: 先排序，再用双指针向中间收缩，遇到重复值就跳过。这样能收集所有和为目标且去重后的数对。
---

暴力做法是两层循环，时间复杂度 `O(n^2)`。更合适的是一遍扫描：

```js
function twoSum(nums, target) {
  const seen = new Map()
  for (let i = 0; i < nums.length; i += 1) {
    const need = target - nums[i]
    if (seen.has(need)) return [seen.get(need), i]
    seen.set(nums[i], i)
  }
  return []
}
```

如果数组已经有序，可以用左右双指针，空间降到 `O(1)`。面试时先讲清哈希表方案，再补充有序数组的变体。
