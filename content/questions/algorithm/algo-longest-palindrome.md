---
id: algo-longest-palindrome
title: 最长回文子串怎么求？
category: 算法
hot: true
difficulty: medium
tags:
  - 回文
  - 双指针
question: 给定一个字符串，请找出其中最长的回文子串。
answerFocus: 以每个字符或每对相邻字符为中心向外扩展，记录最长的回文区间。时间复杂度 O(n^2)，空间复杂度 O(1)。
followUps:
  - question: 为什么中心要分成奇数和偶数两种？
    answer: 回文可能是 aba 这种单中心，也可能是 abba 这种双中心。只扩一种会漏解。
  - question: 动态规划怎么定义状态？
    answer: dp[i][j] 表示 s[i..j] 是否回文。转移看两端字符是否相等，以及内部是否回文。
---

中心扩展最容易在面试里写出来：

```js
function longestPalindrome(s) {
  let start = 0
  let maxLen = 1
  const expand = (left, right) => {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      if (right - left + 1 > maxLen) {
        start = left
        maxLen = right - left + 1
      }
      left -= 1
      right += 1
    }
  }
  for (let i = 0; i < s.length; i += 1) {
    expand(i, i)
    expand(i, i + 1)
  }
  return s.slice(start, start + maxLen)
}
```

每个位置扩两次，总时间是 `O(n^2)`。如果面试官继续追问，再补动态规划或 Manacher。
