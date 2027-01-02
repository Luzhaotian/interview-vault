---
id: js-array-methods
title: 数组常用方法里，哪些会改原数组？
category: JavaScript
difficulty: easy
tags:
  - 数组
  - 不可变
question: 请区分会修改原数组和返回新数组的常用方法，并说明 map、filter、reduce、forEach 的适用场景。
answerFocus: push、pop、shift、unshift、splice、sort、reverse、fill、copyWithin 会改原数组。map、filter、slice、concat、flat、toSorted、toReversed、with 会返回新数组。React/Vue 状态更新里应优先用不可变写法。reduce 适合把列表收成一个值，forEach 只做副作用，不能靠它得到新数组。
followUps:
  - question: sort 为什么会改原数组，而且默认比较也容易踩坑？
    answer: sort 原地排序。不传比较函数时会把元素转成字符串再比，所以 [10, 2, 1] 会得到 [1, 10, 2]。数字排序要写 (a, b) => a - b。不想改原数组就先 slice 或用 toSorted。
  - question: map 和 forEach 有什么本质区别？
    answer: map 返回新数组，适合变换数据。forEach 返回 undefined，适合执行副作用。能用 map/filter/reduce 表达的数据变换，不要用 forEach 手动 push。
  - question: 稀疏数组在这些方法里会怎样？
    answer: 很多迭代方法会跳过空槽，比如 map、forEach。展开、Array.from、fill 的处理又不完全一样。面试提到稀疏数组时，要说明空槽不是 undefined 元素。
---

先记会改原数组的：

- 增删：`push`、`pop`、`shift`、`unshift`、`splice`
- 排序反转：`sort`、`reverse`
- 填充：`fill`、`copyWithin`

返回新数组、通常不改原数组的：

- `map`、`filter`、`slice`、`concat`
- `flat`、`flatMap`
- `toSorted`、`toReversed`、`toSpliced`、`with`

```js
const nums = [3, 1, 2]
nums.sort() // 原数组被改
const next = nums.toSorted((a, b) => a - b) // 新数组
```

方法选择：

- 变换每一项：`map`
- 留下符合条件的项：`filter`
- 收成一个值、对象或新结构：`reduce`
- 只做日志、发请求这类副作用：`forEach`
- 查找：`find`、`findIndex`、`some`、`every`、`includes`

状态管理里常见错误是：

```js
state.list.push(item) // 直接改了原数组
setList(state.list) // 引用没变，界面可能不更新
```

应写成 `setList([...state.list, item])` 或 `toSpliced`。面试时主动区分“原地修改”和“返回新数组”，能体现你知道为什么框架依赖不可变更新。
