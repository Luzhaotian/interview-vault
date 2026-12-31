---
id: algo-longest-substring
title: 无重复字符的最长子串
category: 算法
difficulty: hard
tags:
  - 滑动窗口
  - 字符串
question: 给定一个字符串，求不含重复字符的最长子串长度。请说明滑动窗口怎么移动。
answerFocus: 用左右指针维护一个无重复窗口。右指针扩张，遇到重复时左指针收缩到重复字符上次出现位置之后。用哈希表记录字符下标，时间复杂度 O(n)。
followUps:
  - question: 如果要求返回子串本身怎么改？
    answer: 在更新最大长度时同时记下窗口起点，最后用起点和长度截取原串。不要只返回长度。
  - question: 滑动窗口题目的通用判断方法是什么？
    answer: 先看是否在连续区间上求最长、最短或满足条件的子段，并且窗口扩大/收缩时状态能增量维护。能单调移动左右指针，就优先考虑滑窗。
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

注意左指针只能前进不能后退。窗口长度是 `right - left + 1`。如果题目改成“至多包含 k 个不同字符”，思路仍然是维护窗口，只是收缩条件变了。
