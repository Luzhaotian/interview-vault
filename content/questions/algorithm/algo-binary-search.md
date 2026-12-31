---
id: algo-binary-search
title: 二分查找的边界怎么处理？
category: 算法
hot: true
difficulty: medium
tags:
  - 二分查找
question: 请写出标准二分查找，并说明查找左右边界时循环条件为什么容易写错。
answerFocus: 二分的关键是明确区间定义。闭区间常用 left <= right，更新时 left = mid + 1、right = mid - 1，避免死循环。
followUps:
  - question: 如何找第一个大于等于目标的位置？
    answer: 用左闭右开或下标二分，循环条件保持单调。找到后还要检查是否越界，以及该位置的值是否真的大于等于目标。
  - question: 什么情况下二分答案而不是二分下标？
    answer: 当答案本身在一个有序范围内，并且能用判定函数判断“这个答案是否可行”时，就二分答案。例如最小速度、最小容量这类最值问题。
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

找边界时，不要在命中后立刻返回，而是继续向一侧收缩。写之前先说清楚：当前搜索区间是 `[left, right]` 还是 `[left, right)`，循环条件和更新方式必须匹配这个定义。
