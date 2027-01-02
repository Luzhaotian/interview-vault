---
id: algo-two-sum
title: 两数之和怎么做？
category: 算法
hot: true
difficulty: easy
tags:
  - 哈希表
  - 数组
question: 给定整数数组和目标值，找出和为目标值的两个下标。请说明最优思路、复杂度和边界情况。
answerFocus: 用哈希表记录已经遍历过的值和对应下标。对当前值 x，查找 target - x 是否出现过，找到就返回两个下标。时间复杂度 O(n)，空间复杂度 O(n)。必须先查再写入，避免同一个元素用两次。如果数组有序，可以用左右双指针把额外空间降到 O(1)。面试时还要问清能否假设恰有一组解、下标从 0 还是 1 开始，以及有重复值时怎么处理。
followUps:
  - question: 如果数组有序，还能怎么做？
    answer: 用左右双指针：和小于目标就左指针右移，和大于目标就右指针左移。有序把查找变成线性扫描，额外空间是 O(1)。如果原题要返回下标，排序前要记下原始下标。
  - question: 如果要返回所有不重复组合呢？
    answer: 先排序，再用双指针向中间收缩，遇到重复值就跳过。这样能收集所有和为目标且去重后的数对。时间复杂度变成 O(n log n)，主要花在排序。
  - question: 为什么不能先把所有数放进哈希表再查？
    answer: 可以，但要处理同一个下标被用两次的情况。更稳的是边走边查：当前元素只和它左边出现过的值配对。这样天然不会自己加自己，也能在找到后立刻返回。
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

思路：走到 `i` 时，只问“前面有没有 `target - nums[i]`”。有就返回，没有就把当前值和下标记下来。

边界：

- 空数组或不足两个元素，返回空
- 存在重复值，例如 `[3, 3]`、目标 6，应返回两个不同下标
- 负数和 0 都按同样逻辑处理
- 题目若保证有解，找不到时再按约定返回

有序数组的双指针写法：

```js
function twoSumSorted(nums, target) {
  let left = 0
  let right = nums.length - 1
  while (left < right) {
    const sum = nums[left] + nums[right]
    if (sum === target) return [left, right]
    if (sum < target) left += 1
    else right -= 1
  }
  return []
}
```

面试收束：无序用哈希表，有序用双指针。先讲清“查互补值”，再补复杂度和自己加自己的坑。
