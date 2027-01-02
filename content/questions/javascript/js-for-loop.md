---
id: js-for-loop
title: for...in 和 for...of 有什么区别？
category: JavaScript
difficulty: easy
tags:
  - 循环
  - 迭代器
question: 请说明 for...in、for...of、forEach 的遍历对象、顺序和中断能力，以及什么时候不该用 for...in 遍历数组。
answerFocus: for...in 遍历可枚举属性名，包括原型链上的可枚举属性，适合检查对象键，不适合遍历数组。for...of 遍历可迭代对象的值，数组、字符串、Map、Set 都可以，并且能 break/continue。forEach 不能中途跳出，也不能配合 await 做串行等待。
followUps:
  - question: 为什么不推荐用 for...in 遍历数组？
    answer: 它拿到的是键名字符串，可能包含自定义属性和原型上的可枚举属性，顺序也不保证按业务预期。数组按下标取值应使用 for、for...of 或数组方法。
  - question: 哪些值能被 for...of 遍历？
    answer: 实现了 Iterable 接口的值，比如数组、字符串、Map、Set、arguments、NodeList。普通对象默认不可迭代，要先 Object.keys/values/entries。
  - question: forEach 里 return 能跳出循环吗？
    answer: 不能。return 只结束当前回调，相当于 continue。要提前结束应改用 for...of、some、every，或普通 for。
---

三个循环解决的问题不同。

`for...in`：遍历对象的可枚举键。

```js
for (const key in user) {
  if (Object.hasOwn(user, key)) {
    console.log(key, user[key])
  }
}
```

它会顺着原型链找可枚举属性，所以遍历实例前通常要加 `Object.hasOwn`。

`for...of`：遍历可迭代对象的值。

```js
for (const item of list) {
  if (item.done) break
}
```

`forEach`：数组方法，不能 `break`，返回值是 `undefined`。

选择建议：

- 只要下标和值、还要中断：普通 `for` 或 `for...of` 加 `entries()`
- 对象键：`Object.keys` / `Object.entries`，少用 `for...in`
- 变换数据：`map`/`filter`，不要用循环手动堆结果，除非有性能或中断需求
- 异步串行：`for...of` + `await`

面试时抓住一点：`for...in` 看键，`for...of` 看值，而且数组不是 `for...in` 的主场。
