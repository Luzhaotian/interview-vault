---
id: js-set
title: Set 适合什么场景？
category: JavaScript
hot: true
difficulty: easy
tags:
  - Set
  - 去重
question: 请说明 Set 的特点，以及它和数组去重、Map 的差别。
answerFocus: Set 保存不重复的值，查找、插入、删除平均是常数时间。数组去重、集合运算、记录“是否出现过”都适合用它。
followUps:
  - question: Set 里的对象为什么去不掉内容相同的两项？
    answer: 对象按引用比较。两个内容一样但不是同一个对象，在 Set 里仍是两个值。
  - question: WeakSet 和 Set 有什么不同？
    answer: WeakSet 只能放对象，而且是弱引用，不能遍历。适合标记对象是否被处理过，又不阻止回收。
---

`Set` 是值的集合，同一个值只会保留一份。它常用于：

- 数组去重：`[...new Set(list)]`
- 判断某个值是否出现过
- 做并集、交集这类集合运算

和数组相比，`Set.has` 不需要线性扫描。和 `Map` 相比，它只关心“有没有这个值”，不保存键值对。

注意 `NaN` 在 Set 里会被当成同一个值，但对象仍然按引用区分。
