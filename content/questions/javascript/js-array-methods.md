---
id: js-array-methods
title: 数组常用方法里，哪些会改原数组？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 数组
  - 基础
question: 请举例说明 map、filter、forEach、push、splice 的用途，以及哪些会修改原数组。
answerFocus: map、filter 返回新数组，不改原数组。push、pop、splice、sort、reverse 会改原数组。面试时要能说出用途，也要能说出副作用。
followUps:
  - question: 为什么说 sort 容易踩坑？
    answer: 它会改原数组，而且默认按字符串排序。数字排序要传入比较函数。
  - question: 想遍历并生成新列表，该用 forEach 还是 map？
    answer: 要得到新数组时用 map。forEach 只负责遍历，本身不返回处理后的列表。
---

常见分工：

- `map`：一对一变换，得到新数组
- `filter`：按条件筛选
- `forEach`：遍历执行副作用
- `push` / `pop`：在末尾增删
- `splice`：在任意位置增删

会改原数组的方法，在 React 或需要保留旧状态时要特别小心。需要保留原数据时，先复制再改，或改用不变更原数组的写法。
