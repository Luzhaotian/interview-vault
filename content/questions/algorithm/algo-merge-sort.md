---
id: algo-merge-sort
title: 归并排序怎么做？
category: 算法
hot: true
difficulty: medium
tags:
  - 排序
  - 分治
question: 请说明归并排序的思路、复杂度和稳定性。
answerFocus: 归并排序先把数组不断对半拆开，再把两个有序段合并。时间复杂度稳定是 O(n log n)，并且是稳定排序，代价是通常需要额外数组。合并时相等元素先取左边，才能保持稳定性。它和快排相比，最坏情况更稳，也更适合链表排序。面试时要能手写合并过程，并说明空间复杂度来自临时数组和递归栈。
followUps:
  - question: 它和快速排序怎么选？
    answer: 需要稳定、最坏情况也要 O(n log n) 时，归并更合适。快排通常更快、更省额外空间，但最坏会退化。链表排序也更常写归并，因为合并链表不必随机访问。
  - question: 合并两个有序段时要注意什么？
    answer: 用双指针依次取较小值。相等时先取左边，才能保持稳定性。某一边取完后，把另一边剩余元素直接接上。
  - question: 归并排序是原地排序吗？
    answer: 普通数组实现通常不是，因为合并需要额外数组。可以原地做，但实现复杂、常数更大，面试默认按需要 O(n) 额外空间来答。
---

归并排序是典型分治：

1. 把数组分成左右两半
2. 递归排序左右两半
3. 合并两个有序段

```js
function mergeSort(nums) {
  if (nums.length <= 1) return nums.slice()

  function merge(left, right) {
    const result = []
    let i = 0
    let j = 0
    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) {
        result.push(left[i])
        i += 1
      } else {
        result.push(right[j])
        j += 1
      }
    }
    return result.concat(left.slice(i), right.slice(j))
  }

  function sort(arr) {
    if (arr.length <= 1) return arr
    const mid = Math.floor(arr.length / 2)
    return merge(sort(arr.slice(0, mid)), sort(arr.slice(mid)))
  }

  return sort(nums)
}
```

边界：空数组和单元素数组已经有序。有重复值时，合并用 `<=` 保持稳定。

复杂度：每层合并总共 `O(n)`，一共 `O(log n)` 层，时间稳定 `O(n log n)`。额外数组 `O(n)`，递归栈 `O(log n)`。

面试收束：归并靠分治和合并两个有序段。稳定、最坏也是 O(n log n)，代价是额外空间。
