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
question: 请比较 var、let、const 在作用域、提升、重复声明、暂时性死区和全局对象属性上的差异，并说明循环和暂时性死区的实际影响。
answerFocus: var 是函数作用域，声明会提升并初始化为 undefined，可以重复声明，在浏览器非模块脚本里还会变成 window 属性。let 和 const 是块级作用域，也会提升，但声明前处于暂时性死区，提前访问会报 ReferenceError，同一作用域不能重复声明。const 锁的是绑定，对象内容仍可变。
followUps:
  - question: 什么是暂时性死区？
    answer: 从进入块级作用域开始，到 let/const 声明语句执行之前，变量已经存在但不能访问，这段区域叫暂时性死区。typeof 一个未声明变量是 undefined，但 typeof 一个仍在死区里的 let 变量会直接报错。
  - question: const 声明的对象为什么还能改属性？
    answer: const 保证变量不能再指向别的值，不保证对象不可变。要冻住一层属性用 Object.freeze，深层不可变需要递归冻结或不可变数据结构。
  - question: 为什么说 let 也会提升？
    answer: 引擎在进入作用域时已经创建了绑定，只是没有初始化。所以同一作用域里声明前访问会进死区，而不是被当成外层变量。这也是它和 var 提升后可直接用的差别。
---

先按四个维度比：

| 特性         | var                       | let            | const          |
| ------------ | ------------------------- | -------------- | -------------- |
| 作用域       | 函数或全局                | 块级           | 块级           |
| 提升         | 提升并初始化为 undefined  | 提升但不初始化 | 提升但不初始化 |
| 重复声明     | 允许                      | 不允许         | 不允许         |
| 重新赋值     | 允许                      | 允许           | 不允许         |
| 全局对象属性 | 非模块脚本里会挂到 window | 不会           | 不会           |

```js
console.log(a) // undefined
var a = 1

console.log(b) // ReferenceError
let b = 2
```

暂时性死区不只出现在“写在声明前面”：

```js
function read() {
  console.log(value)
}
let value = 1
read() // 这里已经过了声明，正常

function bad() {
  console.log(value) // 调用时如果还没执行到声明，仍会进死区
  let value = 1
}
```

`const` 必须初始化。`const user = { name: 'Ada' }` 后不能 `user = {}`，但可以 `user.name = 'Lin'`。

循环里用 `var` 会共享同一个绑定，配合异步回调最容易踩坑；`let` 每次迭代创建新绑定。项目里默认 `const`，需要改绑定再用 `let`，不要再新增 `var`。
