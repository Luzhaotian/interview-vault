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
answerFocus: 以每个字符或每对相邻字符为中心向外扩展，记录最长的回文区间。时间复杂度 O(n^2)，空间复杂度 O(1)。回文可能是 aba 这种单中心，也可能是 abba 这种双中心，只扩一种会漏解。动态规划可以定义 dp[i][j] 表示 s[i..j] 是否回文，但空间是 O(n^2)。面试时要能返回子串本身，并处理空串、单字符和全部相同字符。
followUps:
  - question: 为什么中心要分成奇数和偶数两种？
    answer: 回文可能是 aba 这种单中心，也可能是 abba 这种双中心。只扩一种会漏解。每个位置都要尝试这两种中心，再取最长区间。
  - question: 动态规划怎么定义状态？
    answer: dp[i][j] 表示 s[i..j] 是否回文。转移看两端字符是否相等，以及内部是否回文。长度从小到大填表，过程中记下最长的回文区间。
  - question: 有没有更快的做法？
    answer: Manacher 可以做到线性时间，但面试更常要求中心扩展或动态规划。先保证正确和边界清楚，再视时间决定要不要讲 Manacher。
---

中心扩展最容易在面试里写出来：

```js
function longestPalindrome(s) {
  if (!s) return ''
  let start = 0
  let maxLen = 1

  function expand(left, right) {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      left -= 1
      right += 1
    }
    const len = right - left - 1
    if (len > maxLen) {
      maxLen = len
      start = left + 1
    }
  }

  for (let i = 0; i < s.length; i += 1) {
    expand(i, i)
    expand(i, i + 1)
  }

  return s.slice(start, start + maxLen)
}
```

边界：

- 空串返回空串
- 单字符返回自身
- `cbbd` 返回 `bb`
- 多个最长回文时，返回任意一个通常即可，按题目要求决定

复杂度：共有约 `2n` 个中心，每个中心最坏扩展 `O(n)`，时间 `O(n^2)`，额外空间 `O(1)`。

面试收束：最长回文子串优先写中心扩展。奇数偶数两种中心都要扩，最后按起点和长度截取。
