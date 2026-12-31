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
answerFocus: 用回溯：每一层选择一个还没用过的数字，走到底就收集一个排列，然后撤销选择。时间复杂度是 O(n * n!)。
followUps:
  - question: 如果数组里有重复数字呢？
    answer: 先排序，并在同一层跳过重复选择。这样可以避免生成重复排列。
  - question: 回溯为什么一定要撤销选择？
    answer: 同一层后面的分支还要复用路径。不撤销的话，状态会污染下一次尝试。
---

全排列适合回溯：

```js
function permute(nums) {
  const result = []
  const path = []
  const used = Array(nums.length).fill(false)

  const dfs = () => {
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

关键是：选择、递归、撤销。面试时把这三步讲清楚，比背代码更重要。
