---
id: js-spread-rest
title: 展开运算符和剩余参数是什么？
category: JavaScript
difficulty: easy
tags:
  - 展开
  - 剩余参数
question: 请说明展开语法和剩余参数分别用在什么位置，以及它们和浅拷贝、arguments 的关系。
answerFocus: 展开是把数组或对象拆开，用在调用、字面量和拷贝里。剩余参数是把多余的实参收成真正的数组，用在函数定义和函数调用的接收端。对象展开只复制可枚举自身属性，而且是浅拷贝。剩余参数可以替代 arguments，并且箭头函数本身没有 arguments。
followUps:
  - question: 对象展开能实现深拷贝吗？
    answer: 不能。它只复制第一层。嵌套对象仍共享引用，改里层时原对象也会变。
  - question: 剩余参数和 arguments 有什么区别？
    answer: 剩余参数是真正的数组，能直接用 map。arguments 是类数组，箭头函数没有 arguments。严格模式和默认参数场景下，优先用剩余参数。
  - question: 展开一个类数组或字符串会怎样？
    answer: 数组、字符串、Set、Map、NodeList 等可迭代对象都能展开。普通对象要用对象展开，不能直接 [...obj]。类数组如果不可迭代，展开会报错，可先 Array.from。
---

同一个 `...` 有两种方向：

- 展开：把已有集合拆开
- 剩余：把还没收的值收起来

```js
const nums = [2, 3]
Math.max(1, ...nums) // 展开到调用

const copy = [...nums, 4]
const user = { name: 'Ada', age: 20 }
const next = { ...user, age: 21 }

function sum(first, ...rest) {
  return rest.reduce((total, item) => total + item, first)
}
```

对象展开的规则：

- 只拷贝可枚举自身属性
- 后面的同名属性覆盖前面的
- 嵌套对象仍是浅拷贝

```js
const a = { nested: { n: 1 } }
const b = { ...a }
b.nested.n = 2
a.nested.n // 2
```

剩余参数必须放在最后。解构时也可以用：

```js
const [head, ...tail] = [1, 2, 3]
const { id, ...fields } = user
```

面试时点明：展开常被误当成深拷贝；剩余参数是为了拿到完整参数列表，并让函数签名更清楚。
