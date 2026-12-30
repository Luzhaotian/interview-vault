---
id: js-let-const
title: var、let、const 有什么区别？
category: JavaScript
hot: true
difficulty: easy
tags:
  - 作用域
  - 提升
  - TDZ
question: 请比较 var、let、const 在作用域、提升、重复声明和暂时性死区上的差异。
answerFocus: var 是函数作用域，会提升并初始化为 undefined。let 和 const 是块级作用域，声明前访问会触发暂时性死区。const 绑定不能重新赋值，但对象内容仍可变。
followUps:
  - 什么是暂时性死区？
  - const 声明的对象为什么还能改属性？
---

面试时先把作用域说清楚：

- `var`：函数作用域，可以重复声明，声明会提升并初始化为 `undefined`
- `let` / `const`：块级作用域，同一作用域不能重复声明

`let` 和 `const` 也会提升，但在声明语句执行前处于暂时性死区，提前访问会抛 `ReferenceError`。这和“提升后就能用”的 `var` 不同。

`const` 限制的是绑定，不是值本身。`const user = { name: 'A' }` 后不能再写 `user = {}`，但可以改 `user.name`。如果连内容也不想改，需要 `Object.freeze` 或不可变数据写法。

项目里默认用 `const`，需要重新赋值再用 `let`，避免再用 `var`。
