---
id: algo-top-k
title: 前 K 个高频元素怎么做？
category: 算法
hot: true
difficulty: medium
tags:
  - 堆
  - 哈希表
question: 给定数组，返回出现频率最高的 k 个元素。请说明哈希表加堆的做法。
answerFocus: 先用哈希表统计频率，再用大小为 k 的小顶堆维护当前最高频元素。堆的大小始终不超过 k，总时间复杂度是 O(n log k)。要保留最大的 K 个，堆顶应是这 K 个里最小的，方便新元素和它比较后决定是否替换。也可以按频次做桶排序，接近 O(n)。面试时要处理 k 等于 1、k 等于不同元素个数，以及频率相同的情况。
followUps:
  - question: 为什么这里用小顶堆而不是大顶堆？
    answer: 要保留最大的 K 个，堆顶应是这 K 个里最小的，方便新元素和它比较后决定是否替换。小顶堆正好承担这个门槛。大顶堆更适合一次取出当前最大。
  - question: 桶排序怎么做到接近 O(n)？
    answer: 频次范围是 1 到 n，可以按出现次数建桶，再从高到低取元素。每个元素进出桶常数次，所以接近线性。空间要能放下 n+1 个桶。
  - question: 如果题目要的是前 K 个高频且要求按频率排序呢？
    answer: 先找出这 K 个，再按频率排序输出。堆方案弹出后顺序不一定是最终展示顺序，必要时再排一次。题目如果只要集合，就不必多这一步。
---

先统计每个数出现了几次。接下来不必把所有元素按频率全排序，只要保留频率最高的 k 个。

做法是维护一个小顶堆：

```js
function topKFrequent(nums, k) {
  const freq = new Map()
  for (const num of nums) freq.set(num, (freq.get(num) || 0) + 1)

  const heap = []
  const swap = (i, j) => {
    const tmp = heap[i]
    heap[i] = heap[j]
    heap[j] = tmp
  }
  const up = (i) => {
    while (i > 0) {
      const p = Math.floor((i - 1) / 2)
      if (freq.get(heap[p][0]) <= freq.get(heap[i][0])) break
      swap(i, p)
      i = p
    }
  }
  const down = (i) => {
    while (true) {
      let smallest = i
      const l = i * 2 + 1
      const r = i * 2 + 2
      if (l < heap.length && freq.get(heap[l][0]) < freq.get(heap[smallest][0])) smallest = l
      if (r < heap.length && freq.get(heap[r][0]) < freq.get(heap[smallest][0])) smallest = r
      if (smallest === i) break
      swap(i, smallest)
      i = smallest
    }
  }

  for (const [num, count] of freq) {
    heap.push([num, count])
    up(heap.length - 1)
    if (heap.length > k) {
      heap[0] = heap[heap.length - 1]
      heap.pop()
      if (heap.length) down(0)
    }
  }

  return heap.map((item) => item[0])
}
```

桶排序更直观：

```js
function topKFrequentBucket(nums, k) {
  const freq = new Map()
  for (const num of nums) freq.set(num, (freq.get(num) || 0) + 1)
  const buckets = Array.from({ length: nums.length + 1 }, () => [])
  for (const [num, count] of freq) buckets[count].push(num)

  const result = []
  for (let count = buckets.length - 1; count >= 0 && result.length < k; count -= 1) {
    for (const num of buckets[count]) {
      result.push(num)
      if (result.length === k) break
    }
  }
  return result
}
```

边界：`k = 1` 时返回出现最多的那个；所有元素都不同时，任意 k 个都合法，除非题目另有顺序要求。

复杂度：统计 `O(n)`，堆维护 `O(m log k)`，m 是不同元素个数。

面试收束：Top K 高频先计数，再决定用大小为 k 的小顶堆还是桶。讲清为什么是小顶堆，这题就过了。
