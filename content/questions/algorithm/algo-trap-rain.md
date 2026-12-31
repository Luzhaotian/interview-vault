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
answerFocus: 每个位置能接的水，取决于左右最高柱子中较矮的那个。可以用双指针或单调栈，在线性时间内求出总水量。
followUps:
  - question: 双指针为什么可以边走边算？
    answer: 哪边当前最高柱更矮，哪边的水位就已经被这一侧决定了，可以先结算并移动该侧指针。
  - question: 单调栈适合怎么理解这题？
    answer: 遇到更高的柱子时，可以和栈里更矮的位置形成凹槽，按宽度和高度差结算这一层能接的水。
---

位置 `i` 的水量是 `min(leftMax, rightMax) - height[i]`，结果为负就记 0。

双指针做法维护左右最高值，每次移动较矮的一侧：

```js
function trap(height) {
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

时间复杂度 `O(n)`，空间复杂度 `O(1)`。
