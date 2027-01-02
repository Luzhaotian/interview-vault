---
id: js-hoisting
title: 什么是变量提升？执行上下文怎么理解？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 提升
  - 执行上下文
question: 请说明变量提升和函数提升的规则，并结合执行上下文解释为什么 let 会有暂时性死区。
answerFocus: 代码执行前会创建执行上下文，处理声明。var 会提升并初始化为 undefined，函数声明会整体提升，所以可以先调用后声明。函数表达式和 let/const 不会以同样方式可用：let/const 提升后仍在暂时性死区。执行上下文包含变量环境、词法环境、this 和作用域链。理解提升，关键是分清“声明被提前处理”和“赋值仍留在原地”。
followUps:
  - question: 函数声明和函数表达式提升有什么不同？
    answer: 函数声明会整体提升，声明前也能调用。函数表达式只提升变量名，赋值仍在原位置。用 var 时声明前调用会得到 undefined 再报错；用 let 时声明前访问会进死区。
  - question: 同名的 var 和函数声明谁优先？
    answer: 函数声明通常优先。变量声明不会覆盖已经提升的函数，但后面的赋值仍可能把函数改掉。面试遇到这种题，先看声明阶段，再看执行阶段赋值。
  - question: 执行上下文栈是做什么的？
    answer: 全局代码先入栈。每调用一个函数，就创建新的执行上下文并入栈。函数返回后出栈。栈顶就是当前正在执行的上下文，这也是调用栈溢出的来源。
---

提升不是代码真的被搬到文件顶部，而是创建执行上下文时，引擎先处理声明。

```js
console.log(a) // undefined
console.log(foo()) // 1
var a = 1
function foo() {
  return 1
}

console.log(bar) // ReferenceError
let bar = 2
```

规则：

- `var`：声明提升，初始值 `undefined`，赋值留在原地
- `function foo() {}`：整个函数提升
- `let` / `const` / `class`：声明提升，但未初始化，提前访问进暂时性死区
- 函数表达式：按变量规则处理

执行上下文可以粗分为：

- 变量环境和词法环境：存变量、函数声明
- 外部环境引用：组成作用域链
- this 绑定

调用栈：

```js
function a() {
  b()
}
function b() {
  console.log('run')
}
a()
```

先有全局上下文，再压入 `a`，再压入 `b`。`b` 返回后弹出，`a` 再弹出。

面试时用两段代码说明：一段是 `var` 打印 `undefined`，一段是 `let` 报错。再补一句“赋值不提升”，就能把大多数提升题讲清。
