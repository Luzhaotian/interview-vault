---
id: js-curry
title: 什么是函数柯里化？怎么实现？
category: JavaScript
difficulty: medium
tags:
  - 柯里化
  - 函数
  - 手写题
question: 请说明柯里化和偏函数的区别，并手写一个通用 curry 函数。
answerFocus: 柯里化是把接收多个参数的函数，变成每次接收一部分参数、直到参数够了才执行的函数。偏函数是先固定一部分参数，返回一个仍可继续调用的函数。通用实现要收集参数，长度够了就执行，不够就返回新函数继续收。它常用于复用固定参数、延迟执行和函数组合。
followUps:
  - question: 柯里化和 bind 有什么关系？
    answer: bind 可以固定 this 和部分参数，效果上接近偏函数。柯里化更强调按参数个数逐步接收，直到满足原函数 arity。
  - question: 参数长度不确定时怎么处理？
    answer: 可以约定一个结束信号，或者看原函数 length。剩余参数和默认参数会影响 length，手写时要说明你按什么判断“参数够了”。
  - question: 柯里化在项目里真的常用吗？
    answer: 业务里更常见的是偏函数和配置函数，比如先固定请求前缀，再传入具体路径。完整柯里化在工具库和函数式代码里更多。
---

柯里化：`f(a, b, c)` 变成 `f(a)(b)(c)`。  
偏函数：先固定部分参数，比如 `add(1)` 得到一个等待第二个参数的函数。

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args)
    }
    return (...next) => curried.apply(this, [...args, ...next])
  }
}

function sum(a, b, c) {
  return a + b + c
}

const curriedSum = curry(sum)
curriedSum(1)(2)(3) // 6
curriedSum(1, 2)(3) // 6
```

用途：

- 复用固定参数，比如 `log('error')(message)`
- 延迟到参数齐了再执行
- 配合 `map` 做统一变换

限制：

- 依赖 `fn.length` 时，默认参数、剩余参数会让长度不准
- 过度柯里化会降低可读性
- 需要保留 `this` 时，调用要用 `apply`

面试时先给定义和手写，再主动说出 `length` 的局限，避免被追问打住。
