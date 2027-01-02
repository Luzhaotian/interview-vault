---
id: algo-binary-search
title: 二分查找的边界怎么处理？
category: 算法
hot: true
difficulty: medium
tags:
  - 二分查找
question: 请写出标准二分查找，并说明查找左右边界时循环条件为什么容易写错。
answerFocus: 二分的关键是先定义区间。闭区间常用 left <= right，更新时 left = mid + 1、right = mid - 1，避免死循环。找左边界时，命中后不能立刻返回，而要继续向左收。循环结束还要检查下标是否越界。时间复杂度 O(log n)，前提是数组有序或判定函数单调。面试时要能讲清 mid 计算防溢出，以及什么时候该二分答案而不是二分下标。
followUps:
  - question: 如何找第一个大于等于目标的位置？
    answer: 用左闭右开或下标二分，循环条件保持单调。找到后还要检查是否越界，以及该位置的值是否真的大于等于目标。这就是 lower bound，插入位置和左边界题都基于它。
  - question: 什么情况下二分答案而不是二分下标？
    answer: 当答案本身在一个有序范围内，并且能用判定函数判断“这个答案是否可行”时，就二分答案。例如最小速度、最小容量这类最值问题。关键是判定函数必须单调。
  - question: 为什么 mid 有时要写成 left + (right - left) / 2？
    answer: 在定长整数语言里，left + right 可能溢出。JavaScript 的 Number 范围更大，面试里仍建议写出这个意识。更重要的是更新区间时不要把 mid 留在已排除的一侧，否则会死循环。
---

闭区间写法：

```js
function binarySearch(nums, target) {
  let left = 0
  let right = nums.length - 1
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2)
    if (nums[mid] === target) return mid
    if (nums[mid] < target) left = mid + 1
    else right = mid - 1
  }
  return -1
}
```

找左边界，也就是第一个大于等于 target 的位置：

```js
function lowerBound(nums, target) {
  let left = 0
  let right = nums.length
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2)
    if (nums[mid] < target) left = mid + 1
    else right = mid
  }
  return left
}
```

容易写错的点：

- 区间定义前后不一致，一会儿闭一会儿开
- 找到后立刻返回，结果不是最左或最右
- `left = mid` 或 `right = mid` 时区间不缩小，死循环
- 循环结束后不检查 `left` 是否还在数组内

边界情况：空数组返回 `-1` 或 `0`，取决于题目要下标还是插入位置。重复元素时，标准二分只保证找到其中一个，左右边界题必须继续收缩。

复杂度：每次排除一半，时间 `O(log n)`，额外空间 `O(1)`。

面试收束：先定区间，再写更新。标准查找、左边界和二分答案是三套模板，不要混用循环条件。
