---
id: react-layout-effect
title: useLayoutEffect 和 useEffect 怎么选？
category: React
hot: true
difficulty: medium
tags:
  - useLayoutEffect
  - useEffect
question: 请说明 useLayoutEffect 和 useEffect 的执行时机差别。
answerFocus: useEffect 在浏览器绘制之后执行，适合请求、订阅这类不阻塞画面的副作用。useLayoutEffect 在 DOM 更新后、绘制前同步执行，适合测量布局并立刻修正，否则可能闪一下。
followUps:
  - question: 为什么默认应该先用 useEffect？
    answer: useLayoutEffect 会挡住浏览器绘制。能放到绘制后做的事情，就不要同步卡住画面。
  - question: 服务端渲染时要注意什么？
    answer: useLayoutEffect 依赖 DOM，服务端没有布局可测。这类逻辑应放到客户端，或改用 useEffect。
---

两者都能在提交更新后跑副作用，时机不同：

- `useEffect`：绘制完成后异步执行
- `useLayoutEffect`：DOM 已更新，但浏览器还没画到屏幕上

如果要读尺寸、同步改滚动位置，并且不希望用户看到中间态，用 `useLayoutEffect`。请求数据、订阅事件、打日志，用 `useEffect`。

面试时强调：先默认 `useEffect`，只有出现闪烁或必须同步测量时，再换成 layout 版本。
