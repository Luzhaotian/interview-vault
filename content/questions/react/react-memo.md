---
id: react-memo
title: React.memo、useMemo、useCallback 怎么用？
category: React
difficulty: medium
tags:
  - memo
  - 性能
question: 这三个 API 分别缓存什么？什么情况下用了也没有收益？
answerFocus: memo 缓存组件渲染结果，useMemo 缓存计算结果，useCallback 缓存函数引用。只有在能避免昂贵计算或减少子组件无效渲染时才值得用，到处包裹反而增加比较成本。
followUps:
  - question: 为什么传给 memo 子组件的新对象会让缓存失效？
    answer: memo 默认浅比较 props。父组件每次渲染都新建对象或函数，引用变了，子组件就会重新渲染。
  - question: React Compiler 会怎样影响这些手写优化？
    answer: 编译器能自动做一部分记忆化后，许多手写 memo、useMemo、useCallback 会变得没必要。但仍要保证渲染足够纯，才能让自动优化成立。
---

- `React.memo`：props 浅比较没变时跳过函数组件重渲染
- `useMemo`：依赖不变时复用计算结果
- `useCallback`：依赖不变时复用同一个函数引用，常用来配合 memo

它们都不是默认优化。父组件每次渲染都会新建对象和函数，如果子组件被 memo 包住，这些新引用仍会让比较失败。反过来，子组件本身很轻时，memo 的比较成本可能比重新渲染更高。

面试时给出判断顺序：先确认有没有真实的性能问题，再定位是计算贵还是渲染次数多，最后才加缓存，并保证依赖数组写对。
