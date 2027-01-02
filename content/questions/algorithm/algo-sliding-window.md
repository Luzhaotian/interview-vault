---
id: algo-sliding-window
title: 滑动窗口题一般怎么做？
category: 算法
hot: true
difficulty: medium
tags:
  - 滑动窗口
  - 双指针
question: 请说明滑动窗口的通用写法，以及什么时候该用它。并手写最短覆盖子串或最长无重复子串中的一种。
answerFocus: 滑动窗口适合在连续区间上求最长、最短或满足条件的子段，并且窗口扩大收缩时状态能增量维护。右指针负责扩张，左指针在窗口不合法或需要寻找更优解时收缩，左右都只前进，所以通常是 O(n)。用哈希表或计数器维护窗口内信息。面试时要分清“求最长合法窗口”和“求最短覆盖窗口”的收缩时机，并处理空串、窗口永远不合法等边界。
followUps:
  - question: 滑动窗口和普通双指针有什么差别？
    answer: 双指针是更宽的一类手法，对撞指针、快慢指针都算。滑动窗口特指维护一段连续区间，并在移动时增量更新窗口状态。能对撞不一定是滑窗，滑窗通常同向移动。
  - question: 求最短窗口和求最长窗口，收缩时机有什么不同？
    answer: 求最长时，窗口一旦不合法就收缩，合法时尽量扩张并更新答案。求最短覆盖时，窗口一旦合法就尝试收缩，并在合法状态下更新最短长度。方向都是左指针前进，但更新答案的时机不同。
  - question: 为什么滑动窗口通常是线性时间？
    answer: 左右指针都只从左走到右，每个元素最多进入窗口一次、离开窗口一次。状态更新如果是常数时间，总复杂度就是 O(n)。如果每次都重新扫描窗口，就会退化。
---

通用模板：

```js
function slidingWindow(s) {
  const counter = new Map()
  let left = 0
  let best = 0

  for (let right = 0; right < s.length; right += 1) {
    // 1. 把 s[right] 纳入窗口
    counter.set(s[right], (counter.get(s[right]) || 0) + 1)

    // 2. 窗口不合法时收缩
    while (windowInvalid(counter)) {
      counter.set(s[left], counter.get(s[left]) - 1)
      left += 1
    }

    // 3. 此时窗口合法，更新答案
    best = Math.max(best, right - left + 1)
  }

  return best
}
```

最长无重复子串：

```js
function lengthOfLongestSubstring(s) {
  const lastIndex = new Map()
  let left = 0
  let best = 0
  for (let right = 0; right < s.length; right += 1) {
    const char = s[right]
    if (lastIndex.has(char) && lastIndex.get(char) >= left) {
      left = lastIndex.get(char) + 1
    }
    lastIndex.set(char, right)
    best = Math.max(best, right - left + 1)
  }
  return best
}
```

最短覆盖子串，覆盖 t 中所有字符：

```js
function minWindow(s, t) {
  if (!s || !t) return ''
  const need = new Map()
  for (const char of t) need.set(char, (need.get(char) || 0) + 1)

  let missing = t.length
  let left = 0
  let bestStart = 0
  let bestLen = Infinity

  for (let right = 0; right < s.length; right += 1) {
    const char = s[right]
    if (need.has(char)) {
      if (need.get(char) > 0) missing -= 1
      need.set(char, need.get(char) - 1)
    }
    while (missing === 0) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1
        bestStart = left
      }
      const leftChar = s[left]
      if (need.has(leftChar)) {
        need.set(leftChar, need.get(leftChar) + 1)
        if (need.get(leftChar) > 0) missing += 1
      }
      left += 1
    }
  }

  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen)
}
```

什么时候优先考虑滑窗：

- 题目出现“连续子数组/子串”
- 求最长、最短、计数，且约束能随窗口进出增量更新
- 暴力枚举所有左右端点会到 `O(n^2)`

边界：空串；目标串比源串还长；始终无法形成合法窗口时，最长返回 0，最短返回空串。

复杂度：左右指针线性移动，时间 `O(n)`，额外空间取决于字符计数。

面试收束：滑窗先判断是不是连续区间问题，再决定收缩条件和更新时机。左右指针只进不退，状态增量维护。
