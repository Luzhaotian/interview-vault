---
id: algo-permute
title: 全排列怎么做？
category: 算法
hot: true
difficulty: medium
tags:
  - 回溯
  - 排列
question: 给定不含重复数字的数组，请返回它的所有全排列。
answerFocus: 用回溯：每一层选择一个还没用过的数字，走到底就收集一个排列，然后撤销选择。时间复杂度是 O(n * n!)，因为有 n! 个排列，每个排列复制一次需要 O(n)。回溯必须撤销选择，否则同一层后面的分支会复用被污染的路径。如果数组里有重复数字，先排序，并在同一层跳过重复选择。面试时要能处理空数组，并说明为什么结果数组要拷贝而不是直接推入路径引用。
followUps:
  - question: 如果数组里有重复数字呢？
    answer: 先排序，并在同一层跳过重复选择。这样可以避免生成重复排列。同一层跳过的是相同数字的第二次选择，不是简单全局去重。
  - question: 回溯为什么一定要撤销选择？
    answer: 同一层后面的分支还要复用路径。不撤销的话，状态会污染下一次尝试。递归返回后要把 used 和 path 恢复原样。
  - question: 为什么收集结果时要拷贝 path？
    answer: path 是共享数组，后面还会继续改。直接 push(path) 的话，最终结果里会全是同一份被改乱的引用。必须 push([...path]) 或 slice。
---

全排列适合回溯：

```js
function permute(nums) {
  const result = []
  const path = []
  const used = Array(nums.length).fill(false)

  function dfs() {
    if (path.length === nums.length) {
      result.push([...path])
      return
    }
    for (let i = 0; i < nums.length; i += 1) {
      if (used[i]) continue
      used[i] = true
      path.push(nums[i])
      dfs()
      path.pop()
      used[i] = false
    }
  }

  dfs()
  return result
}
```

有重复数字时：

```js
function permuteUnique(nums) {
  nums.sort((a, b) => a - b)
  const result = []
  const path = []
  const used = Array(nums.length).fill(false)

  function dfs() {
    if (path.length === nums.length) {
      result.push([...path])
      return
    }
    for (let i = 0; i < nums.length; i += 1) {
      if (used[i]) continue
      if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue
      used[i] = true
      path.push(nums[i])
      dfs()
      path.pop()
      used[i] = false
    }
  }

  dfs()
  return result
}
```

边界：空数组通常返回 `[[]]` 或空，按题目约定。单元素返回它自己的一种排列。

面试收束：排列题是选或不选之外的“选哪个位置”。做选择、递归、撤销，结果一定拷贝。
