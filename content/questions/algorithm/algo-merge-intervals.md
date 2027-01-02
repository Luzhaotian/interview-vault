---
id: algo-merge-intervals
title: 合并区间怎么做？
category: 算法
hot: true
difficulty: medium
tags:
  - 区间
  - 排序
question: 给定若干闭区间，合并所有重叠区间。请说明排序后怎么线性扫描。
answerFocus: 先按区间起点排序，再依次比较当前区间和结果里最后一个区间。如果重叠就扩展终点，否则直接加入结果。排序后扫描的时间复杂度是 O(n log n)，额外空间主要来自结果数组。闭区间 [1,4] 和 [4,5] 通常算重叠或相邻可合并，开闭约定要先问清。面试时还要能处理插入一个新区间，并说明为什么排序后只需看结果末尾。
followUps:
  - question: 如果还要插入一个新区间呢？
    answer: 先找到所有与新区间重叠的段并合并，再把结果按顺序拼回去。也可以先插入再整体合并。关键仍是先保证区间有序，再处理重叠。
  - question: 为什么按起点排序后只需看最后一个结果区间？
    answer: 排序后新区间只会和当前结果的末尾重叠或相邻。更早的结果区间已经结束，不会再被后面的起点碰到。所以线性扫描就够。
  - question: 只按终点排序可以吗？
    answer: 合并区间通常按起点排，因为扫描时要看当前段是否接到上一段后面。按终点排更常见于“最多不重叠区间”这类贪心题。题目目标不同，排序键也不同。
---

重叠判断的前提是先让区间有序。按起点升序排完后，从左到右看：

- 如果当前区间起点大于结果中最后一段的终点，说明断开了，直接追加
- 否则重叠，把最后一段的终点更新为两者较大值

```js
function merge(intervals) {
  if (intervals.length === 0) return []
  const sorted = [...intervals].sort((a, b) => a[0] - b[0])
  const result = [sorted[0].slice()]

  for (let i = 1; i < sorted.length; i += 1) {
    const last = result[result.length - 1]
    const curr = sorted[i]
    if (curr[0] <= last[1]) {
      last[1] = Math.max(last[1], curr[1])
    } else {
      result.push(curr.slice())
    }
  }

  return result
}
```

边界：

- 空输入返回空
- 完全包含关系，如 `[1, 10]` 和 `[2, 3]`，终点取更大的 10
- `[1, 4]` 和 `[4, 5]` 按闭区间通常合并成 `[1, 5]`

复杂度：排序 `O(n log n)`，扫描 `O(n)`，总体 `O(n log n)`。

面试收束：区间题先排序。合并时只维护结果末尾，重叠扩终点，不重叠就追加。
