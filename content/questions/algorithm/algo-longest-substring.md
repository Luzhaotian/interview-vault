---
id: algo-longest-substring
title: 无重复字符的最长子串
category: 算法
hot: true
difficulty: medium
tags:
  - 滑动窗口
  - 字符串
question: 给定一个字符串，求不含重复字符的最长子串长度。请说明滑动窗口怎么移动。
answerFocus: 用左右指针维护一个无重复窗口。右指针扩张，遇到重复时左指针收缩到重复字符上次出现位置之后。用哈希表记录字符下标，时间复杂度 O(n)，空间复杂度 O(k)，k 是字符集大小。左指针只能前进不能后退。面试时还要能返回子串本身，并处理空串、全相同字符和全不重复字符。
followUps:
  - question: 如果要求返回子串本身怎么改？
    answer: 在更新最大长度时同时记下窗口起点，最后用起点和长度截取原串。不要只返回长度。起点应在每次刷新最大值时更新，而不是循环结束后再猜。
  - question: 滑动窗口题目的通用判断方法是什么？
    answer: 先看是否在连续区间上求最长、最短或满足条件的子段，并且窗口扩大收缩时状态能增量维护。能单调移动左右指针，就优先考虑滑窗。
  - question: 为什么左指针不能直接写成 lastIndex + 1，而不判断是否还在窗口内？
    answer: 重复字符可能出现在当前窗口左侧。如果上次位置已经在 left 左边，它并不破坏当前窗口，不能把 left 往回拨或错误收缩。必须要求上次下标大于等于 left。
---

这题适合滑动窗口，因为要找的是连续子串，而且窗口合法性可以被“是否重复”动态维护。

```js
function lengthOfLongestSubstring(s) {
  const lastIndex = new Map()
  let left = 0
  let max = 0

  for (let right = 0; right < s.length; right += 1) {
    const char = s[right]
    if (lastIndex.has(char) && lastIndex.get(char) >= left) {
      left = lastIndex.get(char) + 1
    }
    lastIndex.set(char, right)
    max = Math.max(max, right - left + 1)
  }

  return max
}
```

窗口长度是 `right - left + 1`。例如 `abcabcbb`，最长是 `abc`，长度 3。

边界：

- 空串返回 0
- `bbbbb` 返回 1
- `abcdef` 返回 6
- 含空格或符号时，按字符本身处理

复杂度：右指针走 n 步，左指针最多也走 n 步，时间 `O(n)`。哈希表最多存窗口内不同字符。

面试收束：滑窗维护无重复区间，哈希表记下标，左指针只进不退。能把这三句讲清，再写代码。
