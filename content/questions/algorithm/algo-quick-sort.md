---
id: algo-quick-sort
title: 快速排序怎么做？
category: 算法
hot: true
difficulty: medium
tags:
  - 排序
  - 分治
question: 请说明快速排序的分区过程、平均复杂度和最坏情况。
answerFocus: 选一个基准，把数组分成小于和大于基准的两部分，再递归处理。平均时间复杂度 O(n log n)。如果每次都选到极端值，会退化成 O(n^2)。随机选枢轴、三数取中，或先打乱再排序，可以降低最坏情况出现的概率。普通快排不稳定，因为分区交换会打乱相等元素的相对顺序。它通常算原地排序，额外空间主要来自递归栈。面试时要能手写一种分区，并处理全相等和已排序数组。
followUps:
  - question: 怎么降低最坏情况出现的概率？
    answer: 随机选枢轴、三数取中，或先打乱再排序。这样输入本身有序时，也不容易一直切出一边倒的分区。最坏仍可能发生，但工程上概率会低很多。
  - question: 快速排序稳定吗？是原地排序吗？
    answer: 普通快排不稳定，因为分区交换会打乱相等元素的相对顺序。它通常算原地排序，额外空间主要来自递归栈。递归深度平均 O(log n)，最坏 O(n)。
  - question: 分区后基准为什么可以不再参与后续递归？
    answer: 分区结束后，基准已经在最终位置上。左边都小于等于它，右边都大于等于它，所以只需递归左右两段。这是快排和归并“先处理两边再合并”的差别。
---

快排是分治：

1. 选基准
2. 分区，让左边不大于基准，右边不小于基准
3. 递归排序左右两段

```js
function quickSort(nums) {
  const arr = nums.slice()

  function partition(left, right) {
    const pivotIndex = left + Math.floor(Math.random() * (right - left + 1))
    const pivot = arr[pivotIndex]
    ;[arr[pivotIndex], arr[right]] = [arr[right], arr[pivotIndex]]
    let store = left
    for (let i = left; i < right; i += 1) {
      if (arr[i] < pivot) {
        ;[arr[store], arr[i]] = [arr[i], arr[store]]
        store += 1
      }
    }
    ;[arr[store], arr[right]] = [arr[right], arr[store]]
    return store
  }

  function sort(left, right) {
    if (left >= right) return
    const pivot = partition(left, right)
    sort(left, pivot - 1)
    sort(pivot + 1, right)
  }

  sort(0, arr.length - 1)
  return arr
}
```

边界：空数组和单元素数组直接返回。全相等时，上面这种 `< pivot` 的分区仍能工作，但若写成不严谨的双指针，容易死循环。

复杂度：平均 `O(n log n)`，最坏 `O(n^2)`。平均额外空间来自递归栈，约 `O(log n)`。

面试收束：快排的核心是分区。先讲平均和最坏，再说明随机枢轴和不稳定，最后手写一种不会死循环的分区。
