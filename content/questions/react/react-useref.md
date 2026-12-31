---
id: react-useref
title: useRef 和 useState 有什么区别？
category: React
hot: true
difficulty: easy
tags:
  - useRef
  - useState
question: 请说明 useRef 适合保存什么，以及为什么改 ref 不会触发重新渲染。
answerFocus: useState 的更新会触发重新渲染，适合界面要跟着变的数据。useRef 返回一个可变对象，改 current 不会重新渲染，适合保存 DOM 节点、定时器和上次值。
followUps:
  - question: 为什么不能用 ref 代替所有状态？
    answer: 界面需要展示的数据如果只放在 ref 里，改完后页面不会更新，用户看不到变化。
  - question: 回调里读最新值时，ref 有什么用？
    answer: 可以把最新值同步到 ref.current。异步回调读 ref，能避开闭包里的旧 state。
---

`useState` 管的是“渲染用的数据”。`useRef` 管的是“这次渲染之间要记住、但不驱动界面的数据”。

常见用途：

- 拿到 DOM 节点：`inputRef.current?.focus()`
- 保存定时器 id
- 记录前一次 props 或是否已经请求过

`ref.current = next` 不会让组件重新执行。所以不要把列表数据、输入框展示值只放在 ref 里。
