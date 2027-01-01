---
id: java-hashcode
title: 为什么重写 equals 必须重写 hashCode？
category: Java
hot: true
difficulty: medium
tags:
  - equals
  - hashCode
  - 集合
question: 请说明 equals 和 hashCode 的约定，以及只重写其中一个会出什么问题。
answerFocus: 如果两个对象 equals 为 true，它们的 hashCode 必须相同。HashMap、HashSet 会先按哈希找桶，再按 equals 确认。只重写 equals 不重写 hashCode 时，相等对象可能进不了同一个桶，集合里会出现重复或找不到。
followUps:
  - question: hashCode 相同，equals 一定为 true 吗？
    answer: 不一定。哈希冲突很常见。hashCode 相同只说明可能相等，最终还要靠 equals 判断。
  - question: 对象放进 HashSet 后再改参与哈希的字段，会怎样？
    answer: 可能再也找不到它，也删不掉。用作键或放进 Set 的字段，放入后应保持稳定。
---

约定很简单：

1. `equals` 为 true 的两个对象，`hashCode` 必须相同
2. `hashCode` 相同，`equals` 不一定为 true

`HashMap` 查找时先算哈希定位，再在桶里用 `equals` 比对。如果两个内容相等的对象哈希不同，它们会进不同位置，集合就会表现异常。

面试时用“先找桶，再比内容”来讲。最后补一句：作为 Map 键或 Set 元素的对象，最好用不可变字段参与 `equals` 和 `hashCode`。
