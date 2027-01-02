---
id: algo-heap
title: 堆是什么？怎么用它解决 Top K？
category: 算法
hot: true
difficulty: medium
tags:
  - 堆
  - 优先队列
question: 请说明二叉堆的结构和基本操作，并手写用堆求数组中第 K 大或前 K 个元素的思路。
answerFocus: 堆是一棵完全二叉树，常用数组存储，父节点下标是 floor((i-1)/2)。小顶堆堆顶最小，大顶堆堆顶最大。插入和删除堆顶都是 O(log n)，取堆顶是 O(1)。求前 K 大时维护大小为 K 的小顶堆，堆顶就是这 K 个里最小的门槛。建堆可以做到 O(n)，不要误以为必须逐个插入成 O(n log n)。面试时要能讲清上浮下沉，以及为什么 Top K 用小顶堆而不是先全排序。
followUps:
  - question: 堆和二叉搜索树有什么不同？
    answer: 堆只保证父子大小关系，不保证左小右大，所以不能高效做任意查找。它擅长动态取出当前最大或最小。BST 适合有序查找和范围查询，但维护成本和堆不同。
  - question: 为什么建堆是 O(n) 而不是 O(n log n)？
    answer: 自底向上 heapify 时，越靠近叶子的节点下沉距离越短。把各层代价加起来是线性的。逐个插入建堆才是 O(n log n)。面试里能说出这个差别，说明真的理解堆。
  - question: 数据流里不断到来的数，怎么维护第 K 大？
    answer: 继续维护大小为 K 的小顶堆。新数如果比堆顶大，就替换堆顶再下沉。这样每个数的维护成本是 O(log K)，适合在线场景。
---

数组里存堆时，下标关系是：

- 左孩子 `2i + 1`
- 右孩子 `2i + 2`
- 父节点 `Math.floor((i - 1) / 2)`

小顶堆的插入和弹出：

```js
class MinHeap {
  constructor() {
    this.data = []
  }

  size() {
    return this.data.length
  }

  peek() {
    return this.data[0]
  }

  push(value) {
    this.data.push(value)
    this.up(this.data.length - 1)
  }

  pop() {
    if (this.data.length === 0) return undefined
    const top = this.data[0]
    const last = this.data.pop()
    if (this.data.length) {
      this.data[0] = last
      this.down(0)
    }
    return top
  }

  up(i) {
    while (i > 0) {
      const p = Math.floor((i - 1) / 2)
      if (this.data[p] <= this.data[i]) break
      ;[this.data[p], this.data[i]] = [this.data[i], this.data[p]]
      i = p
    }
  }

  down(i) {
    const n = this.data.length
    while (true) {
      let smallest = i
      const l = i * 2 + 1
      const r = i * 2 + 2
      if (l < n && this.data[l] < this.data[smallest]) smallest = l
      if (r < n && this.data[r] < this.data[smallest]) smallest = r
      if (smallest === i) break
      ;[this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]]
      i = smallest
    }
  }
}

function topKLargest(nums, k) {
  const heap = new MinHeap()
  for (const num of nums) {
    heap.push(num)
    if (heap.size() > k) heap.pop()
  }
  return heap.data.slice().sort((a, b) => b - a)
}
```

求第 K 大：同样维护大小为 K 的小顶堆，最后堆顶就是答案。全排序是 `O(n log n)`，堆做法是 `O(n log K)`，K 远小于 n 时更合适。

边界：

- `k = 1` 就是最大值
- `k` 等于数组长度时，结果就是全体排序
- 空数组或 `k` 非法要按题目约定处理
- 有重复值时，第 K 大通常按排序后的位置理解，重复值占多个位置

面试收束：堆解决的是动态最值。Top K 用大小为 K 的小顶堆，插入弹出靠上浮下沉，复杂度讲到 log 即可。
