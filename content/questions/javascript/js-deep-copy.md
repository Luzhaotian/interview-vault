---
id: js-deep-copy
title: 浅拷贝和深拷贝有什么区别？
category: JavaScript
difficulty: medium
tags:
  - 拷贝
  - 引用
question: 请说明浅拷贝、深拷贝的差异，以及 JSON 拷贝和 structuredClone 的局限。
answerFocus: 浅拷贝只复制第一层，嵌套对象仍共享引用；深拷贝会递归复制。JSON 方法处理不了函数、循环引用和特殊对象，structuredClone 更完整但仍不能克隆函数。
followUps:
  - question: 如何处理循环引用？
    answer: 用 WeakMap 记录已经拷贝过的对象，再次遇到同一引用时直接返回缓存结果。JSON 序列化遇到循环引用会直接报错。
  - question: 为什么展开运算符不是深拷贝？
    answer: 它只复制第一层。嵌套对象和数组仍然共享引用，改里层数据时原对象也会变。
---

对象赋值只是复制引用。浅拷贝如 `Object.assign`、展开运算符、`slice`，只会新建第一层容器，里面的对象还是同一份。

深拷贝要递归复制嵌套结构。常见做法：

- `JSON.parse(JSON.stringify(obj))`：简单，但会丢掉 `undefined`、函数、`Symbol`，也不能处理循环引用、`Date`、`Map`
- `structuredClone`：能处理循环引用和多数内置类型，仍然不能克隆函数和 DOM 节点
- 手写递归：用 WeakMap 记录已拷贝对象，专门处理循环引用

面试时先讲清“共享引用”的问题，再说明选型：不可变更新常用浅拷贝加一层展开，真正隔离数据才需要深拷贝。
