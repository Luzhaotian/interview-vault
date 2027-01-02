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
answerFocus: 先排序，枚举第一个数，再用左右双指针找另外两个数。遇到重复值要跳过，避免结果重复。时间复杂度 O(n^2)，额外空间主要来自排序和结果集。固定一个数后，另外两数之和随指针移动单调变化，所以双指针成立。面试时要处理全零、不足三个元素、以及第一个数已经大于 0 时可以提前结束。
followUps:
  - question: 为什么排序后可以用双指针？
    answer: 固定一个数后，另外两数之和随指针移动单调变化：和小了就左指针右移，和大了就右指针左移。无序数组没有这个单调性，只能暴力或哈希，去重也更麻烦。
  - question: 如果改成最接近目标值的三数之和呢？
    answer: 同样排序加双指针，但不再只收集等于目标的组合，而是持续更新与目标和差值最小的那组。找到差值为 0 可以提前返回。
  - question: 去重为什么要分别跳过 i、left、right？
    answer: 同一个三元组如果因为重复值被枚举多次，结果就会重复。固定数、左指针、右指针在找到答案或移动时都要跳过相同值，才能保证每个三元组只收集一次。
---

先排序，再固定一个数，把问题收成两数之和：

```js
function threeSum(nums) {
  const result = []
  nums.sort((a, b) => a - b)

  for (let i = 0; i < nums.length - 2; i += 1) {
    if (nums[i] > 0) break
    if (i > 0 && nums[i] === nums[i - 1]) continue

    let left = i + 1
    let right = nums.length - 1
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right]
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]])
        left += 1
        right -= 1
        while (left < right && nums[left] === nums[left - 1]) left += 1
        while (left < right && nums[right] === nums[right + 1]) right -= 1
      } else if (sum < 0) {
        left += 1
      } else {
        right -= 1
      }
    }
  }

  return result
}
```

边界：

- 长度小于 3，返回空
- `[-1, 0, 1, 2, -1, -4]` 应得到不重复的 `[-1, -1, 2]` 和 `[-1, 0, 1]`
- 全是 0 且足够长，只返回一组 `[0, 0, 0]`

复杂度：排序 `O(n log n)`，外层枚举加内层双指针 `O(n^2)`，总体 `O(n^2)`。

面试收束：三数之和的关键是排序、固定一个数、双指针夹逼和三处去重。
