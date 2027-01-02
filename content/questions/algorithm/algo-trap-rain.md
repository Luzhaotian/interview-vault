---
id: algo-trap-rain
title: 接雨水怎么做？
category: 算法
hot: true
difficulty: hard
tags:
  - 双指针
  - 单调栈
question: 给定每个位置的柱子高度，请计算下雨后能接多少水。
answerFocus: 每个位置能接的水，取决于左右最高柱子中较矮的那个，再减去自身高度。可以用预处理左右最大值、双指针或单调栈，在线性时间内求出总水量。双指针的关键是：哪边当前最高柱更矮，哪边的水位就已经被这一侧决定，可以先结算并移动该侧指针。时间复杂度 O(n)。面试时要处理空数组、单调递增或递减时接不到水。
followUps:
  - question: 双指针为什么可以边走边算？
    answer: 哪边当前最高柱更矮，哪边的水位就已经被这一侧决定了，可以先结算并移动该侧指针。因为另一侧至少还有一根不低于当前较矮边的柱子，不会高估。
  - question: 单调栈适合怎么理解这题？
    answer: 遇到更高的柱子时，可以和栈里更矮的位置形成凹槽，按宽度和高度差结算这一层能接的水。它按层或按凹槽累加，和按列计算是同一件事的两种视角。
  - question: 预处理左右最大值的做法为什么也好讲？
    answer: 先分别求出每个位置左边最高和右边最高，再按公式累加。思路最直观，空间是 O(n)。双指针是在这个公式上把额外数组省掉。
---

位置 `i` 的水量是 `min(leftMax, rightMax) - height[i]`，结果为负就记 0。

预处理写法最直观：

```js
function trap(height) {
  const n = height.length
  if (n === 0) return 0
  const leftMax = Array(n).fill(0)
  const rightMax = Array(n).fill(0)
  leftMax[0] = height[0]
  for (let i = 1; i < n; i += 1) leftMax[i] = Math.max(leftMax[i - 1], height[i])
  rightMax[n - 1] = height[n - 1]
  for (let i = n - 2; i >= 0; i -= 1) rightMax[i] = Math.max(rightMax[i + 1], height[i])

  let water = 0
  for (let i = 0; i < n; i += 1) {
    water += Math.max(0, Math.min(leftMax[i], rightMax[i]) - height[i])
  }
  return water
}
```

双指针把空间降到 `O(1)`：

```js
function trapTwoPointers(height) {
  let left = 0
  let right = height.length - 1
  let leftMax = 0
  let rightMax = 0
  let water = 0

  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left])
      water += leftMax - height[left]
      left += 1
    } else {
      rightMax = Math.max(rightMax, height[right])
      water += rightMax - height[right]
      right -= 1
    }
  }

  return water
}
```

边界：长度小于 3 接不到水；单调数组答案为 0。

复杂度：三种主流做法时间都是 `O(n)`。

面试收束：先讲清每列水量公式，再写预处理或双指针。能解释双指针为什么不会算错，这道 hard 题就站住了。
